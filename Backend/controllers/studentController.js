const students = require('../data/students');

exports.getStudents = (req, res) => {
  res.json(students);
};

exports.getStudentById = (req, res) => {
  const student = students.find((item) => item.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  res.json(student);
};
