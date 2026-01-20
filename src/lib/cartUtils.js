/**
 * Cart Utility Functions
 * 
 * Helper functions for cart operations, including unique ID generation
 * based on product and selections.
 */

/**
 * Generate a unique cart item ID based on product ID and selections
 * This ensures same product with different selections = different cart items
 * 
 * @param {string} productId - Product ID
 * @param {Object} selections - Selection object {size, material, variant, watchSize, personalizationText}
 * @returns {string} Unique cart item ID
 */
export function generateCartItemId(productId, selections = {}) {
  // Create a normalized string from selections
  // Only include defined selections to ensure consistent hashing
  const selectionString = JSON.stringify({
    size: selections.size || null,
    material: selections.material || null,
    variant: selections.variant || null,
    watchSize: selections.watchSize || null,
    personalizationText: selections.personalizationText || null,
  })

  // Simple hash function (not cryptographically secure, but sufficient for cart IDs)
  // Combines productId with selections to create unique identifier
  const combined = `${productId}:${selectionString}`
  
  // Use a simple hash for the cart item ID
  // In production, you might want to use a more robust hashing library
  let hash = 0
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  
  return `cart_${Math.abs(hash).toString(36)}`
}

/**
 * Normalize cart item structure
 * Ensures all required fields are present
 * 
 * @param {Object} product - Product object with selections
 * @returns {Object} Normalized cart item
 */
export function createCartItem(product) {
  const selections = product.selectedOptions || {}
  
  // Generate unique cart item ID
  const cartItemId = generateCartItemId(product.id || product._id, selections)

  return {
    cartItemId,
    productId: product.id || product._id,
    slug: product.slug || '',
    title: product.title || product.name || '',
    image: product.image || '',
    quantity: 1, // Default quantity
    selections: {
      size: selections.size || null,
      material: selections.material || null,
      variant: selections.variant || null,
      watchSize: selections.watchSize || null,
      personalizationText: selections.personalizationText || null,
    },
    finalPrice: product.priceValue || product.price || 0, // Numeric price
  }
}

/**
 * Check if two cart items are the same (same product + same selections)
 * 
 * @param {Object} item1 - First cart item
 * @param {Object} item2 - Second cart item
 * @returns {boolean} True if items are the same
 */
export function areCartItemsEqual(item1, item2) {
  // Compare product ID
  if (item1.productId !== item2.productId) {
    return false
  }

  // Compare selections
  const sel1 = item1.selections || {}
  const sel2 = item2.selections || {}

  return (
    sel1.size === sel2.size &&
    sel1.material === sel2.material &&
    sel1.variant === sel2.variant &&
    sel1.watchSize === sel2.watchSize &&
    sel1.personalizationText === sel2.personalizationText
  )
}
