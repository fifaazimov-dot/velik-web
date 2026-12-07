import React, { useState, useEffect } from "react";
import "./App.css";

const ADMIN_LOGIN = "Abdulbosit";
const ADMIN_PASSWORD = "1323";

// Telegram Bot sozlamalari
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
  },
  {
    id: 2,
    title: "Specialized Sirrus X 4.0",
    category: "Shahar velosipedi",
    price: 8200000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Cannondale CAAD Optimo",
    category: "Shosse / Sport",
    price: 11500000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Giant Talon 29 2",
    category: "Tog' velosipedi (MTB)",
    price: 7400000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    title: "Scott Scale 970",
    category: "Tog' velosipedi (MTB)",
    price: 9900000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    title: "Cube Aim Pro 29",
    category: "Tog' velosipedi (MTB)",
    price: 6300000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    title: "Merida Scultura 400",
    category: "Shosse / Sport",
    price: 13200000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    title: "VanMoof S5 Electric",
    category: "Elektro velosiped",
    price: 16500000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    title: "Bianchi Via Nirone 7",
    category: "Shosse / Sport",
    price: 12100000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1475666675596-cca2035b3d79?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    title: "Electra Townie 7D",
    category: "Shahar velosipedi",
    price: 5400000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    title: "GT Performer BMX 20",
    category: "BMX / Tryuk",
    price: 4200000,
    isNew: true,
    image: "https://images.unsplash.com/photo-1529422643029-d4585747aaf2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    title: "RoyalBaby Freestyle 16",
    category: "Bolalar velosipedi",
    price: 2300000,
    isNew: false,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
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

const BikeCard = ({ id, title, category, price, image, isNew, onAddToCart, isSaved }) => (
  <div className="bike-card">
    <div className="bike-card__img-wrap">
      {isNew && <span className="bike-card__badge">Yangi</span>}
      <img
        src={image}
        alt={title}
        className="bike-card__img"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/400x260?text=BICYCLES";
        }}
      />
    </div>
    <div className="bike-card__body">
      <span className="bike-card__category">{category}</span>
      <h3 className="bike-card__title">{title}</h3>
      <div className="bike-card__footer">
        <strong className="bike-card__price">
          {Number(price).toLocaleString("uz-UZ")} so'm
        </strong>
        <button
          className={`bike-card__btn ${isSaved ? "bike-card__btn--saved" : ""}`}
          onClick={() => onAddToCart({ id, title, price, image })}
        >
          {isSaved ? "✓ Savatda (+1)" : "Savatga qo'shish"}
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

const CART_KEY = "bicycles_saved_cart_v4";
const BIKES_KEY = "bicycles_products_v4";

