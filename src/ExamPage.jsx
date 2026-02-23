import React, { useState, useRef, useEffect } from "react";
import Timer from "./Timer";

function ExamPage() {

  const [answer, setAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeUp, setTimeUp] = useState(false);

  const inputRef = useRef(null);

  // Auto focus when page loads
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleSubmit = () => {

    if (isSubmitted) return; // Extra protection

    setIsSubmitted(true);

    // Simulate API call
    setTimeout(() => {
      alert("Exam submitted successfully!");
      console.log("Final Answer:", answer);
    }, 1000);
  };

  // Auto-submit when timer ends
  useEffect(() => {
    if (timeUp && !isSubmitted) {
      handleSubmit();
    }
  }, [timeUp]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Online Examination Portal</h2>

      <Timer duration={30} onTimeUp={() => setTimeUp(true)} />

      <br />

      <textarea
        ref={inputRef}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
        rows="5"
        cols="50"
        disabled={isSubmitted}
      />

      <br /><br />

      <button
        onClick={handleSubmit}
        disabled={isSubmitted}
      >
        {isSubmitted ? "Submitted" : "Submit"}
      </button>

      {timeUp && <p style={{ color: "red" }}>Time is up!</p>}
    </div>
  );
}

export default ExamPage;