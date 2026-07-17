import { useMemo, useState } from "react";

import BlogCard from "../components/blog/BlogCard.jsx";
import { blogData } from "../data/blogData.js";

function BlogPage() {
  const [searchText, setSearchText] = useState("");

  const filteredBlogs = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();

    if (!keyword) {
      return blogData;
    }

    return blogData.filter((blog) =>
      blog.title.toLowerCase().includes(keyword),
    );
  }, [searchText]);

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };

  return (
    <section className="blog-page">
      <div className="page-breadcrumb">
        <span>Home</span>
        <span>›</span>
        <strong>Blog</strong>
      </div>

      <div className="blog-page-heading">
        <div>
          <span className="section-label">
            Latest articles
          </span>

          <h1>Our Blog</h1>

          <p>
            Explore useful articles about online learning,
            education and course development.
          </p>
        </div>

        <div className="blog-search">
          <input
            type="search"
            value={searchText}
            onChange={handleSearchChange}
            placeholder="Search by blog title..."
            aria-label="Search blogs by title"
          />

          <span>⌕</span>
        </div>
      </div>

      {filteredBlogs.length > 0 ? (
        <div className="blog-grid">
          {filteredBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
            />
          ))}
        </div>
      ) : (
        <div className="blog-empty-state">
          <h2>No articles found</h2>

          <p>
            No blog title matches “{searchText}”.
          </p>

          <button
            type="button"
            onClick={() => setSearchText("")}
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

export default BlogPage;