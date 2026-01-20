import { createContext, useContext, useState, useEffect } from 'react'
import { createCartItem, areCartItemsEqual } from '../lib/cartUtils'

const CartContext = createContext()

/**
 * useCart Hook
 * 
 * Provides access to cart state and operations
 * 
 * @returns {Object} Cart context with:
 *   - cartItems: Array of cart items
 *   - addToCart: Function to add product to cart
 *   - removeFromCart: Function to remove item by cartItemId
 *   - updateQuantity: Function to update item quantity
 *   - clearCart: Function to clear all items
 *   - cartTotal: Calculated total price of all items
 */
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export function CartProvider({ children }) {
  // Initialize state from localStorage
  // Assumption: Cart persists during session and across page refreshes
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('iceyout_cart')
      if (stored) {
        const parsed = JSON.parse(stored)
        // Validate that stored data is an array
        return Array.isArray(parsed) ? parsed : []
      }
    } catch (error) {
      // Fallback to empty array on any error
      console.warn('Failed to load cart from localStorage:', error)
    }
    return []
  })

  /**
   * Add product to cart
   * 
   * Logic:
   * - Same product with same selections = increment quantity
   * - Different selections = new cart item
   * - Creates normalized cart item structure
   * 
   * @param {Object} product - Product object with selectedOptions
   */
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Create normalized cart item from product
      const newItem = createCartItem(product)

      // Check if an identical item already exists (same product + same selections)
      const existingItemIndex = prevItems.findIndex((item) =>
        areCartItemsEqual(item, newItem)
      )

      if (existingItemIndex > -1) {
        // Same product with same selections exists - increment quantity
        return prevItems.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      // Different product or different selections - add as new item
      return [...prevItems, newItem]
    })
  }

  /**
   * Remove item from cart by cartItemId
   * 
   * @param {string} cartItemId - Unique cart item ID
   */
  const removeFromCart = (cartItemId) => {
    setCartItems((prevItems) => {
      return prevItems.filter((item) => item.cartItemId !== cartItemId)
    })
  }

  /**
   * Update quantity of a cart item
   * 
   * @param {string} cartItemId - Unique cart item ID
   * @param {number} newQuantity - New quantity (minimum 1)
   */
  const updateQuantity = (cartItemId, newQuantity) => {
    setCartItems((prevItems) => {
      const quantity = Math.max(1, newQuantity) // Ensure quantity cannot go below 1
      return prevItems.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    })
  }

  /**
   * Clear all items from cart
   */
  const clearCart = () => {
    setCartItems([])
  }

  /**
   * Calculate total price of all items in cart
   * 
   * Assumption: Uses finalPrice (numeric) * quantity for each item
   * 
   * @returns {number} Total cart value
   */
  const cartTotal = cartItems.reduce((total, item) => {
    const itemPrice = item.finalPrice || 0
    const quantity = item.quantity || 1
    return total + (itemPrice * quantity)
  }, 0)

  // Persist cart to localStorage when cartItems change
  // Assumption: Cart should persist across page refreshes
  useEffect(() => {
    try {
      localStorage.setItem('iceyout_cart', JSON.stringify(cartItems))
    } catch (error) {
      console.warn('Failed to save cart to localStorage:', error)
    }
  }, [cartItems])

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
