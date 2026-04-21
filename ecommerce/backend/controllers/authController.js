const jwt  = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const User = require("../models/User");

const token = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || "7d" });

const safeUser = (u) => ({ _id: u._id, name: u.name, email: u.email, role: u.role });

exports.register = async (req, res) => {
  const err = validationResult(req);
  if (!err.isEmpty()) return res.status(400).json({ errors: err.array() });
  try {
    if (await User.findOne({ email: req.body.email }))
      return res.status(400).json({ message: "Email already registered" });
    const user = await User.create(req.body);
    res.status(201).json({ ...safeUser(user), token: token(user._id) });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.login = async (req, res) => {
  const err = validationResult(req);
  if (!err.isEmpty()) return res.status(400).json({ errors: err.array() });
  try {
    const user = await User.findOne({ email: req.body.email }).select("+password");
    if (!user || !(await user.matchPassword(req.body.password)))
      return res.status(401).json({ message: "Invalid email or password" });
    res.json({ ...safeUser(user), token: token(user._id) });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getMe = (req, res) => res.json(safeUser(req.user));