function LoginPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="login-page">
      <div className="login-box">
        <span className="eyebrow">Account</span>
        <h1>Login</h1>
        <p>Sign in to access your learning dashboard.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="primary-button">
            Login
          </button>
        </form>
      </div>
    </section>
  );
}

export default LoginPage;