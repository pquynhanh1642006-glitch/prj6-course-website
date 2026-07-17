import { useDispatch, useSelector } from "react-redux";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import useUI from "../context/ui/useUI.js";
import { logout } from "../features/auth/authSlice.js";

function MainLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { theme, toggleTheme } = useUI();

  const { user, token } = useSelector(
    (state) => state.auth,
  );

  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const handleLogout = () => {
    dispatch(logout());

    navigate("/login", {
      replace: true,
    });
  };

  const isLessonPage =
    location.pathname.includes("/learning/") &&
    location.pathname.includes("/lessons/");

  return (
    <div className="app">
      {!isLessonPage && (
        <header className="header">
          <div className="container header-container">
            <NavLink
              to="/"
              className="logo"
            >
              <span className="logo-icon">📖</span>

              <span className="logo-text">
                EduPress
              </span>
            </NavLink>

            <nav className="navigation">
              <NavLink
                to="/"
                end
                className={getNavClass}
              >
                Home
              </NavLink>

              <NavLink
                to="/courses"
                className={getNavClass}
              >
                Courses
              </NavLink>

              <NavLink
                to="/blog"
                className={getNavClass}
              >
                Blog
              </NavLink>

              <NavLink
                to="/learning"
                className={getNavClass}
              >
                My Learning
              </NavLink>

              <NavLink
                to="/faq"
                className={getNavClass}
              >
                FAQ
              </NavLink>

              <NavLink
                to="/contact"
                className={getNavClass}
              >
                Contact
              </NavLink>
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="theme-toggle-button"
                onClick={toggleTheme}
                aria-label={
                  theme === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
                }
                title={
                  theme === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
                }
              >
                <span className="theme-toggle-icon">
                  {theme === "light" ? "☀️" : "🌙"}
                </span>

                <span className="theme-toggle-text">
                  {theme === "light" ? "Light" : "Dark"}
                </span>
              </button>

              <div className="header-auth">
                {token && user ? (
                  <>
                    <div className="header-user">
                      <span className="header-user-avatar">
                        {user.name
                          ? user.name
                              .charAt(0)
                              .toUpperCase()
                          : "U"}
                      </span>

                      <div className="header-user-text">
                        <small>Welcome</small>

                        <strong>
                          {user.name || user.email}
                        </strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="header-logout-button"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    className="header-login-link"
                  >
                    Login / Register
                  </NavLink>
                )}
              </div>
            </div>
          </div>
        </header>
      )}

      <main
        className={
          isLessonPage
            ? "main-content lesson-main-content"
            : "main-content"
        }
      >
        <div
          className={
            isLessonPage
              ? "lesson-page-wrapper"
              : "container"
          }
        >
          <Outlet />
        </div>
      </main>

      {!isLessonPage && (
        <footer className="footer">
          <div className="container footer-grid">
            <div className="footer-brand">
              <NavLink
                to="/"
                className="logo footer-logo"
              >
                <span className="logo-icon">
                  📖
                </span>

                <span className="logo-text">
                  EduPress
                </span>
              </NavLink>

              <p>
                Learn new skills through practical online
                courses and improve your knowledge every day.
              </p>
            </div>

            <div className="footer-column">
              <h3>Get Help</h3>

              <NavLink to="/contact">
                Contact Us
              </NavLink>

              <NavLink to="/blog">
                Latest Articles
              </NavLink>

              <NavLink to="/faq">
                FAQ
              </NavLink>
            </div>

            <div className="footer-column">
              <h3>Programs</h3>

              <NavLink to="/courses">
                Art & Design
              </NavLink>

              <NavLink to="/courses">
                Business
              </NavLink>

              <NavLink to="/courses">
                IT & Software
              </NavLink>

              <NavLink to="/courses">
                Programming
              </NavLink>
            </div>

            <div className="footer-column footer-contact">
              <h3>Contact Us</h3>

              <p>
                Address: 2321 New Design Street,
                Hudson Yards, USA
              </p>

              <p>Tel: +1 (123) 2500-567-8988</p>

              <p>Mail: supportedupress@gmail.com</p>
            </div>
          </div>

          <div className="container footer-bottom">
            <p>
              Copyright © 2026 EduPress LMS. All rights
              reserved.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default MainLayout;