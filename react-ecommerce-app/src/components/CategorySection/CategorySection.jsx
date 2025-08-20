import "./CategorySection.css";

import groceryImg from "../../assets/grocery.png";
import sportsImg from "../../assets/sports.png";
import decorImg from "../../assets/decor.png";
import menshirtImg from "../../assets/menshirt.png";
import womendressImg from "../../assets/womendress.png";
import fragranceImg from "../../assets/fragrance.png";

const CategorySection = ({ setSelectedCategory }) => {
  const featuredCategories = [
    {
      slug: "groceries",
      name: "Groceries",
      image: groceryImg,
    },
    {
      slug: "sports-accessories",
      name: "Sports",
      image: sportsImg,
    },
    {
      slug: "home-decoration",
      name: "Decor",
      image: decorImg,
    },
    {
      slug: "mens-shirts",
      name: "Men's Shirts",
      image: menshirtImg,
    },
    {
      slug: "womens-dresses",
      name: "Women's Dresses",
      image: womendressImg,
    },
    {
      slug: "fragrances",
      name: "Fragrances",
      image: fragranceImg,
    },
  ];

  return (
    <div className="category-section">
      <h2 className="category-title">Featured Categories</h2>
      <div className="category-grid">
        {featuredCategories.map((cat) => (
          <div
            key={cat.slug}
            className="category-card"
            onClick={() => setSelectedCategory(cat.slug)}
          >
            <img src={cat.image} alt={cat.name} className="category-image" />
            <p className="category-name">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
