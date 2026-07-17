import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";

import HomePage from "./pages/HomePage.jsx";
import CourseCatalogPage from "./pages/CourseCatalogPage.jsx";
import CourseDetailPage from "./pages/CourseDetailPage.jsx";
import MyLearningPage from "./pages/MyLearningPage.jsx";
import LessonPlayerPage from "./pages/LessonPlayerPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";


import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />

        <Route path="courses" element={<CourseCatalogPage />} />

        <Route path="courses/:courseId" element={<CourseDetailPage />} />

        <Route path="learning" element={<MyLearningPage />} />
        <Route path="courses/:courseId" element={<CourseDetailPage />}
/>
        <Route
          path="learning/:courseId/lessons/:lessonId"
          element={<LessonPlayerPage />}
        />
        
        <Route path="login" element={<LoginPage />} />

        <Route path="about" element={<AboutPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;