/**
 * Floating hearts and subtle musical notes in 3 sizes (sm, md, lg) tailored for Music's birthday.
 */

const PARTICLES = [
  // Small (sm)
  { id: 1, kind: 'heart', size: 'sm', x: '6%', duration: '13s', delay: '-2s', drift: '18px', rot: '-12deg', opacity: 0.44, staticY: '16%', color: 'rgba(244, 114, 161, 0.46)', luxury: 'rgba(232, 199, 152, 0.28)' },
  { id: 2, kind: 'note', size: 'sm', x: '19%', duration: '15s', delay: '-8s', drift: '-20px', rot: '14deg', opacity: 0.42, staticY: '62%', color: 'rgba(224, 87, 136, 0.44)', luxury: 'rgba(232, 199, 152, 0.28)' },
  { id: 3, kind: 'heart', size: 'sm', x: '42%', duration: '12.5s', delay: '-5s', drift: '16px', rot: '-8deg', opacity: 0.38, staticY: '28%', color: 'rgba(249, 148, 185, 0.5)', luxury: 'rgba(229, 163, 188, 0.24)' },
  { id: 4, kind: 'note', size: 'sm', x: '65%', duration: '14.5s', delay: '-11s', drift: '-18px', rot: '10deg', opacity: 0.42, staticY: '80%', color: 'rgba(244, 114, 161, 0.44)', luxury: 'rgba(232, 199, 152, 0.26)' },
  { id: 5, kind: 'heart', size: 'sm', x: '87%', duration: '13.5s', delay: '-3.5s', drift: '-14px', rot: '-14deg', opacity: 0.4, staticY: '36%', color: 'rgba(255, 133, 179, 0.46)', luxury: 'rgba(229, 163, 188, 0.24)' },
  { id: 6, kind: 'note', size: 'sm', x: '54%', duration: '16s', delay: '-1s', drift: '20px', rot: '11deg', opacity: 0.36, staticY: '52%', color: 'rgba(244, 114, 161, 0.4)', luxury: 'rgba(232, 199, 152, 0.24)' },

  // Medium (md)
  { id: 7, kind: 'note', size: 'md', x: '12%', duration: '17s', delay: '-6s', drift: '26px', rot: '12deg', opacity: 0.36, staticY: '42%', color: 'rgba(244, 114, 161, 0.38)', luxury: 'rgba(232, 199, 152, 0.22)' },
  { id: 8, kind: 'heart', size: 'md', x: '33%', duration: '19s', delay: '-13s', drift: '-24px', rot: '-10deg', opacity: 0.34, staticY: '74%', color: 'rgba(250, 154, 189, 0.44)', luxury: 'rgba(229, 163, 188, 0.2)' },
  { id: 9, kind: 'note', size: 'md', x: '50%', duration: '16.5s', delay: '-4s', drift: '22px', rot: '8deg', opacity: 0.32, staticY: '18%', color: 'rgba(232, 102, 148, 0.34)', luxury: 'rgba(232, 199, 152, 0.2)' },
  { id: 10, kind: 'heart', size: 'md', x: '75%', duration: '18s', delay: '-8.5s', drift: '-26px', rot: '-15deg', opacity: 0.36, staticY: '60%', color: 'rgba(244, 114, 161, 0.38)', luxury: 'rgba(232, 199, 152, 0.22)' },
  { id: 11, kind: 'note', size: 'md', x: '92%', duration: '17.5s', delay: '-14s', drift: '-18px', rot: '9deg', opacity: 0.32, staticY: '15%', color: 'rgba(250, 154, 189, 0.42)', luxury: 'rgba(229, 163, 188, 0.18)' },

  // Large (lg)
  { id: 12, kind: 'heart', size: 'lg', x: '5%', duration: '23s', delay: '-10s', drift: '30px', rot: '-8deg', opacity: 0.25, staticY: '78%', color: 'rgba(246, 134, 174, 0.3)', luxury: 'rgba(232, 199, 152, 0.15)' },
  { id: 13, kind: 'note', size: 'lg', x: '27%', duration: '25s', delay: '-3s', drift: '-28px', rot: '10deg', opacity: 0.24, staticY: '24%', color: 'rgba(255, 163, 196, 0.36)', luxury: 'rgba(232, 199, 152, 0.15)' },
  { id: 14, kind: 'heart', size: 'lg', x: '61%', duration: '22s', delay: '-16s', drift: '28px', rot: '-11deg', opacity: 0.24, staticY: '48%', color: 'rgba(244, 114, 161, 0.28)', luxury: 'rgba(232, 199, 152, 0.15)' },
  { id: 15, kind: 'note', size: 'lg', x: '84%', duration: '24s', delay: '-7s', drift: '-30px', rot: '9deg', opacity: 0.24, staticY: '84%', color: 'rgba(250, 154, 189, 0.32)', luxury: 'rgba(232, 199, 152, 0.16)' },
];

export default function FloatingMelodyParticles({ paused = false }) {
  return (
    <div
      className={`particles-layer ${paused ? 'particles-layer--paused' : ''}`}
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <svg
          key={p.id}
          viewBox="0 0 24 24"
          className={`floating-particle floating-particle--${p.size}`}
          style={{
            '--p-x': p.x,
            '--p-duration': p.duration,
            '--p-delay': p.delay,
            '--p-drift': p.drift,
            '--p-rot': p.rot,
            '--p-opacity': p.opacity,
            '--p-static-y': p.staticY,
            '--p-color': p.color,
            '--p-luxury': p.luxury,
          }}
        >
          {p.kind === 'heart' ? (
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          ) : (
            <path
              fill="currentColor"
              d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"
            />
          )}
        </svg>
      ))}
    </div>
  );
}
