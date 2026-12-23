
import React, { useState, useEffect } from "react";

import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  UserPlus,
  Check,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import api from "../../api/axiosConfig";
import "../../styles/Auth/register-page.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export default function RegistrationPage() {
  const [formData, setFormData] = useState(initialForm);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [emailAvailability, setEmailAvailability] = useState("idle");
  const [phoneAvailability, setPhoneAvailability] = useState("idle");

  const [emailAvailabilityMessage, setEmailAvailabilityMessage] =
    useState("");

  const [phoneAvailabilityMessage, setPhoneAvailabilityMessage] =
    useState("");

  // =====================================
  // VALIDATION
  // =====================================

  const validName =
    /^[A-Za-z][A-Za-z\s.'-]{1,99}$/.test(formData.name.trim());

  const validEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());

  const validPhone = /^\d{10}$/.test(formData.phone);

  const validPassword =
    formData.password.length >= 8 &&
    /[A-Z]/.test(formData.password) &&
    /[a-z]/.test(formData.password) &&
    /\d/.test(formData.password);

  const passwordsMatch =
    validPassword &&
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  const canRegister =
    validName &&
    validEmail &&
    validPhone &&
    emailAvailability === "available" &&
    phoneAvailability === "available" &&
    passwordsMatch;

  // =====================================
  // AVAILABILITY INDICATOR HELPER
  // =====================================

  const isEmailWarning = ["taken", "error"].includes(emailAvailability);
  const isPhoneWarning = ["taken", "error"].includes(phoneAvailability);

  // =====================================
  // EMAIL AVAILABILITY CHECK
  // =====================================

  useEffect(() => {
    if (!validEmail) {
      setEmailAvailability("idle");
      setEmailAvailabilityMessage("");
      return;
    }

    const controller = new AbortController();

    setEmailAvailability("checking");
    setEmailAvailabilityMessage("");

    const timer = setTimeout(async () => {
      try {
        const response = await api.post(
          "/auth/check-availability",
          {
            email: formData.email.trim(),
          },
          {
            signal: controller.signal,
          }
        );

        if (controller.signal.aborted) return;

        if (response.data.emailAvailable) {
          setEmailAvailability("available");
          setEmailAvailabilityMessage(
            "Email address is available."
          );
        } else {
          setEmailAvailability("taken");
          setEmailAvailabilityMessage(
            "This email address is already registered."
          );
        }

      } catch (err) {
        if (controller.signal.aborted) return;

        setEmailAvailability("error");
        setEmailAvailabilityMessage(
          "Unable to check email availability."
        );
      }
    }, 600);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [formData.email, validEmail]);

  // =====================================
  // PHONE AVAILABILITY CHECK
  // =====================================

  useEffect(() => {
    if (!validPhone) {
      setPhoneAvailability("idle");
      setPhoneAvailabilityMessage("");
      return;
    }

    const controller = new AbortController();

    setPhoneAvailability("checking");
    setPhoneAvailabilityMessage("");

    const timer = setTimeout(async () => {
      try {
        const response = await api.post(
          "/auth/check-availability",
          {
            phone: formData.phone,
          },
          {
            signal: controller.signal,
          }
        );

        if (controller.signal.aborted) return;

        if (response.data.phoneAvailable) {
          setPhoneAvailability("available");
          setPhoneAvailabilityMessage(
            "Phone number is available."
          );
        } else {
          setPhoneAvailability("taken");
          setPhoneAvailabilityMessage(
            "This phone number is already registered."
          );
        }

      } catch (err) {
        if (controller.signal.aborted) return;

        setPhoneAvailability("error");
        setPhoneAvailabilityMessage(
          "Unable to check phone availability."
        );
      }
    }, 600);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [formData.phone, validPhone]);

  // =====================================
  // INPUT HANDLER
  // =====================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");

    if (name === "email") {
      setEmailAvailability("idle");
      setEmailAvailabilityMessage("");
    }

    if (name === "phone") {
      setPhoneAvailability("idle");
      setPhoneAvailabilityMessage("");
    }
  };

  // =====================================
  // REGISTRATION
  // =====================================

  const handleRegistration = async (e) => {
    e.preventDefault();

    if (!canRegister) {
      setError("Please complete all required fields correctly.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await api.post("/auth/signup", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
        password: formData.password,
      });

      setSuccess("Your account has been created successfully!");

      setFormData(initialForm);

      setEmailAvailability("idle");
      setPhoneAvailability("idle");

      setEmailAvailabilityMessage("");
      setPhoneAvailabilityMessage("");

      setShowPassword(false);
      setShowConfirmPassword(false);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // UI
  // =====================================

  return (
    <section className="register-page-card">

      <div className="register-page-decoration" />
      <div className="register-page-accent" />

      <header className="register-page-heading">
        <h1>
          Create <span>Account</span>
        </h1>
      </header>

      <form
        className="register-page-form"
        onSubmit={handleRegistration}
      >

        {/* NAME */}

        <div className="register-verification-row">

          <div
            className={`register-page-input register-main-input ${validName ? "is-success" : ""
              }`}
          >
            <UserRound />

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div
            className={`register-tick-box ${validName ? "is-verified" : ""
              }`}
          >
            {validName && <CircleCheck />}
          </div>

        </div>

        {/* EMAIL */}

        <div className="register-verification-row">

          <div
            className={`register-page-input register-contact-input ${emailAvailability === "available"
              ? "is-success"
              : emailAvailability === "taken"
                ? "is-taken"
                : ""
              }`}
          >
            <Mail />

            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div
            className={`register-tick-box ${emailAvailability === "available"
              ? "is-verified"
              : isEmailWarning
                ? "is-warning"
                : ""
              }`}
            data-tooltip={
              isEmailWarning
                ? emailAvailabilityMessage
                : ""
            }
            tabIndex={isEmailWarning ? 0 : -1}
            aria-label={
              isEmailWarning
                ? emailAvailabilityMessage
                : emailAvailability === "available"
                  ? "Email address is available"
                  : ""
            }
          >
            {emailAvailability === "available" && <Check />}

            {isEmailWarning && <CircleAlert />}
          </div>

        </div>

        {/* PHONE */}

        <div className="register-verification-row">

          <div className={`register-page-input register-contact-input ${phoneAvailability === "available" ? "is-success" : phoneAvailability === "taken" ? "is-taken" : ""}`}>
            <Phone />

            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={formData.phone}
              onChange={(e) =>
                handleChange({
                  target: {
                    name: "phone",
                    value: e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10),
                  },
                })
              }
              autoComplete="tel"
              maxLength={10}
              required
            />

          </div>

          <div
            className={`register-tick-box ${phoneAvailability === "available"
              ? "is-verified"
              : isPhoneWarning
                ? "is-warning"
                : ""
              }`}
            data-tooltip={
              isPhoneWarning
                ? phoneAvailabilityMessage
                : ""
            }
            tabIndex={isPhoneWarning ? 0 : -1}
            aria-label={
              isPhoneWarning
                ? phoneAvailabilityMessage
                : phoneAvailability === "available"
                  ? "Phone number is available"
                  : ""
            }
          >
            {phoneAvailability === "available" && <Check />}

            {isPhoneWarning && <CircleAlert />}
          </div>

        </div>

        {/* PASSWORD GROUP */}

        <div className="register-password-verification">

          <div className="register-password-fields">

            {/* PASSWORD */}

            <div className={`register-page-input ${validPassword ? "is-success" : ""}`}>
              <LockKeyhole />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>

            {/* CONFIRM PASSWORD */}

            <div className={`register-page-input ${passwordsMatch ? "is-success" : ""}`}>
              <LockKeyhole />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>

          </div>

          {/* CONNECTOR */}

          <div className="register-password-connector">
            <span className={validPassword ? "is-active" : ""} />
            <span className={passwordsMatch ? "is-active" : ""} />
          </div>

          {/* FINAL TICK */}

          <div className={`register-tick-box register-password-tick ${passwordsMatch ? "is-verified" : ""}`}>
            {passwordsMatch && <CircleCheck />}
          </div>

        </div>

        <div className="register-password-hint">
          Password must contain at least 8 characters,
          uppercase, lowercase and a number.
        </div>

        {/* REGISTRATION FEEDBACK */}

        {error && (
          <div
            className="register-page-message register-page-error"
            role="alert"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            className="register-page-message register-page-success"
            role="status"
          >
            {success}
          </div>
        )}

        {/* SUBMIT */}

        <button
          type="submit"
          className="register-page-submit"
          disabled={loading || !canRegister}
        >
          <UserPlus />

          <span>
            {loading
              ? "Creating account..."
              : "Create Account"
            }
          </span>
        </button>

      </form>

    </section>
  );
}
