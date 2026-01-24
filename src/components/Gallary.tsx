import { useState } from "react";

const images = [
  "/images/g1.png",
  "/images/g2.png",
  "/images/g14.png",
  "/images/g4.png",
  "/images/g5.png",
  "/images/g6.png",
  "/images/g7.png",
  "/images/g13.png",
  "/images/g9.png",
  "/images/g10.png",
  "/images/g11.png",
  "/images/g12.png",
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  const handleClick = (img: string) => {
    if (window.innerWidth <= 768) return; // prevent modal on mobile
    setSelected(img);
  };

  return (
    <>
      <div className="results-grid">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Transformation ${i + 1}`}
            onClick={() => handleClick(img)}
            loading="lazy"
          />
        ))}
      </div>

      {selected && (
        <div className="image-modal" onClick={() => setSelected(null)}>
          <img src={selected} alt="Zoomed" />
          <span
            className="close"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(null);
            }}
          >
            &times;
          </span>
        </div>
      )}
    </>
  );
}
