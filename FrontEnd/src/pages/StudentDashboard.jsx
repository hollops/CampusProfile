import Navbar1 from '../components/Navbar1';
import '../styles/pages/StudentDashboard.css';
import Image from '../components/image';
import StudentDashboardFooter from '../components/studashboardFooter';
import { Link } from "react-router-dom";

function StudentDashboard() {
  const studentData = (() => {
    try {
      return JSON.parse(localStorage.getItem('studentData')) || {};
    } catch {
      return {};
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem('studentData');
    localStorage.removeItem('rememberEmail');
    window.location.href = '/login';
  };

  return (
    <main className='student-dashboard'>
      <Navbar1 />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Welcome, {studentData.Fullname || 'Student'}!</h2>
          <p>Here's your academic overview for the current semester.</p>
        </div>

        <div className="dashboard-actions">
          <Link to="/student/profile/edit">
            <button className="btn-primary">Edit Profile</button>
          </Link>

          <button className="btn-logout" onClick={handleLogout}>Log Out</button>
        </div>

        <div className="dashboard-profile">
          <Image
            src="https://cdn.pixabay.com/photo/2018/04/18/18/56/user-3331257_1280.png"
            alt="Profile"
            className="profile-picture"
          />
          <p className='profile-tag'>Active Student</p>
          <span className="profile-name">{studentData.Fullname || 'N/A'}</span>
        </div>

        <div className="dashboard-info-grid">
          <div className="info-card">
            <h3>Email</h3>
            <p>{studentData.Universityemail || 'N/A'}</p>
          </div>

          <div className="info-card">
            <h3>Matric Number</h3>
            <p>{studentData.matricnumber || 'N/A'}</p>
          </div>

          <div className="info-card">
            <h3>Faculty</h3>
            <p>{studentData.faculty || 'N/A'}</p>
          </div>

          <div className="info-card">
            <h3>Department</h3>
            <p>{studentData.Department || 'N/A'}</p>
          </div>

          <div className="info-card">
            <h3>Level</h3>
            <p>{studentData.Level || 'N/A'}</p>
          </div>
        </div>
      </div>
      <hr />
      <StudentDashboardFooter />
    </main>


  );
}

export default StudentDashboard;

