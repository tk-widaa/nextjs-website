"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';

export default function MotionProvider() {
  const pathname = usePathname();
  const { language } = useApp();

  useEffect(() => {
    const selector = [
      'main h1',
      'main h2',
      'main h3',
      'main h4',
      'main p',
      'main li',
      'main article',
      'main .btn-primary',
      'main section img',
      'main #services .grid > a',
      'main #tools .grid > div',
    ].join(', ');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          } else {
            // Remove when leaving viewport so reveal repeats naturally on scroll up/down
            entry.target.classList.remove('reveal-visible');
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const frame = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        element.classList.add('reveal-element');

        if (
          element.matches(
            'main #services .grid > a, main #tools .grid > div, main article, main section .grid > div'
          )
        ) {
          const parent = element.parentElement;
          const cardIndex = parent ? Array.from(parent.children).indexOf(element) : 0;
          element.classList.add('reveal-card');
          (element as HTMLElement).style.setProperty(
            '--reveal-delay',
            `${Math.min(cardIndex, 5) * 70}ms`
          );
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
