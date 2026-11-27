"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToCart({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function onAdd() {
    add(slug, compact ? 1 : qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  if (compact) {
    return (
      <button className="round-add" onClick={onAdd} aria-label="Add to bag">
        {added ? "✓" : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M12 11v6M9 14h6" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <div className="add-row">
      <div className="qty">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
        <span aria-live="polite">{qty}</span>
        <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">+</button>
      </div>
      <button className="btn btn-primary btn-lg grow" onClick={onAdd}>
        {added ? "Added to bag ✓" : "Add to bag"}
      </button>
    </div>
  );
}
