"use client";

import Link from "next/link";

export default function HeadCategoriesContainer() {
  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
  };

  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textDecoration: "none",
    background: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
    width: "200px",
  };

  const imgStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  };

  const titleStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px",
    height: "120px" ,
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#000",
    
  };

  const categories = [
    { src: "https://cdn-med-images.vezeeta.com/headCategories/e5d02a28-b378-4e1a-8f8c-e1d0668e2c0c.jpeg", text: "العروض" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/1a0d3713-7045-46c8-90e3-41c8d2a85f98.png", text: "الادوية الوصفية" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/5871557e-0db1-4901-8448-6cf620b6103b.png", text: "أدوية بدون روشتة" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/fe7cad45-d6c1-4c0e-a149-4487323904c1.jpeg", text: "العناية بالأم والطفل" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/5420553f-0a78-4564-9206-febb45594ddb.png", text: "الفيتامينات والتغذية" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/3f19735d-c6dc-4eb9-9a31-93994ee4d1c5.png", text: "مكافحة العدوي" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/9972fa72-f10a-40aa-995d-61e6d9f089f9.png", text: "العناية بالوجه والجسم" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/de6eea8b-08ba-43b7-8079-077f8abab0d6.png", text: "العناية بالمرأة" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/e3189402-8fa1-4e49-a8ad-a9b2b961f823.png", text: "العناية بالرجل" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/f7e61b59-5198-49db-a724-4b9dc9c12f4a.png", text: "العناية بالشعر" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/1a859448-185f-48d3-8144-406ebafeb4a2.png", text: "مستلزمات طبية" },
    { src: "https://cdn-med-images.vezeeta.com/headCategories/9c7ad48d-045c-4118-9ebd-68f3d5ac377e.png", text: "كبار السن" },
  ];

  return (
    <div>
      <p style={{ fontSize: "20px", fontWeight: "bold" }}>ابحث بالقسم</p>
      <div style={containerStyle}>
        {categories.map((item, index) => (
          <Link
            href={`/category/${index}`}
            key={index}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0px 6px 12px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0px 2px 6px rgba(0,0,0,0.15)";
            }}
          >
            <img src={item.src} alt={item.text} style={imgStyle} />
            <div style={titleStyle}>
              <h3>{item.text}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
