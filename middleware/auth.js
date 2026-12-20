const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  // Get token from request header
  const token = req.header("Authorization");

  // Check token
  if (!token) {
    return res.status(401).json({
      message: "Access Denied. Token not provided",
    });
  }

  try {
    // Verify JWT token
    const decoded = jwt.verify(
      token.replace("Bearer ", ""),
      process.env.JWT_SECRET,
    );

    // Store faculty information
    req.faculty = decoded;

    // Allow next function
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

module.exports = auth;
