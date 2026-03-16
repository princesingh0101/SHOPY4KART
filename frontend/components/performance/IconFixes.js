'use client'

// Complete Lucide React icon fixes and mapping
export const ICON_MAPPINGS = {
  // Correct mappings for commonly misused icons
  'Bank': 'Building2',
  'Fire': 'Flame', 
  'Delete': 'Trash2',
  'Settings': 'Gear',
  'Home': 'House',
  'Profile': 'User',
  'Search': 'Search',
  'Menu': 'Menu',
  'Close': 'X',
  'Add': 'Plus',
  'Remove': 'Minus',
  'Edit': 'Pencil',
  'Save': 'Check',
  'Cancel': 'X',
  'Upload': 'Upload',
  'Download': 'Download'
}

// Validated Lucide React icons that exist
export const VERIFIED_ICONS = [
  'User', 'Settings', 'Bell', 'Shield', 'Heart', 'MapPin', 'CreditCard',
  'Truck', 'Globe', 'Moon', 'Sun', 'Smartphone', 'Monitor', 'X', 'ChevronRight',
  'Eye', 'EyeOff', 'Edit', 'Save', 'Camera', 'Key', 'Gift', 'Zap', 'Info',
  'Building2', 'Plus', 'Trash2', 'Star', 'Wallet', 'Check', 'AlertCircle',
  'ShoppingCart', 'Search', 'Menu', 'Package', 'Clock', 'TrendingUp', 'Flame',
  'Crown', 'ArrowRight', 'Filter', 'Grid', 'List', 'Share2', 'Target',
  'Brain', 'Fingerprint', 'Activity', 'Database', 'UserCheck', 'Calendar',
  'Phone', 'Mail', 'Navigation', 'Award', 'Sparkles', 'Volume2', 'Vibrate'
]

// Performance optimized icon component
export const OptimizedIcon = ({ name, size = 20, className = '', ...props }) => {
  const IconComponent = require('lucide-react')[name] || require('lucide-react')['AlertCircle']
  
  return (
    <IconComponent 
      size={size} 
      className={className}
      {...props}
    />
  )
}

// Icon validation utility
export const validateIcon = (iconName) => {
  return VERIFIED_ICONS.includes(iconName)
}

// Fix icon name utility
export const fixIconName = (iconName) => {
  return ICON_MAPPINGS[iconName] || iconName
}