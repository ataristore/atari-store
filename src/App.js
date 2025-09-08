import React, { useState, useEffect } from "react";

const productCardsDefault = [
  { title: "بلايستيشن 5", desc: "النسخة الحديثة مع ضمان سنة كاملة.", tag: "Console", price: "850$", image: "https://m.media-amazon.com/images/I/51rDEWVPCWL._AC_SL1500_.jpg" },
  { title: "إكس بوكس سيريس X", desc: "أداء فائق وتجربة لعب لا مثيل لها.", tag: "Console", price: "799$", image: "https://m.media-amazon.com/images/I/61JGKhqxHxL._AC_SL1500_.jpg" },
  { title: "FIFA 24", desc: "اللعبة الأشهر لمحبي كرة القدم.", tag: "Game", price: "70$", image: "https://m.media-amazon.com/images/I/81mDcVb3DyL._AC_SL1500_.jpg" },
  { title: "يد تحكم PS5", desc: "ذراع تحكم أصلية بألوان متعددة.", tag: "Accessory", price: "65$", image: "https://m.media-amazon.com/images/I/61O9tWR6WDS._AC_SL1500_.jpg" },
  { title: "سماعات HyperX", desc: "أفضل تجربة صوتية للألعاب.", tag: "Accessory", price: "120$", image: "https://m.media-amazon.com/images/I/71RB9nNZw0L._AC_SL1500_.jpg" },
  { title: "GTA V", desc: "النسخة الأصلية مع إضافات أونلاين.", tag: "Game", price: "50$", image: "https://m.media-amazon.com/images/I/81Jbz5kLV7L._AC_SL1500_.jpg" }
];

function Products({ products }) {
  return (
    <section id="products" style={{ padding: "40px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "bold", color: "white", textAlign: "center", marginBottom: "20px" }}>منتجاتنا</h2>
        <div style={{ 
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          {products.map((p) => (
            <div key={p.title} style={{ border: "1px solid #333", borderRadius: "12px", background: "#1f2937", overflow: "hidden" }}>
              <img src={p.image} alt={p.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
              <div style={{ padding: "12px" }}>
                <div style={{ fontSize: "12px", color: "#facc15" }}>{p.tag}</div>
                <h3 style={{ color: "white", fontWeight: "bold", marginTop: "6px" }}>{p.title}</h3>
                <p style={{ color: "#d1d5db", fontSize: "14px", marginTop: "4px" }}>{p.desc}</p>
                <p style={{ color: "#facc15", fontWeight: "bold", marginTop: "8px" }}>{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AdminPanel() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : productCardsDefault;
  });
  const [form, setForm] = useState({ title: "", desc: "", tag: "", price: "", image: "" });

  const addProduct = () => {
    const newProducts = [...products, form];
    setProducts(newProducts);
    localStorage.setItem("products", JSON.stringify(newProducts));
    setForm({ title: "", desc: "", tag: "", price: "", image: "" });
  };

  const deleteProduct = (title) => {
    const newProducts = products.filter((p) => p.title !== title);
    setProducts(newProducts);
    localStorage.setItem("products", JSON.stringify(newProducts));
  };

  return (
    <div style={{ padding: "20px", background: "#111827", minHeight: "100vh", color: "white" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>لوحة التحكم - أتاري ستور</h1>
      <div style={{ display: "grid", gap: "10px", marginBottom: "20px" }}>
        <input style={{ padding: "8px", borderRadius: "6px", background: "#1f2937", color: "white" }} placeholder="اسم المنتج" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input style={{ padding: "8px", borderRadius: "6px", background: "#1f2937", color: "white" }} placeholder="الوصف" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
        <input style={{ padding: "8px", borderRadius: "6px", background: "#1f2937", color: "white" }} placeholder="الفئة" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} />
        <input style={{ padding: "8px", borderRadius: "6px", background: "#1f2937", color: "white" }} placeholder="السعر" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input style={{ padding: "8px", borderRadius: "6px", background: "#1f2937", color: "white" }} placeholder="رابط الصورة" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <button onClick={addProduct} style={{ background: "#facc15", color: "black", padding: "10px", borderRadius: "8px" }}>إضافة المنتج</button>
      </div>
      <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>📦 المنتجات الحالية</h2>
      <div style={{ display: "grid", gap: "8px" }}>
        {products.map((p) => (
          <div key={p.title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1f2937", padding: "8px", borderRadius: "6px" }}>
            <span>{p.title} - {p.price}</span>
            <button onClick={() => deleteProduct(p.title)} style={{ color: "red" }}>🗑️ حذف</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  if (route === "/admin") return <AdminPanel />;
  return <Products products={productCardsDefault} />;
}