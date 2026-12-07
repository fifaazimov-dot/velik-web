import React, { useState, useEffect } from "react";
import "./App.css";

// Admin ma'lumotlari (O'zgarmagan)
const ADMIN_LOGIN = "Abdulbosit";
const ADMIN_PASSWORD = "1323";

// Telegram Bot API ma'lumotlari
const TELEGRAM_BOT_TOKEN = "8746272362:AAGuDaAxP0xZXv53B3RzP1JXr3OcsJv0BJU";
const TELEGRAM_CHAT_ID = "7881483007";

const initialBikesData = [
  {
    id: 1,
    title: "Trek Marlin 7 Gen 3",
    category: "Tog' velosipedi (MTB)",
    price: 6800000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/2y4b_eB47zY",
    specs: "29 dyuym g'ildirak, RockShox Judy vilka, Shimano Deore 1x10",
  },
  {
    id: 2,
    title: "Specialized Sirrus X 4.0",
    category: "Shahar velosipedi",
    price: 8200000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/qM_15m9v6_U",
    specs: "Karbon vilka, Future Shock 1.5 amortizator, gidravlik tormoz",
  },
  {
    id: 3,
    title: "Cannondale CAAD Optimo 1",
    category: "Shosse / Sport",
    price: 11500000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/f1nJ3E9mS3k",
    specs: "SmartForm C2 alyuminiy rama, Shimano 105 2x11 uzatma",
  },
  {
    id: 4,
    title: "Giant Talon 29 2",
    category: "Tog' velosipedi (MTB)",
    price: 7400000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/1T8n0O6sS2c",
    specs: "ALUXX-Grade rama, SXC32-2 RL havo vilkasi, Tektro TKD 143",
  },
  {
    id: 5,
    title: "Scott Scale 970",
    category: "Tog' velosipedi (MTB)",
    price: 9900000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/d06s3a_lE1Y",
    specs: "SRAM SX Eagle 12 tezlik, RockShox Judy Silver TK",
  },
  {
    id: 6,
    title: "VanMoof S5 Electric",
    category: "Elektro velosiped",
    price: 16500000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/L3K8j1V7T5I",
    specs: "150 km masofa zaxirasi, Turbo Boost tugmasi, GPS himoya",
  },
  {
    id: 7,
    title: "Merida Scultura 400",
    category: "Shosse / Sport",
    price: 13200000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/oK9pQ2X8n4c",
    specs: "Scultura Lite rama, to'liq karbon vilka, Shimano 105",
  },
  {
    id: 8,
    title: "GT Performer BMX 20",
    category: "BMX / Tryuk",
    price: 4200000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1529422643029-d4585747aaf2?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/9h8K2p4W1nU",
    specs: "Hi-Ten po'lat rama, 20 dyuym keng shinalar, 360° rotor",
  },
  {
    id: 9,
    title: "Cube Aim Pro 29",
    category: "Tog' velosipedi (MTB)",
    price: 6300000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/kL4m9N2x7V0",
    specs: "SR Suntour XCT 100mm, Tektro HD-M275 disk tormoz",
  },
  {
    id: 10,
    title: "RoyalBaby Freestyle 16",
    category: "Bolalar velosipedi",
    price: 2300000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.youtube.com/embed/vB8n2M4x9K1",
    specs: "4-7 yoshli bolalar uchun, qo'shimcha yon g'ildirakchalar bilan",
  },
];

