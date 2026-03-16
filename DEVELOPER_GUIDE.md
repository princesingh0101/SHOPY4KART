# 💻 SHOPY4KART - DEVELOPER GUIDE

## 🎯 **Overview for Developers**

This guide is designed for developers who want to understand, modify, or extend the Shopy4Kart platform.

---

## 🏗️ **DEVELOPMENT SETUP**

### **Prerequisites**
```bash
# Required Software
- Node.js 18+ (Frontend)
- Python 3.8+ (Backend) 
- Git (Version Control)
- VS Code or similar IDE
- MongoDB Compass (Optional, for database viewing)
```

### **Quick Development Setup**
```bash
# 1. Backend Setup
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py

# 2. Frontend Setup (New Terminal)
cd frontend  
npm install
npm run dev

# 3. Access
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

---

## 📁 **PROJECT STRUCTURE DEEP DIVE**

### **Frontend Architecture**
```
frontend/
├── app/                    # Next.js 14 App Router
│   ├── globals.css        # Global styles and Tailwind
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage component
│   ├── auth/              # Authentication pages
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── products/[id]/     # Dynamic product pages
│   ├── dashboard/         # User dashboard
│   └── admin/             # Admin panel
│
├── components/            # Reusable React components
│   ├── layout/
│   │   ├── Navbar.tsx     # Main navigation
│   │   └── Footer.tsx     # Site footer
│   ├── home/              # Homepage specific components
│   │   ├── HeroSection.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── DeliveryFeatures.tsx
│   │   ├── ProductCarousel.tsx
│   │   └── NewsletterSignup.tsx
│   └── cart/
│       └── CartDrawer.tsx # Shopping cart sidebar
│
├── contexts/              # React Context for state management
│   ├── AuthContext.tsx    # User authentication
│   ├── CartContext.tsx    # Shopping cart state
│   └── ThemeContext.tsx   # Dark/Light mode
│
├── lib/                   # Utilities and configurations
│   └── api.ts             # Axios HTTP client
│
├── package.json           # Dependencies and scripts
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

### **Backend Architecture**
```
backend/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .env                   # Environment variables
└── static/               # Static file serving
    └── images/
        └── products/      # AI-generated product images
```

---

## ⚙️ **CONFIGURATION FILES**

### **Next.js Configuration (next.config.js)**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,      // Enable React strict mode
  swcMinify: true,           // Use SWC for minification
  images: {
    domains: ['localhost', '127.0.0.1'],  // Image domains
    unoptimized: true        // Disable image optimization for dev
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5000/api/:path*',
      },
    ]
  }
}
```

### **Tailwind Configuration (tailwind.config.js)**
```javascript
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {    // Brand primary colors
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          900: '#1e3a8a',
        },
        secondary: {  // Brand secondary colors
          50: '#f0f9ff',
          500: '#0ea5e9',
          600: '#0284c7',
          900: '#0c4a6e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],  // Custom font
      },
      animation: {   // Custom animations
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      }
    },
  },
  plugins: [],
  darkMode: 'class',  // Enable class-based dark mode
}
```

### **TypeScript Configuration (tsconfig.json)**
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 🔧 **API CLIENT SETUP**

### **Axios Configuration (lib/api.ts)**
```typescript
import axios from 'axios'
import Cookies from 'js-cookie'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

// Create axios instance
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token')
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login'
      }
    }
    return Promise.reject(error)
  }
)

// API functions organized by domain
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (username: string, email: string, password: string) =>
    api.post('/auth/register', { username, email, password }),
}

export const productsAPI = {
  getProducts: (params?: object) => api.get('/products', { params }),
  getProduct: (id: string) => api.get(`/products/${id}`),
  createProduct: (data: object) => api.post('/products', data),
  getCategories: () => api.get('/categories'),
}

export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (product_id: string, quantity: number = 1) =>
    api.post('/cart/add', { product_id, quantity }),
  removeFromCart: (product_id: string) =>
    api.delete(`/cart/remove/${product_id}`),
  updateQuantity: (product_id: string, quantity: number) =>
    api.put(`/cart/update/${product_id}`, { quantity }),
  clearCart: () => api.delete('/cart/clear'),
}
```

---

## 🎭 **STATE MANAGEMENT WITH CONTEXTS**

### **Authentication Context Pattern**
```typescript
// contexts/AuthContext.tsx
'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import Cookies from 'js-cookie'
import { authAPI } from '@/lib/api'

// Type definitions
interface User {
  id: string
  username: string
  email: string
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
  loading: boolean
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  register: (username: string, email: string, password: string) => Promise<boolean>
  logout: () => void
}

// Context creation
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Reducer for state management
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'AUTH_ERROR' }

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'LOGIN_SUCCESS':
      return { ...state, isAuthenticated: true, user: action.payload, loading: false }
    case 'LOGOUT':
      return { isAuthenticated: false, user: null, loading: false }
    case 'AUTH_ERROR':
      return { isAuthenticated: false, user: null, loading: false }
    default:
      return state
  }
}

