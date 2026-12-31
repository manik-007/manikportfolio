import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const images = Object.values(
  import.meta.glob<string>("@/assets/community/*.webp", { eager: true, import: "default" }),
);
const length = Math.ceil(images.length / 3);
const rows = [0, 1, 2].map((i) => images.slice(i * length, (i + 1) * length));

export default function ImageSlideshow() {
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(motion.matches);
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return (
    <section className="community-slides" aria-label="Photos from community events" data-paused={paused}>
      {rows.map((row, index) => (
        <div className="slide-track" key={index} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="slide-group">
              {row.map((src) => (
                <img key={src} src={src} alt="" decoding="async" />
              ))}
            </div>
          ))}
        </div>
      ))}
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play slideshow" : "Pause slideshow"}
      >
        {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
      </button>
    </section>
  );
}
