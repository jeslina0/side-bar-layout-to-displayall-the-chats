// src/components/AssistantSelect/AssistantSelect.jsx
import React from "react";

function AssistantSelect({ assistant, onChange }) {
  return (
    <div className="assistant-select">
      <label htmlFor="assistant">Select Assistant:</label>
      <select
        id="assistant"
        value={assistant}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="Gemini 2.0 Flash">Gemini 2.0 Flash</option>
        <option value="ChatGPT">ChatGPT</option>
        <option value="Claude">Claude</option>
        <option value="Mistral">Mistral</option>
      </select>
    </div>
  );
}

export default AssistantSelect;
