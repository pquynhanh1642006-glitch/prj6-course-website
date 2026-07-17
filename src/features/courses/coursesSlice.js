import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { getCourses } from "../../services/courseApi";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async () => {
    try {
      const courses = await getCourses();
      return courses;
    } catch (error) {
      throw new Error(
        error instanceof Error
          ? error.message
          : "Đã xảy ra lỗi khi tải khóa học.",
      );
    }
  },
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })

      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.error.message ||
          "Không thể tải danh sách khóa học.";
      });
  },
});

export default coursesSlice.reducer;