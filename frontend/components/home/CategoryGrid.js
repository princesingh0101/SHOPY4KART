'use client'

import { motion } from 'framer-motion'
import { Smartphone, Shirt, ShoppingCart, BookOpen, Home, Dumbbell } from 'lucide-react'

const categories = [
  {
    id: 1,
    name: 'Electronics',
    icon: Smartphone,
    color: 'from-blue-500 to-purple-600',
    description: 'Smartphones, Laptops & More',
    count: '2,450+ items'
  },
  {
    id: 2,
    name: 'Fashion',
    icon: Shirt,
    color: 'from-pink-500 to-rose-600',
    description: 'Clothing, Shoes & Accessories',
    count: '3,200+ items'
  },
  {
    id: 3,
    name: 'Groceries',
    icon: ShoppingCart,
    color: 'from-green-500 to-emerald-600',
    description: 'Fresh Food & Daily Essentials',
    count: '1,800+ items'
  },
  {
    id: 4,
    name: 'Books',
    icon: BookOpen,
    color: 'from-orange-500 to-yellow-600',
    description: 'Education, Fiction & Non-Fiction',
    count: '950+ items'
  },
  {
    id: 5,
    name: 'Home',
    icon: Home,
    color: 'from-indigo-500 to-blue-600',
    description: 'Furniture, Decor & Appliances',
    count: '1,200+ items'
  },
  {
    id: 6,
    name: 'Sports',
    icon: Dumbbell,
    color: 'from-red-500 to-pink-600',
    description: 'Fitness & Outdoor Equipment',
    count: '680+ items'
  }
]

const CategoryGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category, index) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="group cursor-pointer"
        >
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
            
            <div className="relative p-6 text-center">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl text-white shadow-lg mb-4`}
              >
                <category.icon size={32} />
              </motion.div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {category.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                {category.description}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {category.count}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default CategoryGrid