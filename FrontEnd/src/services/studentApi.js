const API_URL = "http://localhost:5000";

export async function getStudents() {
  const response = await fetch(`${API_URL}/students`);
  return response.json();
}
