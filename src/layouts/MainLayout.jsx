import {
  useDispatch,
  useSelector,
} from "react-redux";
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { logout } from "../features/auth/authSlice.js";

function MainLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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

  return (
    <div className="app">
      <header className="header">
        <div className="container header-container">
          <NavLink
            to="/"
            className="logo"
          >
            EduPress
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
              to="/about"
              className={getNavClass}
            >
              About
            </NavLink>
          </nav>

          <div className="header-auth">
            {token && user ? (
              <>
                <div className="header-user">
                  <span className="header-user-avatar">
                    {user.name
                      ? user.name.charAt(0).toUpperCase()
                      : "U"}
                  </span>

                  <div className="header-user-text">
                    <small>Welcome</small>
                    <strong>{user.name}</strong>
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
                className={getNavClass}
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            © 2026 EduPress. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;