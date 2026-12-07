import React, { useState, useEffect, useRef } from "react";
import "./App.css";

// Admin ma'lumotlari (Yangilangan)
const ADMIN_LOGIN = "salom";
const ADMIN_PASSWORD = "321";

// Telegram Bot API ma'lumotlari
const TELEGRAM_BOT_TOKEN = "8746272362:AAGuDaAxP0xZXv53B3RzP1JXr3OcsJv0BJU";
const TELEGRAM_CHAT_ID = "7881483007";

const translations = {
  uz: {
    navHome: "Bosh sahifa",
    navCatalog: "Katalog & Videolar",
    navAbout: "Biz haqimizda",
    navContact: "Aloqa",
    navAdmin: "Admin Panel",
    favorites: "Izbrannoe",
    emptyFav: "Sevimlilar ro'yxati bo'sh. Yoqqan velosipedga ❤️ bosing!",
    moveToCart: "Savatga o'tkazish",
    clearFav: "Sevimlilarni tozalash",
    cart: "Savat",
    savedCart: "Savat",
    emptyCart: "Hozircha savat bo'sh.",
    total: "Jami summa:",
    yourName: "Ismingiz",
    yourPhone: "Telefon (+998...)",
    orderTelegram: "✈️ Telegramga buyurtma berish",
    sending: "Yuborilmoqda...",
    clearCart: "Savatni tozalash",
    heroTag: "✦ 2026 Premium Kolleksiya",
    heroTitle: "Har bir yo'l uchun mukammal va zamonaviy velosiped",
    heroSub:
      "Jahon brendlarining original tog', shahar, elektro va shosse velosipedlari 2 yillik rasmiy kafolat va bepul yetkazib berish bilan.",
    heroCatalogBtn: "Katalog va Videolarni ko'rish →",
    heroContactBtn: "Maslahat olish",
    popularTitle: "Ommabop modellar",
    popularSub: "Eng ko'p xarid qilinayotgan premium velosipedlar (galereya va video bilan)",
    whyTitle: "Nega aynan BICYCLES?",
    whySub: "Mijozlarimiz uchun yaratilgan yuqori darajadagi qulayliklar",
    catalogTitle: "To'liq Velosipedlar Katalogi",
    catalogSub: "Rasmlarni almashtiring, video sharhini ko'ring va izbrannoe yoki savatga qo'shing",
    searchPlaceholder: "🔍 Velosiped nomini qidiring...",
    catAll: "Barchasi",
    catMtb: "Tog' velosipedi (MTB)",
    catCity: "Shahar velosipedi",
    catRoad: "Shosse / Sport",
    catEbike: "Elektro velosiped",
    catBmx: "BMX / Tryuk",
    catKids: "Bolalar velosipedi",
    galleryShowcaseTitle: "📸 Zamonaviy Showroom va Eksklyuziv Rasmlar",
    galleryShowcaseSub: "Do'konimizdagi eng sara modellar va detallar fotogalereyasi",
    videosTitle: "🎬 Video Sharhlar va Test-Drayvlar",
    videosSub: "Velosiped tanlash, haydash texnikasi va ustaxona bo'yicha 10 ta foydali video",
    badgeNew: "Yangi",
    badgeHit: "TOP",
    videoReview: "▶ Video",
    viewPhotos: "🔍 Galereya",
    addToCart: "Savatga",
    inCart: "✓ Savatda (+1)",
    currency: "so'm",
    aboutTitle: "🚲 BICYCLES Do'koni Haqida",
    aboutDesc:
      "BICYCLES — O'zbekistondagi yetakchi zamonaviy velosipedlar markazi. Biz 2020-yildan beri Trek, Specialized, Cannondale, Giant, Scott va Pinarello kabi jahon brendlarining original modellarini yetkazib beramiz.",
    statClients: "Mamnun mijozlar",
    statWarranty: "Rasmiy kafolat",
    statDelivery: "Tezkor yetkazib berish",
    statOriginal: "Original ehtiyot qismlar",
    contactTitle: "📍 Biz bilan bog'laning",
    contactSub: "Savollaringiz bormi? Xabar qoldiring — xabar darhol Telegram botimizga tushadi.",
    addressLabel: "Manzil:",
    addressVal: "Toshkent sh., Shayxontohur tumani, Navoiy ko'chasi 24",
    phoneLabel: "Telefon:",
    hoursLabel: "Ish vaqti:",
    hoursVal: "Har kuni 09:00 dan 21:00 gacha",
    contactFormTitle: "✈️ Telegramga tezkor xabar yuborish",
    msgLabel: "Xabar matni",
    msgPlaceholder: "Qaysi velosiped bo'yicha ma'lumot kerak?",
    sendMsgBtn: "Xabarni Telegramga yuborish",
    adminLoginTitle: "Boshqaruv Paneliga Kirish",
    adminLoginSub: "Katalog, narxlar va mahsulotlarni boshqarish uchun ma'lumotlarni kiriting",
    loginLabel: "Login",
    loginPlaceholder: "Loginni kiriting",
    passLabel: "Parol",
    passPlaceholder: "Parolni kiriting",
    loginBtn: "Tizimga kirish →",
    loginError: "Login yoki parol noto'g'ri! Qaytadan tekshiring.",
    adminPanelTitle: "BICYCLES Boshqaruv Markazi",
    adminSubtitle: "Mahsulotlarni qo'shish, tahrirlash va katalog holatini nazorat qilish",
    logoutBtn: "Chiqish",
    statTotalBikes: "Jami modellar",
    statNewBikes: "Yangi kolleksiya",
    statHitBikes: "TOP modellar",
    statTotalValue: "Katalog qiymati",
    formAddTitle: "➕ Yangi velosiped qo'shish",
    formEditTitle: "✏️ Velosipedni tahrirlash",
    bikeNameLabel: "Velosiped nomi",
    bikeNamePlaceholder: "Masalan: Scott Aspect 950",
    categoryLabel: "Kategoriya",
    priceLabel: "Joriy narxi (so'mda)",
    pricePlaceholder: "Masalan: 7500000",
    oldPriceLabel: "Eski narxi (chegirma uchun, ixtiyoriy)",
    oldPricePlaceholder: "Masalan: 8200000",
    specsLabel: "Texnik xususiyatlari",
    specsPlaceholder: "Masalan: 29 dyuym, Shimano Deore 1x10",
    imgLabel: "Rasm URL (ixtiyoriy)",
    videoLabel: "YouTube Embed Video URL (ixtiyoriy)",
    markNewLabel: "«Yangi» nishoni",
    markHitLabel: "«TOP» nishoni",
    saveBikeBtn: "✓ Katalogga saqlash",
    updateBikeBtn: "✓ O'zgarishlarni saqlash",
    cancelEditBtn: "Bekor qilish",
    allBikesList: "Katalogdagi barcha mahsulotlar",
    adminSearchPlaceholder: "🔍 Admin ro'yxatidan qidirish...",
    resetDefaultsBtn: "Standart ro'yxatni tiklash",
    footerRights: "© 2026 BICYCLES Store — Barcha huquqlar himoyalangan.",
    toastAdded: "savatga qo'shildi!",
    toastFavAdded: "❤️ Izbrannoega saqlandi!",
    toastFavRemoved: "🤍 Izbrannoedan olib tashlandi",
    toastOrderOk: "📨 Buyurtma Telegram botga yuborildi!",
    toastOrderErr: "❌ Telegramga yuborishda xatolik!",
    toastNetErr: "❌ Tarmoq xatosi yuz berdi!",
    toastMsgOk: "✅ Xabaringiz Telegramga yuborildi!",
    toastAdminOk: "🔓 Admin Panelga xush kelibsiz!",
    toastBikeAdded: "🚲 Yangi velosiped katalogga qo'shildi!",
    toastBikeUpdated: "✅ Velosiped ma'lumotlari yangilandi!",
    toastDeleted: "🗑️ Mahsulot o'chirildi",
    toastReset: "🔄 Standart katalog tiklandi",
  },
  ru: {
    navHome: "Главная",
    navCatalog: "Каталог и Видео",
    navAbout: "О нас",
    navContact: "Контакты",
    navAdmin: "Админ-панель",
    favorites: "Избранное",
    emptyFav: "Список избранного пуст. Нажмите ❤️ на понравившемся велосипеде!",
    moveToCart: "В корзину",
    clearFav: "Очистить избранное",
    cart: "Корзина",
    savedCart: "Корзина",
    emptyCart: "Корзина пока пуста.",
    total: "Итого:",
    yourName: "Ваше имя",
    yourPhone: "Телефон (+998...)",
    orderTelegram: "✈️ Оформить заказ в Telegram",
    sending: "Отправка...",
    clearCart: "Очистить корзину",
    heroTag: "✦ Премиум Коллекция 2026",
    heroTitle: "Идеальный современный велосипед для любой дороги",
    heroSub:
      "Оригинальные горные, городские, электро и шоссейные велосипеды мировых брендов с гарантией 2 года и бесплатной доставкой.",
    heroCatalogBtn: "Смотреть каталог и видео →",
    heroContactBtn: "Получить консультацию",
    popularTitle: "Популярные модели",
    popularSub: "Самые продаваемые премиум-велосипеды (с фотогалереей и видеообзором)",
    whyTitle: "Почему выбирают BICYCLES?",
    whySub: "Преимущества и премиальный сервис для наших клиентов",
    catalogTitle: "Полный каталог велосипедов",
    catalogSub: "Листайте фото, смотрите видеообзоры и добавляйте в избранное или корзину",
    searchPlaceholder: "🔍 Поиск по названию велосипеда...",
    catAll: "Все",
    catMtb: "Горный велосипед (MTB)",
    catCity: "Городской велосипед",
    catRoad: "Шоссейный / Спорт",
    catEbike: "Электровелосипед",
    catBmx: "BMX / Трюковой",
    catKids: "Детский велосипед",
    galleryShowcaseTitle: "📸 Современный Шоурум и Фотогалерея",
    galleryShowcaseSub: "Эксклюзивные кадры лучших моделей и комплектующих нашего магазина",
    videosTitle: "🎬 Видеообзоры и Тест-драйвы",
    videosSub: "10 полезных видео по выбору, технике езды и обслуживанию велосипедов",
    badgeNew: "Новинка",
    badgeHit: "ХИТ",
    videoReview: "▶ Видео",
    viewPhotos: "🔍 Галерея",
    addToCart: "В корзину",
    inCart: "✓ В корзине (+1)",
    currency: "сум",
    aboutTitle: "🚲 О магазине BICYCLES",
    aboutDesc:
      "BICYCLES — ведущий центр современных велосипедов в Узбекистане. С 2020 года мы поставляем оригинальные модели мировых брендов: Trek, Specialized, Cannondale, Giant, Scott и Pinarello.",
    statClients: "Довольных клиентов",
    statWarranty: "Официальная гарантия",
    statDelivery: "Быстрая доставка",
    statOriginal: "Оригинальные запчасти",
    contactTitle: "📍 Свяжитесь с нами",
    contactSub: "Есть вопросы? Оставьте сообщение — оно мгновенно поступит в наш Telegram-бот.",
    addressLabel: "Адрес:",
    addressVal: "г. Ташкент, Шайхантахурский район, ул. Навои 24",
    phoneLabel: "Телефон:",
    hoursLabel: "Режим работы:",
    hoursVal: "Ежедневно с 09:00 до 21:00",
    contactFormTitle: "✈️ Быстрое сообщение в Telegram",
    msgLabel: "Текст сообщения",
    msgPlaceholder: "По какому велосипеду нужна консультация?",
    sendMsgBtn: "Отправить в Telegram",
    adminLoginTitle: "Вход в Панель Управления",
    adminLoginSub: "Введите логин и пароль для управления каталогом и ценами",
    loginLabel: "Логин",
    loginPlaceholder: "Введите логин",
    passLabel: "Пароль",
    passPlaceholder: "Введите пароль",
    loginBtn: "Войти в систему →",
    loginError: "Неверный логин или пароль!",
    adminPanelTitle: "Центр Управления BICYCLES",
    adminSubtitle: "Добавление, редактирование и контроль товаров в каталоге",
    logoutBtn: "Выйти",
    statTotalBikes: "Всего моделей",
    statNewBikes: "Новинки",
    statHitBikes: "ХИТ модели",
    statTotalValue: "Стоимость каталога",
    formAddTitle: "➕ Добавить новый велосипед",
    formEditTitle: "✏️ Редактировать велосипед",
    bikeNameLabel: "Название велосипеда",
    bikeNamePlaceholder: "Например: Scott Aspect 950",
    categoryLabel: "Категория",
    priceLabel: "Текущая цена (в сумах)",
    pricePlaceholder: "Например: 7500000",
    oldPriceLabel: "Старая цена (для скидки, необязательно)",
    oldPricePlaceholder: "Например: 8200000",
    specsLabel: "Технические характеристики",
    specsPlaceholder: "Например: 29 дюймов, Shimano Deore 1x10",
    imgLabel: "URL изображения (необязательно)",
    videoLabel: "YouTube Embed URL (необязательно)",
    markNewLabel: "Метка «Новинка»",
    markHitLabel: "Метка «ХИТ»",
    saveBikeBtn: "✓ Сохранить в каталог",
    updateBikeBtn: "✓ Сохранить изменения",
    cancelEditBtn: "Отмена",
    allBikesList: "Все товары в каталоге",
    adminSearchPlaceholder: "🔍 Поиск в списке админа...",
    resetDefaultsBtn: "Сбросить по умолчанию",
    footerRights: "© 2026 BICYCLES Store — Все права защищены.",
    toastAdded: "добавлен в корзину!",
    toastFavAdded: "❤️ Добавлено в избранное!",
    toastFavRemoved: "🤍 Удалено из избранного",
    toastOrderOk: "📨 Заказ отправлен в Telegram-бот!",
    toastOrderErr: "❌ Ошибка при отправке в Telegram!",
    toastNetErr: "❌ Ошибка сети!",
    toastMsgOk: "✅ Ваше сообщение отправлено в Telegram!",
    toastAdminOk: "🔓 Добро пожаловать в Админ-панель!",
    toastBikeAdded: "🚲 Новый велосипед добавлен в каталог!",
    toastBikeUpdated: "✅ Данные велосипеда обновлены!",
    toastDeleted: "🗑️ Товар удален",
    toastReset: "🔄 Стандартный каталог восстановлен",
  },
  en: {
    navHome: "Home",
    navCatalog: "Catalog & Videos",
    navAbout: "About Us",
    navContact: "Contact",
    navAdmin: "Admin Panel",
    favorites: "Favorites",
    emptyFav: "Your favorites list is empty. Tap ❤️ on any bicycle you love!",
    moveToCart: "Move to Cart",
    clearFav: "Clear Favorites",
    cart: "Cart",
    savedCart: "Cart",
    emptyCart: "Your cart is currently empty.",
    total: "Total:",
    yourName: "Your Name",
    yourPhone: "Phone (+998...)",
    orderTelegram: "✈️ Order via Telegram",
    sending: "Sending...",
    clearCart: "Clear Cart",
    heroTag: "✦ 2026 Premium Collection",
    heroTitle: "The perfect modern bicycle for every road",
    heroSub:
      "Original mountain, city, electric, and road bikes from top global brands with a 2-year official warranty and free delivery.",
    heroCatalogBtn: "Explore Catalog & Videos →",
    heroContactBtn: "Get Advice",
    popularTitle: "Popular Models",
    popularSub: "Best-selling premium bicycles with multi-photo gallery & video reviews",
    whyTitle: "Why Choose BICYCLES?",
    whySub: "Benefits and flagship service built for riders",
    catalogTitle: "Full Bicycle Catalog",
    catalogSub: "Switch photos, watch video reviews, and save to Favorites or Cart",
    searchPlaceholder: "🔍 Search bicycle by name...",
    catAll: "All",
    catMtb: "Mountain Bike (MTB)",
    catCity: "City Bike",
    catRoad: "Road / Sport",
    catEbike: "Electric Bike",
    catBmx: "BMX / Freestyle",
    catKids: "Kids Bike",
    galleryShowcaseTitle: "📸 Modern Showroom & Photo Gallery",
    galleryShowcaseSub: "Exclusive high-resolution shots of flagship models and components",
    videosTitle: "🎬 Video Reviews & Test Rides",
    videosSub: "10 helpful videos on choosing, riding techniques, and bike maintenance",
    badgeNew: "New",
    badgeHit: "TOP",
    videoReview: "▶ Video",
    viewPhotos: "🔍 Gallery",
    addToCart: "Add to Cart",
    inCart: "✓ In Cart (+1)",
    currency: "UZS",
    aboutTitle: "🚲 About BICYCLES Store",
    aboutDesc:
      "BICYCLES is a leading modern bicycle center in Uzbekistan. Since 2020, we have been supplying original models from world-renowned brands such as Trek, Specialized, Cannondale, Giant, Scott, and Pinarello.",
    statClients: "Happy Riders",
    statWarranty: "Official Warranty",
    statDelivery: "Fast Delivery",
    statOriginal: "Original Parts",
    contactTitle: "📍 Contact Us",
    contactSub: "Have questions? Leave a message — it goes straight to our Telegram bot.",
    addressLabel: "Address:",
    addressVal: "24 Navoi Street, Shaykhontohur District, Tashkent",
    phoneLabel: "Phone:",
    hoursLabel: "Working Hours:",
    hoursVal: "Daily from 09:00 to 21:00",
    contactFormTitle: "✈️ Quick Message to Telegram",
    msgLabel: "Message",
    msgPlaceholder: "Which bicycle would you like to know more about?",
    sendMsgBtn: "Send to Telegram",
    adminLoginTitle: "Admin Dashboard Login",
    adminLoginSub: "Sign in to manage catalog items, pricing, and media",
    loginLabel: "Login",
    loginPlaceholder: "Enter login",
    passLabel: "Password",
    passPlaceholder: "Enter password",
    loginBtn: "Sign In →",
    loginError: "Invalid login or password!",
    adminPanelTitle: "BICYCLES Control Center",
    adminSubtitle: "Add, edit, and organize bicycles in your storefront",
    logoutBtn: "Logout",
    statTotalBikes: "Total Models",
    statNewBikes: "New Arrivals",
    statHitBikes: "TOP Models",
    statTotalValue: "Catalog Value",
    formAddTitle: "➕ Add New Bicycle",
    formEditTitle: "✏️ Edit Bicycle",
    bikeNameLabel: "Bicycle Name",
    bikeNamePlaceholder: "e.g. Scott Aspect 950",
    categoryLabel: "Category",
    priceLabel: "Current Price (in UZS)",
    pricePlaceholder: "e.g. 7500000",
    oldPriceLabel: "Old Price (optional)",
    oldPricePlaceholder: "e.g. 8200000",
    specsLabel: "Specifications",
    specsPlaceholder: "e.g. 29 inch, Shimano Deore 1x10",
    imgLabel: "Image URL (optional)",
    videoLabel: "YouTube Embed Video URL (optional)",
    markNewLabel: "«New» Badge",
    markHitLabel: "«TOP» Badge",
    saveBikeBtn: "✓ Save to Catalog",
    updateBikeBtn: "✓ Save Changes",
    cancelEditBtn: "Cancel",
    allBikesList: "All Products in Catalog",
    adminSearchPlaceholder: "🔍 Filter admin list...",
    resetDefaultsBtn: "Restore Defaults",
    footerRights: "© 2026 BICYCLES Store — All rights reserved.",
    toastAdded: "added to cart!",
    toastFavAdded: "❤️ Saved to Favorites!",
    toastFavRemoved: "🤍 Removed from Favorites",
    toastOrderOk: "📨 Order sent to Telegram bot!",
    toastOrderErr: "❌ Failed to send to Telegram!",
    toastNetErr: "❌ Network error occurred!",
    toastMsgOk: "✅ Your message was sent to Telegram!",
    toastAdminOk: "🔓 Welcome to Admin Dashboard!",
    toastBikeAdded: "🚲 New bicycle added to catalog!",
    toastBikeUpdated: "✅ Bicycle updated successfully!",
    toastDeleted: "🗑️ Product deleted",
    toastReset: "🔄 Default catalog restored",
  },
};

