// Admin authentication middleware
export const isAdminUser = (user) => {
  if (!user) return false
  
  // Check if user is admin based on email or role
  const adminEmails = [
    'princemadhavdata1@gmail.com',
    'prince@frust.in',
    'admin@shopy4kart.com'
  ]
  
  return adminEmails.includes(user.email) || user.role === 'admin' || user.role === 'super_admin'
}

export const requireAdmin = (user) => {
  if (!isAdminUser(user)) {
    throw new Error('Admin access required')
  }
  return true
}

export default { isAdminUser, requireAdmin }