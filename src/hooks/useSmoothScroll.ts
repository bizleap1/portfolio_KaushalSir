import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;

export const getLenis = () => lenisInstance;

export const HEADER_OFFSET = 72;
export const getHeaderOffset = () => (typeof window !== 'undefined' && window.innerWidth >= 768 ? 72 : 64);

export const scrollToSection = (hash: string, immediate = false) => {
  if (typeof window === 'undefined' || !hash) return;
  const targetId = hash.replace(/^\/?#/, '');
  const element = document.getElementById(targetId);
  if (!element) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isImmediate = immediate || prefersReducedMotion;
  const currentOffset = getHeaderOffset();

  if (lenisInstance) {
    lenisInstance.scrollTo(element, {
      offset: -currentOffset,
      immediate: isImmediate,
      duration: isImmediate ? 0 : 0.85,
    });
  } else {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - currentOffset;
    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: isImmediate ? 'auto' : 'smooth',
    });
  }
};

export const scrollToTop = (immediate = false) => {
  if (typeof window === 'undefined') return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isImmediate = immediate || prefersReducedMotion;

  if (lenisInstance) {
    lenisInstance.scrollTo(0, {
      immediate: isImmediate,
      duration: isImmediate ? 0 : 0.75,
    });
  } else {
    window.scrollTo({
      top: 0,
      behavior: isImmediate ? 'auto' : 'smooth',
    });
  }
};

export const useSmoothScroll = () => {
  useEffect(() => {
    // If user prefers reduced motion, disable smooth scrolling library
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenisInstance = lenis;

    // integrate with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisInstance = null;
      lenis.destroy();
      gsap.ticker.remove(tickerCb);
    };
  }, []);
};

