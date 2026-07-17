import { useEffect, useMemo, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

const initialForm = {
  name: "",
  email: "",
  comment: "",
};

function CommentForm({ courseId }) {
  const [form, setForm] = useState(initialForm);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("commentName") || "";
    const savedEmail = localStorage.getItem("commentEmail") || "";

    if (savedName || savedEmail) {
      setForm((currentForm) => ({
        ...currentForm,
        name: savedName,
        email: savedEmail,
      }));

      setRememberMe(true);
    }
  }, []);

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.comment.trim()) {
      nextErrors.comment = "Please enter your comment.";
    }

    return nextErrors;
  };

  const isFormValid = useMemo(() => {
    return (
      form.name.trim() !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
      form.comment.trim() !== ""
    );
  }, [form]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));

    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);
    setSuccessMessage("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitStatus("loading");

    try {
      const response = await fetch(`${API_URL}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          courseId,
          name: form.name.trim(),
          email: form.email.trim(),
          comment: form.comment.trim(),
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Unable to post comment. Error: ${response.status}`);
      }

      if (rememberMe) {
        localStorage.setItem("commentName", form.name.trim());
        localStorage.setItem("commentEmail", form.email.trim());
      } else {
        localStorage.removeItem("commentName");
        localStorage.removeItem("commentEmail");
      }

      setForm((currentForm) => ({
        name: rememberMe ? currentForm.name : "",
        email: rememberMe ? currentForm.email : "",
        comment: "",
      }));

      setErrors({});
      setSubmitStatus("succeeded");
      setSuccessMessage("Your comment has been posted successfully.");
    } catch (requestError) {
      setErrors({
        submit:
          requestError instanceof Error
            ? requestError.message
            : "Unable to post your comment.",
      });

      setSubmitStatus("failed");
    }
  };

  return (
    <section className="comment-form-section">
      <div className="course-extra-heading">
        <span>Discussion</span>
        <h2>Leave a Comment</h2>
        <p>Your email address will not be displayed publicly.</p>
      </div>

      <form className="comment-form" onSubmit={handleSubmit} noValidate>
        <div className="comment-form-row">
          <div className="comment-field">
            <label htmlFor="comment-name">Name</label>

            <input
              id="comment-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <small className="comment-error-message">{errors.name}</small>
            )}
          </div>

          <div className="comment-field">
            <label htmlFor="comment-email">Email</label>

            <input
              id="comment-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
              <small className="comment-error-message">{errors.email}</small>
            )}
          </div>
        </div>

        <div className="comment-field">
          <label htmlFor="comment-content">Comment</label>

          <textarea
            id="comment-content"
            name="comment"
            value={form.comment}
            onChange={handleChange}
            placeholder="Write your comment..."
            rows="6"
          />

          {errors.comment && (
            <small className="comment-error-message">{errors.comment}</small>
          )}
        </div>

        <label className="remember-comment-user">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />

          <span>Save my name and email for the next comment.</span>
        </label>

        {errors.submit && (
          <p className="comment-submit-error">{errors.submit}</p>
        )}

        {successMessage && (
          <p className="comment-submit-success">{successMessage}</p>
        )}

        <button
          type="submit"
          className="comment-submit-button"
          disabled={!isFormValid || submitStatus === "loading"}
        >
          {submitStatus === "loading" ? "Posting..." : "Post Comment"}
        </button>
      </form>
    </section>
  );
}

export default CommentForm;