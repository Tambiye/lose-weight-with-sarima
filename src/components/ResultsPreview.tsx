const ResultsPreview = () => {
  const images = [
    "/images/IMG-20251216-WA0001.jpg",
    "/images/IMG-20251216-WA0002.jpg",
    "/images/IMG-20251216-WA0003.jpg",
    "/images/IMG-20251216-WA0004.jpg",
  ];

  return (
    <section className="results-preview">
      {images.map((src, index) => (
        <figure className="results-card" key={index}>
          <img
            src={src}
            alt={`Client result ${index + 1}`}
            loading="lazy"
          />
        </figure>
      ))}
    </section>
  );
};

export default ResultsPreview;
