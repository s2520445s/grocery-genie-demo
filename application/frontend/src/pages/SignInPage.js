import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function SignInPage() {
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState(null);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setSigningIn(true);
    setError(null);

    const formData = new FormData(e.target);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    try {
      const response = await fetch("https://grocgenie.duckdns.org/api/signin", {
	      method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Sign-in failed");
      }

      // localStorage.setItem("lastSignIn", Date.now().toString());
      // window.dispatchEvent(new Event("storage"));
      const result = await response.json();
      localStorage.setItem("jwtToken", result.token);
      localStorage.setItem("userId", result.user.userid);
      navigate("/dashboard");
      window.location.reload();

    } catch (error) {
      console.error("Sign-in error:", error);
      setError(error.message || "Sign-in failed");
    } finally {
      setSigningIn(false);
    }
  };

  return (
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="w-100" style={{ maxWidth: '400px' }}>
          <div className="text-center mb-4">
            <h2 className="fw-bold">GroceryGenie 🛒</h2>
            <p className="fs-5">Sign In to Your Account</p>
          </div>

          {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
          )}

          <form onSubmit={handleSignIn}>
            <div className="mb-3">
              <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="form-control"
                  required
              />
            </div>

            <div className="mb-3">
              <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="form-control"
                  required
              />
            </div>

            <button
                type="submit"
                className="btn btn-success w-100"
                disabled={signingIn}
            >
              {signingIn ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="text-center mt-3">
            <p>
              Don’t have an account?{' '}
              <Link to="/signup" className="text-decoration-none text-primary">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
  );
}
