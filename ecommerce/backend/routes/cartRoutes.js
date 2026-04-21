const router = require("express").Router();
const ctrl   = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/",                    ctrl.getCart);
router.post("/",                   ctrl.addToCart);
router.put("/:productId",         ctrl.updateCartItem);
router.delete("/clear",           ctrl.clearCart);
router.delete("/:productId",      ctrl.removeFromCart);

module.exports = router;