import { client } from './sanityClient'

/**
 * Fetch all products (published)
 */
export const PRODUCTS_QUERY = `
*[_type == "product"] | order(_createdAt desc) {
  _id,
  productName,
  "slug": slug.current,
  mainCategory,
  subCategory,
  price,
  compareAtPrice,
  sku,
  stock,
  status,
  featured,
  images[]{
    asset->{
      url
    }
  },
  videoUrl,
  description,
  sizeType,
  enableMaterials,
  materials,
  enableVariants,
  watchVariants[]{
    variantName,
    price
  },
  enablePersonalizedBox,
  priceSilver925,
  price10k,
  price14k,
  price18k
}
`

/**
 * Fetch all products
 */
export async function fetchProducts() {
  const products = await client.fetch(PRODUCTS_QUERY)
  return products.map(mapProduct)
}

/**
 * Fetch single product by slug
 */
export async function fetchProductBySlug(slug) {
  const product = await client.fetch(
    `*[_type == "product" && slug.current == $slug][0] {
      _id,
      productName,
      "slug": slug.current,
      mainCategory,
      subCategory,
      price,
      compareAtPrice,
      sku,
      stock,
      status,
      featured,
      images[]{
        asset->{
          url
        }
      },
      videoUrl,
      description,
      sizeType,
      enableMaterials,
      materials,
      enableVariants,
      watchVariants[]{
        variantName,
        price
      },
      enablePersonalizedBox,
      priceSilver925,
      price10k,
      price14k,
      price18k
    }`,
    { slug }
  )
  return product ? mapProduct(product) : null
}

/**
 * Map Sanity CMS-2 → Frontend product
 * THIS IS THE ONLY PLACE DATA IS TRANSFORMED
 */
function mapProduct(p) {
  // Map ALL images to { _id, url } format
  const images = Array.isArray(p.images)
    ? p.images
        .map((img, index) => {
          const url = img?.asset?.url || null
          if (!url) return null
          return {
            _id: img?.asset?._id || `img-${index}`,
            url: url,
          }
        })
        .filter(Boolean)
    : []

  // First image URL for backward compatibility
  const image = images[0]?.url || null

  // Category mapping (frontend expects jewellery | watch)
  const category =
    p.mainCategory === 'watches' ? 'watch' : 'jewellery'

  // Material pricing (ONLY if enabled)
  const materialPricing = p.enableMaterials
    ? [
        p.priceSilver925 != null && {
          material: '925 Sterling Silver',
          price: p.priceSilver925,
        },
        p.price10k != null && {
          material: '10K Gold',
          price: p.price10k,
        },
        p.price14k != null && {
          material: '14K Gold',
          price: p.price14k,
        },
        p.price18k != null && {
          material: '18K Gold',
          price: p.price18k,
        },
      ].filter(Boolean)
    : []

  return {
    // Identity
    id: p._id,
    _id: p._id,
    slug: p.slug,

    // Title
    name: p.productName,
    title: p.productName,

    // Category
    category,
    subCategory: p.subCategory,

    // Media
    image,
    images,
    videoUrl: p.videoUrl || null,

    // Pricing
    priceValue: p.price,
    price: new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(p.price),

    // Stock
    stock: p.stock,
    status: p.status,
    featured: !!p.featured,

    // Description
    description: p.description || '',

    // Jewellery options
    availableMaterials: p.enableMaterials ? p.materials || [] : [],
    materialPricing,

    // Watches
    enableVariants: !!p.enableVariants,
    watchVariantPrices: p.enableVariants ? p.watchVariants || [] : [],
    watchSizes: [],

    // Sizes
    availableSizes:
      p.sizeType === 'ring'
        ? ['6', '7', '8', '9', '10']
        : p.sizeType === 'bracelet'
        ? ['6.5"', '7"', '7.5"', '8"']
        : [],

    // Box
    enablePersonalizedBox: !!p.enablePersonalizedBox,
  }
}
