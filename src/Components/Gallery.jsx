import { useState } from "react";
import "../Styles/gallery.css";

const galleryData = [
  { id: 1, type: "image", src: "/gallery/g1.webp" },
  { id: 2, type: "image", src: "/gallery/s1.png" },
 { id: 3, type: "image", src: "/gallery/s2.png" },
  { id: 4, type: "image", src: "/gallery/s3.png" },
  { id: 5, type: "image", src: "/gallery/s4.png" },
  { id: 6, type: "image", src: "/gallery/s5.png" },
  { id: 7, type: "image", src: "/gallery/s6.png" },
  { id: 8, type: "image", src: "/gallery/s7.png" },
  { id: 9, type: "image", src: "/gallery/s8.png" },
  { id: 10, type: "image", src: "/gallery/s9.png" },
  { id: 11, type: "video", src: "/gallery/v2.mp4" },
   { id: 12, type: "video", src: "/gallery/v1.mp4" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredData =
    activeTab === "all"
      ? galleryData
      : galleryData.filter((item) => item.type === activeTab);

  return (
    <div className="gallery-page">
      {/* ================= CAROUSEL / PARALLAX ================= */}
      <section className="gallery-hero">
        <div className="hero-overlay">
          <h1>Our Gallery</h1>
          <p>Explore our images & videos</p>
        </div>
      </section>

      {/* ================= FILTER BUTTONS ================= */}
      <div className="gallery-filters">
        <button
          className={activeTab === "all" ? "active" : ""}
          onClick={() => setActiveTab("all")}
        >
          All
        </button>
        <button
          className={activeTab === "image" ? "active" : ""}
          onClick={() => setActiveTab("image")}
        >
          Images
        </button>
        <button
          className={activeTab === "video" ? "active" : ""}
          onClick={() => setActiveTab("video")}
        >
          Videos
        </button>
      </div>

      {/* ================= GALLERY GRID ================= */}
      <div className="gallery-grid">
        {filteredData.map((item) => (
          <div className="gallery-card" key={item.id}>
            {item.type === "image" ? (
              <img src={item.src} alt="gallery" />
            ) : (
              <video src={item.src} controls />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
