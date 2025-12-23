const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
dotenv.config();

// Hash a password
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// Compare a password with a hashed password
const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

// Generate a JWT token
const generateToken = async (user_id, email, role) => {
  return jwt.sign(
    {
      user_id: user_id,
      role: role,
      email: email,
    },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "1d" }
  );
};

module.exports = { hashPassword, comparePassword, generateToken };
