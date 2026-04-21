const Order   = require("../models/Order");
const Product = require("../models/Product");
const Cart    = require("../models/Cart");

exports.createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod, items } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ message: "No items in order" });

    let itemsPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: `Product ${item.product} not found` });
      if (product.stock < item.quantity)
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });

      product.stock -= item.quantity;
      await product.save();

      itemsPrice += product.price * item.quantity;
      orderItems.push({
        product: product._id, name: product.name,
        image: product.image, price: product.price, quantity: item.quantity,
      });
    }

    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const totalPrice    = itemsPrice + shippingPrice;

    const order = await Order.create({
      user: req.user._id, items: orderItems, shippingAddress,
      paymentMethod: paymentMethod || "Card",
      itemsPrice, shippingPrice, totalPrice,
    });

    // Clear cart after order
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.status(201).json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email");
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });
    res.json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    order.status = req.body.status;
    if (req.body.status === "delivered") { order.isDelivered = true; order.deliveredAt = Date.now(); }
    if (req.body.isPaid)                 { order.isPaid = true;      order.paidAt      = Date.now(); }
    const updated = await order.save();
    res.json(updated);
  } catch (e) { res.status(500).json({ message: e.message }); }
};