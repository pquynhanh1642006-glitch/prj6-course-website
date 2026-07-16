import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="home-page">
      <div className="hero-content">
        <span className="eyebrow">Online learning platform</span>

        <h1>Build Skills With Online Courses</h1>

        <p>
          Learn practical skills through modern online courses and continue
          your study journey with EduPress.
        </p>

        <Link to="/courses" className="primary-button">
          Explore Courses
        </Link>
      </div>
    </section>
  );
}

export default HomePage;