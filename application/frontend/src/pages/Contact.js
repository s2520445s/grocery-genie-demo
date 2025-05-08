import React, { useState } from "react";
import { useTranslation } from 'react-i18next';

const ContactPage = () => {
    const [showToast, setShowToast] = useState(false);
    const {t} = useTranslation();

    const handleSubmit = (e) => {
      e.preventDefault();
  
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        window.location.reload();
      }, 3000);
    };


  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#fafbfc"
    }}>
    {showToast && (
    <div style={{
        position: "absolute",
        top: "2rem",
        background: "#d1e7dd",
        color: "#0f5132",
        padding: "0.75rem 1.5rem",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        transition: "opacity 0.5s ease-in-out",
        fontWeight: 500,
        zIndex: 1000
    }}>
        {t('ContactPage.messageSent')}
    </div>
    )}
      <div style={{
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(60,60,60,0.08)",
        padding: "2.5rem 2rem",
        maxWidth: "350px",
        width: "100%",
        textAlign: "center"
      }}>
        <h1 style={{
          fontWeight: 700,
          fontSize: "2rem",
          marginBottom: "1.2rem",
          color: "#3b3b3b"
        }}>{t('ContactPage.title')}</h1>
        <p style={{ color: "#6d6d6d", marginBottom: "2rem" }}>
          {t('ContactPage.description')}
        </p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            type="email"
            placeholder={t('ContactPage.email')}
            required
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "6px",
              border: "1px solid #e0e0e0",
              fontSize: "1rem"
            }}
          />
          <textarea
            placeholder={t('ContactPage.message')}
            rows={4}
            required
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "6px",
              border: "1px solid #e0e0e0",
              fontSize: "1rem",
              resize: "vertical"
            }}
          />
          <button 
            type="submit"
            style={{
              background: "#5cb85c",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.75rem 1rem",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
              transition: "background 0.2s"
            }}
          >
            {t('ContactPage.send')}
          </button>
        </form>
      </div>
      <div style={{ marginTop: "2.5rem", color: "#b0b0b0", fontSize: "0.95rem" }}>
        &copy; {new Date().getFullYear()} Grocery Genie
      </div>
    </div>
  );
};

export default ContactPage;