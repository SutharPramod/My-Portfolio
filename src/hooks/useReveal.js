
import { useRef, useState, useEffect } from "react";

export default function useReveal(onChange) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);

          if (typeof onChange === "function") {
            onChange(
              true,
              entry.target,
              entry.intersectionRatio
            );
          }

          // Reveal only once.
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [onChange]);

  return [ref, visible];
}
