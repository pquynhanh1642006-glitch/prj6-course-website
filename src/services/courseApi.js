const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function getCourses() {
  const response = await fetch(`${API_URL}/courses`);

  if (!response.ok) {
    throw new Error(
      `Không thể tải danh sách khóa học. Mã lỗi: ${response.status}`,
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Dữ liệu khóa học từ API không hợp lệ.");
  }

  return data;
}