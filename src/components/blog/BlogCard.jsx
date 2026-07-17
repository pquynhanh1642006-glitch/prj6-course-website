import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <Link
        to={`/blog/${blog.id}`}
        className="blog-card-image-link"
      >
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-card-image"
        />
      </Link>

      <div className="blog-card-content">
        <span className="blog-card-category">
          {blog.category}
        </span>

        <Link
          to={`/blog/${blog.id}`}
          className="blog-card-title-link"
        >
          <h2>{blog.title}</h2>
        </Link>

        <div className="blog-card-meta">
          <span>📅 {blog.date}</span>
          <span>✍ {blog.author}</span>
        </div>

        <p>{blog.excerpt}</p>

        <Link
          to={`/blog/${blog.id}`}
          className="blog-read-more"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;