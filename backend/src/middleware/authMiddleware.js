const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    // Header se token nikalenge
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token> pattern

    if (!token) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    // JWT verification sequence
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Invalid or expired token." });
      }

      // Decoded user id ko request object me inject karenge
      req.user = decoded;
      next(); // Agle controller (getProfile) par pass kar do
    });
  } catch (error) {
    console.error("Middleware authorization crash log:", error);
    res.status(500).json({ message: "Internal server error in verification layer." });
  }
};

module.exports = verifyToken;