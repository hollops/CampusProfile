const Student = require("../Models/Student");

exports.createStudentProfile = async (req, res) => {
  try {
    const {
      userId,
      Fullname,
      matricnumber,
      faculty,
      Department,
      Level,
      Universityemail,
    } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    if (
      !Fullname ||
      !matricnumber ||
      !faculty ||
      !Department ||
      !Level ||
      !Universityemail
    ) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const student = new Student({
      userId,
      Fullname,
      matricnumber: String(matricnumber),
      faculty,
      Department,
      Level: String(Level),
      Universityemail,
    });

    await student.save();
    res.status(201).json({ message: "Profile created successfully", student });
  } catch (error) {
    res.status(500).json({ message: "Error creating Profile", error: error.message });
  }
};

exports.updateStudentProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      Fullname,
      matricnumber,
      faculty,
      Department,
      Level,
      Universityemail,
    } = req.body;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (Fullname !== undefined) student.Fullname = Fullname;
    if (matricnumber !== undefined) student.matricnumber = matricnumber;
    if (faculty !== undefined) student.faculty = faculty;
    if (Department !== undefined) student.Department = Department;
    if (Level !== undefined) student.Level = Level;
    if (Universityemail !== undefined) student.Universityemail = Universityemail;

    await student.save();

    res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({ message: "Error Updating Student", error: error.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({
      message: "All students fetched successfully",
      students,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching Student", error: error.message });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student fetched successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching Student", error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting student",
      error: error.message,
    });
  }
};
