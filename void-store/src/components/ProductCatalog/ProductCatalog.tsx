import { useState } from "react";
import { products } from "../../data/products";
import "./ProductCatalog.css";

function ProductCatalog() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProduct = products[activeIndex];

  function nextProduct() {
    setActiveIndex((prev) => (prev + 1) % products.length);
  }

  function prevProduct() {
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
  }

  return (
    <section className="catalog">
      <span className="catalog__counter">
        0{activeIndex + 1} / 0{products.length}
      </span>

      <div
        className="catalog__preview"
        style={{
          backgroundColor: activeProduct.color,
        }}
      />

      <h2>{activeProduct.name}</h2>

      <p>{activeProduct.description}</p>

      <span className="catalog__price">${activeProduct.price}</span>

      <div className="catalog__controls">
        <button onClick={prevProduct}>← Previous</button>

        <button onClick={nextProduct}>Next →</button>
      </div>

      <div className="catalog__pagination">
        {products.map((product, index) => (
          <button
            key={product.id}
            className={
              index === activeIndex
                ? "catalog__dot catalog__dot--active"
                : "catalog__dot"
            }
            onClick={() => setActiveIndex(index)}
            aria-label={product.name}
            aria-pressed={index === activeIndex}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductCatalog;
