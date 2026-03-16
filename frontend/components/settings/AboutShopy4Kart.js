'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Building, User, Globe, Star, Award, Heart,
  Mail, Phone, MapPin, Calendar, Users, Trophy,
  Zap, Shield, Target, ArrowRight
} from 'lucide-react'

const AboutShopy4Kart = () => {
  const [activeTab, setActiveTab] = useState('about')

  const tabs = [
    { id: 'about', label: 'About Us', icon: Building },
    { id: 'founder', label: 'Founder', icon: User },
    { id: 'company', label: 'Company', icon: Globe },
    { id: 'achievements', label: 'Achievements', icon: Trophy }
  ]

  const companyStats = [
    { label: 'Founded', value: '2024', icon: Calendar, color: 'text-blue-600' },
    { label: 'Happy Customers', value: '1M+', icon: Users, color: 'text-green-600' },
    { label: 'Products', value: '10L+', icon: Star, color: 'text-yellow-600' },
    { label: 'Cities', value: '500+', icon: MapPin, color: 'text-purple-600' }
  ]

  const achievements = [
    { 
      title: 'Best E-commerce Platform 2024',
      organization: 'Indian Tech Awards',
      year: '2024',
      icon: Trophy
    },
    { 
      title: 'Fastest Growing Startup',
      organization: 'Startup India',
      year: '2024',
      icon: Zap
    },
    { 
      title: 'Customer Choice Award',
      organization: 'Consumer Voice',
      year: '2024',
      icon: Heart
    },
    { 
      title: 'Innovation Excellence',
      organization: 'Digital India Initiative',
      year: '2024',
      icon: Star
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Shopy4Kart
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            India's Fastest & Most Trusted E-commerce Platform
          </p>
        </motion.div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8 justify-center">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm
                ${activeTab === tab.id
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }
              `}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'about' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="text-blue-600 dark:text-blue-400" size={24} />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Our Mission</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                To revolutionize online shopping in India by providing the fastest, most secure, 
                and user-friendly e-commerce experience. We believe shopping should be joyful, 
                not stressful.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <div className="flex items-center space-x-3 mb-4">
                <Star className="text-purple-600 dark:text-purple-400" size={24} />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Our Vision</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                To become India's most loved e-commerce platform by 2030, empowering millions 
                of customers with choice, convenience, and trust in every transaction.
              </p>
            </div>
          </div>

          {/* Company Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {companyStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center"
              >
                <stat.icon size={32} className={`${stat.color} mx-auto mb-3`} />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Why Choose Shopy4Kart?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Zap className="text-yellow-600 mx-auto mb-3" size={40} />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Lightning Fast</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  10-minute delivery promise with ultra-fast website performance
                </p>
              </div>
              
              <div className="text-center">
                <Shield className="text-green-600 mx-auto mb-3" size={40} />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">100% Secure</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Enterprise-grade security with advanced fraud protection
                </p>
              </div>
              
              <div className="text-center">
                <Heart className="text-red-600 mx-auto mb-3" size={40} />
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Made with Love</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Crafted specifically for Indian customers with local insights
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'founder' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Founder Profile */}
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-xl p-8 border border-primary-200 dark:border-primary-800">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                PK
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Prince Kumar
                </h2>
                <p className="text-xl text-primary-600 dark:text-primary-400 mb-4">
                  Founder & CEO, Shopy4Kart
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Calendar size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">Founded: 2024</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <MapPin size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">Bangalore, India</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Mail size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">prince@frust.in</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Award size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">Young Entrepreneur 2024</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Founder's Message */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Message from the Founder
            </h3>
            
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <blockquote className="border-l-4 border-primary-500 pl-6 italic text-gray-700 dark:text-gray-300">
                "When I started Shopy4Kart, my vision was simple: create an e-commerce platform 
                that truly understands Indian customers. We're not just another shopping website - 
                we're a technology company that happens to do e-commerce, and we do it better than anyone else.
              </blockquote>
              
              <p className="text-gray-700 dark:text-gray-300 mt-6">
                Every feature in Shopy4Kart is designed with the Indian consumer in mind. From our 
                10-minute delivery promise to our zero-ads policy, from supporting regional languages 
                to accepting all payment methods Indians love - we've built everything ground up for India.
              </p>
              
              <p className="text-gray-700 dark:text-gray-300">
                Our journey has just begun. With the support of our amazing team at Frust Corporation 
                and the trust of millions of customers, we're building the future of shopping in India. 
                Join us on this incredible journey!
              </p>
              
              <div className="mt-6 text-right">
                <p className="text-gray-900 dark:text-white font-semibold">- Prince Kumar</p>
                <p className="text-gray-600 dark:text-gray-400">Founder & CEO</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'company' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Company Info */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Frust Corporation India Pvt. Ltd.
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Pioneering the Future of Indian E-commerce
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Company Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Calendar size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">Founded: 2024</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">Headquarters: Bangalore, India</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">contact@frust.in</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone size={16} className="text-gray-600" />
                    <span className="text-gray-700 dark:text-gray-300">+91 80 4567 8900</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Business Focus
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Target size={16} className="text-blue-600" />
                    <span className="text-gray-700 dark:text-gray-300">E-commerce Platform Development</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap size={16} className="text-yellow-600" />
                    <span className="text-gray-700 dark:text-gray-300">Performance Optimization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield size={16} className="text-green-600" />
                    <span className="text-gray-700 dark:text-gray-300">Security Solutions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart size={16} className="text-red-600" />
                    <span className="text-gray-700 dark:text-gray-300">User Experience Design</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'achievements' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {achievement.organization} • {achievement.year}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default AboutShopy4Kart