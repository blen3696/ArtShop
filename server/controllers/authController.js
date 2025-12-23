const {
  hashPassword,
  comparePassword,
  generateToken,
} = require("../utils/helpers");
const { createUser, getUserByEmail } = require("../models/userModel");

// User registration controller
const register = async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;

    const hashedPassword = await hashPassword(password);

    const user = await getUserByEmail(email);
    if (user) return res.status(409).json({ message: "User already exists" });

    const userId = await createUser({
      fullName,
      email,
      password: hashedPassword,
      role,
    });
    const token = generateToken(userId, email, role);
    res.status(201).json({ message: "User created successfully", token });
    return;
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

// User login controller
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);

    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = await generateToken(user.id, user.email, user.role);

    res.status(200).json({ message: "Login successful", token });
    return;
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

module.exports = { register, login };
