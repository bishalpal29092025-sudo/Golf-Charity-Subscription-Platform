"use client";

export default function Navbar() {
  return (
    <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
      <button
        onClick={() => {
          if (window.location.pathname === "/") {
            const el = document.getElementById("how");
            el?.scrollIntoView({ behavior: "smooth" });
          } else {
            window.location.href = "/#how";
          }
        }}
        className="hover:text-white transition-colors"
      >
        How it Works
      </button>

      <a href="/#charities" className="hover:text-white transition-colors">
        Charities
      </a>

      <a href="/login" className="hover:text-white transition-colors">
        Log In
      </a>

      <a
        href="/signup"
        className="rounded-full bg-white px-4 py-2 text-zinc-950 transition-colors hover:bg-zinc-200"
      >
        Subscribe
      </a>
    </nav>
  );
}