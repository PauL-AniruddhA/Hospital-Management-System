
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

import "../../styles/Auth/login-page.css";

import api from "../../api/axiosConfig";
import { setToken } from "../../utils/tokenUtils";
import { setRole } from "../../utils/roleUtils";


function LoginPage() {

  // =====================================
  // STATES
  // =====================================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // const navigate = useNavigate();
  const { completeAuthentication } = useOutletContext();
  
  const MOCK_AUTH = true;

  const MOCK_ACCOUNTS = {
    "admin@amshospital.in": {
      role: "ADMIN",
      token: "mock-admin-token",
    },

    "doctor@amshospital.in": {
      role: "DOCTOR",
      token: "mock-doctor-token",
    },

    "patient@amshospital.in": {
      role: "PATIENT",
      token: "mock-patient-token",
    },
  };
  // =====================================
  // DEMO ACCOUNT SELECTION
  // =====================================

  const handleDemoAccount = (account) => {
    setEmail(account.email);
    setPassword("");
    setError("");
  };


  // =====================================
  // LOGIN HANDLER
  // =====================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      let token;
      let role;

      // =====================================
      // MOCK AUTHENTICATION
      // =====================================

      if (MOCK_AUTH) {

        // Simulate backend response delay
        await new Promise((resolve) =>
          setTimeout(resolve, 800)
        );

        const account = MOCK_ACCOUNTS[email.toLowerCase().trim()];

        if (!account) {
          throw new Error("Demo account not found.");
        }

        token = account.token;
        role = account.role;

      }

      // =====================================
      // REAL BACKEND AUTHENTICATION
      // =====================================

      else {

        const response = await api.post("/auth/login", {
          email,
          password,
        });

        token = response.data.token;
        role = response.data.role;

      }

      // =====================================
      // VALIDATE RESPONSE
      // =====================================

      if (!token || !role) {
        throw new Error("Invalid authentication response.");
      }

      // Store authentication details
      setToken(token);
      setRole(role);

      // Trigger AuthLayout experience
      completeAuthentication(role);

    } catch (error) {

      console.error("Login Error:", error);

      setError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Unable to sign in."
      );

    } finally {
      setLoading(false);
    }
  };


  // =====================================
  // UI
  // =====================================

  return (

    <div className="patient-login-card">

      {/* =================================
          HOSPITAL BRANDING
      ================================= */}

      <div className="patient-card-decoration" />

      {/* <div className="patient-card-brand">

        <div className="patient-card-logo">

          <svg viewBox="0 0 100 110" fill="none">

            <path
              d="M50 4 L91 19 V49 C91 75 73 94 50 105 C27 94 9 75 9 49 V19 Z"
              fill="#0879C5"
              stroke="#27B9EB"
              strokeWidth="3"
            />

            <path
              d="M43 28 H57 V40 H70 V54 H57 V67 H43 V54 H30 V40 H43 Z"
              fill="white"
            />

            <path
              d="M31 48 H42 L47 42 L53 55 L59 45 H69"
              stroke="#087BB8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

          </svg>

        </div>

        <h2>
          <span>AMS</span> Hospital
        </h2>

        <p>Care • Compassion • Excellence</p>


      </div> */}
      <div className="patient-card-brand-line" />


      {/* =================================
          WELCOME SECTION
      ================================= */}

      <div className="patient-card-welcome">

        <h1>
          Welcome <span>Back</span>
        </h1>

        {/* <p>Sign in to your Patient Portal</p> */}

      </div>


      {/* =================================
          LOGIN FORM
      ================================= */}

      <form
        className="patient-card-form"
        onSubmit={handleLogin}
      >

        {/* EMAIL */}

        <div className="patient-input-wrapper">

          <Mail />

          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

        </div>


        {/* PASSWORD */}

        <div className="patient-input-wrapper">

          <LockKeyhole />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="patient-password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>

        </div>


        {/* REMEMBER ME */}

        <div className="patient-login-options">

          <label>

            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />

            <span>Remember me</span>

          </label>

          <Link to="/forgot-password">
            Forgot password?
          </Link>

        </div>


        {/* ERROR MESSAGE */}

        {error && (

          <div
            className="patient-login-error"
            role="alert"
          >
            {error}
          </div>

        )}


        {/* SIGN IN BUTTON */}

        <button
          type="submit"
          className="patient-login-submit"
          disabled={loading}
        >

          <LogIn />

          <span>
            {loading ? "Signing in..." : "Sign In"}
          </span>

        </button>


        {/* DIVIDER */}

        <div className="patient-login-divider">

          <span />

          <b>or</b>

          <span />

        </div>


        {/* GOOGLE LOGIN */}

        <button
          type="button"
          className="patient-google-login"
          disabled
        >

          <svg viewBox="0 0 48 48">

            <path
              fill="#FFC107"
              d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4.1 6v5h6.6c3.9-3.6 6.1-8.8 6.1-14.7Z"
            />

            <path
              fill="#34A853"
              d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.2C9.2 39.5 16 44 24 44Z"
            />

            <path
              fill="#4285F4"
              d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8l6.8-5.2Z"
            />

            <path
              fill="#EA4335"
              d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6.1 29.5 4 24 4 16 4 9.2 8.5 5.8 15.1l6.8 5.2c1.6-4.9 6.1-8.2 11.4-8.2Z"
            />

          </svg>

          <span>Continue with Google</span>

        </button>


        {/* SIGNUP NAVIGATION */}

        {/* <div className="patient-card-signup">

          <span>New to AMS Hospital?</span>

          <Link to="/register">
            Create an account
          </Link>

        </div> */}

      </form>

    </div>

  );

}

export default LoginPage;


// this line "onChange={(e)=>setEmail(e.target.value)}" means - Updates state whenever user types.

// architecture flow

// User types email/password
//         ↓
// useState stores values
//         ↓
// Click Login
//         ↓
// handleLogin() runs
//         ↓
// preventDefault() stops refresh
//         ↓
// Axios POST request sent
//         ↓
// Spring Boot backend receives request
//         ↓
// Backend validates user
//         ↓
// JWT token returned
//         ↓
// Frontend receives response