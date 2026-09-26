import React, { useState, useEffect } from "react";
import {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
} from "../services/api";

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "Full Stack",
    excerpt: "",
    content: "",
  });

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const res = await fetchPosts();
    setBlogs(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      excerpt: formData.excerpt || formData.content.substring(0, 100) + "...",
      created_at: new Date().toISOString().split("T")[0],
    };

    if (editingPost) {
      await updatePost(editingPost.id, payload);
    } else {
      await createPost(payload);
    }

    setIsModalOpen(false);
    resetForm();
    loadPosts();
  };

  const handleDelete = async (id) => {
    if (confirm(`Delete post #${id}?`)) {
      await deletePost(id);
      loadPosts();
    }
  };

  const openEditModal = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      author: post.author,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      category: "Full Stack",
      excerpt: "",
      content: "",
    });
    setEditingPost(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Blog CRUD Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Directly manage SQLite entries through Flask REST endpoints
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm transition"
        >
          + Create New Post
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b text-xs text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-6">ID</th>
              <th className="py-3 px-6">Title</th>
              <th className="py-3 px-6">Author</th>
              <th className="py-3 px-6">Category</th>
              <th className="py-3 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {blogs.map((post) => (
              <tr key={post.id} className="hover:bg-slate-50">
                <td className="py-4 px-6 font-mono text-xs">#{post.id}</td>
                <td className="py-4 px-6 font-medium text-slate-900">
                  {post.title}
                </td>
                <td className="py-4 px-6 text-slate-600">{post.author}</td>
                <td className="py-4 px-6">
                  <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-medium">
                    {post.category}
                  </span>
                </td>
                <td className="py-4 px-6 text-right space-x-3">
                  <button
                    onClick={() => openEditModal(post)}
                    className="text-emerald-600 font-semibold hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="text-rose-600 font-semibold hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-xl p-6 shadow-xl space-y-4">
            <h2 className="text-lg font-bold">
              {editingPost ? `Edit Post #${editingPost.id}` : "Create New Post"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
              <input
                type="text"
                required
                placeholder="Author"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                <option value="Full Stack">Full Stack</option>
                <option value="Database">Database</option>
                <option value="Tutorial">Tutorial</option>
                <option value="Python">Python</option>
              </select>
              <textarea
                rows="4"
                required
                placeholder="Content..."
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              ></textarea>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
