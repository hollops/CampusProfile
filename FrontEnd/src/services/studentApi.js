const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function parseJsonResponse(response, fallbackMessage) {
  const contentType = response.headers.get("content-type") || "";

  if (!response.ok) {
    if (contentType.includes("application/json")) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || fallbackMessage);
    }

    const errorText = await response.text().catch(() => "");
    throw new Error(errorText || fallbackMessage);
  }

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export async function getStudents() {
  const response = await fetch(`${API_URL}/students`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return parseJsonResponse(response, "Failed to fetch students");
}

export async function updateStudent(studentId, studentData) {
  const response = await fetch(`${API_URL}/students/updatestudent/${studentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });

  return parseJsonResponse(response, "Failed to update student");
}

export async function deleteStudent(studentId) {
  const response = await fetch(`${API_URL}/students/deletestudent/${studentId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return parseJsonResponse(response, "Failed to delete student");
}

export async function getStudentStats() {
  const response = await fetch(`${API_URL}/students/stats`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return parseJsonResponse(response, "Failed to fetch student stats");
}
