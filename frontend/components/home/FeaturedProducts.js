'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '@/components/ui/ProductCard'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const FeaturedProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products?page=1&per_page=8`)
      setProducts(response.data.products || [])
    } catch (error) {
      console.error('Error fetching products:', error)
      // Fallback data with INR pricing
      setProducts([
        {
          _id: '1',
          title: 'iPhone 15 Pro Max 256GB',
          description: 'Latest Apple iPhone with advanced camera system',
          price: 134900,
          original_price: 159900,
          image_url: 'https://via.placeholder.com/300x200?text=iPhone+15',
          rating: 4.8,
          reviews_count: 245,
          discount_percentage: 16,
          category: 'Electronics',
          tags: ['smartphone', 'apple', '5g', 'premium']
        },
        {
          _id: '2',
          title: 'Nike Air Max 270 React',
          description: 'Comfortable running shoes with React technology',
          price: 12995,
          original_price: 16995,
          image_url: 'https://via.placeholder.com/300x200?text=Nike+Shoes',
          rating: 4.6,
          reviews_count: 189,
          discount_percentage: 24,
          category: 'Fashion',
          tags: ['shoes', 'nike', 'running', 'comfort']
        },
        {
          _id: '3',
          title: 'MacBook Air M3 13-inch',
          description: 'Ultra-fast laptop with M3 chip and 16GB RAM',
          price: 114900,
          original_price: 134900,
          image_url: 'https://via.placeholder.com/300x200?text=MacBook+Air',
          rating: 4.9,
          reviews_count: 156,
          discount_percentage: 15,
          category: 'Electronics',
          tags: ['laptop', 'apple', 'm3', 'student']
        },
        {
          _id: '4',
          title: 'Organic Quinoa 2kg Pack',
          description: 'Premium organic quinoa from Himachal Pradesh',
          price: 899,
          original_price: 1199,
          image_url: 'https://via.placeholder.com/300x200?text=Organic+Quinoa',
          rating: 4.7,
          reviews_count: 89,
          discount_percentage: 25,
          category: 'Groceries',
          tags: ['organic', 'healthy', 'protein', 'himalayan']
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading featured products..." className="py-16" />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.slice(0, 8).map((product, index) => (
        <ProductCard
          key={product._id || index}
          product={product}
          featured={index < 4}
        />
      ))}
    </div>
  )
}

export default FeaturedProducts