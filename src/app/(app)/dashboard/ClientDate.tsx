"use client";

import { useState, useEffect } from 'react';

export default function ClientDate() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    setDate(new Date().toLocaleDateString('hi-IN', options));
  }, []);

  return (
    <p className="text-muted-foreground">{date || "..."}</p>
  );
}
