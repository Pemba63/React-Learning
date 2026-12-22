import React from "react";
import "./Login.css";

function Login() {
  return (
    <div className="login-container">

      <form className="login-form">

        <input
          type="text"
          placeholder="Email address or phone number"
          required
        />

        <input
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit" className="login-btn">
          Log In
        </button>

        <a href="#" className="forgot-password">
          Forgotten password?
        </a>

        <hr />

        <button type="button" className="create-btn">
          Create new account
        </button>

      </form>

      <p className="create-page">
        <b>Create a Page</b> for a celebrity, brand or business.
      </p>

    </div>
  );
}

export default Login;