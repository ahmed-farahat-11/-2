import React, { useEffect, useRef, useState } from 'react';

interface FadeInSectionProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const FadeInSection: React.FC<FadeInSectionProps> = ({
  children,
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up'
      ? 'translate3d(0, 14px, 0)'
      : direction === 'down'
        ? 'translate3d(0, -14px, 0)'
        : direction === 'left'
          ? 'translate3d(14px, 0, 0)'
          : direction === 'right'
            ? 'translate3d(-14px, 0, 0)'
            : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      style={{
        transform: isInView ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition: `transform 0.6s cubic-bezier(0.21, 0.47, 0.32, 0.98) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};
