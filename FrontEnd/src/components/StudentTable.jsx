import { useEffect, useState } from "react";
import { deleteStudent, getStudents, updateStudent } from "../services/studentApi";
import "../styles/components/StudentTable.css";

const defaultForm = {
  Fullname: "",
  matricnumber: "",
  faculty: "",
  Department: "",
  Level: "",
  Universityemail: "",
};

function StudentTable() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    let isMounted = true;

    const loadStudents = async () => {
      try {
        setLoading(true);
        const response = await getStudents();
        if (!isMounted) return;
        setStudents(response.students || []);
        setError("");
      } catch (loadError) {
        if (!isMounted) return;
        setError(loadError.message || "Failed to load students");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void loadStudents();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      Fullname: student.Fullname || "",
      matricnumber: student.matricnumber || "",
      faculty: student.faculty || "",
      Department: student.Department || "",
      Level: student.Level || "",
      Universityemail: student.Universityemail || "",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!editingId) return;

    try {
      const updatedStudent = await updateStudent(editingId, formData);
      setStudents((previous) =>
        previous.map((student) =>
          student._id === editingId ? { ...student, ...updatedStudent.student } : student,
        ),
      );
      setEditingId(null);
      setFormData(defaultForm);
      setError("");
    } catch (saveError) {
      setError(saveError.message || "Failed to update student");
    }
  };

  const handleDelete = async (studentId) => {
    const confirmed = window.confirm("Are you sure you want to delete this student?");
    if (!confirmed) return;

    try {
      await deleteStudent(studentId);
      setStudents((previous) => previous.filter((student) => student._id !== studentId));
      if (editingId === studentId) {
        setEditingId(null);
        setFormData(defaultForm);
      }
      setError("");
    } catch (deleteError) {
      setError(deleteError.message || "Failed to delete student");
    }
  };

  return (
    <div className="student-table-panel">
      <div className="student-table-header">
        <h2 className="student-table-title">Student Records</h2>
        <span className="student-table-badge">{students.length} students</span>
      </div>

      {error && <p className="student-table-status error">{error}</p>}

      {loading ? (
        <p className="student-table-empty">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="student-table-empty">No students found.</p>
      ) : (
        <div className="student-table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Matric Number</th>
                <th>Faculty</th>
                <th>Department</th>
                <th>Level</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const isEditing = editingId === student._id;

                return (
                  <tr key={student._id}>
                    <td className="student-table-cell" data-label="Name">
                      <span className="student-table-mobile-label">Name</span>
                      <span className="student-table-value">
                        {isEditing ? (
                          <input
                            className="student-table-input"
                            name="Fullname"
                            value={formData.Fullname}
                            onChange={handleChange}
                          />
                        ) : (
                          student.Fullname
                        )}
                      </span>
                    </td>
                    <td className="student-table-cell" data-label="Matric Number">
                      <span className="student-table-mobile-label">Matric Number</span>
                      <span className="student-table-value">
                        {isEditing ? (
                          <input
                            className="student-table-input"
                            name="matricnumber"
                            value={formData.matricnumber}
                            onChange={handleChange}
                          />
                        ) : (
                          student.matricnumber
                        )}
                      </span>
                    </td>
                    <td className="student-table-cell" data-label="Faculty">
                      <span className="student-table-mobile-label">Faculty</span>
                      <span className="student-table-value">
                        {isEditing ? (
                          <input
                            className="student-table-input"
                            name="faculty"
                            value={formData.faculty}
                            onChange={handleChange}
                          />
                        ) : (
                          student.faculty
                        )}
                      </span>
                    </td>
                    <td className="student-table-cell" data-label="Department">
                      <span className="student-table-mobile-label">Department</span>
                      <span className="student-table-value">
                        {isEditing ? (
                          <input
                            className="student-table-input"
                            name="Department"
                            value={formData.Department}
                            onChange={handleChange}
                          />
                        ) : (
                          student.Department
                        )}
                      </span>
                    </td>
                    <td className="student-table-cell" data-label="Level">
                      <span className="student-table-mobile-label">Level</span>
                      <span className="student-table-value">
                        {isEditing ? (
                          <input
                            className="student-table-input"
                            name="Level"
                            value={formData.Level}
                            onChange={handleChange}
                          />
                        ) : (
                          student.Level
                        )}
                      </span>
                    </td>
                    <td className="student-table-cell" data-label="Email">
                      <span className="student-table-mobile-label">Email</span>
                      <span className="student-table-value">
                        {isEditing ? (
                          <input
                            className="student-table-input"
                            name="Universityemail"
                            value={formData.Universityemail}
                            onChange={handleChange}
                          />
                        ) : (
                          student.Universityemail
                        )}
                      </span>
                    </td>
                    <td data-label="Actions">
                      {isEditing ? (
                        <div className="student-table-actions">
                          <button type="button" className="student-table-btn primary" onClick={handleSave}>Save</button>
                          <button
                            type="button"
                            className="student-table-btn secondary"
                            onClick={() => {
                              setEditingId(null);
                              setFormData(defaultForm);
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="student-table-actions">
                          <button type="button" className="student-table-btn primary" onClick={() => handleEdit(student)}>Edit</button>
                          <button type="button" className="student-table-btn danger" onClick={() => handleDelete(student._id)}>Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentTable;
