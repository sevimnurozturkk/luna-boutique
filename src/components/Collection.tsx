import React from "react";
import ProductCard from "./ProductCard";

const products = [
  { name: "Bej Elbise", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c" },
  { name: "Keten Gömlek", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
  { name: "Doğal Çanta", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d" }
];

export default function Collection() {
  return (
    <section className="collection">
      <h2>Yeni Koleksiyon</h2>
      <div className="products">
        {products.map((p, i) => (
          <ProductCard key={i} name={p.name} image={p.image} />
        ))}
      </div>
    </section>
  );
}
