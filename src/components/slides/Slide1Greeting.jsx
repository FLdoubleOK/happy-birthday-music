import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Cake } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthdayData';

const PASTEL_CONFETTI = ['#f472a1', '#ffb3d1', '#ffd6e7', '#f5c78e', '#ffffff'];

export default function Slide1Greeting({ onNext }) {
  const { eyebrow, image, imageAlt, objectPosition, heading, subtext, nextLabel } =
    BIRTHDAY_CONFIG.slide1;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.62 },
        colors: PASTEL_CONFETTI,
      });
    }, 320);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="glass-card" aria-labelledby="slide1-heading">
      <p className="slide-eyebrow">{eyebrow}</p>

      <div className="hero-photo-frame hero-photo-frame--portrait">
        <img
          src={image}
          alt={imageAlt}
          className="hero-photo hero-photo--portrait"
          style={objectPosition ? { objectPosition } : undefined}
          fetchPriority="high"
        />
      </div>

      <h1 id="slide1-heading" className="slide-heading">
        {heading}
      </h1>

      <p className="slide-subtitle">{subtext}</p>

      <button
        id="slide1-next-btn"
        type="button"
        className="primary-btn"
        onClick={onNext}
      >
        <Cake size={18} aria-hidden="true" />
        <span>{nextLabel}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </section>
  );
}
