const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  Fullname: {
    type: String,
    require: true,
  },

  matricnumber: {
    type: Number,
    require: true,
  },

  faculty: {
    type: String,
    require: true,
  },

  Department: {
    type: String,
    require: true,
  },

  Level: {
    type: Number,
    require: true,
  },

  Universityemail: {
    type: String,
    require: true,
  },
} ,{timestamps:true} );

const Student  = mongoose.model('Student', studentSchema);

module.exports = Student;
