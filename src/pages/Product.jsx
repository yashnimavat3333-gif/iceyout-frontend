import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductBySlug } from '../lib/products'
import { useCart } from '../context/CartContext'
import ProductOptions from '../components/product/ProductOptions'
import ProductSocialProof from '../components/product/ProductSocialProof'
import Toast from '../components/ui/Toast'

function Product() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  // Selection state - tracks user selections for product options
  const [selections, setSelections] = useState({
    size: null,           // For jewellery (rings, bracelets)
    material: null,       // For jewellery (rings, bracelets)
    variant: null,        // For watches (Normal, Superclone)
    watchSize: null,      // For watches (optional: 36mm, 41mm)
    personalizedBox: '',  // Personalized box text (optional)
  })

  // Calculated price based on selections
  const [calculatedPrice, setCalculatedPrice] = useState(0)

  // Active image URL for multiple images
  const [activeImage, setActiveImage] = useState(null)

  // Toast notification state
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true)
        setError(null)
        
        if (!slug) {
          setError('No product slug provided')
          setLoading(false)
          return
        }

        const data = await fetchProductBySlug(slug)
        
        if (!data) {
          console.warn(`Product not found for slug: ${slug}`)
          setError('Product not found')
        } else {
          console.log('✅ Product loaded successfully:', {
            id: data.id,
            name: data.name || data.title,
            hasImage: !!data.image,
            category: data.category,
            subCategory: data.subCategory,
            availableSizes: data.availableSizes,
            availableMaterials: data.availableMaterials,
            materialPricing: data.materialPricing,
            watchVariantPrices: data.watchVariantPrices,
            watchSizes: data.watchSizes,
            enableVariants: data.enableVariants,
            fullProduct: data
          })
          setProduct(data)
          // Initialize calculated price with base price
          setCalculatedPrice(data.priceValue || 0)
        }
      } catch (err) {
        console.error('Failed to load product:', err)
        setError('Failed to load product. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      loadProduct()
    }
  }, [slug])

  // Set default active image when product loads
  useEffect(() => {
    if (product?.images?.length) {
      setActiveImage(product.images[0].url)
    }
  }, [product])

  // Handle selection changes from ProductOptions
  const handleSelectionChange = (newSelections) => {
    setSelections(newSelections)
  }

  // Handle price changes from ProductOptions
  const handlePriceChange = (newPrice) => {
    setCalculatedPrice(newPrice)
  }

  // Check if product is out of stock
  const isOutOfStock = product?.status === 'out_of_stock' || (product?.stock ?? 0) <= 0

  // Check if all required selections are made
  const areSelectionsValid = () => {
    if (!product) return false
    if (isOutOfStock) return false

    const { category, subCategory } = product

    if (category === 'jewellery') {
      // Rings and bracelets require size + material
      if (subCategory === 'rings' || subCategory === 'bracelets') {
        return selections.size && selections.material
      }
      // Chains require nothing
      return true
    } else if (category === 'watch') {
      // Watches require variant (size is optional)
      return selections.variant
    }

    // Unknown category - allow add to cart
    return true
  }

  // Handle add to cart
  const handleAddToCart = () => {
    if (!product || !areSelectionsValid()) return

    // Create product object with selections for cart
    const productWithSelections = {
      ...product,
      // Update price to calculated price
      price: new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
      }).format(calculatedPrice),
      priceValue: calculatedPrice,
      // Include selections in product data
      selectedOptions: {
        size: selections.size,
        material: selections.material,
        variant: selections.variant,
        watchSize: selections.watchSize,
        personalizedBox: selections.personalizedBox || null,
      },
    }

    addToCart(productWithSelections)

    // Show confirmation toast
    setToastMessage(`${product.name || product.title || 'Product'} added to cart`)
    setShowToast(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-600">Loading product...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600">{error || "The product you're looking for doesn't exist."}</p>
        </div>
      </div>
    )
  }

  const isValid = areSelectionsValid()
  const isButtonDisabled = isOutOfStock || !isValid

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Media */}
          <div>
            {/* Video - Render ABOVE images if videoUrl exists */}
            {product.videoUrl && (
              <div className="mb-8">
                <video
                  src={product.videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="w-full max-w-full h-auto block rounded"
                  style={{
                    maxWidth: '800px',
                    height: 'auto',
                  }}
                  onError={(e) => {
                    console.error('Video failed to load:', product.videoUrl)
                    e.target.style.display = 'none'
                  }}
                />
              </div>
            )}

            {/* Images */}
            {product.images && product.images.length > 0 && (
              <>
                {/* Main Image */}
                <div className="aspect-square bg-gray-100 overflow-hidden rounded mb-4">
                  {activeImage ? (
                    <img 
                      src={activeImage} 
                      alt={product.name || product.title || 'Product image'}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        const placeholder = e.target.nextElementSibling
                        if (placeholder) {
                          placeholder.style.display = 'flex'
                        }
                      }}
                    />
                  ) : null}
                  <div 
                    className={`w-full h-full flex items-center justify-center text-gray-400 ${activeImage ? 'hidden' : ''}`}
                  >
                    <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>

                {/* Thumbnail Images */}
                {product.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {product.images.map((img) => (
                      <button
                        key={img._id}
                        type="button"
                        onClick={() => setActiveImage(img.url)}
                        className={`flex-shrink-0 w-20 h-20 rounded border-2 overflow-hidden transition-all ${
                          activeImage === img.url
                            ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2'
                            : 'border-gray-300 hover:border-gray-600'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={`${product.name || product.title || 'Product'} thumbnail`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            {/* Product Title */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              {product.name || product.title || 'Product'}
            </h1>

            {/* Product Options (Size, Material, Variant, Price) */}
            <div className="mb-8">
              <ProductOptions
                product={product}
                selections={selections}
                onSelectionChange={handleSelectionChange}
                onPriceChange={handlePriceChange}
              />
            </div>

            {/* Social Proof / Urgency Messages */}
            <ProductSocialProof />

            {/* Description */}
            {product.description && (
              <p className="text-gray-600 mb-8 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Stock Status */}
            {isOutOfStock && (
              <p className="text-red-600 mb-4 text-sm font-medium">
                Out of Stock
              </p>
            )}

            {/* Validation Message */}
            {!isOutOfStock && !isValid && (
              <p className="text-amber-600 mb-4 text-sm font-medium">
                Please select all required options above.
              </p>
            )}

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              disabled={isButtonDisabled}
              className={`w-full py-4 text-sm font-bold tracking-wide uppercase transition-all duration-200 rounded-lg ${
                isButtonDisabled
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed opacity-60'
                  : 'bg-gradient-to-r from-green-700 to-green-800 text-white shadow-lg hover:from-green-800 hover:to-green-900 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]'
              }`}
            >
              {isOutOfStock 
                ? 'Out of Stock' 
                : !isValid 
                  ? 'Select Options' 
                  : 'Add to Cart'
              }
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <Toast
        show={showToast}
        message={toastMessage}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}

export default Product
