import { useState, useMemo } from "react";

const products = [
  { id: 1, name: "Arc Wireless Keyboard", price: 129, category: "Electronics", rating: 4.8, image: "⌨️", badge: "Bestseller" },
  { id: 2, name: "Merino Wool Pullover", price: 89, category: "Clothing", rating: 4.6, image: "🧥", badge: "New" },
  { id: 3, name: "Noise-Cancel Headphones", price: 299, category: "Electronics", rating: 4.9, image: "🎧", badge: "Top Rated" },
  { id: 4, name: "Leather Oxford Shoes", price: 175, category: "Footwear", rating: 4.5, image: "👞", badge: null },
  { id: 5, name: "Smart Watch Series X", price: 449, category: "Electronics", rating: 4.7, image: "⌚", badge: "Hot" },
  { id: 6, name: "Linen Trousers", price: 65, category: "Clothing", rating: 4.3, image: "👖", badge: null },
  { id: 7, name: "Trail Running Sneakers", price: 135, category: "Footwear", rating: 4.6, image: "👟", badge: "New" },
  { id: 8, name: "USB-C Hub Pro", price: 79, category: "Electronics", rating: 4.4, image: "🔌", badge: null },
  { id: 9, name: "Cashmere Scarf", price: 110, category: "Clothing", rating: 4.8, image: "🧣", badge: "Bestseller" },
  { id: 10, name: "Portable Speaker", price: 199, category: "Electronics", rating: 4.5, image: "🔊", badge: null },
  { id: 11, name: "Chelsea Boots", price: 220, category: "Footwear", rating: 4.7, image: "🥾", badge: "Top Rated" },
  { id: 12, name: "Graphic Tee Pack", price: 45, category: "Clothing", rating: 4.2, image: "👕", badge: null },
];

const CATEGORIES = ["All", "Electronics", "Clothing", "Footwear"];
const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
];

function Stars({ rating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{
          fontSize: "11px",
          color: s <= Math.round(rating) ? "#f59e0b" : "#d1d5db"
        }}>★</span>
      ))}
      <span style={{ fontSize: "11px", color: "#9ca3af", marginLeft: "4px" }}>{rating}</span>
    </div>
  );
}

