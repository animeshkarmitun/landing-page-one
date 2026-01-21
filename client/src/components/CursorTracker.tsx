import { useEffect, useRef } from 'react';

/**
 * CursorTracker Component
 * Custom cursor with trailing particles and interactive feedback
 * Design: Minimalist Brutalism - aggressive interactive feedback
 */

export default function CursorTracker() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement[]>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Update main cursor
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      // Create trail particles
      if (Math.random() > 0.7) {
        createTrailParticle(e.clientX, e.clientY);
      }
    };

    const createTrailParticle = (x: number, y: number) => {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = '4px';
      particle.style.height = '4px';
      particle.style.backgroundColor = '#00FFFF';
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '9999';
      particle.style.boxShadow = '0 0 8px #00FFFF';
      particle.style.opacity = '1';
      particle.style.transition = 'opacity 0.5s ease-out';

      document.body.appendChild(particle);

      // Animate particle fade out
      setTimeout(() => {
        particle.style.opacity = '0';
      }, 10);

      // Remove particle after animation
      setTimeout(() => {
        document.body.removeChild(particle);
      }, 500);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        /* Hide default cursor */
        * {
          cursor: none !important;
        }

        /* Custom cursor */
        .custom-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          border: 2px solid #00FFFF;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 10px #00FFFF, inset 0 0 10px #00FFFF;
          transition: all 0.1s ease-out;
        }

        .custom-cursor::after {
          content: '';
          position: absolute;
          width: 4px;
          height: 4px;
          background-color: #00FFFF;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 5px #00FFFF;
        }

        /* Hide cursor on interactive elements */
        button:hover .custom-cursor,
        a:hover .custom-cursor {
          width: 30px;
          height: 30px;
          box-shadow: 0 0 20px #00FFFF, inset 0 0 20px #00FFFF;
        }
      `}</style>

      <div ref={cursorRef} className="custom-cursor" />
    </>
  );
}
