import { useEffect, useRef, useState } from "react";

export default function SparkleCursor() {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef([]);
  const lastSparkRef = useRef(0);

  useEffect(() => {
    // Check if the device has hover capability and prefers motion
    const canUseCursor =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canUseCursor) return;

    // Add CSS class to hide default cursor
    document.body.classList.add("glitter-cursor");

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to fill window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Particle factory
    const createParticle = (x, y) => {
      const size = 4 + Math.random() * 6;
      return {
        x,
        y,
        size,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -1.0 - Math.random() * 1.8,
        life: 1.0, // starts at 1, goes to 0
        decay: 0.02 + Math.random() * 0.02,
        rotation: Math.PI / 4, // 45 deg
        vr: (Math.random() - 0.5) * 0.1, // rotation velocity
      };
    };

    // Animation loop
    let animationFrameId;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      // Update and draw particles
      particlesRef.current = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.life -= p.decay;

        if (p.life <= 0) return false;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.life * 0.95})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
        ctx.shadowBlur = 8;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        return true;
      });

      // Draw custom cursor ring
      if (isVisible) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
        ctx.lineWidth = 1.8;
        ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
        ctx.shadowBlur = 10;
        ctx.stroke();

        // Draw inner dot
        ctx.beginPath();
        ctx.arc(mouse.x + 3, mouse.y - 3, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    // Event handlers
    const handlePointerMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      const now = performance.now();
      if (now - lastSparkRef.current > 35) {
        particlesRef.current.push(createParticle(e.clientX, e.clientY));
        lastSparkRef.current = now;
      }
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      document.body.classList.remove("glitter-cursor");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-9999 hidden md:block"
      aria-hidden="true"
    />
  );
}
