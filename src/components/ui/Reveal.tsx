"use client";

import React, { useEffect, useRef } from "react";

export type RevealType =
  | "fadeIn"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scaleReveal";

type RevealProps<T extends React.ElementType> = {
  as?: T;
  type?: RevealType;
  /** Seconds before the entrance starts. */
  delay?: number;
  /** Seconds the entrance takes. */
  duration?: number;
  /** Pixel offset for slide types. */
  distance?: number;
  /** Start scale for scaleReveal. */
  fromScale?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "type" | "className" | "style" | "children">;

function fromTransform(type: RevealType, distance: number, fromScale: number) {
  switch (type) {
    case "slideUp":
      return `translateY(${distance}px)`;
    case "slideDown":
      return `translateY(-${distance}px)`;
    case "slideLeft":
      return `translateX(${distance}px)`;
    case "slideRight":
      return `translateX(-${distance}px)`;
    case "scaleReveal":
      return `scale(${fromScale})`;
    default:
      return "none";
  }
}

/**
 * Entrance animation that never hides content waiting for JavaScript.
 *
 * The animation is plain CSS, so it plays from the first paint of the
 * server-rendered HTML. After hydration, elements that are still below the
 * fold are held back and replayed when they scroll into view, which keeps
 * the original scroll-reveal effect without blocking what is on screen.
 */
export function Reveal<T extends React.ElementType = "div">({
  as,
  type = "slideUp",
  delay = 0,
  duration = 0.6,
  distance = 30,
  fromScale = 0.95,
  className = "",
  style,
  children,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as React.ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
    if (onScreen) return; // already visible: let the CSS entrance finish

    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          delete el.dataset.reveal; // restarts the CSS animation
          observer.disconnect();
        }
      },
      // The huge top margin counts anything scrolled past (e.g. after an
      // anchor jump) as seen, so it is never left hidden above the viewport.
      { rootMargin: "100000px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealStyle = {
    "--reveal-from": fromTransform(type, distance, fromScale),
    "--reveal-delay": `${delay}s`,
    "--reveal-duration": `${duration}s`,
    ...style,
  } as React.CSSProperties;

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={revealStyle} {...rest}>
      {children}
    </Tag>
  );
}

export default Reveal;
