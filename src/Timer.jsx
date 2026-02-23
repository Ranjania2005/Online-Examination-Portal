import React, { useState, useEffect } from "react";

function Timer({ duration, onTimeUp }) {

  const [seconds, setSeconds] = useState(duration);

  useEffect(() => {
    if (seconds <= 0) {
      onTimeUp();
      return;
    }

    const interval = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [seconds]);

  return (
    <h3>
      Time Remaining: {seconds} seconds
    </h3>
  );
}

export default React.memo(Timer);