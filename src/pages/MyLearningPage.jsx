import { Link } from "react-router-dom";

function MyLearningPage() {
  return (
    <section className="page">
      <div className="page-heading">
        <span className="eyebrow">Personal dashboard</span>
        <h1>My Learning</h1>
        <p>Continue learning the courses you have enrolled in.</p>
      </div>

      <article className="learning-card">
        <div className="learning-content">
          <h2>React Basic</h2>
          <p>You have completed 30% of this course.</p>

          <div className="progress-bar">
            <div className="progress-value" />
          </div>
        </div>

        <Link
          to="/learning/react-basic/lessons/lesson-1"
          className="primary-button"
        >
          Continue Learning
        </Link>
      </article>
    </section>
  );
}

export default MyLearningPage;