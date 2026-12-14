"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export function ComingSoonLottie() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [animationData, setAnimationData] = useState<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/coming-soon.json")
      .then((res) => res.json())
      .then(setAnimationData);
  }, []);

  // Force SVG background to transparent after render
  useEffect(() => {
    if (!containerRef.current || !animationData) return;
    const observer = new MutationObserver(() => {
      const svg = containerRef.current?.querySelector("svg");
      if (svg) {
        svg.style.background = "transparent";
        // Also check for any rect elements that might be acting as background
        const rects = svg.querySelectorAll("rect");
        rects.forEach((rect) => {
          const fill = rect.getAttribute("fill");
          if (fill === "#ffffff" || fill === "#fff" || fill === "white") {
            rect.setAttribute("fill", "transparent");
          }
        });
        observer.disconnect();
      }
    });
    observer.observe(containerRef.current, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [animationData]);

  if (!animationData) return null;

  return (
    <div ref={containerRef} className="w-64 h-64 sm:w-80 sm:h-80">
      <Lottie animationData={animationData} loop autoplay />
    </div>
  );
}
