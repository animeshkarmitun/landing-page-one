import { useEffect, useRef, useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * ScrollCounter Component
 * Animated counter that increments based on scroll position
 * Design: Minimalist Brutalism - kinetic numbers as design elements
 */

interface ScrollCounterProps {
  start?: number;
  end: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export default function ScrollCounter({
  start = 0,
  end,
  duration = 2000,
  className = '',
  prefix = '',
  suffix = '',
}: ScrollCounterProps) {
  const { ref, isVisible, scrollProgress } = useScrollAnimation({ threshold: 0.3 });
  const [count, setCount] = useState(start);
  const countRef = useRef(start);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const animationDuration = duration;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);

      // Easing function for smooth animation
      const easeOutQuad = 1 - Math.pow(1 - progress, 2);
      const currentCount = Math.floor(start + (end - start) * easeOutQuad);

      setCount(currentCount);
      countRef.current = currentCount;

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    const frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, start, end, duration]);

  return (
    <span ref={ref as React.Ref<HTMLSpanElement>} className={className}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
