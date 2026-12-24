"use client";
import { useState } from "react";
export function GridDemo() {
  const [active, toggle] = useState(false);
  return (
    <section>
      <div className="flex items-center justify-between flex-wrap gap-5">
        <h2>Grila 5 / 7</h2>
        <button
          className="button"
          onClick={() => toggle(!active)}
          aria-pressed={active}
        >
          {active ? "Ascunde grila" : "Arată grila"}
        </button>
      </div>
      <p>
        Pe desktop, conținutul se împarte în 5 și 7 coloane din 12. Sub 760 px,
        secțiunile se așază una sub alta cu margini de 18–24 px.
      </p>
      <div className="split grid-demo">
        <div>
          5 <small>Titlu și context</small>
        </div>
        <div>
          7 <small>Conținut și acțiuni</small>
        </div>
      </div>
      {active && (
        <div className="grid-lines shell twelve" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      )}
    </section>
  );
}
