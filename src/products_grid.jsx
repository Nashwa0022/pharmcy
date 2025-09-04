"use client";

import { useEffect, useState } from "react";

export default function ProductsGrid() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("/data/products.json");
      const data = await res.json();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <div className="products-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <div className="discount-badge">{product.discount}</div>

          <img src={product.image} alt={product.name} loading="lazy" style={{ scale: ".7" }} />

          <h2>{product.name}</h2>

          <div className="rating">
            <span>{product.rating}</span>
            <small>{product.reviews} تقييم</small>
          </div>

          <div className="price-section">
            <span className="price-now">{product.priceNow}</span>
            <span className="price-old">{product.priceOld}</span>
          </div>

          <p className="shipping-info">
            السعر يشمل ضريبة القيمة المضافة، لا يشمل{" "}
            <a href="#">تكاليف الشحن</a>
          </p>

          <p className="availability">
            <span className="dot"></span> متوفر | {product.availability}
          </p>

          <button>🛒 أضف إلى السلة</button>

          <a href="#" className="details-link">
            معلومات تفصيلية وإلزامية
          </a>
        </div>
      ))}
    </div>
  );
}
