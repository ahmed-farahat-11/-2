import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(pointer: fine)').matches
      : false
  );
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<{ x: number; y: number; size: number; color: string; vy: number; vx: number; born: number }[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);
  const lastStarTime = useRef(0);

  const starColors = ['#FFD700', '#FFC700', '#3B82F6', '#0EA5E9'];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-active');

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // On-demand 60/120Hz RAF loop: stops completely when no stars are active (0% idle GPU/CPU)
    const animate = (timestamp: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (starsRef.current.length === 0) {
        animationFrameRef.current = null;
        lastFrameTimeRef.current = 0;
        return;
      }

      const dt = lastFrameTimeRef.current ? Math.min((timestamp - lastFrameTimeRef.current) / 16.667, 3) : 1;
      lastFrameTimeRef.current = timestamp;
      const now = performance.now();

      starsRef.current = starsRef.current.filter((s) => {
        const age = now - s.born;
        if (age > 600) return false;
        const alpha = 1 - age / 600;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;

      if (starsRef.current.length > 0) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animationFrameRef.current = null;
        lastFrameTimeRef.current = 0;
      }
    };

    const startLoopIfNeeded = () => {
      if (animationFrameRef.current === null) {
        lastFrameTimeRef.current = 0;
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      const { clientX: x, clientY: y } = e;

      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(-1)`;
      }

      const now = performance.now();
      if (now - lastStarTime.current > 50 && starsRef.current.length < 20) {
        lastStarTime.current = now;
        starsRef.current.push({
          x,
          y,
          size: Math.random() * 3 + 2,
          color: starColors[Math.floor(Math.random() * starColors.length)],
          vx: (Math.random() - 0.5) * 2,
          vy: Math.random() * -2 - 0.5,
          born: now,
        });
        startLoopIfNeeded();
      }
    };

    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
    };
    const onEnter = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '1';
    };

    window.addEventListener('pointermove', onMove, { passive: true, capture: true });
    window.addEventListener('mousemove', onMove, { passive: true, capture: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('pointermove', onMove, true);
      window.removeEventListener('mousemove', onMove, true);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full z-[9998] pointer-events-none"
      />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 z-[9999] pointer-events-none hidden md:block"
        style={{
          backgroundImage: `url('/mascots/h3.webp')`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          opacity: 0,
          willChange: 'transform',
          marginTop: '-10px',
          marginLeft: '-10px',
        }}
      />
    </>
  );
};

export default CustomCursor;
