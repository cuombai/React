import React, { useState } from 'react';
import { TiChevronLeftOutline, TiChevronRightOutline } from 'react-icons/ti';

const IMAGES = [
  '/public/slide1.jpg',
  '/public/slide2.jpg',
  '/public/slide3.jpg',
  '/public/slide1.jpg',
  '/public/slide2.jpg'
];

const ImageSlider = () => {
  const [active, setActive] = useState(0);
  const count = IMAGES.length;

  return (
    <div className="image-slider">
      {active > 0 && (
        <button className="nav left" onClick={() => setActive((i) => Math.max(i - 1, 0))}>
          <TiChevronLeftOutline />
        </button>
      )}

      {IMAGES.map((src, i) => (
        <div
          key={i}
          className="image-container"
          style={{
            "--active": i === active ? 1 : 0,
            "--offset": (active - i) / 3,
            "--direction": Math.sign(active - i),
            pointerEvents: active === i ? "auto" : "none",
            opacity: i === active ? 1 : 0,
            display: i === active ? "block" : "none"
          }}
        >
          <img src={src} alt={`Slide ${i + 1}`} className="slide-image" />
        </div>
      ))}

      {active < count - 1 && (
        <button className="nav right" onClick={() => setActive((i) => Math.min(i + 1, count - 1))}>
          <TiChevronRightOutline />
        </button>
      )}
    </div>
  );
};

export default ImageSlider;
