import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto text-center py-12">
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-800 rounded-2xl p-10 text-white shadow-xl">
        <span className="inline-block px-3 py-1 bg-indigo-500/30 text-indigo-300 text-xs font-semibold rounded-full border border-indigo-400/20 mb-4">
          Modular Full-Stack Application
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          React Components + Flask API + SQLite
        </h1>
        <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-2xl mx-auto">
          Welcome to the Blog Platform! This project demonstrates how
          independent React components route dynamically and sync with a Flask
          backend REST API powered by SQLAlchemy ORM.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/blogs"
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold shadow-md transition"
          >
            Explore Blog Posts &rarr;
          </Link>
          <Link
            to="/dashboard"
            className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-semibold border border-slate-700 transition"
          >
            Open CRUD Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
