import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { fetchPosts } from "../services/api";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await fetchPosts();
      setBlogs(response.data);
    } catch (error) {
      console.error("Error fetching blogs from Flask:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    const set = new Set(blogs.map((b) => b.category));
    return ["All", ...Array.from(set)];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [blogs, searchQuery, selectedCategory]);

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-500">
        Loading blog feed from Flask...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <input
          type="text"
          placeholder="Search articles or authors..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 border rounded-lg text-sm w-full sm:w-80 focus:outline-indigo-500"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBlogs.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm hover:shadow transition"
          >
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded">
                  {post.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {post.created_at}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                <Link to={`/blog/${post.id}`} className="hover:text-indigo-600">
                  {post.title}
                </Link>
              </h2>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>
            <div className="pt-4 border-t flex justify-between items-center text-xs">
              <span className="text-slate-500">
                By <strong>{post.author}</strong>
              </span>
              <Link
                to={`/blog/${post.id}`}
                className="text-indigo-600 font-semibold hover:underline"
              >
                Read Article &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
