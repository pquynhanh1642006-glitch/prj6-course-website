import type { Course } from "../../data/coursesMock";
import PrimaryButton from "../atoms/PrimaryButton";
import Tag from "../atoms/Tag";
import TextHeading from "../atoms/TextHeading";
import CourseMeta from "./CourseMeta";
import RatingSummary from "./RatingSummary";

interface CourseCardProps {
  course: Course;
}

function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="catalog-card">
      <div className="catalog-image-box">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="catalog-image"
        />

        <Tag text={course.category} />
      </div>

      <div className="catalog-card-content">
        <p className="catalog-instructor">
          Instructor: <strong>{course.instructor}</strong>
        </p>

        <TextHeading>{course.title}</TextHeading>

        <CourseMeta
          duration={course.duration}
          students={course.students}
          level={course.level}
        />

        <RatingSummary rating={course.rating} reviews={course.reviews} />

        <div className="catalog-card-footer">
          <div className="catalog-price">
            <span className="catalog-old-price">${course.oldPrice}</span>

            {course.price === 0 ? (
              <strong className="catalog-free">Free</strong>
            ) : (
              <strong className="catalog-sale-price">${course.price}</strong>
            )}
          </div>

          <PrimaryButton to={`/courses/${course.id}`}>
            View course
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;