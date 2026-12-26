
import { useState } from "react";
import "./customprogressbar.css";

function ProgressBar() {
  const [progressPercent, setProgressPercent] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  function handleProgressPercentage(event) {
    const value = Number(event.target.value);

    if (value > 100 || value < 0) {
      setErrorMsg("Please enter a value between 0 and 100");
      return;
    }

    setErrorMsg("");
    setProgressPercent(value);
  }

  return (
    <div className="progress-bar-container">
      <h1>Custom Progress Bar</h1>

      <div className="progress-bar">
        <div className="wrapper">
          <div
            style={{ width: `${progressPercent}%` }}
            className="inner-wrapper"
          >
            {progressPercent}%
          </div>
        </div>
      </div>

      <div className="input-container">
        <label>Input Percentage:</label>

        <input
          onChange={handleProgressPercentage}
          type="number"
          min="0"
          max="100"
          value={progressPercent}
        />

        {errorMsg && <p className="error">{errorMsg}</p>}
      </div>
    </div>
  );
}

export default ProgressBar;
