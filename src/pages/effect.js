import { useEffect, useState } from "react";

export default function Effect() {
  const [counter, setCounter] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      // Use functional update to avoid stale state
      interval = setInterval(() => {
        setCounter((prev) => prev + 1);
      }, 1000); // 1000 ms = 1 second
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  function handleStartStop() {
    setIsRunning((prev) => !prev);
  }

  function handleReset() {
    setCounter(0);
    setIsRunning(false);
  }

  return (
    <div className="text-center p-4">
      <h2>Stopwatch</h2>
      <div className="text-2xl mb-4">Time: {counter}s</div>
      <button
        onClick={handleStartStop}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
      >
        {isRunning ? "Stop" : "Start"}
      </button>
      <button
        onClick={handleReset}
        className="bg-gray-500 text-white px-4 py-2 rounded"
      >
        Reset
      </button>
    </div>
  );
}