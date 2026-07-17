import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import CommentForm from "../components/course-detail/CommentForm.jsx";
import CourseFAQs from "../components/course-detail/CourseFAQs.jsx";

import {
  fetchCourseById,
  fetchLessonsByCourseId,
} from "../features/courseDetail/courseDetailSlice.js";

function CourseDetailPage() {
  const { courseId } = useParams();
  const dispatch = useDispatch();

  const {
    currentCourse,
    lessons,
    statusDetail,
    statusLessons,
    errorDetail,
    errorLessons,
  } = useSelector((state) => state.courseDetail);

  useEffect(() => {
    if (!courseId) {
      return;
    }

    dispatch(fetchCourseById(courseId));
    dispatch(fetchLessonsByCourseId(courseId));
  }, [courseId, dispatch]);

  const handleRetryCourse = () => {
    if (courseId) {
      dispatch(fetchCourseById(courseId));
    }
  };

  const handleRetryLessons = () => {
    if (courseId) {
      dispatch(fetchLessonsByCourseId(courseId));
    }
  };

  const firstLessonId = lessons.length > 0 ? lessons[0].id : "lesson-1";

  return (
    <section className="course-detail-page">
      <div className="course-detail-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>

        <Link to="/courses">Courses</Link>
        <span>›</span>

        <strong>Course detail</strong>
      </div>

      {statusDetail === "idle" && (
        <div className="course-detail-status">
          <p>Preparing course information...</p>
        </div>
      )}

      {statusDetail === "loading" && (
        <div className="course-detail-status">
          <div className="loading-spinner" />

          <h2>Loading course...</h2>

          <p>Please wait while the course information is being loaded.</p>
        </div>
      )}

      {statusDetail === "failed" && (
        <div className="course-detail-status course-detail-error">
          <h2>Unable to load course</h2>

          <p>{errorDetail || "An unexpected error occurred."}</p>

          <button
            type="button"
            className="course-detail-retry"
            onClick={handleRetryCourse}
          >
            Retry
          </button>
        </div>
      )}

      {statusDetail === "succeeded" && !currentCourse && (
        <div className="course-detail-status course-detail-error">
          <h2>Course not found</h2>

          <p>The requested course does not exist.</p>

          <Link to="/courses" className="course-detail-start-button">
            Back to courses
          </Link>
        </div>
      )}

      {statusDetail === "succeeded" && currentCourse && (
        <>
          <div className="course-detail-hero">
            <div className="course-detail-image-box">
              <img
                src={currentCourse.thumbnail}
                alt={currentCourse.title}
              />

              <span className="course-detail-category">
                {currentCourse.category}
              </span>
            </div>

            <div className="course-detail-content">
              <span className="course-detail-level">
                {currentCourse.level}
              </span>

              <h1>{currentCourse.title}</h1>

              <p className="course-detail-description">
                {currentCourse.description ||
                  "This course provides practical knowledge and structured lessons to help learners improve their skills."}
              </p>

              <div className="course-detail-instructor">
                <span>Instructor</span>
                <strong>{currentCourse.instructor}</strong>
              </div>

              <div className="course-detail-stats">
                <div>
                  <strong>{currentCourse.duration}</strong>
                  <span>Duration</span>
                </div>

                <div>
                  <strong>{currentCourse.students}</strong>
                  <span>Students</span>
                </div>

                <div>
                  <strong>{currentCourse.rating}</strong>
                  <span>Rating</span>
                </div>

                <div>
                  <strong>
                    {statusLessons === "succeeded" ? lessons.length : "..."}
                  </strong>
                  <span>Lessons</span>
                </div>
              </div>

              <div className="course-detail-price-row">
                {currentCourse.price === 0 ? (
                  <strong className="course-detail-free">Free</strong>
                ) : (
                  <>
                    <span className="course-detail-old-price">
                      ${currentCourse.oldPrice}
                    </span>

                    <strong className="course-detail-price">
                      ${currentCourse.price}
                    </strong>
                  </>
                )}

                <Link
                  to={`/learning/${courseId}/lessons/${firstLessonId}`}
                  className="course-detail-start-button"
                >
                  Start learning
                </Link>
              </div>
            </div>
          </div>

          <div className="course-detail-main-grid">
            <article className="course-overview-card">
              <span className="course-detail-small-label">
                Course overview
              </span>

              <h2>What you will learn</h2>

              <p>
                {currentCourse.description ||
                  "Learn essential concepts and apply them through practical lessons."}
              </p>

              <ul>
                <li>
                  Understand the essential concepts of{" "}
                  {currentCourse.category}.
                </li>

                <li>
                  Follow structured lessons created for the{" "}
                  {currentCourse.level.toLowerCase()} level.
                </li>

                <li>
                  Apply the knowledge through practical examples and exercises.
                </li>
              </ul>
            </article>

            <aside className="course-lessons-card">
              <div className="course-lessons-heading">
                <div>
                  <span className="course-detail-small-label">
                    Curriculum
                  </span>

                  <h2>Course lessons</h2>
                </div>

                {statusLessons === "succeeded" && (
                  <span>{lessons.length} lessons</span>
                )}
              </div>

              {statusLessons === "idle" && (
                <div className="lessons-status">
                  <p>Preparing lesson list...</p>
                </div>
              )}

              {statusLessons === "loading" && (
                <div className="lessons-status">
                  <div className="loading-spinner loading-spinner-small" />

                  <p>Loading lessons...</p>
                </div>
              )}

              {statusLessons === "failed" && (
                <div className="lessons-status lessons-error">
                  <p>{errorLessons || "Unable to load lessons."}</p>

                  <button
                    type="button"
                    onClick={handleRetryLessons}
                    className="course-detail-retry"
                  >
                    Retry lessons
                  </button>
                </div>
              )}

              {statusLessons === "succeeded" && lessons.length === 0 && (
                <div className="lessons-status">
                  <p>This course currently has no lessons.</p>
                </div>
              )}

              {statusLessons === "succeeded" && lessons.length > 0 && (
                <div className="lesson-detail-list">
                  {lessons.map((lesson, index) => (
                    <Link
                      key={lesson.id}
                      to={`/learning/${courseId}/lessons/${lesson.id}`}
                      className="lesson-detail-item"
                    >
                      <span className="lesson-detail-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="lesson-detail-text">
                        <strong>{lesson.title}</strong>

                        <small>
                          {lesson.description ||
                            "Open this lesson to continue learning."}
                        </small>
                      </span>

                      <span className="lesson-detail-duration">
                        {lesson.duration}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </aside>
          </div>

          <div className="course-extra-grid">
            <CourseFAQs />

            <CommentForm courseId={courseId} />
          </div>
        </>
      )}
    </section>
  );
}

export default CourseDetailPage;