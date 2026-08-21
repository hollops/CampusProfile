import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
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

  const loadStats = async () => {
    try {
      const response = await getStudentStats();
      const nextStats = {
        ...defaultStats,
        ...(response?.stats || {}),
      };
      setStats(nextStats);
      setError('');
    } catch (err) {
      console.error('Error fetching student stats:', err);
      setError('Unable to load live student statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();

    const intervalId = setInterval(loadStats, 10000);
    return () => clearInterval(intervalId);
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
    </main>
  );
}

export default AdminDashboard;

