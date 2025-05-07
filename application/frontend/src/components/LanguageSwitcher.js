import React from "react";
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const handleChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <select
      className="form-select form-select-sm ms-3"
      style={{ width: "auto" }}
      onChange={handleChange}
      value={i18n.language}
    >
      <option value="en-US">🇺🇸 English (US)</option>
      <option value="en-GB">🇬🇧 English (UK)</option>
      <option value="en-AU">🇦🇺 English (AUS)</option>
      <option value="es-MX">🇲🇽 Español (MEX)</option>
      <option value="es-ES">🇪🇸 Español (ES)</option>
    </select>
  );
}

export default LanguageSwitcher;
