"use client";

import { useEffect, useRef } from "react";

export const MagicCursor = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    let mouseX = window.innerWidth / 2,
      mouseY = window.innerHeight / 2;
    let cursorX = mouseX,
      cursorY = mouseY;
    let targetScale = 1;
    let currentScale = 1;
    let rafId = 0;

    const onMouseMove = (e: globalThis.MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const renderCursor = () => {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      currentScale += (targetScale - currentScale) * 0.2;
      cursor.style.transform = `translate3d(calc(${cursorX}px - 50%), calc(${cursorY}px - 50%), 0) scale(${currentScale})`;
      rafId = requestAnimationFrame(renderCursor);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true }); // Optimized: using passive listener
    renderCursor();

    const handleMouseOver = (e: globalThis.MouseEvent) => {
      const target = e.target instanceof Element
        ? e.target.closest(
        ".hover-trigger, a, button, .magnetic-btn, .service-row, .tilt-wrapper, .zoom-img-container, .stack-card, .arrow-item, .bento-card, .accordion-panel, .marquee-row, .telemetry-btn, .ignite-btn",
          )
        : null;
      if (target) {
        if (target.classList.contains("spotlight-container")) {
          cursor.style.opacity = "0";
        } else {
          cursor.classList.add("cursor-hovering");
          targetScale = 5;
        }
      }
    };
    const handleMouseOut = (e: globalThis.MouseEvent) => {
      const target = e.target instanceof Element
        ? e.target.closest(
        ".hover-trigger, a, button, .magnetic-btn, .service-row, .tilt-wrapper, .zoom-img-container, .stack-card, .arrow-item, .bento-card, .accordion-panel, .marquee-row, .telemetry-btn, .ignite-btn",
          )
        : null;
      if (target) {
        if (target.classList.contains("spotlight-container")) {
          cursor.style.opacity = "1";
        } else {
          cursor.classList.remove("cursor-hovering");
          targetScale = 1;
        }
      }
    };

    document.body.addEventListener("mouseover", handleMouseOver);
    document.body.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
      document.body.removeEventListener("mouseover", handleMouseOver);
      document.body.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return <div id="magic-cursor" ref={cursorRef} aria-hidden="true"></div>;
};