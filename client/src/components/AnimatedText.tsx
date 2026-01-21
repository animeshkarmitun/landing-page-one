import { useEffect, useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * AnimatedText Component
 * Renders text with staggered letter animations
 * Design: Minimalist Brutalism - kinetic typography with glitch effects
 */

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  glitch?: boolean;
}

export default function AnimatedText({
  text,
  className = '',
  delay = 0,
  stagger = 50,
  glitch = false,
}: AnimatedTextProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 });
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (!isVisible) return;

    lettersRef.current.forEach((letter, index) => {
      if (letter) {
        letter.style.animation = `none`;
        letter.offsetHeight; // Trigger reflow
        letter.style.animation = `slideInLetter 0.6s ease-out ${delay + index * stagger}ms forwards`;
      }
    });
  }, [isVisible, delay, stagger]);

  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className={className}>
      <style>{`
        @keyframes slideInLetter {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glitchLetter {
          0%, 100% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(2px, -2px);
          }
          60% {
            transform: translate(-2px, -2px);
          }
          80% {
            transform: translate(2px, 2px);
          }
        }

        .letter {
          display: inline-block;
          opacity: 0;
        }

        .letter.glitch {
          animation: glitchLetter 0.3s infinite !important;
        }
      `}</style>

      {text.split('').map((letter, index) => (
        <span
          key={index}
          ref={(el) => {
            if (el) lettersRef.current[index] = el;
          }}
          className={`letter ${glitch ? 'glitch' : ''}`}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </div>
  );
}
