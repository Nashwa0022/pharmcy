"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import productsData from "../../../../data/db.json";
import style from "./style.module.css";

export default function offerDetails() {
  const { id } = useParams();
  const [offer, setOffer] = useState(null);
  const [quantity, setQuantity] = useState(1); // 🔹 Counter state


  useEffect(() => {
    if (id) {
      const foundProduct = productsData.offers.find((f) => f.id === id); //change name of data name
      setOffer(foundProduct);
    }
  }, [id]);

  if (!offer) {
    return <p>Loading product</p>;
  }
  // 🔹 Increase quantity
  const increaseQuantity = () => setQuantity((prev) => prev + 1);

  // 🔹 Decrease quantity (minimum 1)
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <section className={`productDetails p-5  ${style.ProductDetails}`}>
      <div
        className={`container p-5 d-flex justify-content-end  ${style.container}`}
      >
        <div className="image px-5 ">
          <img src={offer.image} alt={offer.name} width="400" />
        </div>
        <div className="row ">
          <div
            className={`details d-grid justify-items-start px-5 ${style.details}`}
          >
            <h1>{offer.title}</h1>
            <p style={{ fontSize: "18px" }}>{offer.description}</p>
            <div>
              <span
                className="fw-bold text-muted fs-5 "
                style={{ textDecoration: "line-through" }}
              >
                {offer.oldPrice}
              </span>
              
              <span className="fw-bold text-success fs-5 px-3">
                {offer.newPrice}
              </span>
            </div>
            <div className="d-flex align-items-center my-3">
              <button className="btn btn-outline-secondary" onClick={decreaseQuantity}>
                -
              </button>
              <span className="mx-3 fs-5">{quantity}</span>
              <button className="btn btn-outline-secondary" onClick={increaseQuantity}>
                +
              </button>
            </div>
            <button className="btn btn-lg px-5">إضافة إلى السلة</button>
          </div>
        </div>
      </div>
    </section>
  );
}
