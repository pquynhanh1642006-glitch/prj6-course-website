import { Link } from "react-router-dom";

const courses = [
  {
    id: "react-basic",
    title: "React Basic",
    description: "Learn components, props, state and basic React concepts.",
  },
  {
    id: "javascript-basic",
    title: "JavaScript Basic",
    description: "Learn variables, functions, arrays and objects.",
  },
  {
    id: "html-css",
    title: "HTML & CSS",
    description: "Build responsive and modern web interfaces.",
  },
];

function CourseCatalogPage() {
  return (
    <section className="page">
      <div className="page-heading">
        <span className="eyebrow">Course catalog</span>
        <h1>All Courses</h1>
        <p>Choose a course and begin your learning journey.</p>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.id}>
            <div className="course-thumbnail">
              <span>{course.title}</span>
            </div>

            <div className="course-card-content">
              <h2>{course.title}</h2>
              <p>{course.description}</p>

              <Link to={`/courses/${course.id}`} className="text-link">
                View Course
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CourseCatalogPage;