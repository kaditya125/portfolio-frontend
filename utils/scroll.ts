import React from 'react';

/**
 * Programmatic smooth scroll to a specific element ID.
 * Uses a cubic ease-out timing function for a polished feel.
 */
export const smoothScroll = (targetId: string) => {
  const target = targetId === '#' ? document.body : document.querySelector(targetId);
  if (!target) return;

  const headerOffset = 80;
  const elementPosition = targetId === '#' ? 0 : target.getBoundingClientRect().top;
  const offsetPosition = targetId === '#' ? 0 : elementPosition + window.scrollY - headerOffset;
  
  const startPosition = window.scrollY;
  const distance = offsetPosition - startPosition;
  
  // If distance is negligible, don't animate
  if (Math.abs(distance) < 1) return;

  const duration = 1000; // Duration in ms
  let start: number | null = null;

  // Ease-out Cubic Function: 1 - (1 - t)^3
  // Starts fast, slows down gently at the end
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (timestamp: number) => {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    const percentage = Math.min(progress / duration, 1);
    
    window.scrollTo({
      top: startPosition + distance * easeOutCubic(percentage),
      behavior: 'auto' // Force instant scroll per frame to let JS control the easing
    });

    if (progress < duration) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
};

/**
 * Event handler for anchor links to trigger smooth scroll.
 */
export const smoothScrollTo = (e: React.MouseEvent<HTMLElement> | React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
  e.preventDefault();
  smoothScroll(targetId);
};
