import React, { useState } from "react";
import "./App.css";

const images = [
  "https://via.placeholder.com/800x600?text=Project+1",
  "https://via.placeholder.com/800x600?text=Project+2",
  "https://via.placeholder.com/800x600?text=Project+3",
  "https://via.placeholder.com/800x600?text=Project+4",
  "https://via.placeholder.com/800x600?text=Project+5",
  "https://via.placeholder.com/800x600?text=Project+6"
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);

  function openModal(src, idx) {
    setCurrent({ src, idx });
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
    setCurrent(null);
  }

  function showPrev(e) {
    e.stopPropagation();
    if (!current) return;
    const prevIdx = (current.idx - 1 + images.length) % images.length;
    setCurrent({ src: images[prevIdx], idx: prevIdx });
  }

  function showNext(e) {
    e.stopPropagation();
    if (!current) return;
    const nextIdx = (current.idx + 1) % images.length;
    setCurrent({ src: images[nextIdx], idx: nextIdx });
  }

  return (
    <div className="app">
      <header>
        <h1>Student Project Gallery</h1>
        <p className="subtitle">Click any image to open it larger. Responsive grid layout.</p>
      </header>

      <main>
        <section className="gallery" aria-label="Project image gallery">
          {images.map((src, i) => (
            <button
              key={src}
              className="thumb"
              onClick={() => openModal(src, i)}
              aria-label={`Open project image ${i + 1}`}
            >
              <img src={src} alt={`Project ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </section>

        {open && current && (
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            onClick={closeModal}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
              <button className="nav prev" onClick={showPrev} aria-label="Previous">‹</button>
              <img src={current.src} alt={`Project ${current.idx + 1}`} />
              <button className="nav next" onClick={showNext} aria-label="Next">›</button>
            </div>
          </div>
        )}
      </main>

      <footer>
        <small>Made for Question 25 — Image Gallery for Student Projects</small>
      </footer>
    </div>
  );
}
