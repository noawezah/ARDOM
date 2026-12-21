"use client";
import { useState } from "react";
import { Rows } from "@/components/craft";
const plain = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
export default function Search({ pages }: { pages: string[][] }) {
  const [query, update] = useState("");
  const found = pages.filter((page) =>
    plain(page.slice(1).join(" ")).includes(plain(query)),
  );
  return (
    <div>
      <label className="field">
        Cuvinte de căutare
        <input
          type="search"
          className="search-input"
          value={query}
          placeholder="De exemplu, voluntariat"
          onChange={(e) => update(e.target.value)}
        />
      </label>
      <p className="my-5" role="status">
        {found.length
          ? found.length + (found.length === 1 ? " pagină" : " pagini")
          : "Nu am găsit pagini. Încearcă alt cuvânt."}
      </p>
      <Rows items={found.map((row) => row.slice(0, 2))} />
    </div>
  );
}
