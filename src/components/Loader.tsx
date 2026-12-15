import { useEffect, useRef } from 'react';
import { playPreloader } from '../lib/preloader';

interface LoaderProps {
  /** Called while the overlay is still lifting: the hero starts building itself underneath. */
  onReveal: () => void;
  /** Called when the overlay is gone. */
  onComplete: () => void;
}

/** Opening sequence: KAUSHAL flies out of a bar of light, scrambles into BANGINWAR, then the surname travels to its place in the hero. */
export const Loader = ({ onReveal, onComplete }: LoaderProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  // Keep the latest callbacks in refs so the sequence runs once and is never restarted by a re-render.
  const revealRef = useRef(onReveal);
  const completeRef = useRef(onComplete);
  revealRef.current = onReveal;
  completeRef.current = onComplete;

  useEffect(() => {
    if (!rootRef.current) return;
    return playPreloader(rootRef.current, {
      first: 'KAUSHAL',
      second: 'BANGINWAR',
      subline: 'Co-Founder & CTO, Bizleap',
      onReveal: () => revealRef.current(),
      onDone: () => completeRef.current(),
    });
  }, []);

  return <div ref={rootRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden" />;
};