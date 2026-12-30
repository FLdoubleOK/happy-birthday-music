import { useEffect, useRef, useState } from 'react';
import { Gift } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthdayData';

const PIN_LENGTH = 6;

export default function Slide0Unlock({ onUnlock }) {
  const { eyebrow, title, subtitle, buttonLabel } = BIRTHDAY_CONFIG.slide0;
  const [digits, setDigits] = useState(Array(PIN_LENGTH).fill(''));
  const [errorMsg, setErrorMsg] = useState('');
  const [shaking, setShaking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const verifyPin = (pinString) => {
    if (pinString.length < PIN_LENGTH) {
      setErrorMsg('กรอกรหัสวันเกิดให้ครบ 6 หลักก่อนน้า (DDMMYY)');
      setShaking(true);
      setTimeout(() => setShaking(false), 450);
      return;
    }

    if (pinString === BIRTHDAY_CONFIG.passcode) {
      setErrorMsg('');
      setUnlocked(true);
      setTimeout(() => onUnlock(), 360);
    } else {
      setErrorMsg('รหัสยังไม่ถูกน้า ลองใส่อีกทีนะ (ค่าเริ่มต้น 000000)');
      setShaking(true);
      setDigits(Array(PIN_LENGTH).fill(''));
      setTimeout(() => {
        setShaking(false);
        inputRefs.current[0]?.focus();
      }, 450);
    }
  };

  const handleChange = (index, rawValue) => {
    const clean = rawValue.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    const next = [...digits];
    clean.split('').forEach((char, offset) => {
      const targetIdx = index + offset;
      if (targetIdx < PIN_LENGTH) next[targetIdx] = char;
    });
    setDigits(next);
    setErrorMsg('');

    const nextFocus = Math.min(index + clean.length, PIN_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < PIN_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, PIN_LENGTH);
    if (!pasted) return;
    const next = Array(PIN_LENGTH).fill('');
    pasted.split('').forEach((ch, idx) => {
      next[idx] = ch;
    });
    setDigits(next);
    setErrorMsg('');
    inputRefs.current[Math.min(pasted.length, PIN_LENGTH - 1)]?.focus();
  };

  return (
    <section className="glass-card login-card" aria-labelledby="unlock-heading">
      <div className="login-badge-icon" aria-hidden="true">
        <Gift size={28} strokeWidth={1.7} />
      </div>

      <p className="slide-eyebrow">{eyebrow}</p>
      <h1 id="unlock-heading" className="slide-heading">
        {title}
      </h1>
      <p className="slide-subtitle">{subtitle}</p>

      <form
        className="pin-form"
        onSubmit={(e) => {
          e.preventDefault();
          verifyPin(digits.join(''));
        }}
        noValidate
      >
        <div
          className={`pin-grid ${shaking ? 'pin-grid--shake' : ''}`}
          role="group"
          aria-label="รหัสวันเกิด 6 หลัก"
          onPaste={handlePaste}
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              id={`pin-digit-${index + 1}`}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="one-time-code"
              maxLength={6}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              aria-label={`รหัสหลักที่ ${index + 1}`}
              className={`pin-box ${digit ? 'pin-box--filled' : ''}`}
              placeholder="•"
            />
          ))}
        </div>

        <p className="pin-hint">{BIRTHDAY_CONFIG.passcodeHint}</p>

        <p className="pin-error" role="alert" aria-live="assertive">
          {errorMsg}
        </p>

        <button
          id="unlock-submit-btn"
          type="submit"
          className="lock-submit-btn"
          aria-label="เปิดเซอร์ไพรส์วันเกิดให้มิวสิค"
        >
          <span className="lock-submit-btn__emoji" aria-hidden="true">
            {unlocked ? '🎉' : '🎂'}
          </span>
          <span>{unlocked ? 'Happy Birthday!' : buttonLabel}</span>
        </button>
      </form>
    </section>
  );
}
