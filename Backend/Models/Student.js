const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    Fullname: {
      type: String,
      required: true,
    },

    matricnumber: {
      type: String,
      required: true,
    },

    faculty: {
      type: String,
      required: true,
    },

    Department: {
      type: String,
      required: true,
    },

    Level: {
      type: String,
      required: true,
    },

    Universityemail: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
