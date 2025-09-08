import React, { useState } from 'react';

const initialProducts = [
  { title: "بلايستيشن 5", desc: "النسخة الحديثة مع ضمان سنة كاملة.", tag: "Console", price: "850$", image: "https://m.media-amazon.com/images/I/51rDEWVPCWL._AC_SL1500_.jpg" },
  { title: "إكس بوكس سيريس X", desc: "أداء فائق وتجربة لعب لا مثيل لها.", tag: "Console", price: "799$", image: "https://m.media-amazon.com/images/I/61JGKhqxHxL._AC_SL1500_.jpg" },
  { title: "FIFA 24", desc: "اللعبة الأشهر لمحبي كرة القدم.", tag: "Game", price: "70$", image: "https://m.media-amazon.com/images/I/81mDcVb3DyL._AC_SL1500_.jpg" },
  { title: "يد تحكم PS5", desc: "ذراع تحكم أصلية بألوان متعددة.", tag: "Accessory", price: "65$", image: "https://m.media-amazon.com/images/I/61O9tWR6WDS._AC_SL1500_.jpg" },
  { title: "سماعات HyperX", desc: "أفضل تجربة صوتية للألعاب.", tag: "Accessory", price: "120$", image: "https://m.media-amazon.com/images/I/71RB9nNZw0L._AC_SL1500_.jpg" },
  { title: "GTA V", desc: "النسخة الأصلية مع إضافات أونلاين.", tag: "Game", price: "50$", image: "https://m.media-amazon.com/images/I/81Jbz5kLV7L._AC_SL1500_.jpg" },
];

export default function App() {
  const [search, setSearch] = useState("");

  const filteredProducts = initialProducts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <header>
        <h1>أتاري ستور</h1>
      </header>

      <main style={{padding:"20px"}}>
        <h2 style={{textAlign:"center"}}>منتجاتنا</h2>

        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 ابحث عن منتج بالعنوان أو الوصف..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span>بحث</span>
        </div>

        <div className="products-grid">
          {filteredProducts.map(p => (
            <div key={p.title} className="product-card">
              <img src={p.image} alt={p.title} />
              <div style={{padding:"12px"}}>
                <div style={{fontSize:"12px", color:"#facc15"}}>{p.tag}</div>
                <h3>{p.title}</h3>
                <p style={{fontSize:"14px", color:"#d1d5db"}}>{p.desc}</p>
                <p style={{marginTop:"8px", color:"#facc15", fontWeight:"bold"}}>{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
