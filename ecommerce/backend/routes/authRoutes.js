const router = require("express").Router();
const { body } = require("express-validator");
const ctrl = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", [
  body("name").trim().notEmpty(),
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 6 }),
], ctrl.register);

router.post("/login", [
  body("email").isEmail().normalizeEmail(),
  body("password").notEmpty(),
], ctrl.login);

router.get("/me", protect, ctrl.getMe);

module.exports = router;