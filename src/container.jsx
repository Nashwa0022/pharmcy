"use client";

import { useEffect, useState } from "react";

export default function Container() {
  return (
        <div className="container">
          <div className="section-header">
            <h2>التذكير الآن</h2>
            <p>
              أسهل طریقات تم تصمیم نظام التذكیر بالأدویة من خلال تطبیق خدمة دوائیة
              إعلامیة
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-item">
              <div className="step-card">
                <div className="step-icon-wrapper">
                  <div className="step-icon">
                    <i data-lucide="shopping-cart"></i>
                  </div>
                  <div className="step-number">1</div>
                </div>
                <h3>اختر الدواء الخاص بك</h3>
                <p>قم بتصفح الدوائیات والمكملات المتنوعة واختر ما تحتاجه</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-card">
                <div className="step-icon-wrapper">
                  <div className="step-icon">
                    <i data-lucide="package"></i>
                  </div>
                  <div className="step-number">2</div>
                </div>
                <h3>قم بترتیب الدوائیات والمكملات لكل دواء</h3>
                <p>أضف جمیع المواد التي تحتاجها الى سلة التسوق</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-card">
                <div className="step-icon-wrapper">
                  <div className="step-icon">
                    <i data-lucide="truck"></i>
                  </div>
                  <div className="step-number">3</div>
                </div>
                <h3>احصل على الشارع بقرب المناطق المختلفة</h3>
                <p>قم بطلب درایجة نهایة من مقدمین کی دوائی جعل یک تسهیل</p>
              </div>
            </div>
          </div>
        </div>
  );
}
