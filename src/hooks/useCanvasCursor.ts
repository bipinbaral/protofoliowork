import { useEffect } from "react";

// Same look as before: 20 spring-driven trails whose hue slowly oscillates.
const SETTINGS = {
  friction: 0.5,
  trails: 20,
  size: 50,
  dampening: 0.25,
  tension: 0.98,
};

// Below this total node speed the trail has collapsed onto the pointer and
// further frames would draw the same picture, so the loop stops until the
// mouse moves again.
const SETTLED_SPEED = 0.05;

type TrailNode = { x: number; y: number; vx: number; vy: number };

class Oscillator {
  private phase: number;
  constructor(
    phase: number,
    private offset: number,
    private frequency: number,
    private amplitude: number
  ) {
    this.phase = phase;
  }
  update() {
    this.phase += this.frequency;
    return this.offset + Math.sin(this.phase) * this.amplitude;
  }
}

class Line {
  spring: number;
  friction: number;
  nodes: TrailNode[] = [];

  constructor(spring: number, x: number, y: number) {
    this.spring = spring + 0.1 * Math.random() - 0.02;
    this.friction = SETTINGS.friction + 0.01 * Math.random() - 0.002;
    for (let i = 0; i < SETTINGS.size; i++) {
      this.nodes.push({ x, y, vx: 0, vy: 0 });
    }
  }

  /** Advances the springs; returns the summed node speed. */
  update(target: { x: number; y: number }) {
    let spring = this.spring;
    let speed = 0;
    const first = this.nodes[0];
    first.vx += (target.x - first.x) * spring;
    first.vy += (target.y - first.y) * spring;
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      if (i > 0) {
        const prev = this.nodes[i - 1];
        node.vx += (prev.x - node.x) * spring;
        node.vy += (prev.y - node.y) * spring;
        node.vx += prev.vx * SETTINGS.dampening;
        node.vy += prev.vy * SETTINGS.dampening;
      }
      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      speed += Math.abs(node.vx) + Math.abs(node.vy);
      spring *= SETTINGS.tension;
    }
    return speed;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const nodes = this.nodes;
    let x = nodes[0].x;
    let y = nodes[0].y;
    ctx.beginPath();
    ctx.moveTo(x, y);
    let i = 1;
    for (const last = nodes.length - 2; i < last; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      x = 0.5 * (a.x + b.x);
      y = 0.5 * (a.y + b.y);
      ctx.quadraticCurveTo(a.x, a.y, x, y);
    }
    const a = nodes[i];
    const b = nodes[i + 1];
    ctx.quadraticCurveTo(a.x, a.y, b.x, b.y);
    ctx.stroke();
    ctx.closePath();
  }
}

/**
 * Draws the trailing cursor effect on the `#canvas` element.
 * Only animates while the trail is moving, and not at all for users who
 * prefer reduced motion or on touch devices.
 */
const useCanvasCursor = () => {
  useEffect(() => {
    const isTouchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 768;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouchDevice || reducedMotion) return;

    const canvas = document.getElementById("canvas") as HTMLCanvasElement | null;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const hue = new Oscillator(Math.random() * 2 * Math.PI, 285, 0.0015, 85);
    const pos = { x: 0, y: 0 };
    let lines: Line[] = [];
    let frame = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth - 20;
      canvas.height = window.innerHeight;
    };

    const render = () => {
      frame = 0;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `hsla(${Math.round(hue.update())},50%,50%,0.2)`;
      ctx.lineWidth = 1;
      let speed = 0;
      for (const line of lines) {
        speed += line.update(pos);
        line.draw(ctx);
      }
      if (speed > SETTLED_SPEED) frame = requestAnimationFrame(render);
    };

    const onMouseMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (lines.length === 0) {
        for (let i = 0; i < SETTINGS.trails; i++) {
          lines.push(new Line(0.4 + (i / SETTINGS.trails) * 0.025, pos.x, pos.y));
        }
      }
      if (!frame) frame = requestAnimationFrame(render);
    };

    resizeCanvas();
    document.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resizeCanvas);
      lines = [];
    };
  }, []);
};

export default useCanvasCursor;
