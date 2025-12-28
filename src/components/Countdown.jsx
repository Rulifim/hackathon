// src/components/Countdown.jsx
import { useEffect, useState } from "react";

function getTimeLeft() {
  const now = new Date();
  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const diff = nextYear - now;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor(diff / (1000 * 60 * 60)) % 24,
    minutes: Math.floor(diff / (1000 * 60)) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown">
      ⏳ {time.days}д {time.hours}ч {time.minutes}м {time.seconds}с
    </div>
  );
}
