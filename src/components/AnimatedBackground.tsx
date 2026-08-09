import { useEffect, useRef } from 'react';

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Gradient mesh
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.3 + 0.4 * Math.sin(time + i * 2));
        const y = canvas.height * (0.3 + 0.4 * Math.cos(time * 0.7 + i * 1.5));
        const radius = 300 + 100 * Math.sin(time + i);

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(91, 140, 255, ${0.03 - i * 0.005})`);
        gradient.addColorStop(0.5, `rgba(103, 232, 249, ${0.02 - i * 0.005})`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Floating orbs
      for (let i = 0; i < 5; i++) {
        const ox = canvas.width * (0.1 + 0.8 * Math.sin(time * 0.5 + i * 1.2));
        const oy = canvas.height * (0.1 + 0.8 * Math.cos(time * 0.3 + i * 0.8));
        const or = 40 + 20 * Math.sin(time + i);

        const og = ctx.createRadialGradient(ox, oy, 0, ox, oy, or);
        og.addColorStop(0, 'rgba(91, 140, 255, 0.1)');
        og.addColorStop(1, 'rgba(91, 140, 255, 0)');

        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(ox, oy, or, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
