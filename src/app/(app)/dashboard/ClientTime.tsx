"use client";

import { useState, useEffect } from 'react';

export default function ClientTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit', hour12: true }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <h2 className="text-2xl font-bold tracking-tight">
        ⏰ समय: {time || "..."}
    </h2>
  );
}
