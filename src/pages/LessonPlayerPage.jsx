import { Link, useParams } from "react-router-dom";

function LessonPlayerPage() {
  const { courseId, lessonId } = useParams();

  return (
    <section className="page">
      <span className="eyebrow">Lesson player</span>
      <h1>Learning Lesson</h1>

      <div className="video-placeholder">
        <span>Lesson Video</span>
      </div>

      <div className="lesson-info">
        <p>
          Course ID: <strong>{courseId}</strong>
        </p>

        <p>
          Lesson ID: <strong>{lessonId}</strong>
        </p>

        <p>
          This area displays the lesson video, lesson content and learning
          progress.
        </p>
      </div>

      <Link to="/learning" className="primary-button">
        Back to My Learning
      </Link>
    </section>
  );
}

export default LessonPlayerPage;