"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  color: string;
  tone: number;
  size: number;
};

type FieldNode = {
  x: number;
  y: number;
  phase: number;
  speed: number;
  size: number;
  gold: boolean;
};

type Palette = {
  ice: RGB;
  gold: RGB;
  text: RGB;
};

type RGB = [number, number, number];

type ParticleHeroProps = {
  name: string;
};

function readRgb(value: string, fallback: RGB): RGB {
  const [red, green, blue] = value.split(",").map(Number);
  if (
    red === undefined ||
    green === undefined ||
    blue === undefined ||
    !Number.isFinite(red) ||
    !Number.isFinite(green) ||
    !Number.isFinite(blue)
  ) {
    return fallback;
  }
  return [red, green, blue];
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  return {
    ice: readRgb(styles.getPropertyValue("--ice-rgb"), [168, 215, 255]),
    gold: readRgb(styles.getPropertyValue("--gold-rgb"), [234, 196, 119]),
    text: readRgb(styles.getPropertyValue("--text-rgb"), [237, 244, 245]),
  };
}

function colorForTone(tone: number, palette: Palette) {
  const centerHighlight = Math.max(0, 1 - Math.abs(tone - 0.5) * 2);
  const red = Math.round(
    palette.ice[0] + (palette.text[0] - palette.ice[0]) * centerHighlight,
  );
  const green = Math.round(
    palette.ice[1] + (palette.text[1] - palette.ice[1]) * centerHighlight,
  );
  const blue = Math.round(
    palette.ice[2] + (palette.text[2] - palette.ice[2]) * centerHighlight,
  );
  return `rgba(${red}, ${green}, ${blue}, 0.98)`;
}

