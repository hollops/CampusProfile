const express = require("express");
const router = express.Router();
const {protect} = require("../Middleware/auth")

const userController = require("../Controllers/authController");

router.post("/createuser", userController.createUser);
router.post("/loginuser", userController.loginUser);

module.exports = router;
