import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  clearAuthError,
  login,
} from "../features/auth/authSlice.js";

const initialForm = {
  email: "",
  password: "",
};

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { token, status, error } = useSelector(
    (state) => state.auth,
  );

  const [form, setForm] = useState(initialForm);
  const [validationErrors, setValidationErrors] =
    useState({});

  const redirectPath =
    location.state?.from?.pathname || "/learning";

  const isLoading = status === "loading";

  const isFormValid = useMemo(() => {
    return (
      form.email.trim() !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
      form.password.trim() !== ""
    );
  }, [form]);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  useEffect(() => {
    if (token && status === "authenticated") {
      navigate(redirectPath, {
        replace: true,
      });
    }
  }, [
    token,
    status,
    navigate,
    redirectPath,
  ]);

  const validateForm = () => {
    const nextErrors = {};

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      nextErrors.email =
        "Please enter a valid email address.";
    }

    if (!form.password.trim()) {
      nextErrors.password =
        "Please enter your password.";
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setValidationErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));

    if (error) {
      dispatch(clearAuthError());
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setValidationErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    dispatch(
      login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      }),
    );
  };

  return (
    <section className="auth-page">
      <div className="auth-introduction">
        <span className="auth-label">
          Welcome back
        </span>

        <h1>Continue your learning journey</h1>

        <p>
          Sign in to access your courses, lesson progress
          and personal learning dashboard.
        </p>

        <div className="auth-demo-account">
          <strong>Demo account</strong>
          <span>Email: student@gmail.com</span>
          <span>Password: 123456</span>
        </div>
      </div>

      <div className="auth-form-card">
        <div className="auth-form-heading">
          <span>Account access</span>
          <h2>Login</h2>
          <p>Enter your account information below.</p>
        </div>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="auth-field">
            <label htmlFor="login-email">
              Email address
            </label>

            <input
              id="login-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@gmail.com"
              autoComplete="email"
            />

            {validationErrors.email && (
              <small className="auth-field-error">
                {validationErrors.email}
              </small>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">
              Password
            </label>

            <input
              id="login-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
            />

            {validationErrors.password && (
              <small className="auth-field-error">
                {validationErrors.password}
              </small>
            )}
          </div>

          {status === "failed" && error && (
            <div className="auth-login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="auth-login-button"
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? (
              <>
                <span className="auth-button-spinner" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

export default LoginPage;