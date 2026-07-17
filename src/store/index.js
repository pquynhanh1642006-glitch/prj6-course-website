import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice.js";
import courseDetailReducer from "../features/courseDetail/courseDetailSlice.js";
import coursesReducer from "../features/courses/coursesSlice.js";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    courseDetail: courseDetailReducer,
    auth: authReducer,
  },
});