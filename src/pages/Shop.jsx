import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../lib/products'

/**
 * Shop Page Component
 * 
 * STEP 4: Fixed render logic
 * - Shows product if title exists (required)
 * - Shows product even if image is missing (shows placeholder)
 * - Shows product even if price is 0 or missing
 * - Handles all optional fields gracefully
 * 
 * Features:
 * - Loading state while fetching products
 * - Empty state when no products available
 * - Responsive product grid
 */
function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        
        // fetchProducts returns empty array on error, never throws
        const data = await fetchProducts()
        
        setProducts(data)
      } catch (err) {
        // This should never happen since fetchProducts handles all errors internally
        // But we catch it just in case for safety
        console.error('Unexpected error in Shop component:', err)
        setProducts([]) // Set empty array on unexpected error
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Shop
            </h1>
            <p className="text-lg text-gray-600">
              Discover our collection of premium jewelry
            </p>
          </div>
          <div className="text-center py-12">
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    )
  }

  // Main content
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Shop
          </h1>
          <p className="text-lg text-gray-600">
            Discover our collection of premium jewelry
          </p>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4 text-lg">No products available at this time.</p>
            <p className="text-sm text-gray-500 mb-4">
              Check your browser console for detailed error messages.
            </p>
            <p className="text-sm text-gray-500">
              Verify your Sanity configuration: projectId and dataset are set correctly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => {
              const productTitle = product.name || product.title || 'Untitled Product'
              const productPrice = product.price || product.priceFormatted || '$0.00'
              const hasImage = !!product.image
              const imageUrl = product.image || ''

              return (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  className="group block"
                >
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    {/* Product Image */}
                    <div className="aspect-square bg-gray-100 overflow-hidden relative">
                      {hasImage ? (
                        <>
                          <img 
                            src={imageUrl} 
                            alt={productTitle}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            loading="lazy"
                            onError={(e) => {
                              // Hide broken image and show placeholder
                              e.target.style.display = 'none'
                              const placeholder = e.target.nextElementSibling
                              if (placeholder) {
                                placeholder.style.display = 'flex'
                              }
                            }}
                          />
                          <div 
                            className="w-full h-full flex items-center justify-center text-gray-400 hidden"
                            style={{ display: 'none' }}
                          >
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors line-clamp-2">
                        {productTitle}
                      </h3>
                      <div className="mt-auto">
                        <p className="text-xl font-serif font-bold text-gray-900">
                          {productPrice}
                        </p>
                        {product.category && (
                          <p className="text-sm text-gray-500 mt-1 capitalize">
                            {product.category}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Shop