// Katalog uchun qo'shimcha video sharhlar va test-drayvlar ro'yxati
const catalogVideos = [
  {
    id: 101,
    title: "2026 Eng yaxshi Tog' velosipedlari (MTB) taqqoslash",
    duration: "12:45",
    category: "Video Sharh",
    embedUrl: "https://www.youtube.com/embed/2y4b_eB47zY",
  },
  {
    id: 102,
    title: "Shahar va Shosse velosipedi: Qaysi birini tanlash kerak?",
    duration: "09:18",
    category: "Maslahat",
    embedUrl: "https://www.youtube.com/embed/qM_15m9v6_U",
  },
  {
    id: 103,
    title: "Elektro velosipedlar sinovi — 100 km masofa testi",
    duration: "15:30",
    category: "Test-Drayv",
    embedUrl: "https://www.youtube.com/embed/L3K8j1V7T5I",
  },
  {
    id: 104,
    title: "Velosiped zanjiri va tormozlarini uy sharoitida sozlash",
    duration: "08:12",
    category: "Ustaxona",
    embedUrl: "https://www.youtube.com/embed/f1nJ3E9mS3k",
  },
  {
    id: 105,
    title: "BMX ekstremal tryuklar va xavfsizlik qoidalari",
    duration: "11:05",
    category: "Sport",
    embedUrl: "https://www.youtube.com/embed/9h8K2p4W1nU",
  },
  {
    id: 106,
    title: "Bolalar uchun birinchi velosipedni to'g'ri o'lchamda tanlash",
    duration: "06:50",
    category: "Qo'llanma",
    embedUrl: "https://www.youtube.com/embed/vB8n2M4x9K1",
  },
];

const featuresData = [
  {
    id: 1,
    icon: "🚚",
    title: "Bepul yetkazib berish",
    description: "Toshkent shahri bo'ylab 24 soat ichida eshigingizgacha bepul yetkazib beramiz.",
  },
  {
    id: 2,
    icon: "🛡️",
    title: "2 yillik rasmiy kafolat",
    description: "Barcha velosiped ramalari va asosiy ehtiyot qismlariga 24 oylik kafolat beriladi.",
  },
  {
    id: 3,
    icon: "🔧",
    title: "Bepul texnik ko'rik",
    description: "Xariddan so'ng dastlabki 6 oy davomida ustaxonamizda bepul sozlash xizmati.",
  },
  {
    id: 4,
    icon: "💳",
    title: "Bo'lib to'lash imkoniyati",
    description: "Boshlang'ich to'lovsiz 12 oygacha muddatli to'lov asosida xarid qiling.",
  },
];

// Karta komponenti (props + video modal tugmasi bilan)
const BikeCard = ({ bike, onAddToCart, isSaved, onWatchVideo }) => (
  <div className="bike-card">
    <div className="bike-card__img-wrap">
      {bike.isNew && <span className="bike-card__badge">Yangi</span>}
      {bike.videoUrl && (
        <button
          className="bike-card__video-btn"
          onClick={() => onWatchVideo(bike)}
          title="Video sharhni ko'rish"
        >
          ▶ Video sharh
        </button>
      )}
      <img
        src={bike.image}
        alt={bike.title}
        className="bike-card__img"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/400x260?text=BICYCLES";
        }}
      />
    </div>
    <div className="bike-card__body">
      <span className="bike-card__category">{bike.category}</span>
      <h3 className="bike-card__title">{bike.title}</h3>
      <p className="bike-card__specs">{bike.specs}</p>
      <div className="bike-card__footer">
        <strong className="bike-card__price">
          {Number(bike.price).toLocaleString("uz-UZ")} so'm
        </strong>
        <button
          className={`bike-card__btn ${isSaved ? "bike-card__btn--saved" : ""}`}
          onClick={() => onAddToCart(bike)}
        >
          {isSaved ? "✓ Savatda (+1)" : "Savatga"}
        </button>
      </div>
    </div>
  </div>
);

const FeatureCard = ({ icon, title, description }) => (
  <div className="feature-card">
    <div className="feature-card__icon">{icon}</div>
    <h3 className="feature-card__title">{title}</h3>
    <p className="feature-card__desc">{description}</p>
  </div>
);

const CART_KEY = "bicycles_cart_5pages";
const BIKES_KEY = "bicycles_items_5pages";

