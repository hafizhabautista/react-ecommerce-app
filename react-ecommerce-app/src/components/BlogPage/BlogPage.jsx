import { useNavigate } from "react-router-dom";
import "./BlogPage.css";

const BlogPage = () => {
  const navigate = useNavigate();

  return (
    <div className="blog-page">
      <button onClick={() => navigate(-1)} className="back-button">
        &larr; Back
      </button>

      <div className="blog-content">
        <h1 className="blog-title">Building My First E-commerce Project</h1>
        <p>
          When I started this e-commerce project, I thought it was going to be
          simple. After all, it was “just” a website with products, a cart, and
          a checkout page. But once I actually sat down to build it, I quickly
          realized that simple doesn’t always mean easy.
        </p>
        <p>
          The first few steps felt exciting, I was setting up the pages, writing
          some code, and seeing things appear on the screen. But as I went
          deeper, the real challenges showed up. Sometimes the cart wouldn’t
          update the way I wanted, or a button didn’t work, or the layout looked
          completely off. And of course, there were the never-ending errors that
          popped up on my screen. I’d spend hours trying to fix one small issue,
          and it was honestly frustrating at times.
        </p>
        <p>
          But little by little, things started coming together. Each time I
          solved a problem, no matter how small, it gave me the motivation to
          keep going. I learned to slow down, take things one step at a time,
          and not rush myself. I also realized that it’s normal to feel stuck
          and confused, what matters is not giving up when that happens.
        </p>
        <p>
          Looking back now, the site isn’t perfect, but I’m proud of it. I
          started with nothing but an idea and ended up with something that
          actually works. More than just a requirement, it became proof to
          myself that I can push through struggles and create something I didn’t
          think I could at first.
        </p>
        <p>
          What I’ll carry from this project isn’t just the coding part, but the
          reminder that learning is a process. It’s okay to make mistakes, to
          fail, and to try again. And in the end, those small wins add up into
          something you can be proud of. For me, that’s what this project is
          really about.
        </p>
      </div>
    </div>
  );
};

export default BlogPage;
