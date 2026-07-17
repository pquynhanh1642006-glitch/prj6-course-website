import { useEffect } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import CourseGrid from "../components/organisms/CourseGrid";
import { fetchCourses } from "../features/courses/coursesSlice";

function CourseCatalogPage() {
  const dispatch = useDispatch();

  const { items, status, error } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCourses());
    }
  }, [dispatch, status]);

  const handleRetry = () => {
    dispatch(fetchCourses());
  };

  return (
    <section className="course-catalog">
      <div className="course-catalog-banner">
        <div>
          <span className="course-catalog-label">
            Learn without limits
          </span>

          <h1>Discover courses made for your future</h1>

          <p>
            Develop practical skills through courses created
            by experienced instructors.
          </p>
        </div>

        <div className="course-catalog-total">
          <strong>{items.length}</strong>
          <span>Available courses</span>
        </div>
      </div>

      <div className="course-catalog-heading">
        <div>
          <h2>Popular courses</h2>
          <p>Choose a subject and start learning today.</p>
        </div>

        <button
          type="button"
          className="course-catalog-all-button"
        >
          View all
        </button>
      </div>

      <div className="course-catalog-filter">
        <div className="course-search-box">
          <input
            type="text"
            placeholder="Search by course name..."
          />

          <button type="button">Search</button>
        </div>

        <select defaultValue="all">
          <option value="all">All categories</option>
          <option value="development">Development</option>
          <option value="design">Design</option>
          <option value="photography">Photography</option>
          <option value="business">Business</option>
          <option value="marketing">Marketing</option>
        </select>

        <select defaultValue="all">
          <option value="all">All levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">
            Intermediate
          </option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      {status === "loading" && (
        <div className="courses-loading">
          <div className="loading-spinner" />

          <h3>Loading courses...</h3>

          <p>
            Please wait while we retrieve the latest course
            information.
          </p>
        </div>
      )}

      {status === "failed" && (
        <div className="courses-error">
          <h3>Unable to load courses</h3>

          <p>{error}</p>

          <button
            type="button"
            onClick={handleRetry}
            className="retry-button"
          >
            Retry
          </button>
        </div>
      )}

      {status === "succeeded" && items.length === 0 && (
        <div className="courses-empty">
          <h3>No courses found</h3>
          <p>There are currently no available courses.</p>
        </div>
      )}

      {status === "succeeded" && items.length > 0 && (
        <CourseGrid courses={items} />
      )}
    </section>
  );
}

export default CourseCatalogPage;