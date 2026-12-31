const jwt = require('jsonwebtoken');

const ensureAuthenticated = (req, res, next) => {
  // 1. Get the Authorization header
  const authHeader = req.headers['authorization'];

  // 2. Check if the header exists and starts with "Bearer "
  if (!authHeader) {
    return res.status(401).json({
      message: 'Unauthorized: JWT token is required',
    });
  }

  try {
    // 4. Verify the token using your secret key from .env
    const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);

    // 5. Attach decoded user data (e.g., _id, email) to the request object
    req.user = decoded;

    // 6. Pass control to the next middleware or route handler
    next();
  } catch (err) {
    return res.status(403).json({
      message: 'Forbidden: Invalid or expired JWT token',
    });
  }
};

module.exports = ensureAuthenticated;
