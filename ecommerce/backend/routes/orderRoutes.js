const router = require("express").Router();
const ctrl   = require("../controllers/orderController");
const { protect, admin } = require("../middleware/authMiddleware");

router.use(protect);
router.post("/",             ctrl.createOrder);
router.get("/my",            ctrl.getMyOrders);
router.get("/:id",           ctrl.getOrderById);
router.get("/",              admin, ctrl.getAllOrders);
router.put("/:id/status",   admin, ctrl.updateOrderStatus);

module.exports = router;