export function ParticleHero({ name }: ParticleHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    if (!section || !canvas) return;

    const context = canvas.getContext("2d");
    const glowCanvas = document.createElement("canvas");
    const glowContext = glowCanvas.getContext("2d");
    if (!context || !glowContext) {
      console.error("Could not create the particle hero canvas.");
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const palette = readPalette();
    let particles: Particle[] = [];
    let nodes: FieldNode[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frame = 0;
    let lastFrameTime = 0;
    let visible = false;
    let disposed = false;
    let pointerActive = false;
    let pointerX = 0;
    let pointerY = 0;
    let repelX = 0;
    let repelY = 0;

    const setup = () => {
      const bounds = section.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (width <= 0 || height <= 0) return;

      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      glowCanvas.width = canvas.width;
      glowCanvas.height = canvas.height;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      glowContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const mask = document.createElement("canvas");
      mask.width = Math.ceil(width);
      mask.height = Math.ceil(height);
      const maskContext = mask.getContext("2d", { willReadFrequently: true });
      if (!maskContext) {
        console.error("Could not create the particle text mask.");
        return;
      }

      const fontFamily = getComputedStyle(canvas).fontFamily;
      let fontSize = Math.min(126, width * 0.115, height * 0.2);
      maskContext.font = `700 ${fontSize}px ${fontFamily}`;
      const measuredWidth = maskContext.measureText(name).width;
      if (measuredWidth > width * 0.9) {
        fontSize *= (width * 0.9) / measuredWidth;
      }

      maskContext.font = `700 ${fontSize}px ${fontFamily}`;
      const textWidth = maskContext.measureText(name).width;
      const textStart = (width - textWidth) / 2;
      maskContext.textAlign = "center";
      maskContext.textBaseline = "middle";
      maskContext.fillStyle = "#fff";
      maskContext.fillText(name, width / 2, height * 0.45);

      const maskData = maskContext.getImageData(0, 0, mask.width, mask.height).data;
      const sampleStep = width < 540 ? 3.2 : 3.5;
      const reducedMotion = motionPreference.matches;
      const spreadX = width * 0.006;
      const spreadY = height * 0.006;
      const nextParticles: Particle[] = [];

      for (let y = 0; y < mask.height; y += sampleStep) {
        for (let x = 0; x < mask.width; x += sampleStep) {
          const pixel = (Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3;
          if ((maskData[pixel] ?? 0) < 48) continue;

          const tone = (x - textStart) / textWidth;

          nextParticles.push({
            x: reducedMotion ? x : x + (Math.random() - 0.5) * spreadX,
            y: reducedMotion ? y : y + (Math.random() - 0.5) * spreadY,
            vx: 0,
            vy: 0,
            targetX: x,
            targetY: y,
            color: colorForTone(tone, palette),
            tone,
            size: width < 540 ? 1.55 : 1.75,
          });
        }
      }
      particles = nextParticles;

      const nodeCount = Math.min(
        100,
        Math.max(28, Math.round((width * height) / 10500)),
      );
      nodes = Array.from({ length: nodeCount }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.65,
        size: 0.7 + Math.random() * 1.1,
        gold: index % 7 === 0,
      }));
      repelX = width / 2;
      repelY = height / 2;
      lastFrameTime = 0;
    };

    const draw = (timestamp: number) => {
      frame = 0;
      if (disposed || !visible || width <= 0 || height <= 0) return;

      const timeStep = lastFrameTime
        ? Math.min(2, (timestamp - lastFrameTime) / 16.667)
        : 1;
      lastFrameTime = timestamp;
      const time = timestamp * 0.00018;
      const reducedMotion = motionPreference.matches;

      if (pointerActive && !reducedMotion) {
        repelX += (pointerX - repelX) * 0.24;
        repelY += (pointerY - repelY) * 0.24;
      }

      context.clearRect(0, 0, width, height);
      context.save();
      context.globalCompositeOperation = "source-over";

      const parallaxX =
        pointerActive && !reducedMotion
          ? ((width / 2 - repelX) / width) * 14
          : 0;
      const parallaxY =
        pointerActive && !reducedMotion
          ? ((height / 2 - repelY) / height) * 10
          : 0;
      const positions = nodes.map((node) => ({
        x:
          node.x +
          Math.sin(time * node.speed + node.phase) * 12 +
          parallaxX,
        y:
          node.y +
          Math.cos(time * node.speed + node.phase) * 10 +
          parallaxY,
      }));

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const point = positions[i];
        if (!node || !point) continue;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const neighbor = positions[j];
          if (!neighbor) continue;
          const distance = Math.hypot(point.x - neighbor.x, point.y - neighbor.y);
          if (distance > 118) continue;

          const alpha = (1 - distance / 118) * 0.13;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.strokeStyle = `rgba(${node.gold ? palette.gold : palette.ice}, ${alpha})`;
          context.lineWidth = 0.7;
          context.stroke();
        }

        context.beginPath();
        context.arc(point.x, point.y, node.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(${node.gold ? palette.gold : palette.ice}, 0.38)`;
        context.fill();
      }

      context.restore();

      glowContext.clearRect(0, 0, width, height);
      let totalError = 0;
      for (const particle of particles) {
        if (!reducedMotion) {
          let pushX = 0;
          let pushY = 0;
          const dx = particle.x - repelX;
          const dy = particle.y - repelY;
          const distance = Math.hypot(dx, dy);
          const radius = 100;

          if (pointerActive && distance > 0 && distance < radius) {
            const force = (1 - distance / radius) * 3.2 * timeStep;
            pushX = (dx / distance) * force;
            pushY = (dy / distance) * force;
          }

          const damping = Math.pow(0.82, timeStep);
          particle.vx =
            (particle.vx +
              (particle.targetX - particle.x) * 0.045 * timeStep +
              pushX) *
            damping;
          particle.vy =
            (particle.vy +
              (particle.targetY - particle.y) * 0.045 * timeStep +
              pushY) *
            damping;
          particle.x += particle.vx * timeStep;
          particle.y += particle.vy * timeStep;
        }

        totalError += Math.hypot(
          particle.targetX - particle.x,
          particle.targetY - particle.y,
        );
        glowContext.fillStyle = particle.color;
        glowContext.fillRect(
          particle.x - particle.size / 2,
          particle.y - particle.size / 2,
          particle.size,
          particle.size,
        );
      }

      context.save();
      context.globalCompositeOperation = "screen";
      context.filter = "blur(3px) brightness(1.2)";
      context.drawImage(glowCanvas, 0, 0, width, height);
      context.restore();

      context.save();
      context.globalCompositeOperation = "source-over";
      for (const particle of particles) {
        context.fillStyle = particle.color;
        context.fillRect(
          particle.x - particle.size / 2,
          particle.y - particle.size / 2,
          particle.size,
          particle.size,
        );
      }
      context.restore();

      if (
        particles.length > 0 &&
        !section.dataset.particlesReady &&
        (reducedMotion || totalError / particles.length < 1.25)
      ) {
        section.dataset.particlesReady = "true";
      }

      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    const scheduleDraw = () => {
      if (!visible || disposed || frame) return;
      frame = window.requestAnimationFrame(draw);
    };
    const handleResize = () => {
      setup();
      scheduleDraw();
    };
    const handlePointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
      pointerActive = true;
      scheduleDraw();
    };
    const handlePointerLeave = () => {
      pointerActive = false;
      scheduleDraw();
    };
    const handleMotionChange = () => {
      setup();
      scheduleDraw();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) {
        scheduleDraw();
      } else if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    resizeObserver.observe(section);
    visibilityObserver.observe(section);
    section.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    section.addEventListener("pointerleave", handlePointerLeave);
    motionPreference.addEventListener("change", handleMotionChange);

    void document.fonts.ready.then(() => {
      if (disposed) return;
      setup();
      scheduleDraw();
    });

    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, [name]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-field"
      aria-hidden="true"
    />
  );
}
