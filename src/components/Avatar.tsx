"use client";
import { useState } from "react";

export default function Avatar({ src, initials }: { src: string; initials: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="avatar">
      <div className="frame">
        {failed ? <span>{initials}</span> : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="Graduation photo" onError={() => setFailed(true)} />
        )}
      </div>
    </div>
  );
}
