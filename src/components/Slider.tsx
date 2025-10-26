import React, { useState, useEffect } from "react";

const slides = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
];

export default function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((currentIndex - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentIndex((currentIndex + 1) % slides.length);
  };

  return (
    <section className="slider">
      {slides.map((url, i) => (
        <div
          key={i}
          className={`slide ${i === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${url})` }}
        ></div>
      ))}
      <div className="controls">
        <span className="prev" onClick={prevSlide}>&#10094;</span>
        <span className="next" onClick={nextSlide}>&#10095;</span>
      </div>
    </section>
  );
}
