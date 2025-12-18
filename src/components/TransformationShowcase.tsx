import { useEffect, useState, useRef } from "react";

const TransformationShowcase = () => {
  const TOTAL_IMAGES = 76;
  const INTERVAL = 3500;

  const images = Array.from({ length: TOTAL_IMAGES }, (_, i) => {
    const num = String(i + 1).padStart(4, "0");
    return `/images/IMG-20251216-WA${num}.jpg`;
  
  }).slice(4); // removes first 4 images


  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () =>
    setIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    if (paused) return;

    timerRef.current = window.setInterval(next, INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section
      className="transformation-showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-progress={index + 1}
      data-total={images.length}
    >
      <div className="image-frame">
        <img
          key={index}
          src={images[index]}
          alt={`Client transformation ${index + 1}`}
          loading="lazy"
        />
      </div>

      <div className="controls">
        <button onClick={prev} aria-label="Previous">‹</button>
        <span className="counter">
          {index + 1} / {images.length}
        </span>
        <button onClick={next} aria-label="Next">›</button>
      </div>

      <div className="progress">
        <div className="bar" />
      </div>
    </section>
  );
};

export default TransformationShowcase;
