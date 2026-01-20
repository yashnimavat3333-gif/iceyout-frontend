import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

/**
 * Cart Page Component
 * 
 * Displays all cart items with:
 * - Product image, title, and selected options
 * - Quantity controls (min 1)
 * - Remove item functionality
 * - Cart total calculation
 * 
 * Assumptions:
 * - Cart items have finalPrice (numeric) stored
 * - Selections contain size, material OR variant, personalizationText
 * - Quantity cannot go below 1
 */
function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart()

  /**
   * Format price for display
   * @param {number} price - Numeric price value
   * @returns {string} Formatted currency string
   */
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price)
  }

  /**
   * Handle quantity decrease
   * Ensures quantity cannot go below 1
   * @param {string} cartItemId - Cart item ID
   * @param {number} currentQuantity - Current quantity
   */
  const handleDecreaseQuantity = (cartItemId, currentQuantity) => {
    if (currentQuantity > 1) {
      updateQuantity(cartItemId, currentQuantity - 1)
    }
  }

  /**
   * Handle quantity increase
   * @param {string} cartItemId - Cart item ID
   * @param {number} currentQuantity - Current quantity
   */
  const handleIncreaseQuantity = (cartItemId, currentQuantity) => {
    updateQuantity(cartItemId, currentQuantity + 1)
  }

  /**
   * Format selections for display
   * Shows: Size (if present), Material OR Variant (only one), Personalization (if present)
   * @param {Object} selections - Selection object from cart item
   * @returns {Array} Array of formatted selection strings
   */
  const formatSelections = (selections) => {
    if (!selections) return []

    const formatted = []

    // Size (for jewellery or watch)
    if (selections.size) {
      formatted.push({ label: 'Size', value: selections.size })
    }
    if (selections.watchSize) {
      formatted.push({ label: 'Size', value: selections.watchSize })
    }

    // Material OR Variant (only one should be present)
    if (selections.material) {
      formatted.push({ label: 'Material', value: selections.material })
    } else if (selections.variant) {
      formatted.push({ label: 'Variant', value: selections.variant })
    }

    // Personalization text (if present)
    if (selections.personalizationText) {
      formatted.push({ label: 'Personalization', value: selections.personalizationText })
    }

    return formatted
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-12">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          /* Empty Cart State */
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg mb-6">Your cart is empty</p>
            <Link
              to="/shop"
              className="inline-block bg-gray-900 text-white px-8 py-3 text-sm font-medium tracking-wide uppercase hover:bg-gray-800 transition-colors duration-200"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => {
                const itemPrice = formatPrice(item.finalPrice || 0)
                const itemSubtotal = formatPrice((item.finalPrice || 0) * (item.quantity || 1))
                const currentQuantity = item.quantity || 1
                const selections = formatSelections(item.selections)

                return (
                  <div
                    key={item.cartItemId}
                    className="flex flex-col sm:flex-row gap-6 border-b border-gray-200 pb-6 last:border-b-0"
                  >
                    {/* Product Image */}
                    <div className="w-full sm:w-32 h-32 bg-gray-100 overflow-hidden flex-shrink-0 rounded">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        {/* Product Title */}
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          {item.title}
                        </h3>

                        {/* Selected Options */}
                        {selections.length > 0 && (
                          <div className="space-y-1 mb-3">
                            {selections.map((selection, idx) => (
                              <p key={idx} className="text-sm text-gray-600">
                                <span className="font-medium">{selection.label}:</span>{' '}
                                {selection.value}
                              </p>
                            ))}
                          </div>
                        )}

                        {/* Price per Item */}
                        <p className="text-lg font-serif text-gray-900 mb-2">
                          {itemPrice} <span className="text-sm text-gray-500 font-normal">each</span>
                        </p>
                      </div>

                      {/* Quantity and Actions */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
                        {/* Quantity Selector */}
                        <div className="flex items-center gap-4">
                          <label className="text-sm font-medium text-gray-700">Quantity:</label>
                          <div className="flex items-center border border-gray-300">
                            <button
                              type="button"
                              onClick={() => handleDecreaseQuantity(item.cartItemId, currentQuantity)}
                              disabled={currentQuantity <= 1}
                              className={`px-3 py-1 text-gray-600 transition-colors ${
                                currentQuantity <= 1
                                  ? 'opacity-50 cursor-not-allowed'
                                  : 'hover:text-gray-900 hover:bg-gray-50'
                              }`}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="px-4 py-1 text-gray-900 min-w-[3rem] text-center">
                              {currentQuantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleIncreaseQuantity(item.cartItemId, currentQuantity)}
                              className="px-3 py-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Item Subtotal and Remove */}
                        <div className="flex flex-col sm:items-end gap-2">
                          <p className="text-base font-serif text-gray-900">
                            Subtotal: <span className="font-semibold">{itemSubtotal}</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-sm text-red-600 hover:text-red-800 transition-colors text-left sm:text-right"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 border border-gray-200 p-6 sticky top-8 rounded">
                <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                {/* Cart Totals */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-serif">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-serif text-gray-400">—</span>
                  </div>
                  <div className="border-t border-gray-300 pt-4 flex justify-between text-gray-900">
                    <span className="font-medium">Total</span>
                    <span className="text-xl font-serif font-bold">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link
                  to="/checkout"
                  className="block w-full bg-gray-900 text-white py-4 text-center text-sm font-medium tracking-wide uppercase hover:bg-gray-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Proceed to Checkout
                </Link>

                {/* Continue Shopping Link */}
                <Link
                  to="/shop"
                  className="block w-full mt-4 text-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
