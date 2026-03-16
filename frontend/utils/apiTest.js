// API Connection Test Utility for Shopy4Kart
const API_BASE_URL = typeof window !== 'undefined' 
  ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api')
  : 'http://localhost:5000/api'

export const testAPIConnection = async () => {
  try {
    console.log('🧪 Testing API connection to:', API_BASE_URL.replace('/api', ''))
    
    // Test basic connectivity with timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout
    
    const response = await fetch(`http://localhost:5000/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
    })
    
    clearTimeout(timeoutId)
    
    if (response.ok) {
      const data = await response.json()
      console.log('✅ Backend is running:', data)
      return { status: 'success', data }
    } else {
      console.log('❌ Backend responded with error:', response.status)
      return { status: 'error', error: `HTTP ${response.status}` }
    }
  } catch (error) {
    console.log('❌ Cannot connect to backend:', error.message)
    return { status: 'error', error: error.message }
  }
}

export const testAuthEndpoint = async () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
  
  try {
    console.log('🔐 Testing auth endpoint...')
    
    // Test auth endpoint with invalid credentials
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@test.com',
        password: 'wrongpassword'
      })
    })
    
    const data = await response.json()
    console.log('🔐 Auth endpoint response:', data)
    
    if (response.status === 401 && data.error) {
      console.log('✅ Auth endpoint is working (returned expected 401)')
      return { status: 'success', message: 'Auth endpoint working' }
    } else {
      console.log('⚠️ Unexpected auth response')
      return { status: 'warning', data }
    }
  } catch (error) {
    console.log('❌ Auth endpoint test failed:', error.message)
    return { status: 'error', error: error.message }
  }
}

export const debugLoginAttempt = async (email, password) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
  
  console.log('🐛 Debug Login Attempt')
  console.log('📧 Email:', email)
  console.log('🔑 Password length:', password?.length)
  console.log('🌐 API URL:', API_BASE_URL)
  
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password: password
      })
    })
    
    const data = await response.json()
    
    console.log('📤 Request sent to:', `${API_BASE_URL}/auth/login`)
    console.log('📥 Response status:', response.status)
    console.log('📥 Response data:', data)
    
    return { response, data }
  } catch (error) {
    console.log('💥 Network error:', error)
    return { error }
  }
}