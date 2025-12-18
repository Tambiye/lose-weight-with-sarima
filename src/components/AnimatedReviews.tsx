import { useEffect, useState } from "react";

const AnimatedReviews = () => {
const reviews = [
  "🔥 50+ lives changed through healthy, sustainable weight loss",
  "💪 50+ real people. Real results. Real change.",
  "✨ 50+ transformations — and counting!",
  "🥗🏃‍♀️ Not a quick fix. A true lifestyle change."
];


  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 4000); // change every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="reviews">
      {reviews[current]}
    </span>
  );
};

export default AnimatedReviews;
