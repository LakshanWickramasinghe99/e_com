const router = require("express").Router();
const ctrl   = require("../controllers/userController");
const { protect, admin } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/profile",  ctrl.getProfile);
router.put("/profile",  ctrl.updateProfile);
router.get("/",         admin, ctrl.getAllUsers);

module.exports = router;