import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import {
  getCourseById,
  getLessonsByCourseId,
} from "../../services/courseDetailApi";

const initialState = {
  currentCourse: null,
  lessons: [],

  statusDetail: "idle",
  statusLessons: "idle",

  errorDetail: null,
  errorLessons: null,
};

export const fetchCourseById = createAsyncThunk(
  "courseDetail/fetchCourseById",
  async (courseId) => {
    try {
      return await getCourseById(courseId);
    } catch (error) {
      throw new Error(
        error instanceof Error
          ? error.message
          : "Unable to load course.",
      );
    }
  },
);

export const fetchLessonsByCourseId = createAsyncThunk(
  "courseDetail/fetchLessonsByCourseId",
  async (courseId) => {
    try {
      return await getLessonsByCourseId(courseId);
    } catch (error) {
      throw new Error(
        error instanceof Error
          ? error.message
          : "Unable to load lessons.",
      );
    }
  },
);

const courseDetailSlice = createSlice({
  name: "courseDetail",
  initialState,

  reducers: {
    resetCourseDetail: (state) => {
      state.currentCourse = null;
      state.lessons = [];

      state.statusDetail = "idle";
      state.statusLessons = "idle";

      state.errorDetail = null;
      state.errorLessons = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Course detail
      .addCase(fetchCourseById.pending, (state) => {
        state.statusDetail = "loading";
        state.errorDetail = null;
        state.currentCourse = null;
      })

      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.statusDetail = "succeeded";
        state.currentCourse = action.payload;
        state.errorDetail = null;
      })

      .addCase(fetchCourseById.rejected, (state, action) => {
        state.statusDetail = "failed";
        state.currentCourse = null;
        state.errorDetail =
          action.error.message || "Unable to load course.";
      })

      // Lesson list
      .addCase(fetchLessonsByCourseId.pending, (state) => {
        state.statusLessons = "loading";
        state.errorLessons = null;
        state.lessons = [];
      })

      .addCase(
        fetchLessonsByCourseId.fulfilled,
        (state, action) => {
          state.statusLessons = "succeeded";
          state.lessons = action.payload;
          state.errorLessons = null;
        },
      )

      .addCase(
        fetchLessonsByCourseId.rejected,
        (state, action) => {
          state.statusLessons = "failed";
          state.lessons = [];
          state.errorLessons =
            action.error.message || "Unable to load lessons.";
        },
      );
  },
});

export const { resetCourseDetail } =
  courseDetailSlice.actions;

export default courseDetailSlice.reducer;