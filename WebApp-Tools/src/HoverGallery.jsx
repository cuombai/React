import React from "react";
import "./HoverGallery.css";

import img1 from "./assets/slide1.jpg";
import img2 from "./assets/slide2.jpg";
import img3 from "./assets/slide3.jpg";

const HoverGallery = () => {
  const images = [img1, img2, img3];

  return (
    <ul className="container">
      <li>
      <img src={img1} alt="Gallery 1" />
      <div className="content">
        <span>
          <h2>Explore More</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus placeat cumque quam aliquam nam eos perferendis earum aspernatur eveniet praesentium rem, expedita temporibus, dignissimos enim quos quis modi? Sunt, voluptatibus!</p>
        </span>
      </div>
    </li>
    <li>
      <img src={img2} alt="Gallery 2" />
      <div className="content">
        <span>
          <h2>Explore More</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus placeat cumque quam aliquam nam eos perferendis earum aspernatur eveniet praesentium rem, expedita temporibus, dignissimos enim quos quis modi? Sunt, voluptatibus!</p>
        </span>
      </div>
    </li>
    <li>
      <img src={img3} alt="Gallery 3" />
      <div className="content">
        <span>
          <h2>Explore More</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus placeat cumque quam aliquam nam eos perferendis earum aspernatur eveniet praesentium rem, expedita temporibus, dignissimos enim quos quis modi? Sunt, voluptatibus!</p>
        </span>
      </div>
    </li>
    </ul>
    // <div className="gallery-container">
    //   {images.map((img, index) => (
    //     <div className="gallery-item" key={index}>
    //       <img src={img} alt={`Gallery ${index + 1}`} />
    //       <div className="overlay">
    //         <h2>Explore More</h2>
    //         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus placeat cumque quam aliquam nam eos perferendis earum aspernatur eveniet praesentium rem, expedita temporibus, dignissimos enim quos quis modi? Sunt, voluptatibus!</p>
    //       </div>
    //     </div>
    //   ))}
    // </div>
  );
};

export default HoverGallery;
