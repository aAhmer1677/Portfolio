"use client";

import { useEffect, useRef, useState } from "react";
import type { PortfolioProject } from "@/lib/portfolio";

const frameCount = 32;
const frames = Array.from(
  { length: frameCount },
  (_, index) =>
    `/images/watch-sequence/frame-${String(index).padStart(3, "0")}.webp`,
);

const steps = [
  {
    title: "A compact system.",
    description:
      "Exploring an ESP32-S3, a touch display, and motion sensing in a wearable form.",
  },
  {
    title: "Designed from the board up.",
    description:
      "Schematic capture, component choices, and PCB layout take shape in KiCad.",
  },
  {
    title: "Still a work in progress.",
    description:
      "Power management, wireless charging, and physical controls remain part of the design.",
  },
];

type ProductSequenceProps = {
  project: PortfolioProject;
};

export default function ProductSequence({ project }: ProductSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(-1);
  const phaseRef = useRef(0);
  const [phase, setPhase] = useState(0);
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) {
      console.error("Could not create a 2D context for the product sequence.");
      setLoadState("error");
      return;
    }

    let disposed = false;
    let animationFrame = 0;
    let reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const progressForViewport = () => {
      if (reducedMotion) return 0.5;
      const scrollableDistance = Math.max(
        section.offsetHeight - window.innerHeight,
        1,
      );
      return Math.min(
        1,
        Math.max(0, -section.getBoundingClientRect().top / scrollableDistance),
      );
    };

    const draw = (progress: number) => {
      const yaw = reducedMotion ? 0 : (progress - 0.5) * 48;
      const pitch = reducedMotion ? 0 : Math.sin(progress * Math.PI) * 5;
      const lift = reducedMotion ? 0 : Math.sin(progress * Math.PI) * -10;
      canvas.style.transform = `perspective(1400px) rotateY(${yaw.toFixed(2)}deg) rotateX(${pitch.toFixed(2)}deg) translate3d(0, ${lift.toFixed(2)}px, 0)`;
      section.style.setProperty(
        "--device-orbit",
        `${(progress * 210 - 25).toFixed(2)}deg`,
      );

      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(progress * (frameCount - 1))),
      );
      const image = imagesRef.current[frameIndex];

      if (image?.complete && image.naturalWidth > 0) {
        const scale = Math.min(
          canvas.width / image.naturalWidth,
          canvas.height / image.naturalHeight,
        );
        const width = image.naturalWidth * scale;
        const height = image.naturalHeight * scale;
        const x = (canvas.width - width) / 2;
        const y = (canvas.height - height) / 2;

        if (frameIndex !== frameIndexRef.current) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = "high";
          context.drawImage(image, x, y, width, height);
          frameIndexRef.current = frameIndex;
        }
      }

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextPhase = Math.min(
        steps.length - 1,
        Math.floor(progress * steps.length),
      );
      if (nextPhase !== phaseRef.current) {
        phaseRef.current = nextPhase;
        setPhase(nextPhase);
      }
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        frameIndexRef.current = -1;
      }
    };

    const scheduleDraw = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        resizeCanvas();
        draw(progressForViewport());
      });
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      scheduleDraw();
    };

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    window.addEventListener("scroll", scheduleDraw, { passive: true });
    window.addEventListener("resize", scheduleDraw);

    const resizeObserver = new ResizeObserver(scheduleDraw);
    resizeObserver.observe(canvas);
    resizeCanvas();

    Promise.all(
      frames.map(
        (source) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new window.Image();
            image.decoding = "async";
            image.onload = () => resolve(image);
            image.onerror = () =>
              reject(new Error(`Could not load product frame: ${source}`));
            image.src = source;
          }),
      ),
    )
      .then((images) => {
        if (disposed) return;
        imagesRef.current = images;
        setLoadState("ready");
        frameIndexRef.current = -1;
        scheduleDraw();
      })
      .catch((error: unknown) => {
        if (disposed) return;
        console.error("Could not load the product image sequence.", error);
        setLoadState("error");
      });

    scheduleDraw();

    return () => {
      disposed = true;
      motionPreference.removeEventListener(
        "change",
        onMotionPreferenceChange,
      );
      window.removeEventListener("scroll", scheduleDraw);
      window.removeEventListener("resize", scheduleDraw);
      resizeObserver.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      imagesRef.current = [];
      frameIndexRef.current = -1;
    };
  }, []);

  return (
    <section
      aria-labelledby="wearable-title"
      className="landing-sequence"
      id="wearable"
      ref={sectionRef}
    >
      <div className="landing-sequence-pin">
        <canvas
          aria-label={`Original concept artwork for ${project.title}, shown as a scroll-controlled image sequence.`}
          className="landing-sequence-canvas"
          ref={canvasRef}
          role="img"
        >
          Original concept artwork for a smartwatch design study.
        </canvas>
        <div className="page-shell landing-sequence-content">
          <div className="landing-sequence-heading">
            <span className="landing-kicker">
              03 / EMBEDDED ELECTRONICS · DESIGN STUDY
            </span>
            <h2 id="wearable-title">
              A wearable,
              <br />
              taking shape.
            </h2>
            <p>{project.description}</p>
          </div>
          <div className="landing-sequence-callout" key={phase}>
            <span className="landing-sequence-step">
              0{phase + 1} <span>/</span> 0{steps.length}
            </span>
            <h3>{steps[phase].title}</h3>
            <p>{steps[phase].description}</p>
          </div>
          <span className="landing-sequence-caption">
            ORIGINAL CONCEPT ARTWORK · NOT A PHOTO OF THE HARDWARE
          </span>
          <div
            aria-hidden="true"
            className="landing-sequence-progress"
            role="presentation"
          >
            <span ref={progressRef} />
          </div>
          <span aria-live="polite" className="sr-only" role="status">
            {loadState === "loading"
              ? "Loading the product image sequence."
              : loadState === "error"
                ? "The product image sequence could not be loaded."
                : ""}
          </span>
          {loadState === "error" ? (
            <p className="landing-sequence-error">
              The motion study is unavailable right now.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
