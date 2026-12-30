import { useCallback, useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthdayData';
import { useRunawayButton } from '../../hooks/useRunawayButton';

const LUXURY_CONFETTI = ['#e8c798', '#f6dcb8', '#f472a1', '#ffffff', '#d4a668'];

export default function Slide5GiftReveal({ onRestart }) {
  const { eyebrow, title, subtitle, details, yesLabel, noLabel, teaseMessages, giftReveal } =
    BIRTHDAY_CONFIG.slide5;
  const [opened, setOpened] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);

  const handleDodge = useCallback(() => {
    setDodgeCount((c) => c + 1);
  }, []);

  const {
    arenaRef,
    yesRef,
    noBtnRef,
    pos,
    handleArenaPointerMove,
    handleButtonEscape,
  } = useRunawayButton({
    active: !opened,
    onDodge: handleDodge,
  });

  const handleOpenGift = () => {
    setOpened(true);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 95,
        spread: 84,
        origin: { y: 0.56 },
        colors: LUXURY_CONFETTI,
      });
      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 58,
          origin: { x: 0.1, y: 0.65 },
          colors: LUXURY_CONFETTI,
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 58,
          origin: { x: 0.9, y: 0.65 },
          colors: LUXURY_CONFETTI,
        });
      }, 300);
    }
  };

  return (
    <section className="glass-card glass-card--luxury" aria-labelledby="slide5-heading">
      <p className="slide-eyebrow">{opened ? giftReveal.badge : eyebrow}</p>
      <h1 id="slide5-heading" className="luxury-heading">
        {opened ? giftReveal.title : title}
      </h1>
      <span className="luxury-divider" aria-hidden="true" />

      {!opened ? (
        <>
          <p className="slide-subtitle">{subtitle}</p>

          <div className="luxury-meta-grid">
            {details.map((item) => (
              <div key={item.label} className="luxury-meta-item">
                <span className="luxury-meta-item__label">{item.label}</span>
                <span className="luxury-meta-item__value">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="memory-dialog__tease" aria-live="polite">
            {dodgeCount > 0 ? teaseMessages[(dodgeCount - 1) % teaseMessages.length] : ''}
          </p>

          <div
            ref={arenaRef}
            className="evade-arena evade-arena--luxury"
            onPointerMove={handleArenaPointerMove}
          >
            <div ref={yesRef} className="evade-yes-wrap">
              <button
                id="gift-yes-btn"
                type="button"
                className="primary-btn"
                onClick={handleOpenGift}
              >
                <Gift size={17} aria-hidden="true" />
                <span>{yesLabel}</span>
              </button>
            </div>

            <button
              ref={noBtnRef}
              id="gift-no-btn"
              type="button"
              tabIndex={-1}
              className="evade-no-btn"
              style={{
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
              }}
              onPointerEnter={handleButtonEscape}
              onPointerDown={handleButtonEscape}
              onMouseEnter={handleButtonEscape}
              onTouchStart={handleButtonEscape}
              onClick={handleButtonEscape}
              aria-label={noLabel}
            >
              {noLabel}
            </button>
          </div>
        </>
      ) : (
        <div className="gift-reveal" aria-live="polite">
          <div className="cash-voucher-card" role="region" aria-label="บัตรของขวัญเงินสด 1,000 บาท">
            <span className="cash-voucher-card__tag">OFFICIAL BIRTHDAY GIFT VOUCHER</span>
            <p className="cash-voucher-card__amount">{giftReveal.amountDisplay}</p>
            <p className="cash-voucher-card__words">{giftReveal.amountWords}</p>
          </div>

          <div className="gift-photo-frame">
            <img
              src={giftReveal.image}
              alt={giftReveal.imageAlt}
              className="gift-photo"
            />
          </div>

          <p className="gift-location">
            <Sparkles size={16} aria-hidden="true" />
            <span>{giftReveal.location}</span>
          </p>

          <div className="luxury-meta-grid">
            {(giftReveal.details || details).map((item) => (
              <div key={item.label} className="luxury-meta-item">
                <span className="luxury-meta-item__label">{item.label}</span>
                <span className="luxury-meta-item__value">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="gift-note">{giftReveal.note}</p>

          <button
            id="restart-bday-btn"
            type="button"
            className="secondary-btn"
            onClick={onRestart}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>ดูการ์ดวันเกิดอีกครั้ง</span>
          </button>
        </div>
      )}
    </section>
  );
}
