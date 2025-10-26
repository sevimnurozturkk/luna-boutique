import React from "react";

interface ProductProps {
  name: string;
  image: string;
}

export default function ProductCard({ name, image }: ProductProps) {
  return (
    <div className="product">
      <img src={image} alt={name} />
      <p>{name}</p>
    </div>
  );
}
