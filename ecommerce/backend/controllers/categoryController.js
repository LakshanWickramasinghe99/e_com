const Category = require("../models/Category");

exports.getCategories = async (req, res) => {
  try { res.json(await Category.find().sort({ name: 1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
};

exports.createCategory = async (req, res) => {
  try {
    const cat = await Category.create(req.body);
    res.status(201).json(cat);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.updateCategory = async (req, res) => {
  try {
    const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cat) return res.status(404).json({ message: "Category not found" });
    res.json(cat);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (e) { res.status(500).json({ message: e.message }); }
};