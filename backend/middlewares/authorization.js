// ✅ Authorization Middleware
export const authorization = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    // Normalize roles to array
    const requiredRoles = Array.isArray(roles) ? roles : [roles];
    
    // Allow if user has required role or is super admin
    if (!requiredRoles.includes(req.user.role) && req.user.role !== 'SUPER_ADMIN') {
      return res.status(403).json({ 
        error: "Forbidden: Insufficient permissions",
        required: requiredRoles,
        current: req.user.role
      });
    }

    next();
  };
};