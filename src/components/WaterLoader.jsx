import { useEffect, useState } from "react";

// Text to display with each character animated
const TEXT = "FULL STACK DEVELOPER";

export default function WaterLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 4000);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 4700);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;

    const html = document.documentElement;
    const body = document.body;

    const oldHtmlOverflow = html.style.overflow;
    const oldBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const preventScroll = (e) => e.preventDefault();

    const preventKeyboardScroll = (e) => {
      if (
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]
          .includes(e.key)
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventKeyboardScroll);

    return () => {
      html.style.overflow = oldHtmlOverflow;
      body.style.overflow = oldBodyOverflow;

      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventKeyboardScroll);
    };
  }, [visible]);

  // Split text into individual characters
  const characters = TEXT.split("").map((char, index) => ({
    char: char === " " ? " " : char,
    index,
  }));

  if (!visible) return null;

  return (
    <div
      className={`water-loader ${exiting ? "water-loader-exit" : ""}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="water-loader-content">
        {/* Animated text appearing from middle */}
        <div className="water-animated-text">
          <svg
            viewBox="0 0 1200 300"
            className="water-text-svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <text
              x="600"
              y="185"
              textAnchor="middle"
              fontSize="100"
              fontWeight="900"
              fontFamily="Space Grotesk, sans-serif"
              letterSpacing="1"
              fill="#00ff00"
            >
              {characters.map(({ char, index }) => (
                <tspan
                  key={index}
                  className="water-char"
                  dy={0}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {char}
                </tspan>
              ))}
            </text>
          </svg>
        </div>

        <div className="loader-caption">
          <span className="loader-dot" />
          CRAFTING DIGITAL EXPERIENCES
        </div>

      </div>
    </div>
  );
}