import CourseGrid from "../components/organisms/CourseGrid";
import { coursesMock } from "../data/coursesMock";

function CourseCatalogPage() {
  return (
    <section className="course-catalog">
      <div className="course-catalog-banner">
        <div>
          <span className="course-catalog-label">Learn without limits</span>

          <h1>Discover courses made for your future</h1>

          <p>
            Develop practical skills through courses created by experienced
            instructors.
          </p>
        </div>

        <div className="course-catalog-total">
          <strong>{coursesMock.length}</strong>
          <span>Available courses</span>
        </div>
      </div>

      <div className="course-catalog-heading">
        <div>
          <h2>Popular courses</h2>
          <p>Choose a subject and start learning today.</p>
        </div>

        <button type="button" className="course-catalog-all-button">
          View all
        </button>
      </div>

      <div className="course-catalog-filter">
        <div className="course-search-box">
          <input type="text" placeholder="Search by course name..." />
          <button type="button" aria-label="Search courses">
            Search
          </button>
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
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <CourseGrid courses={coursesMock} />
    </section>
  );
}

export default CourseCatalogPage;