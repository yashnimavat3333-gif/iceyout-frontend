import { useState, useRef } from 'react'
import { useCart } from '../context/CartContext'

function Checkout() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const { cartItems, clearCart } = useCart()
  const paypalButtonsRef = useRef(null)
  const paypalScriptLoaded = useRef(false)

  // Calculate cart total using finalPrice (numeric) from cart items
  // Assumption: finalPrice is already calculated and stored in cart item
  const cartTotal = cartItems.reduce((sum, item) => {
    const price = item.finalPrice || 0
    const quantity = item.quantity || 1
    return sum + (price * quantity)
  }, 0)

  const formatPrice = (price) => {
    return price.toFixed(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setMessageType('')

    // Check if cart is empty
    if (cartItems.length === 0) {
      setMessage('Your cart is empty')
      setMessageType('error')
      return
    }

    // Check if PayPal client ID is configured
    const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID
    if (!clientId) {
      setMessage('PayPal client ID is not configured')
      setMessageType('error')
      console.error('VITE_PAYPAL_CLIENT_ID is not set in environment variables')
      return
    }

    // Load PayPal SDK if not already loaded
    if (!window.paypal && !paypalScriptLoaded.current) {
      paypalScriptLoaded.current = true
      const script = document.createElement('script')
      script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`
      script.async = true
      
      script.onload = () => {
        initializePayPal()
      }
      
      script.onerror = () => {
        setMessage('Failed to load PayPal SDK')
        setMessageType('error')
        paypalScriptLoaded.current = false
      }
      
      document.body.appendChild(script)
    } else if (window.paypal) {
      // PayPal already loaded, initialize directly
      initializePayPal()
    }
  }

  const initializePayPal = () => {
    if (!window.paypal || !paypalButtonsRef.current) return

    // Clear any existing buttons
    paypalButtonsRef.current.innerHTML = ''

    window.paypal.Buttons({
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{
            amount: {
              value: formatPrice(cartTotal)
            }
          }]
        })
      },
      onApprove: async (data, actions) => {
        try {
          const order = await actions.order.capture()
          console.log('Payment captured:', order)
          clearCart()
          setMessage('Payment successful! Your order has been placed.')
          setMessageType('success')
        } catch (error) {
          console.error('Error capturing payment:', error)
          setMessage('Payment failed. Please try again.')
          setMessageType('error')
        }
      },
      onError: (err) => {
        console.error('PayPal error:', err)
        setMessage('An error occurred with PayPal. Please try again.')
        setMessageType('error')
      },
      onCancel: (data) => {
        console.log('Payment cancelled:', data)
        setMessage('Payment was cancelled.')
        setMessageType('error')
      }
    }).render(paypalButtonsRef.current)
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-12">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Customer Details & Shipping Form */}
            <div className="lg:col-span-2 space-y-8">
            {/* Customer Information */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Customer Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                    placeholder="123 Main Street"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                      placeholder="NY"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                    placeholder="10001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900"
                    placeholder="United States"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-serif font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Products */}
              <div className="space-y-4 mb-6">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <div className="text-gray-400 text-xs">Img</div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-medium text-gray-900">Diamond Tennis Bracelet</p>
                    <p className="text-sm text-gray-600">Qty: 1</p>
                    <p className="text-sm font-serif text-gray-900 mt-1">$2,499</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <div className="text-gray-400 text-xs">Img</div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-medium text-gray-900">Gold Chain Necklace</p>
                    <p className="text-sm text-gray-600">Qty: 1</p>
                    <p className="text-sm font-serif text-gray-900 mt-1">$1,899</p>
                  </div>
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-gray-300 pt-6 space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-serif">$4,398</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-serif">$0</span>
                </div>
                <div className="border-t border-gray-300 pt-4 flex justify-between text-gray-900">
                  <span className="font-medium">Total</span>
                  <span className="text-xl font-serif font-bold">$4,398</span>
                </div>
              </div>

              {/* Message Display */}
              {message && (
                <div className={`mt-4 p-4 rounded ${
                  messageType === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {message}
                </div>
              )}

              {/* PayPal Buttons Container */}
              <div ref={paypalButtonsRef} className="mt-6"></div>

              {/* Place Order Button */}
              <button
                type="submit"
                className="w-full mt-6 bg-gray-900 text-white py-4 text-sm font-medium tracking-wide uppercase hover:bg-gray-800 transition-colors duration-200"
              >
                Place Order
              </button>
            </div>
          </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Checkout
