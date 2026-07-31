import "../styles/pages/LandingPage.css";
import Button from "../components/Button";
import DashboardCard from "../components/DashboardCard";
import LandingFooter from "../components/LandingFooter";
import Navbar from "../components/Navbar";

function LandingPage() {
  return (
    <div className="landing-page" id="top">
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="hero-badge">✺ University Grade Management</div>
          <h1>
            Manage Student <span>Profiles</span> Easily
          </h1>
          <p className="hero-text">
            A modern student profile management system built with React and Node.js. Streamline academic records, track progress, and foster collaboration.
          </p>

          <div className="hero-actions">
            <Button>Get Started →</Button>
            <Button variant="outline">View Students ♧</Button>
          </div>

          <div className="student-proof">
            <div className="avatar-stack">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>
              Joined by <strong>2,400+</strong> students this semester
            </p>
          </div>
        </section>



        <section className="integrated-section">
          <h2>Integrated Dashboard</h2>
          <p>
            Access everything from course registrations to financial aid in one centralized location designed for student success.
          </p>
          <div className="dashboard-grid">
            <DashboardCard icon="✥" title="Courses" />
            <DashboardCard icon="▤" title="Grades" />
            <DashboardCard icon="◫" title="Events" />
            <DashboardCard icon="▣" title="Finance" />
          </div>
        </section>

        <section className="stat-section">
          <strong>15k+</strong>
          <h2>Active Students</h2>
          <p>Across 12 major campuses</p>
        </section>

        <section className="uptime-section">
          <span>◴</span>
          <h2>99.9% Uptime</h2>
          <p>Reliable service for critical enrollment periods.</p>
        </section>

        <section className="mobile-section">
          <h2>Mobile Experience</h2>
          <p>
            Manage your profile on the go. Our responsive design ensures a seamless experience across all your devices.
          </p>
          <div className="store-buttons">
            <span> iOS App</span>
            <span>▣ Android</span>
          </div>
          <div className="phone-preview">▯</div>
        </section>

        <section className="cta-section">
          <h2>Ready to modernize your campus?</h2>
          <p>
            Join hundreds of institutions already using CampusProfile to empower their students and staff.
          </p>
          <Button>Get Started Now</Button>
          <Button variant="dark-outline">Schedule a Demo</Button>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}

export default LandingPage;
