const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const auth = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.split(" ")[1]; // Bearer <token>

    if (!token)
      res.status(401).json({ message: "Access denied. No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid token", error: error.message });
  }
};

module.exports = auth;
