import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUpPage() {
  const navigate = useNavigate();

  const [registering, setRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegistering(true);
    setError(null);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    } = data;

    if (password !== confirmPassword) {
      setRegistering(false);
      setError("Passwords do not match");
      return;
    }

    // if (password.length < 8)
    // {
    //   setRegistering(false); 
    //   setError("Passwords must be 8 characters long with one capital and one special character");
    //   return;
    // }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType?.includes("application/json")) {
        const text = await response.text();
        throw new Error(text || "Invalid server response");
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Registration failed");
      }

      localStorage.setItem("lastSignIn", new Date().toISOString());
      window.dispatchEvent(new Event("storage"));

      setRegistered(true);
      setTimeout(() => navigate("/lists/demo"), 1200);
    } catch (error) {
      console.error("Registration error:", error);
      if (error.message.includes("<!DOCTYPE html>")) {
        setError("Server error - please try again later");
      } else {
        setError(error.message || "Registration failed. Please try again.");
      }
    } finally {
      setRegistering(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="w-100" style={{ maxWidth: "500px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold">GroceryGenie 🛒</h2>
          <h4 className="mb-3">Create Your Account</h4>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {registered ? (
          <div className="alert alert-success" role="alert">
            Registration successful! Redirecting...
          </div>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="mb-3 d-flex gap-2">
              <input
                name="firstName"
                className="form-control"
                placeholder="First Name"
                required
              />
              <input
                name="lastName"
                className="form-control"
                placeholder="Last Name"
                required
              />
            </div>
            <div className="mb-3">
              <input
                name="email"
                type="email"
                className="form-control"
                placeholder="Email"
                required
              />
            </div>
            <div className="mb-3">
              <input
                name="password"
                type="password"
                className="form-control"
                placeholder="Password"
                required
              />
            </div>
            <div className="mb-3">
              <input
                name="confirmPassword"
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={registering}
            >
              {registering ? "Registering..." : "Register Account"}
            </button>
          </form>
        )}
        <div className="text-center mt-3">
          <p>
            Already have an account?{" "}
            <a href="/login" className="text-decoration-none">
              Sign in here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
