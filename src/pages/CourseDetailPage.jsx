import { Link, useParams } from "react-router-dom";

const courseData = {
  "react-basic": {
    title: "React Basic",
    description:
      "Learn how to create reusable components and build modern React applications.",
  },
  "javascript-basic": {
    title: "JavaScript Basic",
    description:
      "Learn the essential JavaScript syntax needed for web development.",
  },
  "html-css": {
    title: "HTML & CSS",
    description:
      "Learn how to structure and style responsive web pages.",
  },
};

function CourseDetailPage() {
  const { courseId } = useParams();
  const course = courseData[courseId];

  if (!course) {
    return (
      <section className="page">
        <h1>Course Not Found</h1>
        <p>The requested course does not exist.</p>

        <Link to="/courses" className="primary-button">
          Back to Courses
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <span className="eyebrow">Course detail</span>
      <h1>{course.title}</h1>
      <p>{course.description}</p>

      <div className="info-box">
        <p>
          Course ID: <strong>{courseId}</strong>
        </p>

        <p>
          Total lessons: <strong>3</strong>
        </p>
      </div>

      <div className="lesson-list">
        <h2>Lessons</h2>

        <Link to={`/learning/${courseId}/lessons/lesson-1`}>
          Lesson 1: Introduction
        </Link>

        <Link to={`/learning/${courseId}/lessons/lesson-2`}>
          Lesson 2: Core Concepts
        </Link>

        <Link to={`/learning/${courseId}/lessons/lesson-3`}>
          Lesson 3: Practice
        </Link>
      </div>
    </section>
  );
}

export default CourseDetailPage;