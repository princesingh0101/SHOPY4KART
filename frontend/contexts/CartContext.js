'use client'

import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = (product) => {
    setItems(prev => [...prev, { ...product, id: Date.now() }])
  }

  const removeFromCart = (id) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const toggleCart = () => setIsOpen(!isOpen)

  const value = {
    items,
    isOpen,
    addToCart,
    removeFromCart,
    toggleCart,
    getItemCount: () => items.length
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}