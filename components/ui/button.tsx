"use client";

import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import Link from "next/link";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  "aria-label"?: string;
} & Record<string, unknown>;

export const MagneticButton = ({ children, className = "", href, "aria-label": ariaLabel, ...props }: MagneticButtonProps) => {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (!ref.current || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = `translate(0px, 0px) scale(1)`;
  };

  const handleDown = () => {
    if (ref.current) ref.current.style.transform = `translate(0px, 0px) scale(0.95)`;
  };

  if (href) {
    return (
      <Link
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        className={`magnetic-btn hover-trigger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${className}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onMouseDown={handleDown}
        onMouseUp={handleMove}
        aria-label={ariaLabel}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as RefObject<HTMLButtonElement>}
      className={`magnetic-btn hover-trigger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseDown={handleDown}
      onMouseUp={handleMove}
      aria-label={ariaLabel}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};