export default function ProductStore() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);
  const [hoveredId, setHoveredId] = useState(null);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, sort, minPrice, maxPrice]);

  const badgeColor = (b) => ({
    Bestseller: { bg: "#fef3c7", text: "#92400e" },
    New: { bg: "#d1fae5", text: "#065f46" },
    "Top Rated": { bg: "#ede9fe", text: "#4c1d95" },
    Hot: { bg: "#fee2e2", text: "#991b1b" },
  }[b] || { bg: "#f3f4f6", text: "#374151" });

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8f7f4",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#1a1a1a",
    }}>
      {/* Header */}
      <div style={{
        background: "#1a1a1a",
        color: "#f8f7f4",
        padding: "24px 40px",
        display: "flex",
        alignItems: "baseline",
        gap: "12px",
        borderBottom: "3px solid #c8a96e",
      }}>
        <span style={{ fontSize: "28px", fontWeight: "700", letterSpacing: "-0.5px" }}>MAISON</span>
        <span style={{ fontSize: "13px", letterSpacing: "6px", color: "#c8a96e", fontFamily: "sans-serif" }}>STORE</span>
        <div style={{ marginLeft: "auto", fontSize: "13px", color: "#9ca3af", fontFamily: "sans-serif" }}>
          {filtered.length} products
        </div>
      </div>

      <div style={{ display: "flex", maxWidth: "1280px", margin: "0 auto", padding: "32px 24px", gap: "32px" }}>

        {/* Sidebar */}
        <aside style={{ width: "220px", flexShrink: 0 }}>
          {/* Category */}
          <div style={{ marginBottom: "32px" }}>
            <div style={{
              fontSize: "10px", letterSpacing: "3px", color: "#9ca3af",
              fontFamily: "sans-serif", fontWeight: "600", marginBottom: "12px"
            }}>CATEGORY</div>
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCategory(c)} style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "8px 12px", marginBottom: "2px", border: "none",
                cursor: "pointer", fontFamily: "'Georgia', serif", fontSize: "14px",
                background: category === c ? "#1a1a1a" : "transparent",
                color: category === c ? "#f8f7f4" : "#4b5563",
                borderLeft: category === c ? "3px solid #c8a96e" : "3px solid transparent",
                transition: "all 0.15s ease",
              }}>{c}</button>
            ))}
          </div>

          {/* Price Range */}
          <div style={{ marginBottom: "32px" }}>
            <div style={{
              fontSize: "10px", letterSpacing: "3px", color: "#9ca3af",
              fontFamily: "sans-serif", fontWeight: "600", marginBottom: "12px"
            }}>PRICE RANGE</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "13px", color: "#6b7280", fontFamily: "sans-serif" }}>${minPrice}</span>
              <span style={{ fontSize: "13px", color: "#6b7280", fontFamily: "sans-serif" }}>${maxPrice}</span>
            </div>
            <div style={{ position: "relative", height: "6px", background: "#e5e7eb", borderRadius: "3px", marginBottom: "6px" }}>
              <div style={{
                position: "absolute", height: "100%", background: "#c8a96e", borderRadius: "3px",
                left: `${(minPrice / 500) * 100}%`,
                right: `${100 - (maxPrice / 500) * 100}%`,
              }} />
            </div>
            <input type="range" min="0" max="500" step="10" value={minPrice}
              onChange={(e) => setMinPrice(+e.target.value)}
              style={{ width: "100%", accentColor: "#c8a96e", marginBottom: "4px", cursor: "pointer" }} />
            <input type="range" min="0" max="500" step="10" value={maxPrice}
              onChange={(e) => setMaxPrice(+e.target.value)}
              style={{ width: "100%", accentColor: "#c8a96e", cursor: "pointer" }} />
          </div>

          {/* Sort */}
          <div>
            <div style={{
              fontSize: "10px", letterSpacing: "3px", color: "#9ca3af",
              fontFamily: "sans-serif", fontWeight: "600", marginBottom: "12px"
            }}>SORT BY</div>
            {SORT_OPTIONS.map((o) => (
              <button key={o.value} onClick={() => setSort(o.value)} style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "8px 12px", marginBottom: "2px", border: "none",
                cursor: "pointer", fontFamily: "sans-serif", fontSize: "13px",
                background: sort === o.value ? "#1a1a1a" : "transparent",
                color: sort === o.value ? "#f8f7f4" : "#4b5563",
                borderLeft: sort === o.value ? "3px solid #c8a96e" : "3px solid transparent",
                transition: "all 0.15s ease",
              }}>{o.label}</button>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <main style={{ flex: 1 }}>
          {/* Active Filters Bar */}
          <div style={{
            display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap", alignItems: "center"
          }}>
            {category !== "All" && (
              <span style={{
                background: "#1a1a1a", color: "#f8f7f4", padding: "4px 12px",
                fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px",
                display: "flex", alignItems: "center", gap: "6px",
              }}>
                {category}
                <span onClick={() => setCategory("All")} style={{ cursor: "pointer", color: "#c8a96e" }}>✕</span>
              </span>
            )}
            {(minPrice > 0 || maxPrice < 500) && (
              <span style={{
                background: "#1a1a1a", color: "#f8f7f4", padding: "4px 12px",
                fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px",
                display: "flex", alignItems: "center", gap: "6px",
              }}>
                ${minPrice}–${maxPrice}
                <span onClick={() => { setMinPrice(0); setMaxPrice(500); }} style={{ cursor: "pointer", color: "#c8a96e" }}>✕</span>
              </span>
            )}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#9ca3af", fontFamily: "sans-serif" }}>
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</div>
              <div style={{ fontSize: "16px" }}>No products match your filters.</div>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "20px",
            }}>
              {filtered.map((p) => (
                <div key={p.id}
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    background: "#fff",
                    border: hoveredId === p.id ? "2px solid #c8a96e" : "2px solid transparent",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    transform: hoveredId === p.id ? "translateY(-4px)" : "translateY(0)",
                    boxShadow: hoveredId === p.id ? "0 12px 32px rgba(0,0,0,0.10)" : "0 2px 8px rgba(0,0,0,0.04)",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                  {/* Badge */}
                  {p.badge && (
                    <div style={{
                      position: "absolute", top: "10px", left: "10px",
                      background: badgeColor(p.badge).bg,
                      color: badgeColor(p.badge).text,
                      fontSize: "10px", fontFamily: "sans-serif",
                      fontWeight: "700", letterSpacing: "1px",
                      padding: "3px 8px",
                      zIndex: 1,
                    }}>{p.badge.toUpperCase()}</div>
                  )}

                  {/* Image Area */}
                  <div style={{
                    background: "#f8f7f4",
                    height: "140px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "56px",
                    transition: "background 0.2s ease",
                    backgroundColor: hoveredId === p.id ? "#f0ede6" : "#f8f7f4",
                  }}>
                    {p.image}
                  </div>

                  {/* Info */}
                  <div style={{ padding: "14px" }}>
                    <div style={{
                      fontSize: "10px", letterSpacing: "2px", color: "#c8a96e",
                      fontFamily: "sans-serif", fontWeight: "600", marginBottom: "4px"
                    }}>{p.category.toUpperCase()}</div>
                    <div style={{
                      fontSize: "15px", fontWeight: "600", marginBottom: "6px",
                      lineHeight: "1.3", color: "#111",
                    }}>{p.name}</div>
                    <Stars rating={p.rating} />
                    <div style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      marginTop: "12px"
                    }}>
                      <span style={{
                        fontSize: "18px", fontWeight: "700", color: "#1a1a1a",
                        letterSpacing: "-0.5px",
                      }}>${p.price}</span>
                      <button style={{
                        background: hoveredId === p.id ? "#1a1a1a" : "transparent",
                        color: hoveredId === p.id ? "#f8f7f4" : "#1a1a1a",
                        border: "1.5px solid #1a1a1a",
                        padding: "5px 12px",
                        fontSize: "11px", fontFamily: "sans-serif",
                        letterSpacing: "1px", cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}>ADD</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}