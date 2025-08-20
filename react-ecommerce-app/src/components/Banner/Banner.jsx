import "./Banner.css";

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-content">
        <h1 className="banner-title">Welcome to ClickMart</h1>
        <p className="banner-subtitle">
          Everyting you need, just a click away!
        </p>
        <a href="#products" className="banner-btn">
          Shop Now
        </a>
      </div>
    </div>
  );
};

export default Banner;
