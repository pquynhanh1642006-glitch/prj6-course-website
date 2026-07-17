import {
  Route,
  Routes,
} from "react-router-dom";

import RequireAuth from "./components/auth/RequireAuth.jsx";
import MainLayout from "./layouts/MainLayout.jsx";

import AboutPage from "./pages/AboutPage.jsx";
import CourseCatalogPage from "./pages/CourseCatalogPage.jsx";
import CourseDetailPage from "./pages/CourseDetailPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LessonPlayerPage from "./pages/LessonPlayerPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MyLearningPage from "./pages/MyLearningPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import BlogDetailPage from "./pages/BlogDetailPage.jsx";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<MainLayout />}
      >
        <Route
          index
          element={<HomePage />}
        />

        <Route
          path="courses"
          element={<CourseCatalogPage />}
        />

        <Route
          path="courses/:courseId"
          element={<CourseDetailPage />}
        />
        <Route
          path="blog"
          element={<BlogPage />}
        />

        <Route
          path="blog/:blogId"
          element={<BlogDetailPage />}
        />
        <Route
          path="login"
          element={<LoginPage />}
        />

        <Route
          path="about"
          element={<AboutPage />}
        />

        <Route
          path="learning"
          element={
            <RequireAuth>
              <MyLearningPage />
            </RequireAuth>
          }
        />

        <Route
          path="learning/:courseId/lessons/:lessonId"
          element={
            <RequireAuth>
              <LessonPlayerPage />
            </RequireAuth>
          }
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  );
}

export default App;