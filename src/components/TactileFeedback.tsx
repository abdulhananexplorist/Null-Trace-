import React, { useCallback, useEffect, useRef, useState } from 'react';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function useTactileRipple() {
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const triggerRipple = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2.1;

      const isKeyboardClick = event.clientX === 0 && event.clientY === 0;
      const x = isKeyboardClick ? rect.width / 2 : event.clientX - rect.left;
      const y = isKeyboardClick ? rect.height / 2 : event.clientY - rect.top;

      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);

      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 500);

      timersRef.current.push(timer);
    },
    []
  );

  return { ripples, triggerRipple };
}

interface RippleOverlayProps {
  ripples: RippleItem[];
  tone?: 'light' | 'accent';
}

export const RippleOverlay: React.FC<RippleOverlayProps> = ({
  ripples,
  tone = 'light',
}) => {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: `${ripple.size}px`,
            height: `${ripple.size}px`,
          }}
          className={`absolute rounded-full animate-tactile-ripple ${
            tone === 'accent' ? 'bg-sky-300/35' : 'bg-white/20'
          }`}
        />
      ))}
    </span>
  );
};
