import { Link } from 'react-router-dom';

function Students() {
  return (
    <main className="page-shell">
      <h1>Students</h1>
      <p>Student list is not available yet.</p>
      <Link to="/admin/dashboard">Back to dashboard</Link>
    </main>
  );
}

export default Students;
