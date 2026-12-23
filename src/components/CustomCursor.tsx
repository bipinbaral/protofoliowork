"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import useCanvasCursor from "@/hooks/useCanvasCursor";

const DOT_SPRING = { stiffness: 700, damping: 28, mass: 0.3 };
const RING_SPRING = { stiffness: 300, damping: 30, mass: 0.5 };

function CustomCursorContent() {
  useCanvasCursor();

  // Pointer position lives in motion values, so moving the mouse doesn't
  // re-render React; only hover changes do.
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverText, setHoverText] = useState("");

  const dotX = useSpring(useTransform(mouseX, (x) => x - 4), DOT_SPRING);
  const dotY = useSpring(useTransform(mouseY, (y) => y - 4), DOT_SPRING);
  // Half the ring size, so the ring stays centred on the pointer as it grows.
  const ringOffset = useMotionValue(18);
  const ringX = useSpring(useTransform(() => mouseX.get() - ringOffset.get()), RING_SPRING);
  const ringY = useSpring(useTransform(() => mouseY.get() - ringOffset.get()), RING_SPRING);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a, button, [data-cursor]") as HTMLElement | null;
      setIsHovering(Boolean(link));
      setHoverText(link?.dataset.cursor || "");
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    ringOffset.set(isHovering ? 36 : 18);
  }, [isHovering, ringOffset]);

  return (
    <>
      {/* Canvas for trailing cursor effect */}
      <canvas className="pointer-events-none fixed inset-0 z-[9997]" id="canvas" />

      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ x: dotX, y: dotY }}
      />

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border border-white/40 mix-blend-difference flex items-center justify-center overflow-hidden"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHovering ? 72 : 36,
          height: isHovering ? 72 : 36,
          backgroundColor: isHovering ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)",
          backdropFilter: isHovering ? "blur(4px)" : "none",
        }}
        transition={{ type: "spring", ...RING_SPRING }}
      >
        {hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-white text-[9px] font-mono uppercase tracking-widest text-center leading-tight px-1"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}

export const CustomCursor: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      const isTouchDevice =
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches;
      const isSmallScreen = window.innerWidth < 768;
      setIsDesktop(!isTouchDevice && !isSmallScreen);
    };

    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  // Hide the system cursor only while the custom one is showing.
  useEffect(() => {
    document.documentElement.classList.toggle("has-custom-cursor", isDesktop);
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [isDesktop]);

  if (!isDesktop) return null;

  return <CustomCursorContent />;
};

export default CustomCursor;
