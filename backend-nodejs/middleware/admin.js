const adminMiddleware = (req, res, next) => {
  try {
    // Check if user is authenticated (should be called after authMiddleware)
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    // Check if user has admin privileges
    const adminRoles = ['admin', 'super_admin'];
    
    if (!adminRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'Access denied. Admin privileges required.',
        message: 'You need administrator access to perform this action'
      });
    }

    // Additional check for super admin email
    if (req.user.email === process.env.ADMIN_EMAIL) {
      req.user.role = 'super_admin'; // Ensure super admin role
    }

    next();
  } catch (error) {
    console.error('Admin middleware error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error in authorization'
    });
  }
};

module.exports = adminMiddleware;