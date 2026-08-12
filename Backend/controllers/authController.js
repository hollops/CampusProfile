const User = require("../Models/User");
const Student = require("../Models/Student");
const bcrypt = require("bcryptjs");

exports.createUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    console.log("Request body:", req.body);

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    //encrypt password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    const user = new User({
      email: req.body.email,
      password: hashedPassword,
      role: req.body.role,
    });

    await user.save(); //save the user to the database

    const newStudent = new Student({
      userId: user._id,
      Fullname: req.body.Fullname,
      matricnumber: req.body.matricnumber,
      faculty: req.body.faculty,
      Department: req.body.Department,
      Level: req.body.Level,
      Universityemail: req.body.Universityemail,
    });

    await newStudent.save();

    res.status(201).json({ message: "User created successfully", user, student: newStudent });
  } catch (error) {
    console.error("Error creating user:", error);
    res
      .status(500)
      .json({ message: "Error creating user", error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const student = await Student.findOne({ userId: user._id }).lean();

    const jwt = require("jsonwebtoken");
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      student: student || {
        _id: user._id,
        Fullname: "",
        Universityemail: user.email,
        matricnumber: "",
        faculty: "",
        Department: "",
        Level: "",
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error logging in", error: error.message });
  }
};
