import React from "react";
import style from "./categories.module.css";
import Link from "next/link";
import path from "path";
import fs from "fs";



export default async function page() {
    const filePath = path.join(process.cwd(), "data", "db.json");
  const jsonData = fs.readFileSync(filePath, "utf8");
  const data = JSON.parse(jsonData);
  const categories = data.categories || [];
  return (
    <section>
      <div
        className={`Categoriesstyle__HeadCategoriesContainer-sc-6q4cnx-2 ehRxKu ${style.categories}`}
      >
        <div className="Categoriesstyle__CategoriesCardsContainer-sc-6q4cnx-5 dCCDbG">
          <p
            className={`Categoriesstyle__Title-sc-6q4cnx-3 fWtasK ${style.title}`}
          >
            ابحث بالقسم
          </p>
          <div className="container">
            <div
            className={`Categoriesstyle__CategoriesCardContainer-sc-6q4cnx-4 flUYDk ${style.container}`}
          >
            {categories.map((category) => (
              <Link key={category.id} href={category.slug}>
                <div
                  className={`ImageWithTagstyle__Container-sc-13tjnbj-3 cRyeeN ${style.ImageWithTagstyleContainer}`}
                >
                  <div
                    className={`ImageWithTagstyle__ImageContainer-sc-13tjnbj-0 iBqktk ${style.ImageWithTagstyle}`}
                  >
                    <img
                      alt="19edd0dc-5d0b-48f4-8cc0-c0f058375d7e"
                      src={category.image}
                      id="19edd0dc-5d0b-48f4-8cc0-c0f058375d7e"
                      className={`ImageWithTagstyle__Image-sc-13tjnbj-1 ilnHES ${style.ImageWithTagstyleImage}`}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      padding: "2px 5px",
                      height: "40px",
                    }}
                  >
                    <h3
                      className={`ImageWithTagstyle__Text-sc-13tjnbj-2 RKnoX ${style.ImageWithTagstyleText}`}
                    >
                      {category.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}

          </div>
        </div>
          </div>
      </div>
    </section>
  );
}
