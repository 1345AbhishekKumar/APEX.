"use client";

import { useState, useEffect, useRef, type ElementType } from "react";

type ScrambleTextProps = {
  text: string;
  className?: string;
  as?: ElementType;
} & Record<string, unknown>;

export const ScrambleText = ({ text, className = "", as: Tag = "span", ...props }: ScrambleTextProps) => {
  const [displayText, setDisplayText] = useState<string>(text);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleMouseEnter = () => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration || letter === " ") return text[index];
            return letters[Math.floor(Math.random() * 26)];
          })
          .join(""),
      );
      if (iteration >= text.length && intervalRef.current) clearInterval(intervalRef.current);
      iteration += 1 / 3;
    }, 30);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <Tag
      className={`scramble-text hover-trigger transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded ${className}`}
      onMouseEnter={handleMouseEnter}
      onFocus={handleMouseEnter}
      {...props}
    >
      <span aria-hidden="true">{displayText}</span>
      <span className="sr-only">{text}</span>
    </Tag>
  );
};