// Provider component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    user: null,
    loading: true,
  })

  // Actions
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await authAPI.login(email, password)
      const { access_token, user } = response.data
      
      Cookies.set('token', access_token, { expires: 7 })
      dispatch({ type: 'LOGIN_SUCCESS', payload: user })
      return true
    } catch (error) {
      dispatch({ type: 'AUTH_ERROR' })
      return false
    }
  }

  const logout = () => {
    Cookies.remove('token')
    dispatch({ type: 'LOGOUT' })
  }

  // Check authentication on mount
  useEffect(() => {
    const token = Cookies.get('token')
    if (token) {
      // Verify token and set user
      dispatch({ type: 'LOGIN_SUCCESS', payload: mockUser })
    } else {
      dispatch({ type: 'AUTH_ERROR' })
    }
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
```

---

## 🎨 **COMPONENT DEVELOPMENT PATTERNS**

### **Component Structure Template**
```typescript
'use client'  // For client-side components

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { IconName } from 'lucide-react'
import { useCustomContext } from '@/contexts/CustomContext'

// Props interface
interface ComponentProps {
  title: string
  items?: Array<any>
  onAction?: (id: string) => void
  className?: string
}

// Main component
const ComponentName: React.FC<ComponentProps> = ({
  title,
  items = [],
  onAction,
  className = ''
}) => {
  // Local state
  const [loading, setLoading] = useState(false)
  
  // Context usage
  const { someValue, someAction } = useCustomContext()
  
  // Side effects
  useEffect(() => {
    // Component logic
  }, [])
  
  // Event handlers
  const handleClick = (id: string) => {
    onAction?.(id)
  }
  
  // Render loading state
  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg ${className}`}
    >
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h2>
      
      <div className="space-y-4">
        {items.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => handleClick(item.id)}
            className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer"
          >
            {/* Item content */}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default ComponentName
```

### **Animation Patterns with Framer Motion**
```typescript
// Common animation variants
const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
}

const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Usage in component
<motion.div
  variants={staggerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map((item, index) => (
    <motion.div
      key={item.id}
      variants={fadeInVariants}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Content */}
    </motion.div>
  ))}
</motion.div>
```

---

## 🔍 **TESTING STRATEGIES**

### **Component Testing with React Testing Library**
```typescript
// __tests__/components/ComponentName.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { AuthProvider } from '@/contexts/AuthContext'
import ComponentName from '@/components/ComponentName'

// Test wrapper with providers
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>
    {children}
  </AuthProvider>
)

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(
      <ComponentName title="Test Title" />,
      { wrapper: TestWrapper }
    )
    
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })
  
  it('handles user interactions', () => {
    const mockAction = jest.fn()
    
    render(
      <ComponentName 
        title="Test Title" 
        onAction={mockAction}
      />,
      { wrapper: TestWrapper }
    )
    
    fireEvent.click(screen.getByRole('button'))
    expect(mockAction).toHaveBeenCalled()
  })
})
```

### **API Testing**
```typescript
// __tests__/api/auth.test.ts
import { authAPI } from '@/lib/api'
import MockAdapter from 'axios-mock-adapter'

describe('Auth API', () => {
  const mock = new MockAdapter(api)
  
  afterEach(() => {
    mock.reset()
  })
  
  it('should login successfully', async () => {
    const mockResponse = {
      access_token: 'mock-token',
      user: { id: '1', email: 'test@example.com' }
    }
    
    mock.onPost('/auth/login').reply(200, mockResponse)
    
    const response = await authAPI.login('test@example.com', 'password')
    
    expect(response.data).toEqual(mockResponse)
  })
})
```

---

## 🚀 **PERFORMANCE OPTIMIZATION**

### **Code Splitting**
```typescript
// Dynamic imports for large components
import { lazy, Suspense } from 'react'

const HeavyComponent = lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### **Image Optimization**
```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src="/product-image.jpg"
  alt="Product"
  width={300}
  height={200}
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### **Memoization**
```typescript
import { memo, useMemo, useCallback } from 'react'

// Memoize expensive calculations
const ExpensiveComponent = memo(({ data }) => {
  const processedData = useMemo(() => {
    return data.map(item => expensiveProcessing(item))
  }, [data])
  
  const handleClick = useCallback((id) => {
    // Handle click
  }, [])
  
  return <div>{/* Component JSX */}</div>
})
```

---

## 🔧 **DEVELOPMENT TOOLS**

### **Useful VS Code Extensions**
```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode", 
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.vscode-json"
  ]
}
```

### **Package.json Scripts**
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build", 
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "analyze": "cross-env ANALYZE=true next build"
  }
}
```

### **Git Workflow**
```bash
# Feature development workflow
git checkout -b feature/new-feature
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature

# Create pull request
# After review, merge to main
git checkout main
git pull origin main
git branch -d feature/new-feature
```

---

**This developer guide provides the foundation for understanding and extending the Shopy4Kart platform. Need specific implementation details? Check the individual component files! 🚀**