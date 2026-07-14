"use client";

import { useEffect, useState } from "react";

interface RotatingDescriptorProps {
  descriptors: string[][];
}

export function RotatingDescriptor({ descriptors }: RotatingDescriptorProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"enter" | "leave">("enter");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const interval = setInterval(() => {
      setPhase("leave");
      const tid = setTimeout(() => {
        setIndex((prev) => (prev + 1) % descriptors.length);
        setPhase("enter");
      }, 400);
      return () => clearTimeout(tid);
    }, 6000);

    return () => clearInterval(interval);
  }, [descriptors.length, reducedMotion]);

  if (reducedMotion) {
    const first = descriptors[0];
    return (
      <p className="hero__descriptor">
        {first[0]}<br />
        {first[1]}
      </p>
    );
  }

  const lines = descriptors[index];

  return (
    <div className={`hero__descriptor hero__descriptor--${phase}`}>
      <span className="hero__descriptor-line">{lines[0]}</span>
      <span className="hero__descriptor-line">{lines[1]}</span>
    </div>
  );
}
