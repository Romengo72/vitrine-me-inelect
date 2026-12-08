import { useState, useEffect, useRef, type RefObject } from 'react';

export function useInView(
  options?: IntersectionObserverInit & { once?: boolean }
): [RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const { once = true, ...observerOptions } = options || {};

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold: 0.1, ...observerOptions }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [once, observerOptions.threshold]);

  return [ref, isInView];
}
