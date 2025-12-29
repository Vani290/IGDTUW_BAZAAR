import React from "react";
import booksImg from "../assets/image.png";
import dressesImg from "../assets/dresses.png";
import labcoatImg from "../assets/labcoat.png";
import electronicsImg from "../assets/laptop.png";
import "./OptionsPage.css"; // we'll make this next

function OptionsPage() {
  const options = [
    { name: "Books", image: booksImg },
    { name: "Dresses", image: dressesImg },
    { name: "Lab Coats", image: labcoatImg },
    { name: "Electronics", image: electronicsImg },
  ];

  return (
    <div className="options-page">
      {options.map((item) => (
        <div key={item.name} className="option-card">
          <img src={item.image} alt={item.name} className="option-image" />
          <h3>{item.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default OptionsPage;

