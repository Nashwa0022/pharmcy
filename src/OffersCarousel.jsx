"use client";

import { useEffect, useRef, useState } from "react"; // أضفنا useState هنا
import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";

const banners = [
  {
    src: "/images/Pp1d7.jpg",
    alt: "silium-banner_ar.jpg | صيدلية ادم اونلاين",
    bg: "#000000",
  },
  {
    src: "/images/2025_3_12_15_4_36_386.webp",
    alt: "astra(newAR).webp | صيدلية ادم اونلاين",
    bg: "#000000",
  },
  {
    src: "/images/DDISR4KBP31JQ8dmifagMAv6WUhvOMD0c8Tuwjad.webp",
    alt: "swiss_ar(newAR).webp | صيدلية ادم اونلاين",
    bg: "#ffffff",
  },
  {
    src: "/images/thumb.png",
    alt: "ARYA_ar(newAR).webp | صيدلية ادم اونلاين",
    bg: "#ffffff",
  },
  {
    src: "/images/images.jpeg",
    alt: "otosan banner(newAR).webp | صيدلية ادم اونلاين",
    bg: "#ffffff",
  },
];

export default function OffersCarousel() {
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // دالة للتبديل التلقائي
  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % banners.length);
    }, 5000);
  };

  // بدء التشغيل التلقائي عند التحميل
  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, []);

  // إيقاف التشغيل التلقائي عند التفاعل
  const handlePrev = () => {
    clearInterval(intervalRef.current);
    setActiveIndex(prev => (prev - 1 + banners.length) % banners.length);
    startAutoPlay();
  };

  const handleNext = () => {
    clearInterval(intervalRef.current);
    setActiveIndex(prev => (prev + 1) % banners.length);
    startAutoPlay();
  };

  return (
    <div className="pharmacy-carousel">
      <style jsx>{`
        .pharmacy-carousel {
          --primary-color: #4f8a8b;
          --secondary-color: #fbd46d;
          --text-color: #333;
          --bg-color: #f8f9fa;
          --transition-speed: 0.5s;
          --shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          
          border-radius: 8px;
          overflow: hidden;
          box-shadow: var(--shadow);
          margin: 1rem auto;
          max-width: 1200px;
          background: var(--bg-color);
          transition: all var(--transition-speed) ease;
          position: relative;
          border: 1px solid #eee;
        }

        .carousel-inner {
          border-radius: 8px;
          overflow: hidden;
        }

        .carousel-item {
          transition: transform var(--transition-speed) ease-in-out;
        }

        .carousel-image-container {
          height: 400px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5f5f5;
        }

        .carousel-control-prev,
        .carousel-control-next {
          width: 40px;
          height: 40px;
          background-color: rgba(79, 138, 139, 0.5);
          border-radius: 50%;
          top: 50%;
          transform: translateY(-50%);
          opacity: 0.8;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          outline: none;
        }

        .carousel-control-prev { left: 10px; }
        .carousel-control-next { right: 10px; }

        .carousel-control-prev:hover,
        .carousel-control-next:hover {
          background-color: var(--primary-color);
          opacity: 1;
          transform: translateY(-50%) scale(1.05);
        }

        .carousel-control-prev-icon,
        .carousel-control-next-icon {
          filter: brightness(0) invert(1);
          width: 1.2rem;
          height: 1.2rem;
        }

        .carousel-indicators {
          bottom: 10px;
          display: flex;
          justify-content: center;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .carousel-indicators button {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          margin: 0 5px;
          background-color: rgba(255, 255, 255, 0.5);
          border: 1px solid transparent;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .carousel-indicators .active {
          background-color: var(--secondary-color);
          transform: scale(1.1);
          border-color: white;
        }

        @media (max-width: 768px) {
          .carousel-image-container {
            height: 300px;
          }
          
          .carousel-control-prev,
          .carousel-control-next {
            width: 35px;
            height: 35px;
          }
        }

        @media (max-width: 576px) {
          .carousel-image-container {
            height: 200px;
          }
          
          .pharmacy-carousel {
            border-radius: 6px;
          }
        }
      `}</style>

      <div className="carousel slide" ref={carouselRef}>
        <div className="carousel-inner">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`carousel-item ${index === activeIndex ? "active" : ""}`}
              style={{ backgroundColor: banner.bg }}
            >
              <div className="carousel-image-container">
                <Image
                  src={banner.src}
                  alt={banner.alt}
                  fill
                  style={{ objectFit: "cover" }}
                  className="img-fluid"
                  loading={index === 0 ? "eager" : "lazy"}
                  unoptimized
                />
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          onClick={handlePrev}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">السابق</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          onClick={handleNext}
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">التالي</span>
        </button>

        <div className="carousel-indicators">
          {banners.map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === activeIndex ? "active" : ""}
              onClick={() => {
                clearInterval(intervalRef.current);
                setActiveIndex(index);
                startAutoPlay();
              }}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}