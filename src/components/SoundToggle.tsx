import { useEffect, useRef, useState } from 'react';

interface SoundToggleProps {
  darkInk: boolean;
}

export function SoundToggle({ darkInk }: SoundToggleProps) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  const toggleSound = () => {
    if (!playing) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!ctxRef.current) {
          const ctx = new AudioCtx();
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc1.type = 'sine';
          osc1.frequency.value = 174; // Warm soothing Solfeggio tone
          osc2.type = 'sine';
          osc2.frequency.value = 261;
          gain.gain.value = 0.025;
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);
          osc1.start();
          osc2.start();
          ctxRef.current = ctx;
          gainRef.current = gain;
        } else {
          void ctxRef.current.resume();
          if (gainRef.current) {
            gainRef.current.gain.value = 0.025;
          }
        }
      } catch {
        // Fallback visual toggle only if Web Audio is blocked
      }
      setPlaying(true);
    } else {
      if (ctxRef.current && gainRef.current) {
        gainRef.current.gain.value = 0;
        void ctxRef.current.suspend();
      }
      setPlaying(false);
    }
  };

  const barColor = darkInk ? 'bg-[#141216]' : 'bg-[#ffffff]';

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={playing ? 'Couper le son ambiant' : 'Activer le son ambiant'}
      aria-pressed={playing}
      className={`fixed left-[18px] bottom-[22px] md:left-[22px] z-40 flex items-end gap-[3px] h-[22px] p-1 cursor-pointer transition-colors ${
        playing ? '' : 'eq-paused'
      }`}
    >
      <span className={`w-[2px] h-full ${barColor} eq-bar eq-bar-1`} />
      <span className={`w-[2px] h-full ${barColor} eq-bar eq-bar-2`} />
      <span className={`w-[2px] h-full ${barColor} eq-bar eq-bar-3`} />
      <span className={`w-[2px] h-full ${barColor} eq-bar eq-bar-4`} />
      <span className={`w-[2px] h-full ${barColor} eq-bar eq-bar-5`} />
    </button>
  );
}