const initialBikesData = [
  {
    id: 1,
    title: "Trek Marlin 7 Gen 3",
    categoryKey: "catMtb",
    price: 6800000,
    oldPrice: 7500000,
    rating: "4.9",
    isNew: true,
    isHit: true,
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/2y4b_eB47zY",
    specs: {
      uz: "29 dyuym g'ildirak, RockShox Judy vilka, Shimano Deore 1x10",
      ru: "Колеса 29\", вилка RockShox Judy, Shimano Deore 1x10",
      en: "29\" wheels, RockShox Judy fork, Shimano Deore 1x10",
    },
  },
  {
    id: 2,
    title: "Specialized Sirrus X 4.0",
    categoryKey: "catCity",
    price: 8200000,
    oldPrice: 8900000,
    rating: "4.8",
    isNew: false,
    isHit: true,
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/qM_15m9v6_U",
    specs: {
      uz: "Karbon vilka, Future Shock 1.5 amortizator, gidravlik tormoz",
      ru: "Карбоновая вилка, амортизатор Future Shock 1.5, гидравлика",
      en: "Carbon fork, Future Shock 1.5 suspension, hydraulic brakes",
    },
  },
  {
    id: 3,
    title: "Cannondale CAAD Optimo 1",
    categoryKey: "catRoad",
    price: 11500000,
    oldPrice: 12600000,
    rating: "5.0",
    isNew: true,
    isHit: true,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1475666675596-cca2035b3d79?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/f1nJ3E9mS3k",
    specs: {
      uz: "SmartForm C2 alyuminiy rama, Shimano 105 2x11 uzatma",
      ru: "Алюминиевая рама SmartForm C2, трансмиссия Shimano 105 2x11",
      en: "SmartForm C2 alloy frame, Shimano 105 2x11 drivetrain",
    },
  },
  {
    id: 4,
    title: "Giant Talon 29 2",
    categoryKey: "catMtb",
    price: 7400000,
    oldPrice: 8000000,
    rating: "4.8",
    isNew: true,
    isHit: false,
    image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/1T8n0O6sS2c",
    specs: {
      uz: "ALUXX-Grade rama, SXC32-2 RL havo vilkasi, Tektro TKD 143",
      ru: "Рама ALUXX-Grade, воздушная вилка SXC32-2 RL, Tektro TKD 143",
      en: "ALUXX-Grade frame, SXC32-2 RL air fork, Tektro TKD 143",
    },
  },
  {
    id: 5,
    title: "Scott Scale 970",
    categoryKey: "catMtb",
    price: 9900000,
    oldPrice: 10800000,
    rating: "4.9",
    isNew: false,
    isHit: true,
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/d06s3a_lE1Y",
    specs: {
      uz: "SRAM SX Eagle 12 tezlik, RockShox Judy Silver TK",
      ru: "12 скоростей SRAM SX Eagle, вилка RockShox Judy Silver TK",
      en: "SRAM SX Eagle 12-speed, RockShox Judy Silver TK fork",
    },
  },
  {
    id: 6,
    title: "VanMoof S5 Electric",
    categoryKey: "catEbike",
    price: 16500000,
    oldPrice: 18000000,
    rating: "5.0",
    isNew: true,
    isHit: true,
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/L3K8j1V7T5I",
    specs: {
      uz: "150 km masofa zaxirasi, Turbo Boost tugmasi, GPS himoya",
      ru: "Запас хода 150 км, кнопка Turbo Boost, GPS-защита",
      en: "150 km range, Turbo Boost button, integrated GPS anti-theft",
    },
  },
  {
    id: 7,
    title: "Merida Scultura 400",
    categoryKey: "catRoad",
    price: 13200000,
    oldPrice: 14100000,
    rating: "4.9",
    isNew: true,
    isHit: false,
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1475666675596-cca2035b3d79?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/oK9pQ2X8n4c",
    specs: {
      uz: "Scultura Lite rama, to'liq karbon vilka, Shimano 105",
      ru: "Рама Scultura Lite, полностью карбоновая вилка, Shimano 105",
      en: "Scultura Lite frame, full carbon fork, Shimano 105",
    },
  },
  {
    id: 8,
    title: "GT Performer BMX 20",
    categoryKey: "catBmx",
    price: 4200000,
    oldPrice: 4700000,
    rating: "4.7",
    isNew: true,
    isHit: false,
    image: "https://images.unsplash.com/photo-1529422643029-d4585747aaf2?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1529422643029-d4585747aaf2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/9h8K2p4W1nU",
    specs: {
      uz: "Hi-Ten po'lat rama, 20 dyuym keng shinalar, 360° rotor",
      ru: "Стальная рама Hi-Ten, широкие покрышки 20\", ротор 360°",
      en: "Hi-Ten steel frame, 20\" wide tires, 360° gyro rotor",
    },
  },
  {
    id: 9,
    title: "Cube Aim Pro 29",
    categoryKey: "catMtb",
    price: 6300000,
    oldPrice: 6900000,
    rating: "4.8",
    isNew: false,
    isHit: false,
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/kL4m9N2x7V0",
    specs: {
      uz: "SR Suntour XCT 100mm, Tektro HD-M275 disk tormoz",
      ru: "Вилка SR Suntour XCT 100мм, дисковые тормоза Tektro HD-M275",
      en: "SR Suntour XCT 100mm fork, Tektro HD-M275 disc brakes",
    },
  },
  {
    id: 10,
    title: "RoyalBaby Freestyle 16",
    categoryKey: "catKids",
    price: 2300000,
    oldPrice: 2700000,
    rating: "4.9",
    isNew: false,
    isHit: true,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1529422643029-d4585747aaf2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/vB8n2M4x9K1",
    specs: {
      uz: "4-7 yoshli bolalar uchun, qo'shimcha yon g'ildirakchalar bilan",
      ru: "Для детей 4-7 лет, с дополнительными боковыми колесами",
      en: "For kids aged 4-7, includes removable training wheels",
    },
  },
  {
    id: 11,
    title: "Pinarello Dogma F Carbon",
    categoryKey: "catRoad",
    price: 24500000,
    oldPrice: 27000000,
    rating: "5.0",
    isNew: true,
    isHit: true,
    image: "https://images.unsplash.com/photo-1475666675596-cca2035b3d79?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1475666675596-cca2035b3d79?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/f1nJ3E9mS3k",
    specs: {
      uz: "Torayca T1100 1K karbon, Shimano Dura-Ace Di2 elektron uzatma",
      ru: "Карбон Torayca T1100 1K, электронная трансмиссия Shimano Dura-Ace Di2",
      en: "Torayca T1100 1K carbon frame, Shimano Dura-Ace Di2 electronic",
    },
  },
  {
    id: 12,
    title: "Electra Townie Go! 7D EQ",
    categoryKey: "catEbike",
    price: 14200000,
    oldPrice: 15500000,
    rating: "4.8",
    isNew: true,
    isHit: false,
    image: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=900&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=85",
    ],
    videoUrl: "https://www.youtube.com/embed/L3K8j1V7T5I",
    specs: {
      uz: "Flat Foot Technology qulay o'rindiq, LED chiroqlar, 90 km batareya",
      ru: "Комфортная посадка Flat Foot, LED фары, батарея на 90 км",
      en: "Flat Foot ergonomic geometry, built-in LED lights, 90 km battery",
    },
  },
];

