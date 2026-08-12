import { useState } from "react";
import "../styles/pages/Register.css";
import Navbar1 from "../components/Navbar1";
import Input from "../components/Input";
import Select from "../components/select";
import Button from "../components/Button";
import RegisterFooter from "../components/RegisterFooter";

function Register() {
  const [formData, setFormData] = useState({
    Fullname: "",
    matricnumber: "",
    faculty: "",
    Department: "",
    Level: "",
    Universityemail: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const authResponse = await fetch("http://localhost:5000/auth/createuser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.Universityemail,
          password: formData.password,
          role: "student",
          Fullname: formData.Fullname,
          matricnumber: formData.matricnumber,
          faculty: formData.faculty,
          Department: formData.Department,
          Level: formData.Level,
          Universityemail: formData.Universityemail,
        }),
      });

      const authData = await authResponse.json();

      if (!authResponse.ok) {
        throw new Error(authData.message || "Failed to create user account");
      }

      setMessage("Account created successfully!");
      setFormData({
        Fullname: "",
        matricnumber: "",
        faculty: "",
        Department: "",
        Level: "",
        Universityemail: "",
        password: "",
      });
      console.log("Saved user and student:", authData);
    } catch (error) {
      setMessage(error.message);
      console.error("Error saving student:", error);
    }
  };

  return (
    <div className="top">
      <Navbar1 />

      <section>
        <span className="top-a">Create Student Account</span>
        <span className="top-b">
          Join the modern campus network, manage your academic profile with ease.
        </span>

        <Input
          label="Full Name"
          type="text"
          name="Fullname"
          placeholder="John Doe"
          value={formData.Fullname}
          onChange={handleChange}
        />

        <Input
          label="Matric Number"
          type="number"
          name="matricnumber"
          placeholder="2024004000"
          value={formData.matricnumber}
          onChange={handleChange}
        />

        <Select
          label="Faculty"
          name="faculty"
          value={formData.faculty}
          onChange={handleChange}
          options={[
            { value: "", label: "Select faculty" },
            { value: "Science", label: "Science" },
            { value: "Engineering", label: "Engineering" },
            { value: "Arts", label: "Arts" },
          ]}
        />

        <Select
          label="Department"
          name="Department"
          value={formData.Department}
          onChange={handleChange}
          options={[
            { value: "", label: "Select Dept" },
            { value: "Computer Science", label: "Computer Science" },
            { value: "Mechanical Engineering", label: "Mechanical Engineering" },
            { value: "Cyber Security", label: "Cyber Security" },
          ]}
        />

        <Select
          label="Level"
          name="Level"
          value={formData.Level}
          onChange={handleChange}
          options={[
            { value: "", label: "Select Level" },
            { value: "100 Level", label: "100 Level" },
            { value: "200 Level", label: "200 Level" },
            { value: "300 Level", label: "300 Level" },
            { value: "400 Level", label: "400 Level" },
          ]}
        />

        <Input
          label="University Email"
          type="email"
          name="Universityemail"
          placeholder="john.doe@university.edu"
          value={formData.Universityemail}
          onChange={handleChange}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="........"
          value={formData.password}
          onChange={handleChange}
        />

        <div className="top-c">
          <Input type="checkbox" />
          <p>
            I agree to the{" "}
            <a href="#" target="_blank" rel="noopener noreferrer">
              Terms of service
            </a>{" "}
            and{" "}
            <a href="#" target="_blank" rel="noopener noreferrer">
              Privacy policy
            </a>{" "}
            of CampusProfile University Systems.
          </p>
        </div>

        <Button onClick={handleSubmit}>Create Account</Button>
        {message && <p className="top-d">{message}</p>}
        <p className="top-d">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </section>
      <hr />
      <RegisterFooter />
    </div>
  );
}

export default Register;
