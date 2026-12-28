"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';

export default function MotionProvider() {
  const pathname = usePathname();
  const { language } = useApp();

  useEffect(() => {
    const selector = [
      'main section:not(:first-child) h2',
      'main section:not(:first-child) h3',
      'main section:not(:first-child) h4',
      'main section:not(:first-child) p',
      'main section:not(:first-child) li',
      'main section:not(:first-child) article',
      'main section:not(:first-child) img',
      'main #services .grid > a',
      'main #tools .grid > div',
    ].join(', ');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          } else {
            entry.target.classList.remove('reveal-visible');
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -16px 0px',
      }
    );

    const frame = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        element.classList.add('reveal-element');
        const rect = element.getBoundingClientRect();
        // Immediately show elements already inside the initial viewport to prevent mobile flash
        if (rect.top < window.innerHeight * 0.95) {
          element.classList.add('reveal-visible');
        }
        observer.observe(element);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname, language]);

  return null;
}
