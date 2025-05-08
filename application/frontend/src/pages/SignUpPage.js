import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';

export default function SignUpPage() {
  const navigate = useNavigate();
  const {t} = useTranslation();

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
      setError(t('SignUpPage.passwordMatch'));
      return;
    }

    const specialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
    if (password.length < 8)
    {
      setRegistering(false); 
      setError(t('SignUpPage.passwordCondition1'));
      return;
    }
    else if (password.search(/[a-z]/) === -1)
    {
      setRegistering(false); 
      setError(t('SignUpPage.passwordCondition2'));
      return;
    }
    else if (password.search(/[A-Z]/) === -1)
    {
      setRegistering(false); 
      setError(t('SignUpPage.passwordCondition3'));
      return;
    }
    else if (specialChars.test(password) === false)
    {
      setRegistering(false); 
      setError(t('SignUpPage.passwordCondition4'));
      return;
    }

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

      localStorage.setItem("jwtToken", response.token);
      if(response.token)
      {
        console.log("SIGNED IN XD!");
        navigate("/dashboard")
      }


      setRegistered(true);
      setTimeout(() => navigate("/dashboard"), 1200);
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
    <>
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="w-100" style={{ maxWidth: "500px" }}>
          <div className="text-center mb-4">
            <h2 className="fw-bold">{t('SignUpPage.title')}</h2>
            <h4 className="mb-3">{t('SignUpPage.description')}</h4>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {registered ? (
            <div className="alert alert-success" role="alert">
              {t('SignUpPage.registrationSuccess')}
            </div>
          ) : (
            <form onSubmit={handleRegister}>
              <div className="mb-3 d-flex gap-2">
                <input
                  name="firstName"
                  className="form-control"
                  placeholder={t('SignUpPage.firstName')}
                  required
                />
                <input
                  name="lastName"
                  className="form-control"
                  placeholder={t('SignUpPage.lastName')}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder={t('SignUpPage.email')}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="password"
                  type="password"
                  className="form-control"
                  placeholder={t('SignUpPage.password')}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="confirmPassword"
                  type="password"
                  className="form-control"
                  placeholder={t('SignUpPage.confirmPassword')}
                  required
                />
              </div>
              <div className="mb-3">
                <p className="text-danger small mt-1 mb-0 opacity-70">
                  {t('SignUpPage.passwordCondition1')}
                </p>
              </div>
              <div className="mb-3">
                <input
                  name="terms&conditions"
                  type="checkbox"
                  required
                />
                <label className="mx-2">{t('SignUpPage.termsBox')}<a data-bs-toggle="modal" 
                 data-bs-target="#myModal" href="/">{t('SignUpPage.terms')}</a></label>
              </div>
              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={registering}
              >
                {registering ? t('SignUpPage.registering') : t('SignUpPage.registerButton')}
              </button>
            </form>
          )}
          <div className="text-center mt-3">
            <p>
              {t('SignUpPage.alreadyAccount')}{" "}
              <a href="/login" className="text-decoration-none">
                {t('SignUpPage.prompt')}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div id="myModal" class="modal" tabindex="-1">
        <div class="modal-dialog modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{t('Terms.title')}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">

            <p><strong>{t('Terms.lastUpdated')}</strong> {t('Terms.date')}</p>
            <p>{t('Terms.Line1')}<strong>{t('Terms.Bold1')}</strong>{t('Terms.Line2')}</p>

            <p><strong>{t('Section1.title')}</strong></p>
            <p>{t('Section1.Part1')}<strong>{t('Section1.BoldAge')}</strong>{t('Section1.Part2')}</p>

            <p><strong>{t('Section2.title')}</strong></p>
            <p>{t('Section2.Intro')}</p>
            <ul>
              <li><strong>{t('Section2.Bold1')}</strong>{t('Section2.Text1')}</li>
              <li><strong>{t('Section2.Bold2')}</strong>{t('Section2.Text2')}</li>
              <li><strong>{t('Section2.Bold3')}</strong>{t('Section2.Text3')}</li>
              <li>{t('Section2.Text4')}</li>
            </ul>

            <p><strong>{t('Section3.title')}</strong></p>
            <ul>
              <li>{t('Section3.Text1')}<strong>{t('Section3.Bold1')}</strong>{t('Section3.Text2')}</li>
              <li>{t('Section3.Text3')}<strong>{t('Section3.Bold2')}</strong>{t('Section3.Text4')}</li>
              <li>{t('Section3.Text5')}<strong>{t('Section3.Bold3')}</strong>{t('Section3.Text6')}</li>
              <li>{t('Section3.Text7')}<strong>{t('Section3.Bold4')}</strong>{t('Section3.Text8')}</li>
            </ul>

            <p><strong>{t('Section4.title')}</strong></p>
            <p>{t('Section4.Intro')}<strong>{t('Section4.Bold1')}</strong>{t('Section4.Post')}</p>
            <ul>
              <li><strong>{t('Section4.Bold2')}</strong>{t('Section4.Text1')}</li>
              <li><strong>{t('Section4.Bold3')}</strong>{t('Section4.Text2')}</li>
              <li><strong>{t('Section4.Bold4')}</strong>{t('Section4.Text3')}</li>
            </ul>
            <p>{t('Section4.Text4')}</p>

            <p><strong>{t('Section5.title')}</strong></p>
            <ul>
              <li>{t('Section5.Text1')}<strong>{t('Section5.Bold1')}</strong>{t('Section5.Text2')}</li>
              <li>{t('Section5.Text3')}<strong>{t('Section5.Bold2')}</strong>{t('Section5.Text4')}</li>
              <li>{t('Section5.Text5')}<strong>{t('Section5.Bold3')}</strong>{t('Section5.Text6')}</li>
            </ul>

            <p><strong>{t('Section6.title')}</strong></p>
            <p>{t('Section6.Intro')}</p>
            <ul>
              <li>{t('Section6.Text1')}<strong>{t('Section6.Bold1')}</strong>{t('Section6.Text2')}</li>
              <li>{t('Section6.Text3')}<strong>{t('Section6.Bold2')}</strong>{t('Section6.Text4')}</li>
              <li>{t('Section6.Text5')}<strong>{t('Section6.Bold3')}</strong>{t('Section6.Text6')}</li>
            </ul>

            <p><strong>{t('Section7.title')}</strong></p>
            <ul>
              <li>{t('Section7.Text1')}<strong>{t('Section7.Bold1')}</strong>{t('Section7.Text2')}</li>
              <li>{t('Section7.Text3')}<strong>{t('Section7.Bold2')}</strong>{t('Section7.Text4')}</li>
            </ul>

            <p><strong>{t('Section8.title')}</strong></p>
            <p>{t('Section8.Intro')}<strong>{t('Section8.Bold')}</strong>{t('Section8.Post')}</p>
            <ul>
              <li>{t('Section8.Text1')}</li>
              <li>{t('Section8.Text2')}<strong>{t('Section8.Bold2')}</strong>.</li>
              <li>{t('Section8.Text3')}</li>
            </ul>
            <p>{t('Section8.Footer')}</p>

            <p><strong>{t('Section9.title')}</strong></p>
            <p>{t('Section9.Text')}<strong>{t('Section9.Bold')}</strong>{t('Section9.Post')}<strong>{t('Section9.Bold2')}</strong>.</p>

            <p><strong>{t('Section10.title')}</strong></p>
            <p>{t('Section10.Text')}</p>
            <p><strong>{t('Section10.EmailLabel')}</strong> <a href="mailto:support@grocerygenie.com">{t('Section10.Email')}</a></p>

            </div>
            <div class="modal-footer">
              <button type="submit" class="btn btn-success" data-bs-dismiss="modal">{t('Terms.closeButton')}</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