const showroomPhotos = [
  {
    id: 1,
    title: "Carbon Aero Cockpit",
    url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    title: "Mountain Trail Pro",
    url: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Urban Stealth E-Bike",
    url: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Pro Peloton Series",
    url: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    title: "Enduro Suspension",
    url: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    title: "City Commuter Edition",
    url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=85",
  },
];

const catalogVideos = [
  {
    id: 101,
    title: {
      uz: "2026 Eng yaxshi Tog' velosipedlari (MTB) taqqoslash",
      ru: "Сравнение лучших горных велосипедов (MTB) 2026",
      en: "2026 Best Mountain Bikes (MTB) Comparison",
    },
    duration: "12:45",
    category: { uz: "Video Sharh", ru: "Видеообзор", en: "Video Review" },
    embedUrl: "https://www.youtube.com/embed/2y4b_eB47zY",
  },
  {
    id: 102,
    title: {
      uz: "Shahar va Shosse velosipedi: Qaysi birini tanlash kerak?",
      ru: "Городской или шоссейный велосипед: что выбрать?",
      en: "City vs Road Bike: Which One Should You Choose?",
    },
    duration: "09:18",
    category: { uz: "Maslahat", ru: "Советы", en: "Buying Guide" },
    embedUrl: "https://www.youtube.com/embed/qM_15m9v6_U",
  },
  {
    id: 103,
    title: {
      uz: "Elektro velosipedlar sinovi — 100 km masofa testi",
      ru: "Тест-драйв электровелосипедов — проверка на 100 км",
      en: "Electric Bike Test Ride — 100 km Range Challenge",
    },
    duration: "15:30",
    category: { uz: "Test-Drayv", ru: "Тест-драйв", en: "Test Ride" },
    embedUrl: "https://www.youtube.com/embed/L3K8j1V7T5I",
  },
  {
    id: 104,
    title: {
      uz: "Velosiped zanjiri va tormozlarini uy sharoitida sozlash",
      ru: "Настройка цепи и тормозов велосипеда в домашних условиях",
      en: "How to Tune Your Bike Chain & Brakes at Home",
    },
    duration: "08:12",
    category: { uz: "Ustaxona", ru: "Мастерская", en: "Workshop" },
    embedUrl: "https://www.youtube.com/embed/f1nJ3E9mS3k",
  },
  {
    id: 105,
    title: {
      uz: "BMX ekstremal tryuklar va xavfsizlik qoidalari",
      ru: "Экстремальные трюки на BMX и правила безопасности",
      en: "BMX Freestyle Tricks & Safety Essentials",
    },
    duration: "11:05",
    category: { uz: "Sport", ru: "Спорт", en: "Sport" },
    embedUrl: "https://www.youtube.com/embed/9h8K2p4W1nU",
  },
  {
    id: 106,
    title: {
      uz: "Bolalar uchun birinchi velosipedni to'g'ri o'lchamda tanlash",
      ru: "Как правильно подобрать размер первого детского велосипеда",
      en: "How to Choose the Right First Bike Size for Kids",
    },
    duration: "06:50",
    category: { uz: "Qo'llanma", ru: "Руководство", en: "Guide" },
    embedUrl: "https://www.youtube.com/embed/vB8n2M4x9K1",
  },
  {
    id: 107,
    title: {
      uz: "Karbon va Alyuminiy ramalar: Qaysi biri yengil va mustahkam?",
      ru: "Карбоновая или алюминиевая рама: что легче и прочнее?",
      en: "Carbon vs Aluminum Frames: Weight & Strength Test",
    },
    duration: "14:20",
    category: { uz: "Texnologiya", ru: "Технологии", en: "Tech" },
    embedUrl: "https://www.youtube.com/embed/oK9pQ2X8n4c",
  },
  {
    id: 108,
    title: {
      uz: "Tog' yo'llarida xavfsiz tushish va amortizator sozlamalari",
      ru: "Безопасный спуск в горах и настройка амортизатора",
      en: "Mountain Downhill Control & Suspension Setup",
    },
    duration: "10:35",
    category: { uz: "Pro-Mahorat", ru: "Про-навыки", en: "Pro Skills" },
    embedUrl: "https://www.youtube.com/embed/1T8n0O6sS2c",
  },
  {
    id: 109,
    title: {
      uz: "Shimano Deore va SRAM SX Eagle uzatmalar tizimi taqqoslash",
      ru: "Сравнение трансмиссий Shimano Deore и SRAM SX Eagle",
      en: "Shimano Deore vs SRAM SX Eagle Drivetrain Battle",
    },
    duration: "13:10",
    category: { uz: "Komponentlar", ru: "Компоненты", en: "Components" },
    embedUrl: "https://www.youtube.com/embed/d06s3a_lE1Y",
  },
  {
    id: 110,
    title: {
      uz: "Uzoq masofaga velosayohat uchun zarur aksessuarlar to'plami",
      ru: "Необходимые аксессуары для дальних велопутешествий",
      en: "Essential Accessories for Long-Distance Cycling",
    },
    duration: "07:45",
    category: { uz: "Sayohat", ru: "Путешествия", en: "Touring" },
    embedUrl: "https://www.youtube.com/embed/kL4m9N2x7V0",
  },
];

