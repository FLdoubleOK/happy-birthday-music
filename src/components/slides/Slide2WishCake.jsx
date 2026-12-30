import { useCallback, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Flame, RotateCcw, Wind } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthdayData';

const WISH_CONFETTI = ['#f472a1', '#ffb3d1', '#ffe3a8', '#e6c391', '#ffffff'];

export default function Slide2WishCake({ onNext }) {
  const {
    eyebrow,
    title,
    instruction,
    blowAllLabel,
    relightLabel,
    wishesUnlockedTitle,
    wishesUnlockedText,
    candles,
    nextLabel,
  } = BIRTHDAY_CONFIG.slide2;

  const [blownIds, setBlownIds] = useState([]);
  const allBlown = blownIds.length === candles.length;

  const fireWishConfetti = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 80,
      spread: 76,
      origin: { y: 0.56 },
      colors: WISH_CONFETTI,
    });
    setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0.12, y: 0.65 },
        colors: WISH_CONFETTI,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 0.88, y: 0.65 },
        colors: WISH_CONFETTI,
      });
    }, 280);
  }, []);

  const blowCandle = (id) => {
    if (blownIds.includes(id)) return;
    const next = [...blownIds, id];
    setBlownIds(next);
    if (next.length === candles.length) {
      fireWishConfetti();
    }
  };

  const blowAllCandles = () => {
    if (allBlown) return;
    setBlownIds(candles.map((c) => c.id));
    fireWishConfetti();
  };

  const relightCandles = () => {
    setBlownIds([]);
  };

  return (
    <section className="glass-card" aria-labelledby="slide2-heading">
      <p className="slide-eyebrow">{eyebrow}</p>
      <h1 id="slide2-heading" className="slide-heading">
        {title}
      </h1>
      <p className="slide-subtitle">{instruction}</p>

      <div className="cake-stage">
        <div className="cake-visual" aria-label="เค้กวันเกิดของมิวสิคพร้อมเทียน 3 เล่ม">
          <div className="candles-row">
            {candles.map((candle) => {
              const isBlown = blownIds.includes(candle.id);
              return (
                <button
                  key={candle.id}
                  id={`candle-btn-${candle.id}`}
                  type="button"
                  className="candle-btn"
                  disabled={isBlown}
                  onClick={() => blowCandle(candle.id)}
                  aria-label={
                    isBlown
                      ? `เทียนเล่มที่ ${candle.id} ดับแล้ว`
                      : `เป่าเทียนเล่มที่ ${candle.id} (${candle.label})`
                  }
                >
                  <span className="candle-flame-box" aria-hidden="true">
                    {!isBlown ? (
                      <span className="candle-flame" />
                    ) : (
                      <span className="candle-smoke" />
                    )}
                  </span>
                  <span className="candle-wick" aria-hidden="true" />
                  <span
                    className="candle-stick"
                    style={{ '--candle-color': candle.color }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="cake-body" aria-hidden="true">
            <div className="cake-icing" />
            <span className="cake-ribbon-tag">Music</span>
          </div>
          <div className="cake-plate" aria-hidden="true" />
        </div>

        <div className="candle-status-row" aria-live="polite">
          {candles.map((candle) => {
            const isBlown = blownIds.includes(candle.id);
            return (
              <span
                key={candle.id}
                className={`candle-chip ${isBlown ? 'candle-chip--done' : ''}`}
              >
                {isBlown ? '✨ ' : '🕯️ '}
                {candle.label}
              </span>
            );
          })}
        </div>
      </div>

      {allBlown ? (
        <div className="wish-celebration-box" role="status" aria-live="polite">
          <h2>{wishesUnlockedTitle}</h2>
          <p>{wishesUnlockedText}</p>
        </div>
      ) : null}

      <div className="action-row">
        {!allBlown ? (
          <button
            id="blow-all-candles-btn"
            type="button"
            className="primary-btn"
            onClick={blowAllCandles}
          >
            <Wind size={18} aria-hidden="true" />
            <span>{blowAllLabel}</span>
          </button>
        ) : (
          <>
            <button
              id="relight-candles-btn"
              type="button"
              className="secondary-btn"
              onClick={relightCandles}
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>{relightLabel}</span>
            </button>

            <button
              id="slide2-next-btn"
              type="button"
              className="primary-btn"
              onClick={onNext}
            >
              <span>{nextLabel}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {!allBlown && (
        <p className="pin-hint">
          <Flame size={13} style={{ display: 'inline', verticalAlign: '-2px' }} /> เหลือเทียนอีก{' '}
          {candles.length - blownIds.length} เล่ม
        </p>
      )}
    </section>
  );
}
