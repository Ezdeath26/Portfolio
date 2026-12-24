"use client";
import { useEffect, useState } from "react";

export default function Clock({ timeZone, locale }: { timeZone: string; locale: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat(locale, { timeZone, hour: "2-digit", minute: "2-digit" }).format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [timeZone, locale]);
  return <span className="tag">📍 {timeZone.split("/").pop()?.replace("_", " ")} {time && `· ${time}`}</span>;
}
