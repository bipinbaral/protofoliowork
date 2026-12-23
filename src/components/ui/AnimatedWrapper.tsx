"use client";

import React from "react";
import { Reveal, RevealType } from "./Reveal";

type AnimationType = RevealType | "stagger";

interface AnimatedWrapperProps {
  children: React.ReactNode;
  type?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Entrance animation wrapper. Uses the CSS-based Reveal so content is
 * visible from the first paint (see Reveal for details).
 *
 * "stagger" is a plain container: each child wrapper sets its own delay.
 */
export const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({
  children,
  type = "slideUp",
  delay = 0,
  duration = 0.6,
  className = "",
}) => {
  if (type === "stagger") {
    return <div className={className}>{children}</div>;
  }

  return (
    <Reveal type={type} delay={delay} duration={duration} className={className}>
      {children}
    </Reveal>
  );
};

export default AnimatedWrapper;
