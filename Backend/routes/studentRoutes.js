const express = require("express");
const router = express.Router();
const {protect } = require('../Middleware/auth')
const {authorize} = require('../Middleware/role')
const studentController = require("../Controllers/studentController");

router.post("/createstudent", studentController.createStudentProfile);
router.put("/updatestudent/:id",protect,authorize("admin"), studentController.updateStudentProfile);
router.get("/", studentController.getAllStudents);
router.get("/all", studentController.getAllStudents);
router.get("/getstudent", studentController.getAllStudents);
router.get("/stats", studentController.getStudentStats);
router.get("/getstudent/:id", studentController.getStudentById);
router.delete("/deletestudent/:id",protect,authorize("admin"), studentController.deleteProduct);

module.exports = router;
