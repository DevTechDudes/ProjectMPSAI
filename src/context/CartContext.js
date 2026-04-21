'use client'
import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [isInitialized, setIsInitialized] = useState(false)
  const [cartTotal, setCartTotal] = useState(0)

  // Load cart from localStorage on initial render
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('luxFireworksCart')
      console.log('Loading cart from localStorage:', savedCart)
      
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart)
        setCartItems(parsedCart)
        console.log('Cart loaded successfully:', parsedCart)
      } else {
        console.log('No saved cart found, starting with empty cart')
      }
    } catch (error) {
      console.error('Error loading cart:', error)
    }
    setIsInitialized(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isInitialized) {
      console.log('Saving cart to localStorage:', cartItems)
      localStorage.setItem('luxFireworksCart', JSON.stringify(cartItems))
    }
  }, [cartItems, isInitialized])

  // Calculate total whenever cart changes
  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)
    setCartTotal(total)
  }, [cartItems])

  const addToCart = (product, quantity = 1) => {
    console.log('addToCart called with:', { product, quantity })
    
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((item) => item.id === product.id)
      
      if (existingItemIndex !== -1) {
        // Product exists, update quantity
        const updatedItems = [...prevItems]
        const newQuantity = (updatedItems[existingItemIndex].quantity || 1) + quantity
        updatedItems[existingItemIndex] = { 
          ...updatedItems[existingItemIndex], 
          quantity: newQuantity 
        }
        console.log('Updated existing product quantity to:', newQuantity)
        return updatedItems
      }
      
      // Add new product
      const newItem = { 
        id: product.id,
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        discount: product.discount,
        rating: product.rating,
        inStock: product.inStock,
        description: product.description,
        category: product.category,
        quantity: quantity 
      }
      console.log('Adding new product:', newItem)
      return [...prevItems, newItem]
    })
  }

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    )
  }

  const removeFromCart = (id) => {
    console.log('Removing item with id:', id)
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    console.log('Clearing cart')
    setCartItems([])
  }

  // Get total number of items in cart (sum of quantities)
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0)
  }

  // Get subtotal
  const getSubtotal = () => {
    return cartTotal
  }

  // Get savings (original price - current price)
  const getTotalSavings = () => {
    return cartItems.reduce((total, item) => {
      const originalItemTotal = (item.originalPrice || item.price) * (item.quantity || 1)
      const currentItemTotal = item.price * (item.quantity || 1)
      return total + (originalItemTotal - currentItemTotal)
    }, 0)
  }

  return (
    <CartContext.Provider
      value={{ 
        cartItems, 
        addToCart, 
        updateQuantity,
        removeFromCart, 
        clearCart,
        cartTotal,
        getTotalItems,
        getSubtotal,
        getTotalSavings,
        isInitialized
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}