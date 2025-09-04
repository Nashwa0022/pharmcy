"use client";

import dynamic from "next/dynamic";
import { ArrowLeft } from "lucide-react";
import animationData from "../public/data/healthinsurance.json";
import { useEffect } from "react";

// Dynamic import for Lottie Player
const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function Hero() {
  useEffect(() => {
    // Animation on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            if (entry.target.dataset.delay) {
              entry.target.style.transitionDelay = entry.target.dataset.delay;
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".hero-animate");
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h2 className="hero-title hero-animate" data-delay="0.1s">
              لا تخليها بخاطرك
            </h2>
            <p className="hero-subtitle hero-animate" data-delay="0.2s">
              اطلبها الآن وسنصل إليك في دقائق
            </p>
            <p className="hero-description hero-animate" data-delay="0.3s">
              مع <strong>موقعنا الإلكتروني</strong>
            </p>
            <p className="hero-terms hero-animate" data-delay="0.4s">
              تطبيق الشروط والأحكام
            </p>
            <button className="hero-btn hero-animate" data-delay="0.5s">
              تسوق الآن
              <ArrowLeft className="btn-icon" />
            </button>
          </div>

          <div className="hero-visual hero-animate" data-delay="0.6s">
            <div className="hero-card">
              <div className="product-grid">
                <Player
                  autoplay
                  loop
                  speed={1}
                  src={animationData}
                  style={{ height: "300px", width: "300px" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}