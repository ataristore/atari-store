
import React, { useState, useEffect } from "react";

const productCardsDefault = [
  { title: "بلايستيشن 5", desc: "النسخة الحديثة مع ضمان سنة كاملة.", tag: "Console", price: "850$", image: "https://m.media-amazon.com/images/I/51rDEWVPCWL._AC_SL1500_.jpg" },
  { title: "إكس بوكس سيريس X", desc: "أداء فائق وتجربة لعب لا مثيل لها.", tag: "Console", price: "799$", image: "https://m.media-amazon.com/images/I/61JGKhqxHxL._AC_SL1500_.jpg" },
  { title: "FIFA 24", desc: "اللعبة الأشهر لمحبي كرة القدم.", tag: "Game", price: "70$", image: "https://m.media-amazon.com/images/I/81mDcVb3DyL._AC_SL1500_.jpg" },
];

function Products({ products }) {
  return (
    <section id="products" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-white text-center mb-8">منتجاتنا</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.title} className="rounded-2xl border border-white/10 bg-gray-800 overflow-hidden">
              <div className="aspect-video bg-gray-700 flex items-center justify-center">
                <img src={p.image} alt={p.title} className="object-cover w-full h-full" />
              </div>
              <div className="p-5">
                <div className="text-xs text-yellow-400">{p.tag}</div>
                <h3 className="text-white font-semibold mt-1">{p.title}</h3>
                <p className="text-gray-300 text-sm mt-1">{p.desc}</p>
                <p className="text-yellow-400 font-bold mt-2">{p.price}</p>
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
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-4">لوحة التحكم - أتاري ستور</h1>
      <div className="grid gap-2 mb-6">
        <input className="p-2 rounded bg-gray-800" placeholder="اسم المنتج" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input className="p-2 rounded bg-gray-800" placeholder="الوصف" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
        <input className="p-2 rounded bg-gray-800" placeholder="الفئة" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} />
        <input className="p-2 rounded bg-gray-800" placeholder="السعر" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input className="p-2 rounded bg-gray-800" placeholder="رابط الصورة" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <button onClick={addProduct} className="bg-yellow-400 text-black px-4 py-2 rounded">إضافة المنتج</button>
      </div>
      <h2 className="text-xl mb-2">📦 المنتجات الحالية</h2>
      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.title} className="flex justify-between items-center bg-gray-800 p-2 rounded">
            <span>{p.title} - {p.price}</span>
            <button onClick={() => deleteProduct(p.title)} className="text-red-400">🗑️ حذف</button>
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
