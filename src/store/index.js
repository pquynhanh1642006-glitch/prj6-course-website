import { configureStore } from "@reduxjs/toolkit";

import coursesReducer from "../features/courses/coursesSlice";
import courseDetailReducer from "../features/courseDetail/courseDetailSlice";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    courseDetail: courseDetailReducer,
  },
});