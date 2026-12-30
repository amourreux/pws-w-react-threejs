import { useEffect, useRef } from 'react';

function spawn() {
  const angle = Math.random() * Math.PI * 2;
  const distance = 8 + Math.random() * 32;
  return {
    x: Math.random(),
    y: Math.random(),
    dx: Math.cos(angle) * distance,
    dy: Math.sin(angle) * distance,
    size: 5 + Math.random() ** 2 * 10,
    duration: 2200 + Math.random() * 4800,
    paired: Math.random() < 0.35,
    age: 0,
  };
}

export default function ParticleField() {
  const canvas = useRef(null);

  useEffect(() => {
    const field = canvas.current;
    const ctx = field.getContext('2d');
    if (!ctx) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    glow.addColorStop(0, '#ffcc84');
    glow.addColorStop(0.12, '#ff902f');
    glow.addColorStop(0.24, '#ff6c0055');
    glow.addColorStop(1, '#ff590000');

    let width, height, frame, previous;
    const particles = [];

    function resize() {
      width = field.clientWidth;
      height = field.clientHeight;
      const ratio = Math.min(window.devicePixelRatio, 2);
      field.width = width * ratio;
      field.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(180, Math.ceil(width * height / 8500));
      particles.length = Math.min(particles.length, count);
      while (particles.length < count) {
        particles.push({ ...spawn(), age: Math.random() });
      }
      draw(0);
    }

    function dot(x, y, size) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      ctx.fillStyle = glow;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }

    function draw(elapsed) {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.age += elapsed / p.duration;
        if (p.age >= 1) Object.assign(p, spawn());

        const x = p.x * width;
        const y = p.y * height;
        const dx = p.dx * p.age;
        const dy = p.dy * p.age;
        ctx.globalAlpha = 0.85 * Math.sin(Math.PI * p.age) ** 2;
        dot(x + dx, y + dy, p.size);
        // A pair emerges from one point and drifts apart.
        if (p.paired) dot(x - dx, y - dy, p.size * 0.75);
      }
    }

    function animate(now) {
      if (now - previous >= 1000 / 30) {
        draw(Math.min(now - previous, 100));
        previous = now;
      }
      frame = requestAnimationFrame(animate);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      if (!motion.matches && !document.hidden) {
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    resize();
    updateMotion();
    window.addEventListener('resize', resize);
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="particle-field pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