const featuresData = [
  {
    id: 1,
    icon: "🚚",
    title: {
      uz: "Bepul yetkazib berish",
      ru: "Бесплатная доставка",
      en: "Free Doorstep Delivery",
    },
    description: {
      uz: "Toshkent shahri bo'ylab 24 soat ichida eshigingizgacha bepul yetkazib beramiz.",
      ru: "Бесплатно доставим до вашей двери по Ташкенту в течение 24 часов.",
      en: "Free delivery right to your door across Tashkent within 24 hours.",
    },
  },
  {
    id: 2,
    icon: "🛡️",
    title: {
      uz: "2 yillik rasmiy kafolat",
      ru: "Официальная гарантия 2 года",
      en: "2-Year Official Warranty",
    },
    description: {
      uz: "Barcha velosiped ramalari va asosiy ehtiyot qismlariga 24 oylik kafolat beriladi.",
      ru: "На все рамы и основные комплектующие предоставляется гарантия 24 месяца.",
      en: "All bicycle frames and core components come with a 24-month warranty.",
    },
  },
  {
    id: 3,
    icon: "🔧",
    title: {
      uz: "Bepul texnik ko'rik",
      ru: "Бесплатное ТО",
      en: "Free Maintenance Check",
    },
    description: {
      uz: "Xariddan so'ng dastlabki 6 oy davomida ustaxonamizda bepul sozlash xizmati.",
      ru: "Бесплатная настройка и обслуживание в нашей мастерской первые 6 месяцев.",
      en: "Complimentary tuning and inspection at our workshop for the first 6 months.",
    },
  },
  {
    id: 4,
    icon: "💳",
    title: {
      uz: "Bo'lib to'lash imkoniyati",
      ru: "Рассрочка без переплат",
      en: "Flexible Installments",
    },
    description: {
      uz: "Boshlang'ich to'lovsiz 12 oygacha muddatli to'lov asosida xarid qiling.",
      ru: "Покупайте в рассрочку до 12 месяцев без первоначального взноса.",
      en: "Buy on installment plans up to 12 months with zero down payment.",
    },
  },
];

