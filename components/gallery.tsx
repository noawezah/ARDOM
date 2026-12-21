"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { photos, type PhotoName } from "@/lib/projects";

export default function Gallery({ images }: { images: PhotoName[] }) {
  const [current, setCurrent] = useState(0);
  const touch = useRef<[number, number] | null>(null);
  function move(change: number) {
    setCurrent((index) => (index + change + images.length) % images.length);
  }
  return (
    <div
      className="gallery"
      role="region"
      aria-label="Fotografii ilustrative"
      aria-roledescription="galerie"
      onTouchStart={(event) => {
        const first = event.touches[0];
        touch.current =
          event.touches.length === 1 ? [first.clientX, first.clientY] : null;
      }}
      onTouchEnd={(event) => {
        if (!touch.current) return;
        const end = event.changedTouches[0],
          dx = end.clientX - touch.current[0],
          dy = end.clientY - touch.current[1];
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6)
          move(dx > 0 ? -1 : 1);
        touch.current = null;
      }}
    >
      {images.map((image, index) => (
        <div
          className={"slide slide-" + image}
          key={image}
          aria-hidden={current !== index}
        >
          <Image
            src={"/photos/" + image + ".jpg"}
            alt={photos[image].alt}
            fill
            sizes="(max-width: 760px) 100vw, (min-width: 1680px) 980px, 58vw"
            preload={index === 0}
          />
        </div>
      ))}
      <span className="sr-only" aria-live="polite">
        {current + 1} din {images.length}. {photos[images[current]].alt}
      </span>
      <div className="gallery-bar">
        <span className="counter" aria-hidden="true">
          0{current + 1}
          <i />0{images.length}
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={() => move(-1)}
          aria-label="Fotografia anterioară"
        >
          <ArrowLeft size={21} />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => move(1)}
          aria-label="Fotografia următoare"
        >
          <ArrowRight size={21} />
        </button>
      </div>
    </div>
  );
}
