'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Globe, MapPin, Clock, CreditCard, Truck, Calendar,
  Check, ChevronDown, Search, Star, Flag
} from 'lucide-react'

const LanguageRegion = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en-IN')
  const [selectedRegion, setSelectedRegion] = useState('IN')
  const [selectedCurrency, setSelectedCurrency] = useState('INR')
  const [selectedTimezone, setSelectedTimezone] = useState('Asia/Kolkata')
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY')
  const [numberFormat, setNumberFormat] = useState('indian')

  const languages = [
    { code: 'en-IN', name: 'English (India)', native: 'English', flag: '🇮🇳', popular: true },
    { code: 'hi-IN', name: 'Hindi (India)', native: 'हिंदी', flag: '🇮🇳', popular: true },
    { code: 'bn-IN', name: 'Bengali (India)', native: 'বাংলা', flag: '🇮🇳', popular: true },
    { code: 'te-IN', name: 'Telugu (India)', native: 'తెలుగు', flag: '🇮🇳', popular: true },
    { code: 'mr-IN', name: 'Marathi (India)', native: 'मराठी', flag: '🇮🇳', popular: true },
    { code: 'ta-IN', name: 'Tamil (India)', native: 'தமிழ்', flag: '🇮🇳', popular: true },
    { code: 'gu-IN', name: 'Gujarati (India)', native: 'ગુજરાતી', flag: '🇮🇳', popular: false },
    { code: 'kn-IN', name: 'Kannada (India)', native: 'ಕನ್ನಡ', flag: '🇮🇳', popular: false },
    { code: 'ml-IN', name: 'Malayalam (India)', native: 'മലയാളം', flag: '🇮🇳', popular: false },
    { code: 'pa-IN', name: 'Punjabi (India)', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳', popular: false },
    { code: 'od-IN', name: 'Odia (India)', native: 'ଓଡ଼ିଆ', flag: '🇮🇳', popular: false },
    { code: 'as-IN', name: 'Assamese (India)', native: 'অসমীয়া', flag: '🇮🇳', popular: false }
  ]

  const regions = [
    { code: 'IN', name: 'India', flag: '🇮🇳', currency: 'INR', timezone: 'Asia/Kolkata' },
    { code: 'US', name: 'United States', flag: '🇺🇸', currency: 'USD', timezone: 'America/New_York' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', timezone: 'Europe/London' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦', currency: 'CAD', timezone: 'America/Toronto' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺', currency: 'AUD', timezone: 'Australia/Sydney' },
    { code: 'AE', name: 'UAE', flag: '🇦🇪', currency: 'AED', timezone: 'Asia/Dubai' }
  ]

  const currencies = [
    { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
    { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪' }
  ]

  const timezones = [
    { code: 'Asia/Kolkata', name: 'India Standard Time (IST)', offset: '+05:30', flag: '🇮🇳' },
    { code: 'America/New_York', name: 'Eastern Time (EST)', offset: '-05:00', flag: '🇺🇸' },
    { code: 'America/Los_Angeles', name: 'Pacific Time (PST)', offset: '-08:00', flag: '🇺🇸' },
    { code: 'Europe/London', name: 'Greenwich Mean Time (GMT)', offset: '+00:00', flag: '🇬🇧' },
    { code: 'Asia/Dubai', name: 'Gulf Standard Time (GST)', offset: '+04:00', flag: '🇦🇪' },
    { code: 'Australia/Sydney', name: 'Australian Eastern Time', offset: '+11:00', flag: '🇦🇺' }
  ]

  const handleRegionChange = (regionCode) => {
    const region = regions.find(r => r.code === regionCode)
    if (region) {
      setSelectedRegion(regionCode)
      setSelectedCurrency(region.currency)
      setSelectedTimezone(region.timezone)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Language & Region</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Customize your shopping experience for your location
          </p>
        </div>
        
        <div className="text-right">
          <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
            {regions.find(r => r.code === selectedRegion)?.flag} {selectedLanguage}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Current Settings</div>
        </div>
      </div>

      {/* Quick Region Selector */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center space-x-3 mb-4">
          <Globe className="text-blue-600 dark:text-blue-400" size={24} />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Setup</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {regions.slice(0, 6).map((region) => (
            <motion.button
              key={region.code}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRegionChange(region.code)}
              className={`
                p-4 rounded-lg border-2 transition-all text-center
                ${selectedRegion === region.code
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }
              `}
            >
              <div className="text-2xl mb-2">{region.flag}</div>
              <div className="font-medium text-gray-900 dark:text-white">{region.name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{region.currency}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Language Settings */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Language Preferences
        </h3>
        
        {/* Popular Languages */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Popular in India</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {languages.filter(lang => lang.popular).map((language) => (
              <motion.button
                key={language.code}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedLanguage(language.code)}
                className={`
                  flex items-center space-x-3 p-4 rounded-lg border transition-all
                  ${selectedLanguage === language.code
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                  }
                `}
              >
                <span className="text-2xl">{language.flag}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium text-gray-900 dark:text-white">{language.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{language.native}</div>
                </div>
                {selectedLanguage === language.code && (
                  <Check size={20} className="text-primary-500" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* All Languages */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">All Languages</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {languages.filter(lang => !lang.popular).map((language) => (
              <motion.button
                key={language.code}
                whileHover={{ scale: 1.01 }}
                onClick={() => setSelectedLanguage(language.code)}
                className={`
                  flex items-center space-x-3 p-3 rounded-lg border transition-all text-sm
                  ${selectedLanguage === language.code
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                  }
                `}
              >
                <span className="text-lg">{language.flag}</span>
                <div className="flex-1 text-left">
                  <span className="text-gray-900 dark:text-white">{language.native}</span>
                </div>
                {selectedLanguage === language.code && (
                  <Check size={16} className="text-primary-500" />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Currency & Format Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Currency */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Currency
          </h3>
          
          <div className="space-y-3">
            {currencies.slice(0, 4).map((currency) => (
              <motion.button
                key={currency.code}
                whileHover={{ scale: 1.01 }}
                onClick={() => setSelectedCurrency(currency.code)}
                className={`
                  w-full flex items-center justify-between p-3 rounded-lg border transition-all
                  ${selectedCurrency === currency.code
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                  }
                `}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{currency.flag}</span>
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {currency.symbol} {currency.code}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{currency.name}</div>
                  </div>
                </div>
                {selectedCurrency === currency.code && (
                  <Check size={20} className="text-primary-500" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Timezone */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Timezone
          </h3>
          
          <div className="space-y-3">
            {timezones.slice(0, 4).map((timezone) => (
              <motion.button
                key={timezone.code}
                whileHover={{ scale: 1.01 }}
                onClick={() => setSelectedTimezone(timezone.code)}
                className={`
                  w-full flex items-center justify-between p-3 rounded-lg border transition-all
                  ${selectedTimezone === timezone.code
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                  }
                `}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{timezone.flag}</span>
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {timezone.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      UTC {timezone.offset}
                    </div>
                  </div>
                </div>
                {selectedTimezone === timezone.code && (
                  <Check size={20} className="text-primary-500" />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Format Preferences */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Format Preferences
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date Format
            </label>
            <select
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY (Indian)</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY (US)</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD (ISO)</option>
              <option value="DD MMM YYYY">DD MMM YYYY (Verbose)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Number Format
            </label>
            <select
              value={numberFormat}
              onChange={(e) => setNumberFormat(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="indian">1,23,45,678 (Indian)</option>
              <option value="international">12,345,678 (International)</option>
              <option value="european">12 345 678 (European)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
        <div className="flex items-center space-x-3 mb-4">
          <Star className="text-green-600 dark:text-green-400" size={24} />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Preview Your Settings
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Language:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {languages.find(l => l.code === selectedLanguage)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Currency:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {currencies.find(c => c.code === selectedCurrency)?.symbol} {selectedCurrency}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Sample Price:</span>
              <span className="font-medium text-green-600 dark:text-green-400">
                {currencies.find(c => c.code === selectedCurrency)?.symbol}1,23,456
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Date:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {dateFormat.replace('DD', '15').replace('MM', '03').replace('YYYY', '2024').replace('MMM', 'Mar')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Time Zone:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {timezones.find(t => t.code === selectedTimezone)?.offset}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium shadow-lg"
        >
          Save Language & Region Settings
        </motion.button>
      </div>
    </div>
  )
}

export default LanguageRegion