const getLocalized = (val, lang) => {
  if (typeof val === "object" && val !== null) {
    return val[lang] || val.uz || "";
  }
  return val || "";
};

const BikeCard = ({
  bike,
  lang,
  t,
  onAddToCart,
  isSaved,
  isFavorite,
  onToggleFavorite,
  onWatchVideo,
  onOpenGallery,
}) => {
  const photos = bike.gallery && bike.gallery.length > 0 ? bike.gallery : [bike.image];
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const categoryLabel = t[bike.categoryKey] || bike.categoryKey;
  const specsText = getLocalized(bike.specs, lang);
  const currentImg = photos[activePhotoIdx] || bike.image;

  return (
    <div className="bike-card">
      <div className="bike-card__img-wrap">
        <div className="bike-card__badges">
          {bike.isNew && <span className="bike-card__badge badge--new">{t.badgeNew}</span>}
          {bike.isHit && <span className="bike-card__badge badge--hit">{t.badgeHit}</span>}
          {bike.rating && <span className="bike-card__badge badge--rating">★ {bike.rating}</span>}
        </div>

        <button
          className={`bike-card__fav-btn ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(bike)}
          title={t.favorites}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>

        <img
          src={currentImg}
          alt={bike.title}
          className="bike-card__img"
          onClick={() => onOpenGallery(bike, activePhotoIdx)}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x260?text=BICYCLES";
          }}
        />

        {photos.length > 1 && (
          <div className="bike-card__dots">
            {photos.map((_, idx) => (
              <button
                key={idx}
                className={`dot-btn ${activePhotoIdx === idx ? "active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoIdx(idx);
                }}
              />
            ))}
          </div>
        )}

        <div className="bike-card__media-actions">
          <button
            className="media-pill"
            onClick={() => onOpenGallery(bike, activePhotoIdx)}
          >
            {t.viewPhotos} ({photos.length})
          </button>
          {bike.videoUrl && (
            <button className="media-pill media-pill--video" onClick={() => onWatchVideo(bike)}>
              {t.videoReview}
            </button>
          )}
        </div>
      </div>

      <div className="bike-card__body">
        <span className="bike-card__category">{categoryLabel}</span>
        <h3 className="bike-card__title">{bike.title}</h3>
        <p className="bike-card__specs">{specsText}</p>
        <div className="bike-card__footer">
          <div className="price-stack">
            {bike.oldPrice && (
              <span className="bike-card__old-price">
                {Number(bike.oldPrice).toLocaleString("uz-UZ")} {t.currency}
              </span>
            )}
            <strong className="bike-card__price">
              {Number(bike.price).toLocaleString("uz-UZ")} {t.currency}
            </strong>
          </div>
          <button
            className={`bike-card__btn ${isSaved ? "bike-card__btn--saved" : ""}`}
            onClick={() => onAddToCart(bike)}
          >
            {isSaved ? t.inCart : t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="feature-card">
    <div className="feature-card__icon">{icon}</div>
    <h3 className="feature-card__title">{title}</h3>
    <p className="feature-card__desc">{description}</p>
  </div>
);

