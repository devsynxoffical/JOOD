import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 22 + 8;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          setTimeout(() => {
            setGone(true);
            if (onDone) onDone();
          }, 900);
        }, 350);
      }
      setProgress(Math.min(100, Math.floor(current)));
    }, 140);

    return () => {
      clearInterval(interval);
    };
  }, [onDone]);

  if (gone) return null;

  return (
    <div className={`preloader bg-[#F8FAFC] text-[#0B1F3A] ${done ? 'done' : ''}`}>
      <div className="loader-mark !w-auto !h-auto !bg-none !bg-transparent px-2">
        <Logo className="h-40 w-auto" />
      </div>
      <div className="loader-bar !bg-[#0B1F3A]/10 mt-8">
        <span style={{ width: `${progress}%` }} className="!bg-gradient-to-r !from-[#CBD5E1] !to-[#B8862B]" />
      </div>
      <div className="loader-text text-[#64748B] tracking-[0.4em] text-[10px] uppercase font-semibold mt-6">Built well, built on time</div>
      <div className="mt-4 text-xs tracking-[0.3em] text-[#0B1F3A]/70 font-mono font-semibold">{progress}%</div>
    </div>
  );
}
