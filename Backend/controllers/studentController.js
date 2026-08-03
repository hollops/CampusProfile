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

exports.updateStudentProfile = (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const {
    Fullname,
    matricnumber,
    faculty,
    Department,
    Level,
    Universityemail,
    password,
  } = req.body;

  if (Fullname !== undefined) student.Fullname = Fullname;
  if (matricnumber !== undefined) student.matricnumber = matricnumber;
  if (faculty !== undefined) student.faculty = faculty;
  if (Department !== undefined) student.Department = Department;
  if (Level !== undefined) student.Level = Level;
  if (Universityemail !== undefined) student.Universityemail = Universityemail;
  if (password) student.password = password;

  res.status(200).json({
    message: 'Student updated successfully',
    student,
  });
};

exports.loginStudent = (req, res) => {
  const { Universityemail, password } = req.body;

  // Validate input
  if (!Universityemail || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // Find student by email
  const student = students.find((item) => item.Universityemail === Universityemail);

  if (!student) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Verify password
  if (student.password !== password) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Return student data (excluding password for security)
  const { password: _, ...studentData } = student;
  res.status(200).json({
    message: 'Login successful',
    student: studentData,
  });
};
