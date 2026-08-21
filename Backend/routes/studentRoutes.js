const express = require("express");
const router = express.Router();

const studentController = require("../Controllers/studentController");

router.post("/createstudent", studentController.createStudentProfile);
router.put("/updatestudent/:id", studentController.updateStudentProfile);
router.get("/", studentController.getAllStudents);
router.get("/all", studentController.getAllStudents);
router.get("/getstudent", studentController.getAllStudents);
router.get("/stats", studentController.getStudentStats);
router.get("/getstudent/:id", studentController.getStudentById);
router.delete("/deletestudent/:id", studentController.deleteProduct);

module.exports = router;
