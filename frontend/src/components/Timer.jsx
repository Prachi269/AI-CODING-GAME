import { useEffect, useState } from "react";

const Timer = ({ isRunning }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="text-sm font-semibold">
      ⏱ {Math.floor(seconds / 60)}m {seconds % 60}s
    </div>
  );
};

export default Timer;