export default function App() {
  // 5 ta sahifa: home | catalog | about | contact | admin
  const [activePage, setActivePage] = useState("home");

  const [bikes, setBikes] = useState(() => {
    try {
      const saved = localStorage.getItem(BIKES_KEY);
      return saved ? JSON.parse(saved) : initialBikesData;
    } catch {
      return initialBikesData;
    }
  });

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Katalog filtrlari
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeVideoBike, setActiveVideoBike] = useState(null);

  // Savat va bildirishnoma
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // Telegram buyurtma va Aloqa formalari
  const [orderName, setOrderName] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Admin Panel (login: abdulbosit, parol: 1323)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Tog' velosipedi (MTB)");
  const [newPrice, setNewPrice] = useState("");
  const [newSpecs, setNewSpecs] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(BIKES_KEY, JSON.stringify(bikes));
  }, [bikes]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const handleAddToCart = (bike) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === bike.id);
      if (existing) {
        return prev.map((item) =>
          item.id === bike.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...bike, qty: 1 }];
    });
    showToast(`✅ "${bike.title}" savatga qo'shildi!`);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Telegram Bot API ga xabar yuborish umumiy funksiyasi
  const sendToTelegram = async (text) => {
    const res = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
        }),
      }
    );
    return res.ok;
  };

  // 1. Savatdan buyurtma yuborish
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (!cartItems.length || !orderName.trim() || !orderPhone.trim()) return;
    setIsSending(true);

    const list = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} (${item.qty} dona) — ${(
            item.price * item.qty
          ).toLocaleString("uz-UZ")} so'm`
      )
      .join("\n");

    const text = `🚲 YANGI BUYURTMA (BICYCLES)\n\n👤 Mijoz: ${orderName}\n📞 Telefon: ${orderPhone}\n\n🛒 Buyurtmalar:\n${list}\n\n💰 Jami: ${totalPrice.toLocaleString(
      "uz-UZ"
    )} so'm`;

    try {
      const ok = await sendToTelegram(text);
      if (ok) {
        showToast("📨 Buyurtma Telegram botga yuborildi!");
        setCartItems([]);
        localStorage.removeItem(CART_KEY);
        setOrderName("");
        setOrderPhone("");
        setIsCartOpen(false);
      } else {
        showToast("❌ Telegramga yuborishda xatolik!");
      }
    } catch {
      showToast("❌ Tarmoq xatosi yuz berdi!");
    } finally {
      setIsSending(false);
    }
  };

  // 2. Aloqa sahifasidan xabar yuborish
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    setIsSending(true);

    const text = `📩 ALOQA SAHIFASIDAN XABAR (BICYCLES)\n\n👤 Ism: ${contactName}\n📞 Telefon: ${contactPhone}\n💬 Xabar: ${
      contactMessage || "Qayta aloqa so'raldi"
    }`;

    try {
      const ok = await sendToTelegram(text);
      if (ok) {
        showToast("✅ Xabaringiz Telegramga yuborildi!");
        setContactName("");
        setContactPhone("");
        setContactMessage("");
      } else {
        showToast("❌ Xabar yuborilmadi!");
      }
    } catch {
      showToast("❌ Tarmoq xatosi!");
    } finally {
      setIsSending(false);
    }
  };

  // Admin Login
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginInput.trim() === ADMIN_LOGIN && passwordInput.trim() === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError("");
      showToast("🔓 Admin Panel ochildi!");
    } else {
      setLoginError("Login yoki parol noto'g'ri!");
    }
  };

  // Admin: yangi velik qo'shish
  const handleAddBike = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;
    const created = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      price: Number(newPrice),
      isNew: true,
      specs: newSpecs || "Yangi model, rasmiy 2 yillik kafolat",
      image:
        newImage ||
        "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80",
      videoUrl: newVideoUrl || "https://www.youtube.com/embed/2y4b_eB47zY",
    };
    setBikes((prev) => [created, ...prev]);
    setNewTitle("");
    setNewPrice("");
    setNewSpecs("");
    setNewImage("");
    setNewVideoUrl("");
    showToast("🚲 Yangi velosiped katalogga qo'shildi!");
  };

  const categories = ["Barchasi", ...new Set(bikes.map((b) => b.category))];
  const filteredBikes = bikes.filter((b) => {
    const matchCat = selectedCategory === "Barchasi" || b.category === selectedCategory;
    const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="app">
      {/* NAVBAR (5 TA SAHIFA) */}
      <header className="navbar">
        <div className="container navbar__inner">
          <h1 className="logo" onClick={() => setActivePage("home")}>
            🚲 BICYCLES
          </h1>

          <nav className="nav-links">
            <button
              className={`nav-link ${activePage === "home" ? "active" : ""}`}
              onClick={() => setActivePage("home")}
            >
              1. Bosh sahifa
            </button>
            <button
              className={`nav-link ${activePage === "catalog" ? "active" : ""}`}
              onClick={() => setActivePage("catalog")}
            >
              2. Katalog & Videolar
            </button>
            <button
              className={`nav-link ${activePage === "about" ? "active" : ""}`}
              onClick={() => setActivePage("about")}
            >
              3. Biz haqimizda
            </button>
            <button
              className={`nav-link ${activePage === "contact" ? "active" : ""}`}
              onClick={() => setActivePage("contact")}
            >
              4. Aloqa
            </button>
            <button
              className={`nav-link ${activePage === "admin" ? "active" : ""}`}
              onClick={() => setActivePage("admin")}
            >
              5. 🔐 Admin
            </button>
          </nav>

          <button className="cart-badge" onClick={() => setIsCartOpen(true)}>
            🛒 Savat: <strong>{totalCount}</strong>
          </button>
        </div>
      </header>

      {toastMsg && <div className="toast">{toastMsg}</div>}

      {/* VIDEO MODAL (Karta ustidan video sharh ochilganda) */}
      {activeVideoBike && (
        <div className="modal-backdrop" onClick={() => setActiveVideoBike(null)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__header">
              <h3>🎬 {activeVideoBike.title} — Video sharh</h3>
              <button className="close-btn" onClick={() => setActiveVideoBike(null)}>
                ✕
              </button>
            </div>
            <div className="video-wrapper">
              <iframe
                src={activeVideoBike.videoUrl}
                title={activeVideoBike.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* SAVAT DRAWER (Telegramga buyurtma yuborish bilan) */}
      {isCartOpen && (
        <div className="cart-drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer__header">
              <h3>Savat ({totalCount} ta)</h3>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                ✕
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="empty-cart">Hozircha savat bo'sh.</p>
            ) : (
              <>
                <div className="cart-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.title} className="cart-item__img" />
                      <div className="cart-item__info">
                        <h4>{item.title}</h4>
                        <p>
                          {item.qty} x {Number(item.price).toLocaleString("uz-UZ")} so'm
                        </p>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() =>
                          setCartItems((prev) => prev.filter((x) => x.id !== item.id))
                        }
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-drawer__footer">
                  <div className="cart-total">
                    <span>Jami summa:</span>
                    <strong>{totalPrice.toLocaleString("uz-UZ")} so'm</strong>
                  </div>
                  <form className="order-form" onSubmit={handleOrderSubmit}>
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      value={orderName}
                      onChange={(e) => setOrderName(e.target.value)}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Telefon (+998...)"
                      value={orderPhone}
                      onChange={(e) => setOrderPhone(e.target.value)}
                      required
                    />
                    <button type="submit" className="telegram-btn" disabled={isSending}>
                      {isSending ? "Yuborilmoqda..." : "✈️ Telegramga buyurtma berish"}
                    </button>
                  </form>
                  <button
                    className="clear-btn"
                    onClick={() => {
                      setCartItems([]);
                      localStorage.removeItem(CART_KEY);
                    }}
                  >
                    Savatni tozalash
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ================= 1-SAHIFA: BOSH SAHIFA ================= */}
      {activePage === "home" && (
        <main className="container">
          <section className="hero">
            <div className="hero__content">
              <span className="hero__tag">2026 Yangi Kolleksiya</span>
              <h2>Har bir yo'l uchun mukammal velosiped</h2>
              <p>
                Tog', shahar va sport velosipedlari 2 yillik rasmiy kafolat va bepul
                yetkazib berish xizmati bilan.
              </p>
              <div className="hero__btns">
                <button className="primary-btn" onClick={() => setActivePage("catalog")}>
                  Katalog va Videolarni ko'rish →
                </button>
                <button className="secondary-btn" onClick={() => setActivePage("contact")}>
                  Maslahat olish
                </button>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section__header">
              <h2>Ommabop modellar</h2>
              <p>Eng ko'p xarid qilinayotgan velosipedlar (video sharhlari bilan)</p>
            </div>
            <div className="bikes-grid">
              {bikes.slice(0, 6).map((bike) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  isSaved={cartItems.some((item) => item.id === bike.id)}
                  onAddToCart={handleAddToCart}
                  onWatchVideo={setActiveVideoBike}
                />
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section__header">
              <h2>Nega aynan BICYCLES?</h2>
              <p>Mijozlarimiz uchun yaratilgan qulayliklar</p>
            </div>
            <div className="features-grid">
              {featuresData.map((item) => (
                <FeatureCard
                  key={item.id}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </section>
        </main>
      )}

      {/* ================= 2-SAHIFA: KATALOG & VIDEOLAR ================= */}
      {activePage === "catalog" && (
        <main className="container">
          <section className="section">
            <div className="section__header">
              <h2>To'liq Velosipedlar Katalogi ({filteredBikes.length} ta)</h2>
              <p>Modelni tanlang, video sharhini ko'ring va savatga qo'shing</p>
            </div>

            {/* Qidiruv va Kategoriya filtri */}
            <div className="catalog-controls">
              <input
                type="text"
                className="search-input"
                placeholder="🔍 Velosiped nomini qidiring..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="filter-pills">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bikes-grid">
              {filteredBikes.map((bike) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  isSaved={cartItems.some((item) => item.id === bike.id)}
                  onAddToCart={handleAddToCart}
                  onWatchVideo={setActiveVideoBike}
                />
              ))}
            </div>
          </section>

          {/* Katalogdagi Ko'plab Video Sharhlar va Test-Drayvlar bo'limi */}
          <section className="section">
            <div className="section__header">
              <h2>🎬 Video Sharhlar va Test-Drayvlar ({catalogVideos.length} ta video)</h2>
              <p>Velosiped tanlash, haydash texnikasi va ta'mirlash bo'yicha foydali videolar</p>
            </div>
            <div className="videos-grid">
              {catalogVideos.map((vid) => (
                <div key={vid.id} className="video-card">
                  <div className="video-card__frame">
                    <iframe
                      src={vid.embedUrl}
                      title={vid.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="video-card__body">
                    <div className="video-card__meta">
                      <span className="video-tag">{vid.category}</span>
                      <span className="video-time">⏱ {vid.duration}</span>
                    </div>
                    <h4>{vid.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* ================= 3-SAHIFA: BIZ HAQIMIZDA ================= */}
      {activePage === "about" && (
        <main className="container">
          <section className="section">
            <div className="about-card">
              <h2>🚲 BICYCLES Do'koni Haqida</h2>
              <p>
                <strong>BICYCLES</strong> — O'zbekistondagi yetakchi zamonaviy velosipedlar
                markazi. Biz 2020-yildan beri Trek, Specialized, Cannondale, Giant va
                Scott kabi jahon brendlarining original modellarini yetkazib beramiz.
              </p>
              <div className="stats-grid">
                <div className="stat-box">
                  <h3>5,000+</h3>
                  <p>Mamnun mijozlar</p>
                </div>
                <div className="stat-box">
                  <h3>2 Yil</h3>
                  <p>Rasmiy kafolat</p>
                </div>
                <div className="stat-box">
                  <h3>24 Soat</h3>
                  <p>Tezkor yetkazib berish</p>
                </div>
                <div className="stat-box">
                  <h3>100%</h3>
                  <p>Original ehtiyot qismlar</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ================= 4-SAHIFA: ALOQA (TELEGRAM BOT) ================= */}
      {activePage === "contact" && (
        <main className="container">
          <section className="section">
            <div className="contact-grid">
              <div className="contact-info">
                <h2>📍 Biz bilan bog'laning</h2>
                <p>Savollaringiz bormi? Xabar qoldiring — xabar darhol Telegram botimizga tushadi.</p>
                <div className="info-list">
                  <p><strong>Manzil:</strong> Toshkent sh., Shayxontohur tumani, Navoiy ko'chasi 24</p>
                  <p><strong>Telefon:</strong> +998 (90) 123-45-67</p>
                  <p><strong>Ish vaqti:</strong> Har kuni 09:00 dan 21:00 gacha</p>
                </div>
              </div>

              <form className="panel-box" style={{ margin: 0 }} onSubmit={handleContactSubmit}>
                <h3>✈️ Telegramga tezkor xabar yuborish</h3>
                <div className="form-group" style={{ marginTop: "14px" }}>
                  <label>Ismingiz</label>
                  <input
                    type="text"
                    placeholder="Ismingizni kiriting"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Telefon raqamingiz</label>
                  <input
                    type="tel"
                    placeholder="+998 90 000 00 00"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Xabar matni</label>
                  <textarea
                    rows="4"
                    placeholder="Qaysi velosiped bo'yicha ma'lumot kerak?"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                  ></textarea>
                </div>
                <button type="submit" className="telegram-btn" disabled={isSending}>
                  {isSending ? "Yuborilmoqda..." : "Xabarni Telegramga yuborish"}
                </button>
              </form>
            </div>
          </section>
        </main>
      )}

      {/* ================= 5-SAHIFA: ADMIN PANEL ================= */}
      {activePage === "admin" && (
        <main className="container">
          <div className="panel-box">
            {!isLoggedIn ? (
              <form onSubmit={handleAdminLogin}>
                <h2 className="panel-title">🔐 Admin Panelga kirish</h2>
                <p className="panel-subtitle">
                  Yangi velosiped yoki video qo'shish uchun tizimga kiring
                </p>
                {loginError && <p className="error-text">{loginError}</p>}
                <div className="form-group">
                  <label>Login</label>
                  <input
                    type="text"
                    placeholder="Loginni kiriting"
                    value={loginInput}
                    onChange={(e) => setLoginInput(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Parol</label>
                  <input
                    type="password"
                    placeholder="Parolni kiriting"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="primary-btn">
                  Kirish
                </button>
              </form>
            ) : (
              <div>
                <div className="admin-header">
                  <h2>🚲 Admin Panel ({bikes.length} ta mahsulot)</h2>
                  <button className="nav-link" onClick={() => setIsLoggedIn(false)}>
                    Chiqish
                  </button>
                </div>

                <form onSubmit={handleAddBike}>
                  <div className="form-group">
                    <label>Velosiped nomi</label>
                    <input
                      type="text"
                      placeholder="Masalan: Scott Aspect 950"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Kategoriya</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                    >
                      <option>Tog' velosipedi (MTB)</option>
                      <option>Shahar velosipedi</option>
                      <option>Shosse / Sport</option>
                      <option>Elektro velosiped</option>
                      <option>BMX / Tryuk</option>
                      <option>Bolalar velosipedi</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Narxi (so'mda)</label>
                    <input
                      type="number"
                      placeholder="Masalan: 7500000"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Texnik xususiyatlari</label>
                    <input
                      type="text"
                      placeholder="Masalan: 29 dyuym, Shimano Deore"
                      value={newSpecs}
                      onChange={(e) => setNewSpecs(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Rasm URL (ixtiyoriy)</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>YouTube Embed Video URL (ixtiyoriy)</label>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/embed/..."
                      value={newVideoUrl}
                      onChange={(e) => setNewVideoUrl(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="primary-btn">
                    + Mahsulotni katalogga saqlash
                  </button>
                </form>

                <div className="admin-list">
                  <h3>Barcha mahsulotlar ro'yxati</h3>
                  {bikes.map((b) => (
                    <div key={b.id} className="admin-item">
                      <div>
                        <strong>{b.title}</strong> ({b.category}) —{" "}
                        {Number(b.price).toLocaleString("uz-UZ")} so'm
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => {
                          setBikes((prev) => prev.filter((x) => x.id !== b.id));
                          showToast("🗑️ O'chirildi");
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer__inner">
          <p>© 2026 BICYCLES Store — Barcha huquqlar himoyalangan.</p>
          <div className="footer__links">
            <span onClick={() => setActivePage("home")}>Bosh sahifa</span>
            <span onClick={() => setActivePage("catalog")}>Katalog</span>
            <span onClick={() => setActivePage("about")}>Biz haqimizda</span>
            <span onClick={() => setActivePage("contact")}>Aloqa</span>
          </div>
        </div>
      </footer>
    </div>
  );
}