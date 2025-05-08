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
      // 1. Register the user
      const response = await fetch("http://127.0.0.1:8000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.detail || "Registration failed");
      }

      const result = await response.json();
      const userId = result.user_id;
      const token = result.token;

      // Save token and user ID
      localStorage.setItem("jwtToken", token);
      localStorage.setItem("userId", userId);

      // 2. Transfer guest addresses to database
      const guestAddresses = JSON.parse(localStorage.getItem("guestAddresses") || "[]");
      for (const addr of guestAddresses) {
        try {
          const addressResponse = await fetch("http://127.0.0.1:8000/api/address", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              street: addr.address,
              city: addr.city,
              state: addr.state,
              zip_code: addr.zip,
              user_id: userId
            })
          });

          if (!addressResponse.ok) {
            console.error("Failed to transfer address:", addr);
            continue;
          }

          const addressResult = await addressResponse.json();
          const addressId = addressResult.address_id;

          // 3. Transfer stores for this address
          const storesMap = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
          if (storesMap[addr.zip]) {
            try {
              await fetch(`http://127.0.0.1:8000/api/PostUserStores?user_id=${userId}&address_id=${addressId}`, {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${token}`
                }
              });
            } catch (storeErr) {
              console.error("Failed to transfer stores for address:", addr.zip, storeErr);
            }
          }
        } catch (addrErr) {
          console.error("Failed to process address:", addr, addrErr);
        }
      }

      // Clear guest data from localStorage
      localStorage.removeItem("guestAddresses");
      localStorage.removeItem("guestStoresMap");

      setRegistered(true);
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (error) {
      console.error("Registration error:", error);
      setError(error.message || "Registration failed. Please try again.");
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


      <div id="myModal" className="modal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Terms and Conditions</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p><strong>Last Updated:</strong> 04/24/2025</p>
              <p>Welcome to <strong>GroceryGenie</strong>! By accessing or using any part of our website, mobile app, or related services (collectively, the "Service"), you agree to be bound by these Terms and Conditions ("Terms"). Please read them carefully. If you do not agree with any part of these Terms, you must not use GroceryGenie.</p>

              <p><strong>1. Acceptance of Terms</strong></p>
              <p>By creating an account or using GroceryGenie, you confirm that you are at least <strong>18 years of age</strong> or have received permission from a parent or legal guardian. You agree to share your location and use the Service only for lawful purposes and in accordance with these Terms. Any violation may result in suspension or termination of your account.</p>

              <p><strong>2. Description of Services</strong></p>
              <p>GroceryGenie offers users a variety of features designed to enhance the grocery shopping experience, including but not limited to:</p>
              <ul>
                <li><strong>Location-based reminders</strong> that alert you about your grocery items when you're near participating stores.</li>
                <li><strong>AI-powered parsing and optimization</strong> of grocery lists, including intelligent suggestions and item categorization.</li>
                <li><strong>List sharing functionality</strong> with family, friends, or household members.</li>
                <li>Other features and tools as listed on our official website.</li>
              </ul>

              <p><strong>3. User Responsibilities</strong></p>
              <ul>
                <li>You agree to provide <strong>truthful and accurate information</strong> when registering and using the Service.</li>
                <li>You are solely responsible for maintaining the <strong>confidentiality of your login credentials</strong> and all activities associated with your account.</li>
                <li>You agree <strong>not to misuse or abuse the platform</strong> in any form—including but not limited to spam, harassment, or fraudulent activities.</li>
                <li>Location data is collected <strong>strictly for reminder functionality</strong>. You may disable this feature in your app settings at any time.</li>
              </ul>

              <p><strong>4. Privacy & Data Use</strong></p>
              <p>We take your privacy seriously. Please review our <strong>Privacy Policy</strong> to understand how we collect, use, and safeguard your information. This includes but is not limited to:</p>
              <ul>
                <li><strong>Location data</strong> used for sending store proximity-based reminders.</li>
                <li><strong>Grocery list data</strong> used to provide AI-powered suggestions and sharing capabilities.</li>
                <li><strong>Personal account details</strong> stored securely to personalize your experience.</li>
              </ul>
              <p>By using the Service, you consent to the data practices described in our Privacy Policy.</p>

              <p><strong>5. AI-Generated Suggestions & List Sharing</strong></p>
              <ul>
                <li>AI-powered recommendations are provided for <strong>convenience only</strong> and are not guaranteed to be accurate, up-to-date, or complete.</li>
                <li>Shared lists are created by users. GroceryGenie is <strong>not responsible for any third-party content</strong> you receive or view through shared lists.</li>
                <li>You retain ownership of your grocery lists but grant GroceryGenie a <strong>non-exclusive, royalty-free license</strong> to store, process, and display them within the app.</li>
              </ul>

              <p><strong>6. Prohibited Conduct</strong></p>
              <p>You agree that you will not:</p>
              <ul>
                <li>Use GroceryGenie for any <strong>illegal, unethical, or unauthorized purposes</strong>.</li>
                <li>Submit or share content that is <strong>harmful, misleading, abusive, or offensive</strong>.</li>
                <li>Attempt to <strong>reverse-engineer, interfere with, or exploit vulnerabilities</strong> within the Service.</li>
              </ul>

              <p><strong>7. Modifications & Termination</strong></p>
              <ul>
                <li>We reserve the right to <strong>update or modify these Terms</strong> at any time. Continued use of the Service after changes are made constitutes your acceptance of the new Terms.</li>
                <li>We may, at our sole discretion, <strong>suspend or terminate your account</strong> for any violation of these Terms or misuse of the Service.</li>
              </ul>

              <p><strong>8. Disclaimers & Limitation of Liability</strong></p>
              <p>GroceryGenie is provided on an <strong>"as is" and "as available"</strong> basis. While we strive to offer a helpful and reliable experience, we do not guarantee:</p>
              <ul>
                <li>That AI-generated suggestions will always be correct or relevant.</li>
                <li>That reminders will always trigger accurately due to factors such as <strong>device limitations or GPS errors</strong>.</li>
                <li>That store inventories or item availability will match AI suggestions or user input.</li>
              </ul>
              <p>To the maximum extent permitted by law, GroceryGenie will not be held liable for any direct, indirect, incidental, or consequential damages arising from your use of the Service.</p>

              <p><strong>9. Governing Law</strong></p>
              <p>These Terms shall be governed by and construed in accordance with the laws of <strong> California </strong>. Any disputes arising from or relating to the Terms or use of the Service shall be resolved exclusively in the courts or through arbitration located in <strong>San Francisco, California</strong>.</p>

              <p><strong>10. Contact Us</strong></p>
              <p>If you have any questions or concerns about these Terms or the GroceryGenie Service, please contact us:</p>
              <p><strong>Email:</strong> <a href="mailto:support@grocerygenie.com">support@grocerygenie.com</a></p>
            </div>
            <div className="modal-footer">
              <button type="submit" className="btn btn-success" data-bs-dismiss="modal">Close</button>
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
