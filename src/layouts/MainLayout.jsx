import { NavLink, Outlet } from "react-router-dom";

function MainLayout() {
  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <div className="app">
      <header className="header">
        <div className="container header-container">
          <NavLink to="/" className="logo">
            EduPress
          </NavLink>

          <nav className="navigation">
            <NavLink to="/" end className={getNavClass}>
              Home
            </NavLink>

            <NavLink to="/courses" className={getNavClass}>
              Courses
            </NavLink>

            <NavLink to="/learning" className={getNavClass}>
              My Learning
            </NavLink>

            <NavLink to="/about" className={getNavClass}>
              About
            </NavLink>

            <NavLink to="/login" className={getNavClass}>
              Login
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 EduPress. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;