export default function App() {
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

  const [activeTab, setActiveTab] = useState("home");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  // Telegram buyurtma ma'lumotlari
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Admin kirish holatlari
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // Yangi mahsulot qo'shish holatlari
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Tog' velosipedi (MTB)");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");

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
    showToast(`✅ "${bike.title}" savatga saqlandi!`);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Telegramga buyurtma yuborish
  const handleSendOrderToTelegram = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0 || !customerName.trim() || !customerPhone.trim()) return;

    setIsSending(true);
    const itemsList = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} — ${item.qty} dona (${(
            item.price * item.qty
          ).toLocaleString("uz-UZ")} so'm)`
      )
      .join("\n");

    const messageText = `🚲 YANGI BUYURTMA (BICYCLES)\n\n👤 Mijoz: ${customerName}\n📞 Telefon: ${customerPhone}\n\n📦 Mahsulotlar:\n${itemsList}\n\n💰 Jami summa: ${totalPrice.toLocaleString(
      "uz-UZ"
    )} so'm`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: messageText,
          }),
        }
      );

      if (response.ok) {
        showToast("📨 Buyurtma Telegramga yuborildi!");
        setCartItems([]);
        localStorage.removeItem(CART_KEY);
        setCustomerName("");
        setCustomerPhone("");
        setIsCartOpen(false);
      } else {
        showToast("❌ Telegramga yuborishda xatolik yuz berdi!");
      }
    } catch (error) {
      showToast("❌ Internet yoki Telegram API xatosi!");
    } finally {
      setIsSending(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginInput.trim() === ADMIN_LOGIN && passwordInput.trim() === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError("");
      showToast("🔓 Admin panelga xush kelibsiz!");
    } else {
      setLoginError("Login yoki parol noto'g'ri!");
    }
  };

  const handleAddBike = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;
    const created = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      price: Number(newPrice),
      isNew: true,
      image:
        newImage ||
        "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80",
    };
    setBikes((prev) => [created, ...prev]);
    setNewTitle("");
    setNewPrice("");
    setNewImage("");
    showToast("🚲 Yangi velosiped qo'shildi va saqlandi!");
  };

  const handleDeleteBike = (id) => {
    setBikes((prev) => prev.filter((b) => b.id !== id));
    showToast("🗑️ Mahsulot o'chirildi");
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="container navbar__inner">
          <h1 className="logo" onClick={() => setActiveTab("home")}>
            🚲 BICYCLES
          </h1>
          <div className="nav-actions">
            <button
              className={`nav-btn ${activeTab === "home" ? "nav-btn--active" : ""}`}
              onClick={() => setActiveTab("home")}
            >
              Bosh sahifa
            </button>
            <button
              className={`nav-btn ${activeTab === "admin" ? "nav-btn--active" : ""}`}
              onClick={() => setActiveTab("admin")}
            >
              🔐 Admin Panel
            </button>
            <button
              className="cart-badge"
              onClick={() => setIsCartOpen((prev) => !prev)}
            >
              🛒 Savat: <strong>{totalCount}</strong>
            </button>
          </div>
        </div>
      </header>

      {toastMsg && <div className="toast">{toastMsg}</div>}

      {isCartOpen && (
        <div className="cart-drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer__header">
              <h3>Saqlangan savat ({totalCount})</h3>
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
                    <span>Jami:</span>
                    <strong>{totalPrice.toLocaleString("uz-UZ")} so'm</strong>
                  </div>

                  <form className="order-form" onSubmit={handleSendOrderToTelegram}>
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Telefon (+998...)"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                    />
                    <button
                      type="submit"
                      className="telegram-btn"
                      disabled={isSending}
                    >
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

      <main className="container">
        {activeTab === "admin" ? (
          <div className="panel-box">
            {!isLoggedIn ? (
              <form onSubmit={handleAdminLogin}>
                <h2 className="panel-title">🔐 Admin Panelga kirish</h2>
                <p className="panel-subtitle">
                  Mahsulotlarni boshqarish uchun login va parolni kiriting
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
                  <h2>🚲 Mahsulot qo'shish (localStorage)</h2>
                  <button className="nav-btn" onClick={() => setIsLoggedIn(false)}>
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
                    <label>Rasm URL (ixtiyoriy)</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="primary-btn">
                    + Mahsulotni saqlash
                  </button>
                </form>

                <div className="admin-list">
                  <h3>Mavjud mahsulotlar ({bikes.length} ta)</h3>
                  {bikes.map((b) => (
                    <div key={b.id} className="admin-item">
                      <div>
                        <strong>{b.title}</strong> —{" "}
                        {Number(b.price).toLocaleString("uz-UZ")} so'm
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => handleDeleteBike(b.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <section className="section">
              <div className="section__header">
                <h2>Ommabop velosipedlar ({bikes.length} xil model)</h2>
                <p>Tanlangan mahsulotlar avtomatik tarzda localStorage ga saqlanadi</p>
              </div>
              <div className="bikes-grid">
                {bikes.map((bike) => (
                  <BikeCard
                    key={bike.id}
                    id={bike.id}
                    title={bike.title}
                    category={bike.category}
                    price={bike.price}
                    image={bike.image}
                    isNew={bike.isNew}
                    isSaved={cartItems.some((item) => item.id === bike.id)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section__header">
                <h2>Nega aynan biz?</h2>
                <p>Har bir mijoz uchun qulay shartlar va ishonchli servis</p>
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
          </>
        )}
      </main>
    </div>
  );
}