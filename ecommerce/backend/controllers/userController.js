const User  = require("../models/User");
const Order = require("../models/Order");

exports.getProfile = (req, res) =>
  res.json({ _id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role, address: req.user.address });

exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("+password");
    const { name, email, password, address } = req.body;
    if (name)     user.name    = name;
    if (email)    user.email   = email;
    if (address)  user.address = address;
    if (password) user.password = password;
    const u = await user.save();
    res.json({ _id: u._id, name: u.name, email: u.email });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getAllUsers = async (req, res) => {
  try { res.json(await User.find().select("-password").sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};