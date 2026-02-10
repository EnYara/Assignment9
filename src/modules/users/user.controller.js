import User from "../../DB/models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import CryptoJS from "crypto-js";

// Signup
export const signup = async (req, res) => {

  const { name, email, password, phone, age } = req.body;

  const userExist = await User.findOne({ email });
  if (userExist) return res.status(400).json({ message: "Email already exists" });

  const hashedPassword = bcrypt.hashSync(password, 8);
  const encryptedPhone = CryptoJS.AES.encrypt(phone, "SECRET").toString();

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone: encryptedPhone,
    age
  });

  res.json({ message: "Signup success", user });
};

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "Invalid email" });

  const match = bcrypt.compareSync(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign(
    { userId: user._id },
    "SECRET_KEY",
    { expiresIn: "1h" }
  );

  res.json({ token });
};

// Update logged-in user
export const updateUser = async (req, res) => {
  if (req.body.email) {
    const exist = await User.findOne({ email: req.body.email });
    if (exist) return res.status(400).json({ message: "Email already exists" });
  }

  const user = await User.findByIdAndUpdate(
    req.userId,
    req.body,
    { new: true }
  );

  res.json(user);
};

// Delete logged-in user
export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.userId);
  res.json(user);
};

// Get logged-in user
export const getUser = async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user);
};
