import { useEffect } from 'react';

/**
 * Fades `.reveal` elements in the first time they enter the viewport.
 * One shared observer for the whole page; each element is unobserved once
 * shown, so there is no ongoing cost after the first scroll-through.
 */
export function useReveal() {
  useEffect(() => {
    window.__appReady = true;
    const elements = Array.from(document.querySelectorAll('.reveal:not(.is-in)'));
    if (!elements.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
