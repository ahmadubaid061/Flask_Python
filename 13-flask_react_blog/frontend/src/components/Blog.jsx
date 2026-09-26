import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPostById } from "../services/api";

export default function Blog() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const res = await fetchPostById(id);
      setPost(res.data);
    } catch (err) {
      console.error("Error fetching post:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="text-center py-20 text-slate-500">
        Loading blog post...
      </div>
    );
  if (!post)
    return (
      <div className="text-center py-20 text-slate-500">Post not found.</div>
    );

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <Link
        to="/blogs"
        className="text-xs font-semibold text-indigo-600 hover:underline mb-2 inline-block"
      >
        &larr; Back to Blogs
      </Link>
      <div>
        <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded">
          {post.category}
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
          {post.title}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          By {post.author} on {post.created_at}
        </p>
      </div>
      <hr className="border-slate-100" />
      <div className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
        {post.content}
      </div>
    </div>
  );
}
