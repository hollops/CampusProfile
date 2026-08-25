import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import StudentTable from './StudentTable';
import RegisterFooter from '../components/RegisterFooter';
import { getStudentStats } from '../services/studentApi';
import Navbar1 from '../components/Navbar1';
import SearchBar from '../components/SearchBar';
import '../styles/pages/AdminDashboard.css';

const defaultStats = {
  totalAll: 0,
  totalToday: 0,
  departments: [],
  levels: [],
};

function AdminDashboard() {
  const [stats, setStats] = useState(defaultStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const startLoading = async () => {
      try {
        const response = await getStudentStats();
        if (!isMounted) return;

        const nextStats = {
          ...defaultStats,
          ...(response?.stats || {}),
        };
        setStats(nextStats);
        setError('');
      } catch (err) {
        if (!isMounted) return;
        console.error('Error fetching student stats:', err);
        setError('Unable to load live student statistics.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void startLoading();

    const intervalId = setInterval(() => {
      void startLoading();
    }, 10000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <main className="admin-dashboard">
      <Navbar1 />
      <div className="admin-dashboard-header">
        <p className="eyebrow">Overview</p>
        <h1>Admin Dashboard</h1>
        <p>Real-time statistics for CampusProfile university systems.</p>
      </div>

      <SearchBar />

      {error && <p className="status-message error">{error}</p>}

      <section className="stats-grid">
        <StatCard
          title="Total students"
          value={loading ? '...' : stats.totalAll}
          subtitle="All registered students"
          accent="blue"
        />

        <StatCard
          title="Total students registered today"
          value={loading ? '...' : stats.totalToday}
          subtitle="Live count from the backend"
          accent="green"
        />

        <StatCard
          title="Departments"
          value={loading ? '...' : stats.departments.length}
          subtitle="Today"
          items={stats.departments.slice(0, 5)}
          accent="purple"
        />

        <StatCard
          title="Levels"
          value={loading ? '...' : stats.levels.length}
          subtitle="Today"
          items={stats.levels.slice(0, 5)}
          accent="orange"
        />
      </section>

      <StudentTable/>
      <RegisterFooter/>
    </main>
  );
}

export default AdminDashboard;

