import { Link, useParams } from 'react-router-dom';

function StudentDetails() {
  const { studentId } = useParams();

  return (
    <main className="page-shell">
      <h1>Student Details</h1>
      <p>Student ID: {studentId}</p>
      <Link to="/admin/students">Back to students</Link>
    </main>
  );
}

export default StudentDetails;
