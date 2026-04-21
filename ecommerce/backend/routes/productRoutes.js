const router   = require("express").Router();
const ctrl     = require("../controllers/productController");
const { protect, admin } = require("../middleware/authMiddleware");
const upload   = require("../config/multer");
const { body } = require("express-validator");

const validate = [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("price").isNumeric().withMessage("Price must be a number"),
  body("stock").isInt({ min: 0 }).withMessage("Stock must be >= 0"),
  body("category").notEmpty().withMessage("Category required"),
];

router.get("/",     ctrl.getProducts);
router.get("/:id",  ctrl.getProductById);
router.post("/",    protect, admin, upload.single("image"), validate, ctrl.createProduct);
router.put("/:id",  protect, admin, upload.single("image"), ctrl.updateProduct);
router.delete("/:id", protect, admin, ctrl.deleteProduct);
router.post("/:id/reviews", protect, ctrl.addReview);

module.exports = router;