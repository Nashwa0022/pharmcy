"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import offersData from "../../../data/db.json" assert { type: "json" };
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import Link from "next/link";
import offerStyle from "./offers.module.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function OffersPage() {
  const offers = offersData.offers || [];
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (offer) => {
    const existing = cart.find(item => item.id === offer.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === offer.id ? { ...item, qty: (item.qty || 1) + 1 } : item
      ));
    } else {
      setCart([...cart, { ...offer, qty: 1, selected: true }]);
    }
    alert(`${offer.title} تم إضافته إلى السلة`);
  };

  return (
    <section>
      {/* Swiper Section */}
      <div className={offerStyle.mainoffer}>
        <div className={`d-flex ${offerStyle.swiper}`}>
          <div className="container py-5">
            <Swiper
              className={offerStyle.swiper}
              direction="horizontal"
              loop={true}
              pagination={{ clickable: true }}
              navigation={true}
              modules={[Navigation, Pagination, A11y]}
            >
              {["/images/offer8.jpg", "/images/offer6.jpg", "/images/offer7.jpg"].map((src, i) => (
                <SwiperSlide key={i}>
                  <Image
                    className={offerStyle.images}
                    src={src}
                    alt={`Offer ${i + 1}`}
                    width={800}
                    height={500}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      {/* Offers Grid */}
      <div className={`offers ${offerStyle.offers}`}>
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 justify-content-center">
            {offers.map((offer) => (
              <div key={offer.id} className="col">
                <div className={`card ${offerStyle.card}`}>
                  <Link href={`/offerDetails/${offer.id}`} className="text-decoration-none">
                    <div className="content d-grid justify-content-center py-5">
                      <Image
                        className={`card-img-top ${offerStyle.image}`}
                        src={offer.image}
                        alt={offer.title}
                        width={300}
                        height={300}
                        unoptimized
                      />
                      <div className="card-body">
                        <h5 className="card-title fs-4 d-flex justify-content-end py-2">{offer.title}</h5>
                        <div className="d-flex justify-content-end align-items-center gap-3">
                          <span className="fw-bold text-muted fs-5" style={{ textDecoration: "line-through" }}>
                            {offer.oldPrice}
                          </span>
                          <span className="fw-bold text-success fs-5">{offer.newPrice}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                  <div className="btn d-flex justify-content-center py-3">
                    <button
                      className={`btn btn-lg px-5 ${offerStyle.btn}`}
                      onClick={() => addToCart({
                        ...offer,
                        price: Number(offer.newPrice.replace(/[^\d.]/g, "")) // يحول السعر لرقم
                      })}
                    >
                      اضف الي السلة
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <br /><br /><br />
    </section>
  );
}
