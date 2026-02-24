import React from 'react'
import "./Categories.css"
import { Apple, Milk, CupSoda, Cookie, Package, Pill, ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: "Fruits & Vegetables",
    description: "Farm-fresh organic produce delivered daily",
    icon: <Apple size={22} />,
    accent: "#16a34a",
    bg: "#f0fdf4",
    border: "#bbf7d0",
  },
  {
    id: 2,
    name: "Dairy Products",
    description: "Milk, paneer, cheese & fresh yogurt",
    icon: <Milk size={22} />,
    accent: "#0891b2",
    bg: "#ecfeff",
    border: "#a5f3fc",
  },
  {
    id: 3,
    name: "Beverages",
    description: "Juices, soft drinks & energy drinks",
    icon: <CupSoda size={22} />,
    accent: "#f97316",
    bg: "#fff7ed",
    border: "#fed7aa",
  },
  {
    id: 4,
    name: "Snacks",
    description: "Chips, biscuits, namkeen & more",
    icon: <Cookie size={22} />,
    accent: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
  },
  {
    id: 5,
    name: "Household Essentials",
    description: "Cleaning, laundry & kitchen supplies",
    icon: <Package size={22} />,
    accent: "#7c3aed",
    bg: "#f5f3ff",
    border: "#ddd6fe",
  },
  {
    id: 6,
    name: "Personal Care",
    description: "Health, beauty & wellness products",
    icon: <Pill size={22} />,
    accent: "#db2777",
    bg: "#fdf2f8",
    border: "#fbcfe8",
  },
];

const Categories = () => {
  return (
    <section className="categories" id="categories" aria-labelledby="categories-heading">
      <div className="categories-wrapper">

        {}
        <div className="section-header">
          <div className="section-pill">Our Categories</div>
          <h2 id="categories-heading">Shop by Category</h2>
          <p>Everything you need, all under one roof</p>
        </div>

        {}
        <div
          className="categories-grid"
          role="list"
          aria-label="Product categories"
        >
          {categories.map((category) => (
            <a
              key={category.id}
              href={`/categories/${category.id}`}
              className="category-card"
              role="listitem"
              aria-label={`Browse ${category.name}`}
              style={{
                "--accent":  category.accent,
                "--icon-bg": category.bg,
                "--icon-border": category.border,
              }}
            >
              {}
              <div className="category-icon" aria-hidden="true">
                {category.icon}
              </div>

              {}
              <div className="category-text">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              {}
              <div className="category-arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
