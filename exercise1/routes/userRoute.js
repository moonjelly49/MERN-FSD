const express = require("express");
const router = express.Router();
const c = require("../controller/userController");

router.route("/").post(c.registerUser).get(c.getAllUsers);
router.route("/:id").get(c.getAUser).patch(c.updateUser).delete(c.deleteUser);

module.exports = router;
