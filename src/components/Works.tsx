"use client";
import Slideshow from "./Slideshow";
import { useCallback, useEffect, useRef, useState } from "react";
import { works } from "@/resources/config";

export default function Works() {
  const slider = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    const s = slider.current;
    if (!s) return;
    const n = (i + works.length) % works.length;
    const c = s.children[n] as HTMLElement;
    s.scrollTo({ left: c.offsetLeft - (s.clientWidth - c.clientWidth) / 2, behavior: "smooth" });
  }, []);

  const onScroll = () => {
    const s = slider.current;
    if (!s) return;
    const mid = s.scrollLeft + s.clientWidth / 2;
    let best = 0, bd = Infinity;
    Array.from(s.children).forEach((el, i) => {
      const c = el as HTMLElement;
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
      if (d < bd) { bd = d; best = i; }
    });
    setCur(best);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(cur + 1), 4500);
    return () => clearInterval(id);
  }, [cur, paused, go]);

  return (
    <>
      <div className="head">
        <h2>Finished works</h2>
        <div className="nav">
          <button aria-label="Previous" onClick={() => { setPaused(true); go(cur - 1); }}>←</button>
          <button aria-label="Next" onClick={() => { setPaused(true); go(cur + 1); }}>→</button>
        </div>
      </div>
      <div className="slider" ref={slider} onScroll={onScroll} onPointerDown={() => setPaused(true)}>
        {works.map((w, i) => (
          <article key={w.title} className={`work ${i === cur ? "active" : ""}`}>
           <div className="thumb" style={{ background: `linear-gradient(135deg, ${w.colors[0]}, ${w.colors[1]})` }}>
  {w.images?.length ? <Slideshow images={w.images} /> : w.icon}
</div>
            <div className="body">
              <h3>{w.link ? <a href={w.link} target="_blank" rel="noreferrer">{w.title} ↗</a> : w.title}</h3>
              <p>{w.desc}</p>
              <div className="stack">{w.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
      <div className="dots">
        {works.map((w, i) => <i key={w.title} className={i === cur ? "on" : ""} onClick={() => { setPaused(true); go(i); }} />)}
      </div>
    </>
  );
}