const router = require("express").Router();
const c = require("../controller/userController");
const { protect, authorizeRoles, ownProfileOrAdmin } = require("../middleware/authMiddleware");

router.get("/", protect, authorizeRoles("ADMIN"), c.getAll);
router.get("/:id", protect, ownProfileOrAdmin, c.getOne);
router.patch("/:id", protect, ownProfileOrAdmin, c.update);
router.delete("/:id", protect, authorizeRoles("ADMIN"), c.remove);

module.exports = router;
