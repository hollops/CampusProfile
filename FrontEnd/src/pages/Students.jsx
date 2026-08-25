import { Link } from 'react-router-dom';
import StudentTable from './StudentTable';

function Students() {
  return (
    <main className="page-shell">
      <h1>Students</h1>
      <StudentTable />
      <Link to="/admin/dashboard">Back to dashboard</Link>
    </main>
  );
}

export default Students;
