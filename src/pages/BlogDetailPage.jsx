import { Link, useParams } from "react-router-dom";

import { getBlogById } from "../data/blogData.js";

function BlogDetailPage() {
  const { blogId } = useParams();

  const blog = getBlogById(blogId);

  if (!blog) {
    return (
      <section className="blog-detail-not-found">
        <h1>Article not found</h1>

        <p>
          The requested blog article does not exist.
        </p>

        <Link to="/blog">
          Back to blog
        </Link>
      </section>
    );
  }

  return (
    <article className="blog-detail-page">
      <div className="page-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>

        <Link to="/blog">Blog</Link>
        <span>›</span>

        <strong>{blog.title}</strong>
      </div>

      <header className="blog-detail-header">
        <span className="blog-detail-category">
          {blog.category}
        </span>

        <h1>{blog.title}</h1>

        <div className="blog-detail-meta">
          <span>✍ {blog.author}</span>
          <span>📅 {blog.date}</span>
        </div>
      </header>

      <img
        src={blog.image}
        alt={blog.title}
        className="blog-detail-image"
      />

      <div className="blog-detail-content">
        <p className="blog-detail-introduction">
          {blog.excerpt}
        </p>

        {blog.content.map((paragraph, index) => (
          <p key={`${blog.id}-${index}`}>
            {paragraph}
          </p>
        ))}

        <blockquote>
          Education gives learners the knowledge and skills
          needed to develop their future.
        </blockquote>

        <h2>Conclusion</h2>

        <p>
          A clear learning plan, suitable tools and consistent
          practice can improve the online learning experience.
        </p>

        <Link
          to="/blog"
          className="blog-back-button"
        >
          ← Back to all articles
        </Link>
      </div>
    </article>
  );
}

export default BlogDetailPage;