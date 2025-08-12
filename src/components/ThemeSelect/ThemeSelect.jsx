// src/components/ThemeSelect/ThemeSelect.jsx
import React from "react";

function ThemeSelect({ theme, onChange }) {
  return (
    <div className="theme-select">
      <label htmlFor="theme">Select Theme:</label>
      <select
        id="theme"
        value={theme}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="System">System</option>
        <option value="Light">Light</option>
        <option value="Dark">Dark</option>
      </select>
    </div>
  );
}

export default ThemeSelect;
