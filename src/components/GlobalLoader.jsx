import { useEffect, useState } from 'react';
import { Cake } from 'lucide-react';
import { BIRTHDAY_CONFIG, getAllBirthdayImages } from '../config/birthdayData';

const preloadedImageCache = [];

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    preloadedImageCache.push(img);
    const finish = () => resolve();
    img.onload = finish;
    img.onerror = finish;
    img.src = src;
    if (img.complete) finish();
  });
}

function preloadAudio(src) {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    const audio = new Audio();
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = setTimeout(finish, 2500);
    audio.addEventListener('canplaythrough', () => {
      clearTimeout(timer);
      finish();
    }, { once: true });
    audio.addEventListener('error', () => {
      clearTimeout(timer);
      finish();
    }, { once: true });
    audio.preload = 'auto';
    audio.src = src;
    audio.load();
  });
}

export default function GlobalLoader({ onReady }) {
  const [progress, setProgress] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    let active = true;
    const imageUrls = getAllBirthdayImages();
    const tasks = [
      ...imageUrls.map((url) => () => preloadImage(url)),
      ...(BIRTHDAY_CONFIG.audioUrl ? [() => preloadAudio(BIRTHDAY_CONFIG.audioUrl)] : []),
    ];

    const total = Math.max(tasks.length, 1);
    let completed = 0;
    const minDisplayDelay = new Promise((resolve) => setTimeout(resolve, 600));

    const runAll = Promise.all(
      tasks.map((task) =>
        task().finally(() => {
          completed += 1;
          if (active) {
            setProgress(Math.round((completed / total) * 100));
          }
        })
      )
    );

    Promise.all([runAll, minDisplayDelay]).then(() => {
      if (!active) return;
      setProgress(100);
      setTimeout(() => {
        if (!active) return;
        setIsHidden(true);
        onReady?.();
      }, 220);
      setTimeout(() => {
        if (!active) return;
        setIsRemoved(true);
      }, 1020);
    });

    return () => {
      active = false;
    };
  }, [onReady]);

  if (isRemoved) return null;

  return (
    <div
      className={`global-loader ${isHidden ? 'global-loader--done' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="กำลังเตรียมเซอร์ไพรส์วันเกิดให้มิวสิค"
    >
      <div className="loader-card">
        <div className="loader-icon-wrap" aria-hidden="true">
          <Cake size={30} strokeWidth={1.7} />
        </div>
        <h2 className="loader-title">กำลังเตรียมเค้กและเสียงเพลง...</h2>
        <p className="loader-subtitle">Happy Birthday to {BIRTHDAY_CONFIG.recipientName} ✨</p>
        <div className="loader-track" aria-hidden="true">
          <div className="loader-fill" style={{ inlineSize: `${progress}%` }} />
        </div>
        <span className="loader-percent">{progress}%</span>
      </div>
    </div>
  );
}
