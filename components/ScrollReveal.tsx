"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export function ScrollReveal({ 
  children,
  delay = 0.1,
  duration = 1.2,
  distance = 30
}: { 
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    // Direct entry layout fade-in utilizing GSAP engine
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: distance },
      {
        opacity: 1,
        y: 0,
        duration: duration,
        ease: "power3.out",
        delay: delay,
      }
    );
  }, [delay, duration, distance]);

  return <div ref={containerRef}>{children}</div>;
}
