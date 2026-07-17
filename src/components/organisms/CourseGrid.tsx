import type { Course } from "../../data/coursesMock";
import CourseCard from "../molecules/CourseCard";

interface CourseGridProps {
  courses: Course[];
}

function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return <p className="catalog-empty">No courses available.</p>;
  }

  return (
    <div className="catalog-grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseGrid;