"use client";
import React, { useEffect, useState } from "react";
import productsData from "../../../../data/db.json";
import style from "./products.module.css";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Page({ params }) {
  const { slug } = params;
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  // دالة إضافة للسلة
  const addToCart = (product) => {
    const updatedCart = [
      ...cart,
      {
        id: product.id,
        name: product.title,
        price: Number(product.newPrice || 0),
        qty: 1,
        image: product.image,
        selected: true,
      },
    ];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // ✅ إشعار
    toast.success(`${product.title} تمت إضافته للسلة`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      progress: undefined,
    });
  };

  const products = productsData.Products || [];
  const categories = productsData.categories || [];

  const category = categories.find(
  (cat) => cat.slug.replace(/\/categories\//, "").toLowerCase() === slug.toLowerCase()
);//changed


  const filteredProducts = products.filter(
    (product) => product.categories?.toLowerCase() === slug.toLowerCase()
  );

  return (
    <section className={`section-products py-5 ${style.sectionProduct}`}>
      <div className="container">
        <h1 className="mb-4">{category.title}</h1>     {/* changed */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 ">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col">
              <div className={`card h-100 border-secondary ${style.card}`}>
                <Link
                  href={`/product/${product.id}`}
                  className="content d-grid justify-content-center py-5"
                >
                  <img
                    className={`card-img-top ${style.image}`}
                    src={product.image}
                    alt={product.title}
                  />
                  <div className="card-body">
                    <div className="card-body text-center">
                      <h5 className="card-title fw-bold fs-5 text-dark mb-3">
                        {product.title.length > 28
                          ? product.title.slice(0, 28) + "..."
                          : product.title}
                      </h5>

                      <p className="price fw-bold fs-4 text-success mb-0">
                        {product.price} <span className="fs-6">ج.م</span>
                      </p>
                    </div>
                  </div>
                </Link>

                <div className="btn d-flex justify-content-center py-3">
                  <button
                    className={`btn btn-lg px-5 ${style.btn}`}
                    onClick={() => addToCart(product)}
                  >
                    اضف الي السلة
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ مكان عرض الإشعارات */}
      <ToastContainer />
    </section>
  );
}
