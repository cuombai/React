import { useState, useEffect } from "react";
import "./HomeHead.css";

import slide1 from './assets/slide1.jpg';
import slide2 from './assets/slide2.jpg';
import slide3 from './assets/slide3.jpg';

const images = [slide1, slide2, slide3];

function HomeHead() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="home-header">
      <div className="slider">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index + 1}`}
            className={index === current ? "active" : ""}
          />
        ))}
      </div>
      <div className="intro-text">
        <h1>Unleash Your Brand’s Brilliance</h1>
        <p>Where design meets emotion, and every pixel tells a story.</p>
      </div>
    </header>
  );
}

export default HomeHead;