const CART_KEY = "bicycles_cart_v7";
const FAV_KEY = "bicycles_favorites_v7";
const BIKES_KEY = "bicycles_items_v7";
const LANG_KEY = "bicycles_lang";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const adminFormRef = useRef(null);

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return ["uz", "ru", "en"].includes(saved) ? saved : "uz";
  });

  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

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

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAV_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedCategoryKey, setSelectedCategoryKey] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeVideoBike, setActiveVideoBike] = useState(null);
  const [galleryModal, setGalleryModal] = useState(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const [orderName, setOrderName] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Admin Panel (login: salom, parol: 321)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Admin mahsulot qo'shish va tahrirlash holatlari
  const [editingBikeId, setEditingBikeId] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newCategoryKey, setNewCategoryKey] = useState("catMtb");
  const [newPrice, setNewPrice] = useState("");
  const [newOldPrice, setNewOldPrice] = useState("");
  const [newSpecs, setNewSpecs] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [markNew, setMarkNew] = useState(true);
  const [markHit, setMarkHit] = useState(false);
  const [adminSearch, setAdminSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(BIKES_KEY, JSON.stringify(bikes));
  }, [bikes]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const handleToggleFavorite = (bike) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === bike.id);
      if (exists) {
        showToast(t.toastFavRemoved);
        return prev.filter((item) => item.id !== bike.id);
      } else {
        showToast(t.toastFavAdded);
        return [bike, ...prev];
      }
    });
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
    showToast(`✅ "${bike.title}" ${t.toastAdded}`);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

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

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (!cartItems.length || !orderName.trim() || !orderPhone.trim()) return;
    setIsSending(true);

    const list = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} (${item.qty}x) — ${(
            item.price * item.qty
          ).toLocaleString("uz-UZ")} so'm`
      )
      .join("\n");

    const text = `🚲 YANGI BUYURTMA (BICYCLES | ${lang.toUpperCase()})\n\n👤 Mijoz: ${orderName}\n📞 Telefon: ${orderPhone}\n\n🛒 Buyurtmalar:\n${list}\n\n💰 Jami: ${totalPrice.toLocaleString(
      "uz-UZ"
    )} so'm`;

    try {
      const ok = await sendToTelegram(text);
      if (ok) {
        showToast(t.toastOrderOk);
        setCartItems([]);
        localStorage.removeItem(CART_KEY);
        setOrderName("");
        setOrderPhone("");
        setIsCartOpen(false);
      } else {
        showToast(t.toastOrderErr);
      }
    } catch {
      showToast(t.toastNetErr);
    } finally {
      setIsSending(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    setIsSending(true);

    const text = `📩 ALOQA XABARI (BICYCLES | ${lang.toUpperCase()})\n\n👤 Ism: ${contactName}\n📞 Telefon: ${contactPhone}\n💬 Xabar: ${
      contactMessage || "—"
    }`;

    try {
      const ok = await sendToTelegram(text);
      if (ok) {
        showToast(t.toastMsgOk);
        setContactName("");
        setContactPhone("");
        setContactMessage("");
      } else {
        showToast(t.toastOrderErr);
      }
    } catch {
      showToast(t.toastNetErr);
    } finally {
      setIsSending(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginInput.trim() === ADMIN_LOGIN && passwordInput.trim() === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError("");
      showToast(t.toastAdminOk);
    } else {
      setLoginError(t.loginError);
    }
  };

  const resetAdminForm = () => {
    setEditingBikeId(null);
    setNewTitle("");
    setNewCategoryKey("catMtb");
    setNewPrice("");
    setNewOldPrice("");
    setNewSpecs("");
    setNewImage("");
    setNewVideoUrl("");
    setMarkNew(true);
    setMarkHit(false);
  };

  const handleStartEditBike = (bike) => {
    setEditingBikeId(bike.id);
    setNewTitle(bike.title);
    setNewCategoryKey(bike.categoryKey || "catMtb");
    setNewPrice(String(bike.price));
    setNewOldPrice(bike.oldPrice ? String(bike.oldPrice) : "");
    setNewSpecs(getLocalized(bike.specs, lang));
    setNewImage(bike.image || "");
    setNewVideoUrl(bike.videoUrl || "");
    setMarkNew(Boolean(bike.isNew));
    setMarkHit(Boolean(bike.isHit));
    if (adminFormRef.current) {
      adminFormRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSaveBike = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;
    const defaultImg =
      newImage ||
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85";

    if (editingBikeId) {
      setBikes((prev) =>
        prev.map((item) =>
          item.id === editingBikeId
            ? {
                ...item,
                title: newTitle,
                categoryKey: newCategoryKey,
                price: Number(newPrice),
                oldPrice: newOldPrice ? Number(newOldPrice) : null,
                isNew: markNew,
                isHit: markHit,
                specs: newSpecs || item.specs,
                image: defaultImg,
                gallery: [defaultImg, ...(item.gallery ? item.gallery.slice(1) : [])],
                videoUrl: newVideoUrl || item.videoUrl,
              }
            : item
        )
      );
      showToast(t.toastBikeUpdated);
    } else {
      const created = {
        id: Date.now(),
        title: newTitle,
        categoryKey: newCategoryKey,
        price: Number(newPrice),
        oldPrice: newOldPrice ? Number(newOldPrice) : Math.round(Number(newPrice) * 1.12),
        rating: "5.0",
        isNew: markNew,
        isHit: markHit,
        specs: newSpecs || "2026 Premium Model, 2 yillik rasmiy kafolat",
        image: defaultImg,
        gallery: [
          defaultImg,
          "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85",
          "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85",
        ],
        videoUrl: newVideoUrl || "https://www.youtube.com/embed/2y4b_eB47zY",
      };
      setBikes((prev) => [created, ...prev]);
      showToast(t.toastBikeAdded);
    }

    resetAdminForm();
  };

  const categoryKeys = ["ALL", "catMtb", "catCity", "catRoad", "catEbike", "catBmx", "catKids"];

  const filteredBikes = bikes.filter((b) => {
    const matchCat = selectedCategoryKey === "ALL" || b.categoryKey === selectedCategoryKey;
    const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const adminFilteredBikes = bikes.filter((b) =>
    b.title.toLowerCase().includes(adminSearch.toLowerCase())
  );

  const totalCatalogValue = bikes.reduce((sum, b) => sum + Number(b.price || 0), 0);

  const openGalleryModal = (bike, index = 0) => {
    setGalleryModal({ bike, index });
  };

  return (
    <div className="app">
      {/* NAVBAR (Dark/Light mode olib tashlangan, och jigarrang uslubda) */}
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
              1. {t.navHome}
            </button>
            <button
              className={`nav-link ${activePage === "catalog" ? "active" : ""}`}
              onClick={() => setActivePage("catalog")}
            >
              2. {t.navCatalog}
            </button>
            <button
              className={`nav-link ${activePage === "about" ? "active" : ""}`}
              onClick={() => setActivePage("about")}
            >
              3. {t.navAbout}
            </button>
            <button
              className={`nav-link ${activePage === "contact" ? "active" : ""}`}
              onClick={() => setActivePage("contact")}
            >
              4. {t.navContact}
            </button>
            <button
              className={`nav-link ${activePage === "admin" ? "active" : ""}`}
              onClick={() => setActivePage("admin")}
            >
              5. 🔐 {t.navAdmin}
            </button>
          </nav>

          <div className="header-controls">
            <div className="lang-switcher">
              {["uz", "ru", "en"].map((code) => (
                <button
                  key={code}
                  className={`lang-btn ${lang === code ? "active" : ""}`}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button className="fav-badge" onClick={() => setIsFavOpen(true)}>
              ❤️ {t.favorites}: <strong>{favorites.length}</strong>
            </button>

            <button className="cart-badge" onClick={() => setIsCartOpen(true)}>
              🛒 {t.cart}: <strong>{totalCount}</strong>
            </button>
          </div>
        </div>
      </header>

      {toastMsg && <div className="toast">{toastMsg}</div>}

      {/* VIDEO MODAL */}
      {activeVideoBike && (
        <div className="modal-backdrop" onClick={() => setActiveVideoBike(null)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__header">
              <h3>🎬 {activeVideoBike.title}</h3>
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

      {/* FOTO-GALEREYA MODALI */}
      {galleryModal && (
        <div className="modal-backdrop" onClick={() => setGalleryModal(null)}>
          <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__header">
              <h3>🖼️ {galleryModal.bike.title}</h3>
              <button className="close-btn" onClick={() => setGalleryModal(null)}>
                ✕
              </button>
            </div>
            {(() => {
              const photos =
                galleryModal.bike.gallery && galleryModal.bike.gallery.length > 0
                  ? galleryModal.bike.gallery
                  : [galleryModal.bike.image];
              return (
                <div className="gallery-modal__body">
                  <img
                    src={photos[galleryModal.index]}
                    alt={galleryModal.bike.title}
                    className="gallery-modal__main-img"
                  />
                  <div className="gallery-modal__thumbs">
                    {photos.map((photoUrl, idx) => (
                      <img
                        key={idx}
                        src={photoUrl}
                        alt=""
                        className={`gallery-thumb ${
                          galleryModal.index === idx ? "active" : ""
                        }`}
                        onClick={() =>
                          setGalleryModal({ ...galleryModal, index: idx })
                        }
                      />
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* IZBRANNOE DRAWER */}
      {isFavOpen && (
        <div className="cart-drawer-backdrop" onClick={() => setIsFavOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer__header">
              <h3>
                ❤️ {t.favorites} ({favorites.length})
              </h3>
              <button className="close-btn" onClick={() => setIsFavOpen(false)}>
                ✕
              </button>
            </div>

            {favorites.length === 0 ? (
              <p className="empty-cart">{t.emptyFav}</p>
            ) : (
              <>
                <div className="cart-list">
                  {favorites.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.title} className="cart-item__img" />
                      <div className="cart-item__info">
                        <h4>{item.title}</h4>
                        <p>
                          {Number(item.price).toLocaleString("uz-UZ")} {t.currency}
                        </p>
                        <button
                          className="mini-cart-btn"
                          onClick={() => {
                            handleAddToCart(item);
                            setIsFavOpen(false);
                            setIsCartOpen(true);
                          }}
                        >
                          🛒 {t.moveToCart}
                        </button>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => handleToggleFavorite(item)}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-drawer__footer">
                  <button
                    className="clear-btn"
                    onClick={() => {
                      setFavorites([]);
                      localStorage.removeItem(FAV_KEY);
                    }}
                  >
                    {t.clearFav}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SAVAT DRAWER */}
      {isCartOpen && (
        <div className="cart-drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer__header">
              <h3>
                🛒 {t.savedCart} ({totalCount})
              </h3>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                ✕
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="empty-cart">{t.emptyCart}</p>
            ) : (
              <>
                <div className="cart-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.title} className="cart-item__img" />
                      <div className="cart-item__info">
                        <h4>{item.title}</h4>
                        <p>
                          {item.qty} x {Number(item.price).toLocaleString("uz-UZ")}{" "}
                          {t.currency}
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
                    <span>{t.total}</span>
                    <strong>
                      {totalPrice.toLocaleString("uz-UZ")} {t.currency}
                    </strong>
                  </div>
                  <form className="order-form" onSubmit={handleOrderSubmit}>
                    <input
                      type="text"
                      placeholder={t.yourName}
                      value={orderName}
                      onChange={(e) => setOrderName(e.target.value)}
                      required
                    />
                    <input
                      type="tel"
                      placeholder={t.yourPhone}
                      value={orderPhone}
                      onChange={(e) => setOrderPhone(e.target.value)}
                      required
                    />
                    <button type="submit" className="telegram-btn" disabled={isSending}>
                      {isSending ? t.sending : t.orderTelegram}
                    </button>
                  </form>
                  <button
                    className="clear-btn"
                    onClick={() => {
                      setCartItems([]);
                      localStorage.removeItem(CART_KEY);
                    }}
                  >
                    {t.clearCart}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 1-SAHIFA: BOSH SAHIFA */}
      {activePage === "home" && (
        <main className="container">
          <section className="hero">
            <div className="hero__grid">
              <div className="hero__content">
                <span className="hero__tag">{t.heroTag}</span>
                <h2>{t.heroTitle}</h2>
                <p>{t.heroSub}</p>
                <div className="hero__btns">
                  <button className="primary-btn" onClick={() => setActivePage("catalog")}>
                    {t.heroCatalogBtn}
                  </button>
                  <button className="secondary-btn" onClick={() => setActivePage("contact")}>
                    {t.heroContactBtn}
                  </button>
                </div>
              </div>
              <div className="hero__visual">
                <img
                  src="https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85"
                  alt="Flagship Bicycle"
                  className="hero__img"
                />
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section__header">
              <h2>{t.popularTitle}</h2>
              <p>{t.popularSub}</p>
            </div>
            <div className="bikes-grid">
              {bikes.slice(0, 6).map((bike) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  lang={lang}
                  t={t}
                  isSaved={cartItems.some((item) => item.id === bike.id)}
                  isFavorite={favorites.some((item) => item.id === bike.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToCart={handleAddToCart}
                  onWatchVideo={setActiveVideoBike}
                  onOpenGallery={openGalleryModal}
                />
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section__header">
              <h2>{t.whyTitle}</h2>
              <p>{t.whySub}</p>
            </div>
            <div className="features-grid">
              {featuresData.map((item) => (
                <FeatureCard
                  key={item.id}
                  icon={item.icon}
                  title={getLocalized(item.title, lang)}
                  description={getLocalized(item.description, lang)}
                />
              ))}
            </div>
          </section>
        </main>
      )}

      {/* 2-SAHIFA: KATALOG & VIDEOLAR */}
      {activePage === "catalog" && (
        <main className="container">
          <section className="section">
            <div className="section__header">
              <h2>
                {t.catalogTitle} ({filteredBikes.length})
              </h2>
              <p>{t.catalogSub}</p>
            </div>

            <div className="catalog-controls">
              <input
                type="text"
                className="search-input"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="filter-pills">
                {categoryKeys.map((key) => (
                  <button
                    key={key}
                    className={`pill-btn ${selectedCategoryKey === key ? "active" : ""}`}
                    onClick={() => setSelectedCategoryKey(key)}
                  >
                    {t[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className="bikes-grid">
              {filteredBikes.map((bike) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  lang={lang}
                  t={t}
                  isSaved={cartItems.some((item) => item.id === bike.id)}
                  isFavorite={favorites.some((item) => item.id === bike.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToCart={handleAddToCart}
                  onWatchVideo={setActiveVideoBike}
                  onOpenGallery={openGalleryModal}
                />
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section__header">
              <h2>{t.galleryShowcaseTitle}</h2>
              <p>{t.galleryShowcaseSub}</p>
            </div>
            <div className="showroom-grid">
              {showroomPhotos.map((photo) => (
                <div key={photo.id} className="showroom-card">
                  <img src={photo.url} alt={photo.title} className="showroom-card__img" />
                  <div className="showroom-card__overlay">
                    <span>{photo.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section__header">
              <h2>
                {t.videosTitle} ({catalogVideos.length})
              </h2>
              <p>{t.videosSub}</p>
            </div>
            <div className="videos-grid">
              {catalogVideos.map((vid) => (
                <div key={vid.id} className="video-card">
                  <div className="video-card__frame">
                    <iframe
                      src={vid.embedUrl}
                      title={getLocalized(vid.title, lang)}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="video-card__body">
                    <div className="video-card__meta">
                      <span className="video-tag">{getLocalized(vid.category, lang)}</span>
                      <span className="video-time">⏱ {vid.duration}</span>
                    </div>
                    <h4>{getLocalized(vid.title, lang)}</h4>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* 3-SAHIFA: BIZ HAQIMIZDA */}
      {activePage === "about" && (
        <main className="container">
          <section className="section">
            <div className="about-card">
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutDesc}</p>
              <div className="stats-grid">
                <div className="stat-box">
                  <h3>5,000+</h3>
                  <p>{t.statClients}</p>
                </div>
                <div className="stat-box">
                  <h3>2 Yil / Yr</h3>
                  <p>{t.statWarranty}</p>
                </div>
                <div className="stat-box">
                  <h3>24h</h3>
                  <p>{t.statDelivery}</p>
                </div>
                <div className="stat-box">
                  <h3>100%</h3>
                  <p>{t.statOriginal}</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* 4-SAHIFA: ALOQA */}
      {activePage === "contact" && (
        <main className="container">
          <section className="section">
            <div className="contact-grid">
              <div className="contact-info">
                <h2>{t.contactTitle}</h2>
                <p>{t.contactSub}</p>
                <div className="info-list">
                  <p>
                    <strong>{t.addressLabel}</strong> {t.addressVal}
                  </p>
                  <p>
                    <strong>{t.phoneLabel}</strong> +998 (90) 123-45-67
                  </p>
                  <p>
                    <strong>{t.hoursLabel}</strong> {t.hoursVal}
                  </p>
                </div>
              </div>

              <form className="panel-box" style={{ margin: 0 }} onSubmit={handleContactSubmit}>
                <h3>{t.contactFormTitle}</h3>
                <div className="form-group" style={{ marginTop: "14px" }}>
                  <label>{t.yourName}</label>
                  <input
                    type="text"
                    placeholder={t.yourName}
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t.phoneLabel}</label>
                  <input
                    type="tel"
                    placeholder={t.yourPhone}
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t.msgLabel}</label>
                  <textarea
                    rows="4"
                    placeholder={t.msgPlaceholder}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                  ></textarea>
                </div>
                <button type="submit" className="telegram-btn" disabled={isSending}>
                  {isSending ? t.sending : t.sendMsgBtn}
                </button>
              </form>
            </div>
          </section>
        </main>
      )}

      {/* 5-SAHIFA: YANGILANGAN OCH JIGARRANG ADMIN PANEL */}
      {activePage === "admin" && (
        <main className="container">
          {!isLoggedIn ? (
            <div className="admin-login-wrapper">
              <form className="admin-login-card" onSubmit={handleAdminLogin}>
                <div className="admin-login-icon">🔐</div>
                <span className="admin-login-pill">BICYCLES ADMIN</span>
                <h2>{t.adminLoginTitle}</h2>
                <p className="admin-login-sub">{t.adminLoginSub}</p>

                {loginError && <div className="admin-error-box">{loginError}</div>}

                <div className="form-group">
                  <label>{t.loginLabel}</label>
                  <input
                    type="text"
                    placeholder={t.loginPlaceholder}
                    value={loginInput}
                    onChange={(e) => setLoginInput(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>{t.passLabel}</label>
                  <div className="password-input-wrap">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder={t.passPlaceholder}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <button type="submit" className="admin-submit-btn">
                  {t.loginBtn}
                </button>
              </form>
            </div>
          ) : (
            <div className="admin-dashboard">
              {/* Yuqori sarlavha va Chiqish */}
              <div className="admin-topbar">
                <div>
                  <span className="admin-topbar__badge">✦ ADMIN DASHBOARD</span>
                  <h2>{t.adminPanelTitle}</h2>
                  <p>{t.adminSubtitle}</p>
                </div>
                <div className="admin-topbar__actions">
                  <button
                    type="button"
                    className="admin-secondary-btn"
                    onClick={() => {
                      setBikes(initialBikesData);
                      localStorage.setItem(BIKES_KEY, JSON.stringify(initialBikesData));
                      showToast(t.toastReset);
                    }}
                  >
                    🔄 {t.resetDefaultsBtn}
                  </button>
                  <button
                    type="button"
                    className="admin-logout-btn"
                    onClick={() => setIsLoggedIn(false)}
                  >
                    🚪 {t.logoutBtn}
                  </button>
                </div>
              </div>

              {/* 4 ta chiroyli statistika kartasi */}
              <div className="admin-kpi-grid">
                <div className="admin-kpi-card">
                  <span className="kpi-icon">🚲</span>
                  <div>
                    <p>{t.statTotalBikes}</p>
                    <h3>{bikes.length} ta</h3>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <span className="kpi-icon">✨</span>
                  <div>
                    <p>{t.statNewBikes}</p>
                    <h3>{bikes.filter((b) => b.isNew).length} ta</h3>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <span className="kpi-icon">🔥</span>
                  <div>
                    <p>{t.statHitBikes}</p>
                    <h3>{bikes.filter((b) => b.isHit).length} ta</h3>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <span className="kpi-icon">💰</span>
                  <div>
                    <p>{t.statTotalValue}</p>
                    <h3>
                      {totalCatalogValue.toLocaleString("uz-UZ")} {t.currency}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Qo'shish va Tahrirlash Formasi */}
              <div className="admin-form-card" ref={adminFormRef}>
                <div className="admin-form-card__head">
                  <h3>{editingBikeId ? t.formEditTitle : t.formAddTitle}</h3>
                  {editingBikeId && (
                    <button
                      type="button"
                      className="admin-cancel-btn"
                      onClick={resetAdminForm}
                    >
                      ✕ {t.cancelEditBtn}
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveBike}>
                  <div className="admin-form-grid">
                    <div className="form-group">
                      <label>{t.bikeNameLabel}</label>
                      <input
                        type="text"
                        placeholder={t.bikeNamePlaceholder}
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>{t.categoryLabel}</label>
                      <select
                        value={newCategoryKey}
                        onChange={(e) => setNewCategoryKey(e.target.value)}
                      >
                        <option value="catMtb">{t.catMtb}</option>
                        <option value="catCity">{t.catCity}</option>
                        <option value="catRoad">{t.catRoad}</option>
                        <option value="catEbike">{t.catEbike}</option>
                        <option value="catBmx">{t.catBmx}</option>
                        <option value="catKids">{t.catKids}</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>{t.priceLabel}</label>
                      <input
                        type="number"
                        placeholder={t.pricePlaceholder}
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>{t.oldPriceLabel}</label>
                      <input
                        type="number"
                        placeholder={t.oldPricePlaceholder}
                        value={newOldPrice}
                        onChange={(e) => setNewOldPrice(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>{t.imgLabel}</label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={newImage}
                        onChange={(e) => setNewImage(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>{t.videoLabel}</label>
                      <input
                        type="url"
                        placeholder="https://www.youtube.com/embed/..."
                        value={newVideoUrl}
                        onChange={(e) => setNewVideoUrl(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>{t.specsLabel}</label>
                    <input
                      type="text"
                      placeholder={t.specsPlaceholder}
                      value={newSpecs}
                      onChange={(e) => setNewSpecs(e.target.value)}
                    />
                  </div>

                  <div className="admin-checkbox-row">
                    <label className="admin-checkbox">
                      <input
                        type="checkbox"
                        checked={markNew}
                        onChange={(e) => setMarkNew(e.target.checked)}
                      />
                      <span>{t.markNewLabel}</span>
                    </label>
                    <label className="admin-checkbox">
                      <input
                        type="checkbox"
                        checked={markHit}
                        onChange={(e) => setMarkHit(e.target.checked)}
                      />
                      <span>{t.markHitLabel}</span>
                    </label>
                  </div>

                  <button type="submit" className="admin-submit-btn">
                    {editingBikeId ? t.updateBikeBtn : t.saveBikeBtn}
                  </button>
                </form>
              </div>

              {/* Mavjud mahsulotlar jadvali / kartalari */}
              <div className="admin-inventory-card">
                <div className="admin-inventory-head">
                  <h3>
                    {t.allBikesList} ({adminFilteredBikes.length})
                  </h3>
                  <input
                    type="text"
                    className="admin-search-input"
                    placeholder={t.adminSearchPlaceholder}
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                  />
                </div>

                <div className="admin-products-list">
                  {adminFilteredBikes.map((b) => (
                    <div key={b.id} className="admin-product-row">
                      <div className="admin-product-left">
                        <img
                          src={b.image}
                          alt={b.title}
                          className="admin-product-thumb"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/80?text=Bike";
                          }}
                        />
                        <div>
                          <div className="admin-product-title-row">
                            <strong>{b.title}</strong>
                            {b.isNew && <span className="mini-tag tag-new">{t.badgeNew}</span>}
                            {b.isHit && <span className="mini-tag tag-hit">{t.badgeHit}</span>}
                          </div>
                          <span className="admin-product-cat">
                            {t[b.categoryKey] || b.categoryKey}
                          </span>
                        </div>
                      </div>

                      <div className="admin-product-right">
                        <div className="admin-product-price">
                          <strong>
                            {Number(b.price).toLocaleString("uz-UZ")} {t.currency}
                          </strong>
                          {b.oldPrice && (
                            <small>
                              {Number(b.oldPrice).toLocaleString("uz-UZ")} {t.currency}
                            </small>
                          )}
                        </div>
                        <div className="admin-row-btns">
                          <button
                            type="button"
                            className="admin-edit-btn"
                            onClick={() => handleStartEditBike(b)}
                            title="Tahrirlash"
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            className="admin-del-btn"
                            onClick={() => {
                              setBikes((prev) => prev.filter((x) => x.id !== b.id));
                              if (editingBikeId === b.id) resetAdminForm();
                              showToast(t.toastDeleted);
                            }}
                            title="O'chirish"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer__inner">
          <p>{t.footerRights}</p>
          <div className="footer__links">
            <span onClick={() => setActivePage("home")}>{t.navHome}</span>
            <span onClick={() => setActivePage("catalog")}>{t.navCatalog}</span>
            <span onClick={() => setActivePage("about")}>{t.navAbout}</span>
            <span onClick={() => setActivePage("contact")}>{t.navContact}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}