const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function getCourseById(courseId) {
  const response = await fetch(`${API_URL}/courses/${courseId}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Course not found.");
    }

    throw new Error(
      `Unable to load course. Error code: ${response.status}`,
    );
  }

  return response.json();
}

export async function getLessonsByCourseId(courseId) {
  const response = await fetch(
    `${API_URL}/courses/${courseId}/lessons`,
  );

  if (!response.ok) {
    throw new Error(
      `Unable to load lessons. Error code: ${response.status}`,
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Lesson data is invalid.");
  }

  return data.sort((firstLesson, secondLesson) => {
    return firstLesson.order - secondLesson.order;
  });
}