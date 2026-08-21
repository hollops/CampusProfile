const API_URL = "http://localhost:5000";

export async function getStudents() {
  const response = await fetch(`${API_URL}/students`);
  return response.json();
}

export async function getStudentStats() {
  const response = await fetch(`${API_URL}/students/stats`);

  if (!response.ok) {
    throw new Error("Failed to fetch student stats");
  }

  return response.json();
}
