import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const pages = Array.from({ length: 9 }, (_, index) => ({
  src: `/images/${index + 1}.png`,
  alt: `Birthday memory page ${index + 1}`,
}));

function App() {
  return (
    <main className="website">
      {pages.map((page, index) => (
        <section className="page" key={page.src} aria-label={`Page ${index + 1}`}>
          <img
            src={page.src}
            alt={page.alt}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            draggable="false"
          />
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
