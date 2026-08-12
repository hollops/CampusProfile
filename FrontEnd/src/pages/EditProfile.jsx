import { useEffect, useState } from 'react';
import '../styles/pages/EditProfile.css';
import Navbar1 from '../components/Navbar1';
import Image from '../components/image';
import Input from '../components/input';
import Select from '../components/select';
import Button from '../components/Button';
import LoginFooter from '../components/LoginFooter';

function EditProfile() {
  const getStoredStudent = () => {
    try {
      return JSON.parse(localStorage.getItem('studentData') || '{}');
    } catch {
      return {};
    }
  };

  const [formData, setFormData] = useState({
    id: '',
    Fullname: '',
    matricnumber: '',
    faculty: '',
    Department: '',
    Level: '',
    Universityemail: '',
    password: '',
  });
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const student = getStoredStudent();
    const studentId = student.id || student._id;

    if (studentId) {
      setFormData({
        id: studentId,
        Fullname: student.Fullname || '',
        matricnumber: student.matricnumber || '',
        faculty: student.faculty || '',
        Department: student.Department || '',
        Level: student.Level || '',
        Universityemail: student.Universityemail || '',
        password: '',
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    const student = getStoredStudent();
    const studentId = student.id || student._id || '';

    setFormData({
      id: studentId,
      Fullname: student.Fullname || '',
      matricnumber: student.matricnumber || '',
      faculty: student.faculty || '',
      Department: student.Department || '',
      Level: student.Level || '',
      Universityemail: student.Universityemail || '',
      password: '',
    });
    setMessage({ text: 'Changes discarded.', type: 'success' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const studentId = formData.id || getStoredStudent().id || getStoredStudent()._id;

    if (!studentId) {
      setMessage({ text: 'Student id not found. Please log in again.', type: 'error' });
      return;
    }

    try {
      const payload = { ...formData };
      if (!payload.password) {
        delete payload.password;
      }

      const res = await fetch(`http://localhost:5000/students/updatestudent/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to update account');
      }

      const updatedStudent = data.student || payload;
      localStorage.setItem('studentData', JSON.stringify(updatedStudent));
      setFormData({
        ...updatedStudent,
        id: updatedStudent.id || studentId,
        password: '',
      });
      setMessage({ text: 'Account updated successfully!', type: 'success' });
    } catch (error) {
      setMessage({ text: error.message, type: 'error' });
      console.error('Error updating student:', error);
    }
  };

  return (
    <main className="edit-profile-page">
      <Navbar1 />

      <div className="edit-profile-container">
        <div className="profile-section">
          <div className="profile-image-container">
            <Image
              src="https://cdn.pixabay.com/photo/2018/04/18/18/56/user-3331257_1280.png"
              alt="Profile"
              className="edit-profile-image"
            />
          </div>

          <div className="profile-meta">
            <h2>Student Profile</h2>
            <p>Manage your academic identity and account security.</p>
          </div>
        </div>

        <div className="form-section">
          <div className="edit-profile-header">
            <h1>Edit Profile</h1>
            <Button type="button" className="back-button" onClick={() => window.history.back()}>
              Back to Dashboard
            </Button>
          </div>

          <form className="edit-profile-form" onSubmit={handleSubmit}>
            <div className="input-container">
              <Input
                label="Full Name"
                type="text"
                name="Fullname"
                value={formData.Fullname}
                placeholder="John Doe"
                onChange={handleChange}
              />
            </div>

            <div className="input-container">
              <Input
                label="Matric Number"
                type="number"
                name="matricnumber"
                value={formData.matricnumber}
                placeholder="2024004000"
                onChange={handleChange}
              />
            </div>

            <div className="input-container">
              <Select
                label="Faculty"
                name="faculty"
                value={formData.faculty}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select faculty' },
                  { value: 'Science', label: 'Science' },
                  { value: 'Engineering', label: 'Engineering' },
                  { value: 'Arts', label: 'Arts' },
                ]}
              />
            </div>

            <div className="input-container">
              <Select
                label="Department"
                name="Department"
                value={formData.Department}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select Dept' },
                  { value: 'Computer Science', label: 'Computer Science' },
                  { value: 'Mechanical Engineering', label: 'Mechanical Engineering' },
                  { value: 'Cyber Security', label: 'Cyber Security' },
                ]}
              />
            </div>

            <div className="input-container">
              <Select
                label="Level"
                name="Level"
                value={formData.Level}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select Level' },
                  { value: '100 Level', label: '100 Level' },
                  { value: '200 Level', label: '200 Level' },
                  { value: '300 Level', label: '300 Level' },
                  { value: '400 Level', label: '400 Level' },
                ]}
              />
            </div>

            <div className="input-container">
              <Input
                label="University Email"
                type="email"
                value={formData.Universityemail}
                name="Universityemail"
                onChange={handleChange}
                placeholder="john.doe@university.edu"
              />
            </div>

            <div className="input-container wide">
              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                name="password"
                placeholder="........"
              />
            </div>

            <div className="form-actions">
              <Button type="button" variant="secondary" onClick={handleCancel}>
                Cancel changes
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>

            {message.text && (
              <p className={`form-message ${message.type}`}>{message.text}</p>
            )}
          </form>
        </div>
      </div>
      <hr />
      <LoginFooter />
    </main>
  );
}

export default EditProfile;
