const express = require('express');
const { getStudents, getStudentById } = require('../controllers/studentController');
const studentprofile = require('../data/students');

const router = express.Router();

router.get('/students', (req, res) => {
  res.json(studentprofile);
});

router.get('/students/:id', getStudentById);

router.post('/createstudentprofile', (req, res) => {
  const { Fullname, matricnumber, faculty, Department, Level, Universityemail, password } = req.body;

  const newStudent = {
    id: Date.now(),
    Fullname,
    matricnumber,
    faculty,
    Department,
    Level,
    Universityemail,
    password,
  };

  studentprofile.push(newStudent);

  res.status(201).json(newStudent);
});

module.exports = router;
