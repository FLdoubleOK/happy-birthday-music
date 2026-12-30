import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, VolumeX } from 'lucide-react';
import { BIRTHDAY_CONFIG } from './config/birthdayData';
import GlobalLoader from './components/GlobalLoader';
import FloatingMelodyParticles from './components/FloatingMelodyParticles';
import Slide0Unlock from './components/slides/Slide0Unlock';
import Slide1Greeting from './components/slides/Slide1Greeting';
import Slide2WishCake from './components/slides/Slide2WishCake';
import Slide3SweetNotes from './components/slides/Slide3SweetNotes';
import Slide4GalleryLetter from './components/slides/Slide4GalleryLetter';
import Slide5GiftReveal from './components/slides/Slide5GiftReveal';
import './App.css';

const TOTAL_SLIDES = 6;
const FADE_DURATION_MS = 780;

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [transitionPhase, setTransitionPhase] = useState('idle');
  const [particlesPaused, setParticlesPaused] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const audioRef = useRef(null);
  const transitionTimerRef = useRef(null);
  const enterFrameRef = useRef(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(BIRTHDAY_CONFIG.audioUrl);
    audio.loop = true;
    audio.volume = 0.36;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      clearTimeout(transitionTimerRef.current);
      cancelAnimationFrame(enterFrameRef.current);
    };
  }, []);

  const startMusicIfAllowed = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio
      .play()
      .then(() => setAudioPlaying(true))
      .catch(() => {});
  }, []);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setAudioPlaying(true))
        .catch(() => setAudioPlaying(false));
    } else {
      audio.pause();
      setAudioPlaying(false);
    }
  }, []);

  const goToSlide = useCallback((nextIndex) => {
    if (isTransitioningRef.current) return;
    if (nextIndex < 0 || nextIndex >= TOTAL_SLIDES) return;

    isTransitioningRef.current = true;
    setTransitionPhase('exiting');

    clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      setCurrentSlide(nextIndex);
      setTransitionPhase('entering');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      cancelAnimationFrame(enterFrameRef.current);
      enterFrameRef.current = requestAnimationFrame(() => {
        enterFrameRef.current = requestAnimationFrame(() => {
          setTransitionPhase('idle');
          isTransitioningRef.current = false;
        });
      });
    }, FADE_DURATION_MS);
  }, []);

  const handleUnlock = useCallback(() => {
    startMusicIfAllowed();
    goToSlide(1);
  }, [goToSlide, startMusicIfAllowed]);

  const handleNext = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const handleRestart = useCallback(() => {
    goToSlide(1);
  }, [goToSlide]);

  const isLuxuryTheme = currentSlide === 5;

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide0Unlock onUnlock={handleUnlock} />;
      case 1:
        return <Slide1Greeting onNext={handleNext} />;
      case 2:
        return <Slide2WishCake onNext={handleNext} />;
      case 3:
        return <Slide3SweetNotes onNext={handleNext} />;
      case 4:
        return <Slide4GalleryLetter onNext={handleNext} />;
      case 5:
        return <Slide5GiftReveal onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  return (
    <>
      <GlobalLoader onReady={() => setIsLoaded(true)} />

      <div
        className="app-shell"
        data-theme={isLuxuryTheme ? 'luxury' : 'blush'}
        aria-hidden={!isLoaded}
      >
        <FloatingMelodyParticles paused={particlesPaused} />

        <header className="top-bar" aria-label="ตัวควบคุมหน้าเว็บวันเกิด">
          <div className="top-bar__group">
            <div className="progress-pill" aria-live="polite">
              <span>{currentSlide === 0 ? 'HBD Music' : `${currentSlide} / ${TOTAL_SLIDES - 1}`}</span>
              <span className="progress-dots" aria-hidden="true">
                {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`progress-dot ${
                      idx === currentSlide
                        ? 'progress-dot--active'
                        : idx < currentSlide
                          ? 'progress-dot--done'
                          : ''
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>

          <div className="top-bar__group">
            <button
              id="toggle-particles-btn"
              type="button"
              className="icon-pill-btn"
              onClick={() => setParticlesPaused((prev) => !prev)}
              aria-label={particlesPaused ? 'เล่นแอนิเมชันพื้นหลัง' : 'หยุดแอนิเมชันพื้นหลัง'}
              title={particlesPaused ? 'เล่นพื้นหลัง' : 'หยุดพื้นหลัง'}
            >
              {particlesPaused ? <Play size={15} /> : <Pause size={15} />}
              <span className="icon-pill-btn__label">{particlesPaused ? 'เล่นเอฟเฟกต์' : 'หยุดเอฟเฟกต์'}</span>
            </button>

            <button
              id="toggle-audio-btn"
              type="button"
              className="icon-pill-btn"
              onClick={toggleAudio}
              aria-label={audioPlaying ? 'ปิดเพลงวันเกิด' : 'เปิดเพลงวันเกิด'}
              title={audioPlaying ? 'ปิดเพลง' : 'เปิดเพลง Happy Birthday'}
            >
              {audioPlaying ? <Music size={15} /> : <VolumeX size={15} />}
              <span className="icon-pill-btn__label">{audioPlaying ? 'เพลงวันเกิด' : 'เปิดเพลง'}</span>
            </button>
          </div>
        </header>

        <main className="slide-stage">
          <div
            className={`slide-transition ${
              transitionPhase === 'exiting'
                ? 'slide-transition--exiting'
                : transitionPhase === 'entering'
                  ? 'slide-transition--entering'
                  : ''
            }`}
          >
            {renderSlide()}
          </div>
        </main>
      </div>
    </>
  );
}
