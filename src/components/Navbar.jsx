import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartItems } = useCart()

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Name */}
          <Link 
            to="/" 
            className="text-2xl font-serif font-bold text-gray-900 tracking-tight hover:text-gray-700 transition-colors"
          >
            ICEYOUT
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Shop
            </Link>
            <Link 
              to="/cart" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Cart {cartItems.length > 0 && `(${cartItems.length})`}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
