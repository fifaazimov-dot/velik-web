import React, { useState, useEffect, useRef } from "react";
import "./App.css";

// Admin kirish ma'lumotlari (O'zgarmagan)
const ADMIN_LOGIN = "salom";
const ADMIN_PASSWORD = "321";

// Telegram Bot API ma'lumotlari
const TELEGRAM_BOT_TOKEN = "8746272362:AAGuDaAxP0xZXv53B3RzP1JXr3OcsJv0BJU";
const TELEGRAM_CHAT_ID = "7881483007";

const translations = {
  uz: {
    topNoticeDefault: "🚚 Toshkent bo'ylab 24 soat ichida bepul yetkazib berish • 💳 0% muddatli to'lov (12 oygacha)",
    navHome: "Bosh sahifa",
    navCatalog: "Katalog & Videolar",
    navAbout: "Biz haqimizda",
    navContact: "Aloqa",
    navAdmin: "Admin Panel",
    favorites: "Izbrannoe",
    compare: "Taqqoslash",
    cart: "Savat",
    emptyFav: "Sevimlilar ro'yxati bo'sh. Yoqqan velosipedga ❤️ bosing!",
    emptyCompare: "Taqqoslash uchun velosiped kartasidagi ⚖️ tugmasini bosing (maksimal 3 ta).",
    emptyCart: "Hozircha savat bo'sh.",
    moveToCart: "Savatga o'tkazish",
    clearFav: "Sevimlilarni tozalash",
    clearCompare: "Taqqoslashni tozalash",
    clearCart: "Savatni tozalash",
    total: "Jami summa:",
    yourName: "Ismingiz",
    yourPhone: "Telefon (+998...)",
    orderTelegram: "✈️ Telegramga buyurtma berish",
    sending: "Yuborilmoqda...",
    heroTag: "✦ 2026 FLAGSHIP SHOWROOM",
    heroTitle: "Mukammal muhandislik va zamonaviy dizayn uyg'unligi",
    heroSub:
      "Jahonning eng nufuzli brendlaridan original tog', shosse, elektro va shahar velosipedlari. 2 yillik rasmiy kafolat, bepul servis va eshigingizgacha yetkazib berish.",
    heroCatalogBtn: "Kolleksiyani ko'rish →",
    heroCalcBtn: "O'lchamni hisoblash",
    heroFloatRating: "5.0 Mijozlar bahosi",
    heroFloatWarranty: "24 oy Rasmiy kafolat",
    catSectionTitle: "Yo'nalish bo'yicha tanlang",
    catSectionSub: "O'zingizga mos haydash uslubini tanlang va katalogni ko'ring",
    calcTitle: "📐 Aqlli Rama va O'lcham Kalkulyatori",
    calcSub: "Bo'yingiz va haydash uslubingizni kiriting — biz sizga ideal rama o'lchamini aniqlab beramiz",
    calcHeightLabel: "Bo'yingiz (sm):",
    calcStyleLabel: "Haydash uslubi:",
    calcResultFrame: "Tavsiya etilgan rama:",
    calcResultWheel: "G'ildirak o'lchami:",
    calcShowBikesBtn: "Mos velosipedlarni ko'rish →",
    popularTitle: "Flagman va Ommabop Modellar",
    popularSub: "Eng yuqori reytingli velosipedlar — ko'p rasmli galereya va video sharh bilan",
    viewAllCatalogBtn: "Barcha modellarni ko'rish →",
    whyTitle: "Nega aynan BICYCLES Flagship?",
    whySub: "Har bir xaridor uchun premium darajadagi xizmat va kafolatlar",
    reviewsTitle: "Mijozlarimizning Haqiqiy Fikrlari",
    reviewsSub: "Toshkent va O'zbekiston bo'ylab 5,000 dan ortiq mamnun velosipedchilar",
    faqTitle: "Ko'p Beriladigan Savollar (FAQ)",
    faqSub: "Xarid, kafolat va yetkazib berish bo'yicha eng muhim ma'lumotlar",
    catalogTitle: "To'liq Velosipedlar Katalogi",
    catalogSub: "Qidiring, narx bo'yicha saralang, taqqoslang va batafsil ko'ring",
    searchPlaceholder: "🔍 Model yoki brend nomini yozing...",
    sortDefault: "Saralash: Tavsiya etilgan",
    sortPriceAsc: "Narx: Arzondan qimmatga",
    sortPriceDesc: "Narx: Qimmatdan arzonga",
    sortRating: "Reyting: Eng yuqori",
    filterNewOnly: "✨ Faqat Yangilar",
    filterDiscountOnly: "🏷️ Chegirmadagilar",
    catAll: "Barchasi",
    catMtb: "Tog' velosipedi (MTB)",
    catCity: "Shahar velosipedi",
    catRoad: "Shosse / Sport",
    catEbike: "Elektro velosiped",
    catBmx: "BMX / Tryuk",
    catKids: "Bolalar velosipedi",
    galleryShowcaseTitle: "📸 Zamonaviy Showroom Fotogalereyasi",
    galleryShowcaseSub: "Do'konimizdagi eksklyuziv modellar va karbon detallar",
    videosTitle: "🎬 Video Sharhlar va Test-Drayvlar",
    videosSub: "Velosiped tanlash, haydash texnikasi va ustaxona bo'yicha 10 ta foydali video",
    badgeNew: "Yangi",
    badgeHit: "TOP",
    videoReview: "▶ Video",
    quickView: "Batafsil",
    addToCart: "Savatga",
    inCart: "✓ Savatda (+1)",
    currency: "so'm",
    installmentTitle: "💳 0% Muddatli To'lov Kalkulyatori",
    monthsLabel: "oy",
    perMonth: "/ oyiga",
    statClients: "Mamnun mijozlar",
    statWarranty: "Rasmiy kafolat",
    statDelivery: "Tezkor yetkazib berish",
    statOriginal: "Original ehtiyot qismlar",
    contactTitle: "📍 Flagship Showroom va Aloqa",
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
    adminLoginTitle: "Enterprise Boshqaruv Markazi",
    adminLoginSub: "Katalog, narxlar, buyurtmalar CRM va do'kon sozlamalarini boshqarish",
    loginLabel: "Admin Login",
    loginPlaceholder: "Loginni kiriting",
    passLabel: "Maxfiy Parol",
    passPlaceholder: "Parolni kiriting",
    loginBtn: "Boshqaruv paneliga kirish →",
    loginError: "Login yoki parol noto'g'ri! Qaytadan tekshiring.",
    adminPanelTitle: "BICYCLES Enterprise Admin",
    adminSubtitle: "To'liq boshqaruv, analitika, CRM buyurtmalar va katalog nazorati",
    logoutBtn: "Chiqish",
    adminTabAnalytics: "📊 Analitika",
    adminTabProducts: "🚲 Mahsulotlar",
    adminTabOrders: "📦 Buyurtmalar CRM",
    adminTabSettings: "⚙️ Sozlamalar",
    statTotalBikes: "Jami modellar",
    statTotalValue: "Katalog qiymati",
    statAvgPrice: "O'rtacha narx",
    statOrdersCount: "Jami buyurtmalar",
    catDistributionTitle: "Kategoriyalar bo'yicha taqsimot",
    recentOrdersTitle: "So'nggi kelgan buyurtmalar",
    formAddTitle: "➕ Yangi velosiped qo'shish",
    formEditTitle: "✏️ Velosipedni tahrirlash",
    bikeNameLabel: "Velosiped nomi",
    bikeNamePlaceholder: "Masalan: Scott Aspect 950",
    categoryLabel: "Kategoriya",
    priceLabel: "Joriy narxi (so'mda)",
    oldPriceLabel: "Eski narxi (ixtiyoriy)",
    ratingLabel: "Reyting (4.5 - 5.0)",
    weightLabel: "Og'irligi (masalan: 11.4 kg)",
    specsLabel: "Texnik xususiyatlari",
    imgLabel: "Asosiy rasm URL",
    videoLabel: "YouTube Embed Video URL",
    markNewLabel: "«Yangi» nishoni",
    markHitLabel: "«TOP» nishoni",
    saveBikeBtn: "✓ Katalogga saqlash",
    updateBikeBtn: "✓ O'zgarishlarni saqlash",
    cancelEditBtn: "Bekor qilish",
    allBikesList: "Katalogdagi barcha mahsulotlar",
    adminSearchPlaceholder: "🔍 Admin ro'yxatidan qidirish...",
    resetDefaultsBtn: "Standart ro'yxatni tiklash",
    noOrdersYet: "Hozircha buyurtmalar yo'q. Savat orqali test buyurtma berib ko'ring!",
    settingsTitle: "⚙️ Do'kon Umumiy Sozlamalari",
    settingsBannerLabel: "Yuqori e'lonlar lentasi matni",
    settingsPhoneLabel: "Showroom aloqa telefoni",
    saveSettingsBtn: "✓ Sozlamalarni saqlash",
    footerRights: "© 2026 BICYCLES Flagship Store — Barcha huquqlar himoyalangan.",
    toastAdded: "savatga qo'shildi!",
    toastFavAdded: "❤️ Izbrannoega saqlandi!",
    toastFavRemoved: "🤍 Izbrannoedan olib tashlandi",
    toastCompAdded: "⚖️ Taqqoslashga qo'shildi!",
    toastCompMax: "⚠️ Maksimal 3 ta velosipedni taqqoslash mumkin!",
    toastOrderOk: "📨 Buyurtma Telegram botga va CRM'ga yuborildi!",
    toastOrderErr: "❌ Telegramga yuborishda xatolik!",
    toastNetErr: "❌ Tarmoq xatosi yuz berdi!",
    toastMsgOk: "✅ Xabaringiz Telegramga yuborildi!",
    toastAdminOk: "🔓 Enterprise Admin Panelga xush kelibsiz!",
    toastBikeAdded: "🚲 Yangi velosiped katalogga qo'shildi!",
    toastBikeUpdated: "✅ Velosiped ma'lumotlari yangilandi!",
    toastDuplicated: "📋 Mahsulot nusxalandi!",
    toastDeleted: "🗑️ Mahsulot o'chirildi",
    toastReset: "🔄 Standart katalog tiklandi",
    toastSettingsSaved: "✅ Do'kon sozlamalari saqlandi!",
  },
  ru: {
    topNoticeDefault: "🚚 Бесплатная доставка по Ташкенту за 24 часа • 💳 Рассрочка 0% до 12 месяцев",
    navHome: "Главная",
    navCatalog: "Каталог и Видео",
    navAbout: "О нас",
    navContact: "Контакты",
    navAdmin: "Админ-панель",
    favorites: "Избранное",
    compare: "Сравнение",
    cart: "Корзина",
    emptyFav: "Список избранного пуст. Нажмите ❤️ на понравившемся велосипеде!",
    emptyCompare: "Нажмите ⚖️ на карточке велосипеда для сравнения (до 3 моделей).",
    emptyCart: "Корзина пока пуста.",
    moveToCart: "В корзину",
    clearFav: "Очистить избранное",
    clearCompare: "Очистить сравнение",
    clearCart: "Очистить корзину",
    total: "Итого:",
    yourName: "Ваше имя",
    yourPhone: "Телефон (+998...)",
    orderTelegram: "✈️ Оформить заказ в Telegram",
    sending: "Отправка...",
    heroTag: "✦ 2026 FLAGSHIP SHOWROOM",
    heroTitle: "Совершенство инженерии и современного дизайна",
    heroSub:
      "Оригинальные горные, шоссейные, электро и городские велосипеды от ведущих мировых брендов. Гарантия 2 года, бесплатное ТО и доставка.",
    heroCatalogBtn: "Смотреть коллекцию →",
    heroCalcBtn: "Подобрать размер",
    heroFloatRating: "5.0 Оценка клиентов",
    heroFloatWarranty: "24 мес. Гарантия",
    catSectionTitle: "Выберите по направлению",
    catSectionSub: "Подберите свой стиль катания и откройте каталог",
    calcTitle: "📐 Умный Калькулятор Размера Рамы",
    calcSub: "Укажите ваш рост и стиль езды — мы точно подберем размер рамы и колес",
    calcHeightLabel: "Ваш рост (см):",
    calcStyleLabel: "Стиль катания:",
    calcResultFrame: "Рекомендуемая рама:",
    calcResultWheel: "Размер колес:",
    calcShowBikesBtn: "Показать подходящие модели →",
    popularTitle: "Флагманские и Популярные Модели",
    popularSub: "Велосипеды с высшим рейтингом — с фотогалереей и видеообзором",
    viewAllCatalogBtn: "Смотреть все модели →",
    whyTitle: "Почему выбирают BICYCLES Flagship?",
    whySub: "Премиальный сервис и гарантии для каждого райдера",
    reviewsTitle: "Отзывы Наших Клиентов",
    reviewsSub: "Более 5 000 довольных велосипедистов в Ташкенте и по всему Узбекистану",
    faqTitle: "Часто Задаваемые Вопросы (FAQ)",
    faqSub: "Важная информация о покупке, гарантии и доставке",
    catalogTitle: "Полный каталог велосипедов",
    catalogSub: "Ищите, сортируйте по цене, сравнивайте и изучайте характеристики",
    searchPlaceholder: "🔍 Введите название модели или бренда...",
    sortDefault: "Сортировка: Рекомендуемые",
    sortPriceAsc: "Цена: По возрастанию",
    sortPriceDesc: "Цена: По убыванию",
    sortRating: "Рейтинг: Высокий",
    filterNewOnly: "✨ Только новинки",
    filterDiscountOnly: "🏷️ Со скидкой",
    catAll: "Все",
    catMtb: "Горный велосипед (MTB)",
    catCity: "Городской велосипед",
    catRoad: "Шоссейный / Спорт",
    catEbike: "Электровелосипед",
    catBmx: "BMX / Трюковой",
    catKids: "Детский велосипед",
    galleryShowcaseTitle: "📸 Современный Шоурум и Фотогалерея",
    galleryShowcaseSub: "Эксклюзивные кадры лучших моделей и карбоновых деталей",
    videosTitle: "🎬 Видеообзоры и Тест-драйвы",
    videosSub: "10 полезных видео по выбору, технике езды и обслуживанию велосипедов",
    badgeNew: "Новинка",
    badgeHit: "ТОП",
    videoReview: "▶ Видео",
    quickView: "Подробнее",
    addToCart: "В корзину",
    inCart: "✓ В корзине (+1)",
    currency: "сум",
    installmentTitle: "💳 Калькулятор Рассрочки 0%",
    monthsLabel: "мес.",
    perMonth: "/ в месяц",
    statClients: "Довольных клиентов",
    statWarranty: "Официальная гарантия",
    statDelivery: "Быстрая доставка",
    statOriginal: "Оригинальные запчасти",
    contactTitle: "📍 Флагманский Шоурум и Контакты",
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
    adminLoginTitle: "Enterprise Центр Управления",
    adminLoginSub: "Управление каталогом, ценами, CRM заказами и настройками магазина",
    loginLabel: "Логин админа",
    loginPlaceholder: "Введите логин",
    passLabel: "Секретный пароль",
    passPlaceholder: "Введите пароль",
    loginBtn: "Войти в панель управления →",
    loginError: "Неверный логин или пароль!",
    adminPanelTitle: "BICYCLES Enterprise Admin",
    adminSubtitle: "Полное управление, аналитика, CRM заказы и контроль каталога",
    logoutBtn: "Выйти",
    adminTabAnalytics: "📊 Аналитика",
    adminTabProducts: "🚲 Товары",
    adminTabOrders: "📦 Заказы CRM",
    adminTabSettings: "⚙️ Настройки",
    statTotalBikes: "Всего моделей",
    statTotalValue: "Стоимость каталога",
    statAvgPrice: "Средняя цена",
    statOrdersCount: "Всего заказов",
    catDistributionTitle: "Распределение по категориям",
    recentOrdersTitle: "Последние заказы",
    formAddTitle: "➕ Добавить новый велосипед",
    formEditTitle: "✏️ Редактировать велосипед",
    bikeNameLabel: "Название велосипеда",
    bikeNamePlaceholder: "Например: Scott Aspect 950",
    categoryLabel: "Категория",
    priceLabel: "Текущая цена (в сумах)",
    oldPriceLabel: "Старая цена (необязательно)",
    ratingLabel: "Рейтинг (4.5 - 5.0)",
    weightLabel: "Вес (например: 11.4 кг)",
    specsLabel: "Технические характеристики",
    imgLabel: "URL главного фото",
    videoLabel: "YouTube Embed URL",
    markNewLabel: "Метка «Новинка»",
    markHitLabel: "Метка «ТОП»",
    saveBikeBtn: "✓ Сохранить в каталог",
    updateBikeBtn: "✓ Сохранить изменения",
    cancelEditBtn: "Отмена",
    allBikesList: "Все товары в каталоге",
    adminSearchPlaceholder: "🔍 Поиск в списке админа...",
    resetDefaultsBtn: "Сбросить по умолчанию",
    noOrdersYet: "Заказов пока нет. Оформите тестовый заказ через корзину!",
    settingsTitle: "⚙️ Общие Настройки Магазина",
    settingsBannerLabel: "Текст верхней ленты объявлений",
    settingsPhoneLabel: "Контактный телефон шоурума",
    saveSettingsBtn: "✓ Сохранить настройки",
    footerRights: "© 2026 BICYCLES Flagship Store — Все права защищены.",
    toastAdded: "добавлен в корзину!",
    toastFavAdded: "❤️ Добавлено в избранное!",
    toastFavRemoved: "🤍 Удалено из избранного",
    toastCompAdded: "⚖️ Добавлено к сравнению!",
    toastCompMax: "⚠️ Можно сравнить максимум 3 велосипеда!",
    toastOrderOk: "📨 Заказ отправлен в Telegram и CRM!",
    toastOrderErr: "❌ Ошибка при отправке в Telegram!",
    toastNetErr: "❌ Ошибка сети!",
    toastMsgOk: "✅ Ваше сообщение отправлено в Telegram!",
    toastAdminOk: "🔓 Добро пожаловать в Enterprise Admin!",
    toastBikeAdded: "🚲 Новый велосипед добавлен в каталог!",
    toastBikeUpdated: "✅ Данные велосипеда обновлены!",
    toastDuplicated: "📋 Товар дублирован!",
    toastDeleted: "🗑️ Товар удален",
    toastReset: "🔄 Стандартный каталог восстановлен",
    toastSettingsSaved: "✅ Настройки магазина сохранены!",
  },
  en: {
    topNoticeDefault: "🚚 Free 24-hour delivery across Tashkent • 💳 0% Installment Plans up to 12 months",
    navHome: "Home",
    navCatalog: "Catalog & Videos",
    navAbout: "About Us",
    navContact: "Contact",
    navAdmin: "Admin Panel",
    favorites: "Favorites",
    compare: "Compare",
    cart: "Cart",
    emptyFav: "Your favorites list is empty. Tap ❤️ on any bicycle you love!",
    emptyCompare: "Tap ⚖️ on any bicycle card to compare side by side (up to 3 bikes).",
    emptyCart: "Your cart is currently empty.",
    moveToCart: "Move to Cart",
    clearFav: "Clear Favorites",
    clearCompare: "Clear Comparison",
    clearCart: "Clear Cart",
    total: "Total:",
    yourName: "Your Name",
    yourPhone: "Phone (+998...)",
    orderTelegram: "✈️ Order via Telegram",
    sending: "Sending...",
    heroTag: "✦ 2026 FLAGSHIP SHOWROOM",
    heroTitle: "Where precision engineering meets timeless design",
    heroSub:
      "Authentic mountain, road, electric, and city bicycles from the world's finest brands. 2-year official warranty, free tuning, and doorstep delivery.",
    heroCatalogBtn: "Explore Collection →",
    heroCalcBtn: "Calculate Frame Size",
    heroFloatRating: "5.0 Rider Rating",
    heroFloatWarranty: "24-Mo Official Warranty",
    catSectionTitle: "Shop by Discipline",
    catSectionSub: "Choose your riding style and jump straight into matching bikes",
    calcTitle: "📐 Smart Frame & Wheel Size Calculator",
    calcSub: "Enter your height and riding style — we will calculate your exact frame size",
    calcHeightLabel: "Your Height (cm):",
    calcStyleLabel: "Riding Discipline:",
    calcResultFrame: "Recommended Frame:",
    calcResultWheel: "Wheel Diameter:",
    calcShowBikesBtn: "View Matching Bikes →",
    popularTitle: "Flagship & Popular Models",
    popularSub: "Top-rated bicycles with multi-photo gallery & video reviews",
    viewAllCatalogBtn: "View All Models →",
    whyTitle: "Why Choose BICYCLES Flagship?",
    whySub: "Unmatched service standards and guarantees for every rider",
    reviewsTitle: "Verified Rider Reviews",
    reviewsSub: "Over 5,000 happy cyclists across Tashkent and Uzbekistan",
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqSub: "Everything you need to know about ordering, warranty, and delivery",
    catalogTitle: "Full Bicycle Catalog",
    catalogSub: "Search, sort by price, compare specs, and inspect details",
    searchPlaceholder: "🔍 Search by model or brand name...",
    sortDefault: "Sort: Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortRating: "Rating: Highest First",
    filterNewOnly: "✨ New Arrivals",
    filterDiscountOnly: "🏷️ On Sale",
    catAll: "All",
    catMtb: "Mountain Bike (MTB)",
    catCity: "City Bike",
    catRoad: "Road / Sport",
    catEbike: "Electric Bike",
    catBmx: "BMX / Freestyle",
    catKids: "Kids Bike",
    galleryShowcaseTitle: "📸 Modern Showroom Photo Gallery",
    galleryShowcaseSub: "Exclusive high-resolution shots of flagship models and carbon details",
    videosTitle: "🎬 Video Reviews & Test Rides",
    videosSub: "10 helpful videos on choosing, riding techniques, and bike maintenance",
    badgeNew: "New",
    badgeHit: "TOP",
    videoReview: "▶ Video",
    quickView: "Quick View",
    addToCart: "Add to Cart",
    inCart: "✓ In Cart (+1)",
    currency: "UZS",
    installmentTitle: "💳 0% Installment Calculator",
    monthsLabel: "mo",
    perMonth: "/ month",
    statClients: "Happy Riders",
    statWarranty: "Official Warranty",
    statDelivery: "Fast Delivery",
    statOriginal: "Original Parts",
    contactTitle: "📍 Flagship Showroom & Contact",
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
    adminLoginTitle: "Enterprise Control Center",
    adminLoginSub: "Manage catalog inventory, pricing, CRM orders, and storefront settings",
    loginLabel: "Admin Login",
    loginPlaceholder: "Enter login",
    passLabel: "Secret Password",
    passPlaceholder: "Enter password",
    loginBtn: "Access Dashboard →",
    loginError: "Invalid login or password!",
    adminPanelTitle: "BICYCLES Enterprise Admin",
    adminSubtitle: "Full management, analytics, CRM orders, and catalog control",
    logoutBtn: "Logout",
    adminTabAnalytics: "📊 Analytics",
    adminTabProducts: "🚲 Products",
    adminTabOrders: "📦 Orders CRM",
    adminTabSettings: "⚙️ Settings",
    statTotalBikes: "Total Models",
    statTotalValue: "Catalog Value",
    statAvgPrice: "Average Price",
    statOrdersCount: "Total Orders",
    catDistributionTitle: "Distribution by Category",
    recentOrdersTitle: "Recent Customer Orders",
    formAddTitle: "➕ Add New Bicycle",
    formEditTitle: "✏️ Edit Bicycle",
    bikeNameLabel: "Bicycle Name",
    bikeNamePlaceholder: "e.g. Scott Aspect 950",
    categoryLabel: "Category",
    priceLabel: "Current Price (in UZS)",
    oldPriceLabel: "Old Price (optional)",
    ratingLabel: "Rating (4.5 - 5.0)",
    weightLabel: "Weight (e.g. 11.4 kg)",
    specsLabel: "Specifications",
    imgLabel: "Main Image URL",
    videoLabel: "YouTube Embed Video URL",
    markNewLabel: "«New» Badge",
    markHitLabel: "«TOP» Badge",
    saveBikeBtn: "✓ Save to Catalog",
    updateBikeBtn: "✓ Save Changes",
    cancelEditBtn: "Cancel",
    allBikesList: "All Products in Catalog",
    adminSearchPlaceholder: "🔍 Search admin inventory...",
    resetDefaultsBtn: "Restore Defaults",
    noOrdersYet: "No orders yet. Place a test order via the cart drawer!",
    settingsTitle: "⚙️ General Storefront Settings",
    settingsBannerLabel: "Top Announcement Bar Text",
    settingsPhoneLabel: "Showroom Contact Phone",
    saveSettingsBtn: "✓ Save Settings",
    footerRights: "© 2026 BICYCLES Flagship Store — All rights reserved.",
    toastAdded: "added to cart!",
    toastFavAdded: "❤️ Saved to Favorites!",
    toastFavRemoved: "🤍 Removed from Favorites",
    toastCompAdded: "⚖️ Added to Comparison!",
    toastCompMax: "⚠️ You can compare up to 3 bikes at once!",
    toastOrderOk: "📨 Order sent to Telegram & CRM!",
    toastOrderErr: "❌ Failed to send to Telegram!",
    toastNetErr: "❌ Network error occurred!",
    toastMsgOk: "✅ Your message was sent to Telegram!",
    toastAdminOk: "🔓 Welcome to Enterprise Admin!",
    toastBikeAdded: "🚲 New bicycle added to catalog!",
    toastBikeUpdated: "✅ Bicycle updated successfully!",
    toastDuplicated: "📋 Product duplicated!",
    toastDeleted: "🗑️ Product deleted",
    toastReset: "🔄 Default catalog restored",
    toastSettingsSaved: "✅ Storefront settings saved!",
  },
};

// KENGAYTIRILGAN "BIZ HAQIMIZDA" MA'LUMOTLARI (UZ / RU / EN)
const aboutContent = {
  uz: {
    badge: "✦ BICYCLES FLAGSHIP STORY • 2020–2026",
    heroTitle: "O'zbekistondagi birinchi premium velosipedlar ekotizimi",
    heroP1:
      "BICYCLES — bu shunchaki velosiped do'koni emas, balki sog'lom turmush tarzi, ilg'or muhandislik va professional velosport madaniyatini birlashtiruvchi flagman markazdir.",
    heroP2:
      "2020-yilda kichik texnik ustaxonadan boshlangan yo'limiz bugungi kunda Toshkent markazidagi 450 m² maydonga ega zamonaviy showroom, Shimano sertifikatlangan servis zonasi va O'zbekiston bo'ylab 5,000 dan ortiq mamnun velosipedchilarga yetib keldi.",
    expBadge: "6+ Yillik Tajriba",
    ctaCatalog: "Kolleksiyani ko'rish →",
    ctaContact: "Showroomga yozilish",
    kpiList: [
      { value: "5,000+", label: "Mamnun mijozlar" },
      { value: "15+", label: "Jahon brendlari" },
      { value: "450 m²", label: "Flagship Showroom" },
      { value: "99.4%", label: "Ijobiy tavsiyalar" },
    ],
    valuesTitle: "Missiyamiz va Asosiy Qadriyatlarimiz",
    valuesSub: "Har bir velosipedchi uchun xavfsiz, qulay va unutilmas tajriba yaratamiz",
    values: [
      {
        icon: "🏆",
        title: "100% Original va Sertifikat",
        desc: "Trek, Specialized, Pinarello, Cannondale va Scott zavodlaridan to'g'ridan-to'g'ri keltirilgan rasmiy seriyali modellar.",
      },
      {
        icon: "📐",
        title: "Individual Bike-Fitting",
        desc: "Har bir xaridorning bo'yi, qo'l va oyoq uzunligiga qarab o'rindiq, rul va amortizator bosimi aniq sozlab beriladi.",
      },
      {
        icon: "🛠️",
        title: "Professional Servis Markazi",
        desc: "Zamonaviy diagnostika uskunalari, gidravlik tormozlarni shamollatish va karbon ramalarni tekshirish xizmati.",
      },
      {
        icon: "🌱",
        title: "Ekologik Shahar Harakati",
        desc: "Toshkent ko'chalarida tirbandliksiz, toza havo va sog'lom hayot tarzini ommalashtirishga hissa qo'shamiz.",
      },
    ],
    timelineTitle: "2020–2026 Rivojlanish Yo'limiz",
    timelineSub: "Har bir yil — yangi yutuqlar va mijozlar ishonchi",
    timeline: [
      {
        year: "2020",
        title: "Ilk Ustaxona va Do'kon",
        desc: "Toshkentda velosipedlarni ta'mirlash va yig'ishga ixtisoslashgan birinchi studiyamiz ish boshladi.",
      },
      {
        year: "2022",
        title: "Rasmiy Distribyutorlik",
        desc: "Trek, Giant va Cube brendlari bilan to'g'ridan-to'g'ri hamkorlik shartnomalari imzolandi.",
      },
      {
        year: "2024",
        title: "Shayxontohur Flagship Showroom",
        desc: "Navoiy ko'chasida 450 m² maydondagi ko'rgazma zali va test-drayv hududi ochildi.",
      },
      {
        year: "2026",
        title: "Raqamli Ekotizim va Pinarello",
        desc: "Pinarello karbon kolleksiyasi, aqlli rama kalkulyatori va 24 soatlik tezkor yetkazib berish ishga tushdi.",
      },
    ],
    workshopBadge: "🔧 SERTIFIKATLANGAN USTAXONA",
    workshopTitle: "Har bir velosiped topshirilishidan oldin 24 nuqtali tekshiruvdan o'tadi",
    workshopDesc:
      "Biz velosipedni qutida emas, balki ustalarimiz tomonidan to'liq yig'ilgan, moylangan, tormozlari va tezlik uzatmalari ideal sozlangan holda qo'lingizga topshiramiz.",
    workshopPoints: [
      "Shimano va SRAM uzatmalar tizimini mikro-sozlash",
      "Gidravlik diskli tormozlar bosimini tekshirish",
      "Old va orqa amortizatorlarni vazningizga moslash",
      "Xariddan so'ng 6 oy davomida mutlaqo bepul texnik ko'rik",
    ],
    teamTitle: "BICYCLES Mutaxassislar Jamoasi",
    teamSub: "Velosportni sevadigan va o'z ishining ustasi bo'lgan jamoa",
    team: [
      {
        name: "Abdulbosit Qodirov",
        role: "Asoschi & Bosh Direktor",
        exp: "6+ yillik tajriba",
        avatar: "👨‍💼",
        bio: "BICYCLES loyihasi asoschisi, jahon brendlari bilan hamkorlik va mijozlar servisi strategiyasi rahbari.",
      },
      {
        name: "Temur Rustamov",
        role: "Bosh Velomexanik",
        exp: "8 yillik tajriba",
        avatar: "🔧",
        bio: "Shimano va SRAM sertifikatlangan ustasi, karbon ramalar va gidravlik tizimlar bo'yicha ekspert.",
      },
      {
        name: "Aziza Karimova",
        role: "Bike-Fitting Mutaxassisi",
        exp: "5 yillik tajriba",
        avatar: "📐",
        bio: "Har bir mijozning anatomiyasiga mos rama o'lchami va qulay o'tirish geometriyasini tanlab beradi.",
      },
      {
        name: "Davronbek Yusupov",
        role: "Logistika va Showroom Rahbari",
        exp: "5 yillik tajriba",
        avatar: "🚚",
        bio: "Toshkent va viloyatlarga 24 soat ichida xavfsiz yetkazib berish va test-drayvlarni tashkil etadi.",
      },
    ],
    ctaBannerTitle: "O'zingizga mos velosipedni tanlashga tayyormisiz?",
    ctaBannerSub:
      "Katalogimizdagi 15+ premium modellarni ko'ring yoki showroomimizga tashrif buyurib bepul test-drayv qiling.",
  },
  ru: {
    badge: "✦ BICYCLES FLAGSHIP STORY • 2020–2026",
    heroTitle: "Первая премиальная велоэкосистема в Узбекистане",
    heroP1:
      "BICYCLES — это не просто веломагазин, а флагманский центр, объединяющий здоровый образ жизни, передовую инженерию и культуру велоспорта.",
    heroP2:
      "Начав с небольшой мастерской в 2020 году, сегодня мы выросли в современный шоурум площадью 450 м² в центре Ташкента с сертифицированным сервис-центром и более чем 5 000 довольных райдеров.",
    expBadge: "6+ Лет Опыта",
    ctaCatalog: "Смотреть коллекцию →",
    ctaContact: "Записаться в шоурум",
    kpiList: [
      { value: "5,000+", label: "Довольных клиентов" },
      { value: "15+", label: "Мировых брендов" },
      { value: "450 м²", label: "Flagship Шоурум" },
      { value: "99.4%", label: "Положительных отзывов" },
    ],
    valuesTitle: "Наша Миссия и Ключевые Ценности",
    valuesSub: "Создаем безопасный, комфортный и вдохновляющий опыт для каждого велосипедиста",
    values: [
      {
        icon: "🏆",
        title: "100% Оригинал и Сертификаты",
        desc: "Прямые поставки с заводов Trek, Specialized, Pinarello, Cannondale и Scott с официальными серийными номерами.",
      },
      {
        icon: "📐",
        title: "Индивидуальный Bike-Fitting",
        desc: "Точная настройка высоты седла, выноса руля и давления в амортизаторах под ваш рост и стиль катания.",
      },
      {
        icon: "🛠️",
        title: "Профессиональный Сервис-Центр",
        desc: "Современное оборудование для диагностики, прокачки гидравлических тормозов и обслуживания карбоновых рам.",
      },
      {
        icon: "🌱",
        title: "Экологичный Город",
        desc: "Развиваем культуру передвижения без пробок, чистый воздух и активный образ жизни в Ташкенте.",
      },
    ],
    timelineTitle: "История Развития 2020–2026",
    timelineSub: "Каждый год — новые достижения и доверие тысяч клиентов",
    timeline: [
      {
        year: "2020",
        title: "Первая Студия и Мастерская",
        desc: "Открытие нашей первой студии в Ташкенте по профессиональной сборке и настройке велосипедов.",
      },
      {
        year: "2022",
        title: "Официальное Партнерство",
        desc: "Подписание прямых контрактов с мировыми брендами Trek, Giant и Cube.",
      },
      {
        year: "2024",
        title: "Флагманский Шоурум",
        desc: "Открытие выставочного зала площадью 450 м² и зоны тест-драйва на улице Навои.",
      },
      {
        year: "2026",
        title: "Цифровая Экосистема и Pinarello",
        desc: "Запуск карбоновой линейки Pinarello, умного калькулятора рамы и доставки за 24 часа.",
      },
    ],
    workshopBadge: "🔧 СЕРТИФИЦИРОВАННАЯ МАСТЕРСКАЯ",
    workshopTitle: "Каждый велосипед проходит 24-точечную проверку перед выдачей",
    workshopDesc:
      "Мы передаем велосипед не в коробке, а полностью собранным, смазанным и идеально настроенным нашими механиками.",
    workshopPoints: [
      "Микронастройка трансмиссий Shimano и SRAM",
      "Проверка давления и прокачка гидравлических тормозов",
      "Настройка воздушных вилок и амортизаторов под ваш вес",
      "Полностью бесплатное ТО в течение первых 6 месяцев",
    ],
    teamTitle: "Команда Экспертов BICYCLES",
    teamSub: "Люди, влюбленные в велоспорт и знающие каждую деталь",
    team: [
      {
        name: "Абдулбосит Кодиров",
        role: "Основатель и Генеральный директор",
        exp: "6+ лет опыта",
        avatar: "👨‍💼",
        bio: "Основатель BICYCLES, руководитель стратегии партнерства с мировыми брендами и клиентского сервиса.",
      },
      {
        name: "Темур Рустамов",
        role: "Главный веломеханик",
        exp: "8 лет опыта",
        avatar: "🔧",
        bio: "Сертифицированный мастер Shimano и SRAM, эксперт по карбоновым рамам и гидравлике.",
      },
      {
        name: "Азиза Каримова",
        role: "Специалист по Bike-Fitting",
        exp: "5 лет опыта",
        avatar: "📐",
        bio: "Подбирает идеальную геометрию рамы и посадку с учетом анатомии каждого райдера.",
      },
      {
        name: "Давронбек Юсупов",
        role: "Руководитель логистики и шоурума",
        exp: "5 лет опыта",
        avatar: "🚚",
        bio: "Отвечает за бережную доставку за 24 часа и организацию тест-драйвов.",
      },
    ],
    ctaBannerTitle: "Готовы выбрать свой идеальный велосипед?",
    ctaBannerSub:
      "Изучите 15+ премиальных моделей в каталоге или запишитесь на бесплатный тест-драйв в нашем шоуруме.",
  },
  en: {
    badge: "✦ BICYCLES FLAGSHIP STORY • 2020–2026",
    heroTitle: "Uzbekistan's premier flagship bicycle ecosystem",
    heroP1:
      "BICYCLES is more than a bike shop — it is a flagship destination uniting active living, precision engineering, and modern cycling culture.",
    heroP2:
      "Starting from a dedicated workshop in 2020, we have grown into a 450 m² flagship showroom in central Tashkent with a certified service center and over 5,000 happy riders across Uzbekistan.",
    expBadge: "6+ Years Experience",
    ctaCatalog: "Explore Collection →",
    ctaContact: "Book Showroom Visit",
    kpiList: [
      { value: "5,000+", label: "Happy Riders" },
      { value: "15+", label: "Global Brands" },
      { value: "450 m²", label: "Flagship Showroom" },
      { value: "99.4%", label: "Positive Reviews" },
    ],
    valuesTitle: "Our Mission & Core Values",
    valuesSub: "Crafting a safe, effortless, and inspiring ride for every cyclist",
    values: [
      {
        icon: "🏆",
        title: "100% Authentic & Certified",
        desc: "Direct shipments from Trek, Specialized, Pinarello, Cannondale, and Scott with verified factory serial numbers.",
      },
      {
        icon: "📐",
        title: "Custom Bike-Fitting",
        desc: "Precision saddle height, stem reach, and suspension pressure calibration tailored to your exact height and posture.",
      },
      {
        icon: "🛠️",
        title: "Certified Service Center",
        desc: "Advanced diagnostic tools, hydraulic brake bleeding, and carbon frame inspection by trained technicians.",
      },
      {
        icon: "🌱",
        title: "Eco-Friendly Urban Mobility",
        desc: "Promoting traffic-free commuting, cleaner air, and an energetic lifestyle across Tashkent.",
      },
    ],
    timelineTitle: "Our Journey 2020–2026",
    timelineSub: "Every year marked by new milestones and rider trust",
    timeline: [
      {
        year: "2020",
        title: "First Studio & Workshop",
        desc: "Launched our first bicycle tuning and custom assembly studio in Tashkent.",
      },
      {
        year: "2022",
        title: "Authorized Brand Partnerships",
        desc: "Signed direct distribution agreements with Trek, Giant, and Cube.",
      },
      {
        year: "2024",
        title: "Shaykhontohur Flagship Showroom",
        desc: "Opened our 450 m² showroom and outdoor test-ride zone on Navoi Street.",
      },
      {
        year: "2026",
        title: "Digital Ecosystem & Pinarello",
        desc: "Introduced Pinarello carbon models, smart frame sizing, and 24-hour doorstep delivery.",
      },
    ],
    workshopBadge: "🔧 CERTIFIED WORKSHOP",
    workshopTitle: "Every bicycle undergoes a 24-point inspection before handover",
    workshopDesc:
      "We never hand over a bike in a cardboard box — our mechanics assemble, lubricate, and fine-tune brakes and gears so it is road-ready.",
    workshopPoints: [
      "Micro-indexing of Shimano & SRAM drivetrains",
      "Hydraulic disc brake pressure & rotor alignment check",
      "Air fork & rear shock tuning matched to rider weight",
      "100% free maintenance inspections for the first 6 months",
    ],
    teamTitle: "Meet the BICYCLES Team",
    teamSub: "Passionate cyclists and certified specialists dedicated to your ride",
    team: [
      {
        name: "Abdulbosit Qodirov",
        role: "Founder & CEO",
        exp: "6+ yrs experience",
        avatar: "👨‍💼",
        bio: "Founder of BICYCLES, leading global brand partnerships and flagship customer experience.",
      },
      {
        name: "Temur Rustamov",
        role: "Head Bicycle Mechanic",
        exp: "8 yrs experience",
        avatar: "🔧",
        bio: "Shimano & SRAM certified technician specializing in carbon frames and hydraulic systems.",
      },
      {
        name: "Aziza Karimova",
        role: "Bike-Fitting Specialist",
        exp: "5 yrs experience",
        avatar: "📐",
        bio: "Calculates ideal frame geometry and ergonomic riding posture for every customer.",
      },
      {
        name: "Davronbek Yusupov",
        role: "Showroom & Logistics Lead",
        exp: "5 yrs experience",
        avatar: "🚚",
        bio: "Oversees 24-hour safe delivery across Uzbekistan and daily showroom test rides.",
      },
    ],
    ctaBannerTitle: "Ready to find your perfect bicycle?",
    ctaBannerSub:
      "Browse 15+ flagship models in our catalog or visit our showroom for a complimentary test ride.",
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
    weight: "13.2 kg",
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
    weight: "10.6 kg",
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
    weight: "8.9 kg",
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
    weight: "13.5 kg",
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
    weight: "12.4 kg",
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
    weight: "21.0 kg",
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
    weight: "8.6 kg",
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
    weight: "11.8 kg",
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
    weight: "13.8 kg",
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
    weight: "9.4 kg",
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
    weight: "6.9 kg",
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
    weight: "19.8 kg",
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
  { id: 1, title: "Carbon Aero Cockpit", url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85" },
  { id: 2, title: "Mountain Trail Pro", url: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=900&q=85" },
  { id: 3, title: "Urban Stealth E-Bike", url: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85" },
  { id: 4, title: "Pro Peloton Series", url: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=900&q=85" },
  { id: 5, title: "Enduro Suspension", url: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=900&q=85" },
  { id: 6, title: "City Commuter Edition", url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=85" },
];

const catalogVideos = [
  { id: 101, title: { uz: "2026 Eng yaxshi Tog' velosipedlari (MTB) taqqoslash", ru: "Сравнение лучших горных велосипедов (MTB) 2026", en: "2026 Best Mountain Bikes (MTB) Comparison" }, duration: "12:45", category: { uz: "Video Sharh", ru: "Видеообзор", en: "Video Review" }, embedUrl: "https://www.youtube.com/embed/2y4b_eB47zY" },
  { id: 102, title: { uz: "Shahar va Shosse velosipedi: Qaysi birini tanlash kerak?", ru: "Городской или шоссейный велосипед: что выбрать?", en: "City vs Road Bike: Which One Should You Choose?" }, duration: "09:18", category: { uz: "Maslahat", ru: "Советы", en: "Buying Guide" }, embedUrl: "https://www.youtube.com/embed/qM_15m9v6_U" },
  { id: 103, title: { uz: "Elektro velosipedlar sinovi — 100 km masofa testi", ru: "Тест-драйв электровелосипедов — проверка на 100 км", en: "Electric Bike Test Ride — 100 km Range Challenge" }, duration: "15:30", category: { uz: "Test-Drayv", ru: "Тест-драйв", en: "Test Ride" }, embedUrl: "https://www.youtube.com/embed/L3K8j1V7T5I" },
  { id: 104, title: { uz: "Velosiped zanjiri va tormozlarini uy sharoitida sozlash", ru: "Настройка цепи и тормозов велосипеда в домашних условиях", en: "How to Tune Your Bike Chain & Brakes at Home" }, duration: "08:12", category: { uz: "Ustaxona", ru: "Мастерская", en: "Workshop" }, embedUrl: "https://www.youtube.com/embed/f1nJ3E9mS3k" },
  { id: 105, title: { uz: "BMX ekstremal tryuklar va xavfsizlik qoidalari", ru: "Экстремальные трюки на BMX и правила безопасности", en: "BMX Freestyle Tricks & Safety Essentials" }, duration: "11:05", category: { uz: "Sport", ru: "Спорт", en: "Sport" }, embedUrl: "https://www.youtube.com/embed/9h8K2p4W1nU" },
  { id: 106, title: { uz: "Bolalar uchun birinchi velosipedni to'g'ri o'lchamda tanlash", ru: "Как правильно подобрать размер первого детского велосипеда", en: "How to Choose the Right First Bike Size for Kids" }, duration: "06:50", category: { uz: "Qo'llanma", ru: "Руководство", en: "Guide" }, embedUrl: "https://www.youtube.com/embed/vB8n2M4x9K1" },
  { id: 107, title: { uz: "Karbon va Alyuminiy ramalar: Qaysi biri yengil va mustahkam?", ru: "Карбоновая или алюминиевая рама: что легче и прочнее?", en: "Carbon vs Aluminum Frames: Weight & Strength Test" }, duration: "14:20", category: { uz: "Texnologiya", ru: "Технологии", en: "Tech" }, embedUrl: "https://www.youtube.com/embed/oK9pQ2X8n4c" },
  { id: 108, title: { uz: "Tog' yo'llarida xavfsiz tushish va amortizator sozlamalari", ru: "Безопасный спуск в горах и настройка амортизатора", en: "Mountain Downhill Control & Suspension Setup" }, duration: "10:35", category: { uz: "Pro-Mahorat", ru: "Про-навыки", en: "Pro Skills" }, embedUrl: "https://www.youtube.com/embed/1T8n0O6sS2c" },
  { id: 109, title: { uz: "Shimano Deore va SRAM SX Eagle uzatmalar tizimi taqqoslash", ru: "Сравнение трансмиссий Shimano Deore и SRAM SX Eagle", en: "Shimano Deore vs SRAM SX Eagle Drivetrain Battle" }, duration: "13:10", category: { uz: "Komponentlar", ru: "Компоненты", en: "Components" }, embedUrl: "https://www.youtube.com/embed/d06s3a_lE1Y" },
  { id: 110, title: { uz: "Uzoq masofaga velosayohat uchun zarur aksessuarlar to'plami", ru: "Необходимые аксессуары для дальних велопутешествий", en: "Essential Accessories for Long-Distance Cycling" }, duration: "07:45", category: { uz: "Sayohat", ru: "Путешествия", en: "Touring" }, embedUrl: "https://www.youtube.com/embed/kL4m9N2x7V0" },
];

const featuresData = [
  { id: 1, icon: "🚚", title: { uz: "Bepul yetkazib berish", ru: "Бесплатная доставка", en: "Free Doorstep Delivery" }, description: { uz: "Toshkent shahri bo'ylab 24 soat ichida eshigingizgacha bepul yetkazib beramiz.", ru: "Бесплатно доставим до вашей двери по Ташкенту в течение 24 часов.", en: "Free delivery right to your door across Tashkent within 24 hours." } },
  { id: 2, icon: "🛡️", title: { uz: "2 yillik rasmiy kafolat", ru: "Официальная гарантия 2 года", en: "2-Year Official Warranty" }, description: { uz: "Barcha velosiped ramalari va asosiy ehtiyot qismlariga 24 oylik kafolat beriladi.", ru: "На все рамы и основные комплектующие предоставляется гарантия 24 месяца.", en: "All bicycle frames and core components come with a 24-month warranty." } },
  { id: 3, icon: "🔧", title: { uz: "Bepul texnik ko'rik", ru: "Бесплатное ТО", en: "Free Maintenance Check" }, description: { uz: "Xariddan so'ng dastlabki 6 oy davomida ustaxonamizda bepul sozlash xizmati.", ru: "Бесплатная настройка и обслуживание в нашей мастерской первые 6 месяцев.", en: "Complimentary tuning and inspection at our workshop for the first 6 months." } },
  { id: 4, icon: "💳", title: { uz: "Bo'lib to'lash imkoniyati", ru: "Рассрочка без переплат", en: "Flexible Installments" }, description: { uz: "Boshlang'ich to'lovsiz 12 oygacha muddatli to'lov asosida xarid qiling.", ru: "Покупайте в рассрочку до 12 месяцев без первоначального взноса.", en: "Buy on installment plans up to 12 months with zero down payment." } },
  { id: 5, icon: "🎯", title: { uz: "Individual Bike-Fitting", ru: "Индивидуальный Bike-Fitting", en: "Custom Bike-Fitting" }, description: { uz: "Bo'yingiz va gavda tuzilishingizga mos o'rindiq va rul balandligini sozlab beramiz.", ru: "Настроим высоту седла и руля индивидуально под ваш рост и посадку.", en: "We calibrate saddle and handlebar geometry to match your exact posture." } },
  { id: 6, icon: "🔄", title: { uz: "Trade-In dasturi", ru: "Программа Trade-In", en: "Trade-In Upgrade" }, description: { uz: "Eski velosipedingizni topshirib, yangi 2026 modelni chegirma bilan oling.", ru: "Сдайте старый велосипед и получите скидку на новую модель 2026 года.", en: "Trade in your previous bicycle and upgrade to a 2026 model with a discount." } },
];

const reviewsData = [
  { id: 1, name: "Jasurbek Karimov", bike: "Trek Marlin 7 Gen 3", rating: "★★★★★", text: { uz: "Sayt orqali buyurtma berdim, 3 soatda uyimgacha yig'ilgan va sozlangan holda olib kelishdi. Sifati zo'r!", ru: "Заказал через сайт, привезли за 3 часа уже собранным и настроенным. Качество на высоте!", en: "Ordered via the website and received it fully assembled and tuned within 3 hours. Top quality!" } },
  { id: 2, name: "Malika Rustamova", bike: "Specialized Sirrus X 4.0", rating: "★★★★★", text: { uz: "Shahar bo'ylab haydash uchun juda yengil va qulay velosiped. Kalkulyator orqali M o'lchamini aniq topdim.", ru: "Очень легкий и комфортный велосипед для города. Калькулятор точно подсказал размер M.", en: "Super lightweight and smooth for city rides. The frame calculator nailed my M size." } },
  { id: 3, name: "Sardor Alimov", bike: "Pinarello Dogma F Carbon", rating: "★★★★★", text: { uz: "Original karbon rama va Dura-Ace uzatmalar tizimi. Toshkentdagi eng zo'r velosiped showroomi!", ru: "Оригинальная карбоновая рама и трансмиссия Dura-Ace. Лучший велошоурум в Ташкенте!", en: "Authentic carbon frame and Dura-Ace shifting. Hands down the finest bike showroom in Tashkent!" } },
];

const faqData = [
  { id: 1, q: { uz: "Velosipedlar yig'ilgan holda yetkazib beriladimi?", ru: "Велосипеды доставляются в собранном виде?", en: "Are bicycles delivered fully assembled?" }, a: { uz: "Ha, har bir velosiped ustalarimiz tomonidan to'liq yig'iladi, tormoz va tezlik uzatmalari sozlanib, tayyor holda yetkaziladi.", ru: "Да, каждый велосипед полностью собирается и настраивается нашими мастерами перед доставкой.", en: "Yes, every bicycle is assembled, brake-tested, and derailleur-tuned by our mechanics before delivery." } },
  { id: 2, q: { uz: "Bo'lib to'lash (muddatli to'lov) shartlari qanday?", ru: "Какие условия рассрочки?", en: "How do the installment plans work?" }, a: { uz: "Boshlang'ich to'lovsiz 3, 6 yoki 12 oyga bo'lib to'lash imkoniyati mavjud. Faqat pasport va bank kartasi kifoya.", ru: "Доступна рассрочка на 3, 6 или 12 месяцев без первоначального взноса. Нужен только паспорт и карта.", en: "You can split payments over 3, 6, or 12 months with 0% down payment using just your ID and bank card." } },
  { id: 3, q: { uz: "Kafolat nimalarni o'z ichiga oladi?", ru: "Что покрывает официальная гарантия?", en: "What does the 2-year warranty cover?" }, a: { uz: "Ramaga 24 oy rasmiy kafolat beriladi hamda dastlabki 6 oy ichida barcha texnik ko'rik va sozlashlar mutlaqo bepul.", ru: "На раму действует гарантия 24 месяца, а первые 6 месяцев все ТО и настройки полностью бесплатны.", en: "The frame is covered for 24 months, plus all tune-ups and inspections are 100% free during the first 6 months." } },
];

const brandsList = ["TREK", "SPECIALIZED", "CANNONDALE", "PINARELLO", "SCOTT", "GIANT", "BIANCHI", "CUBE", "MERIDA", "VANMOOF"];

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
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onWatchVideo,
  onOpenQuickView,
}) => {
  const photos = bike.gallery && bike.gallery.length > 0 ? bike.gallery : [bike.image];
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const categoryLabel = t[bike.categoryKey] || bike.categoryKey;
  const specsText = getLocalized(bike.specs, lang);
  const currentImg = photos[activePhotoIdx] || bike.image;

  const discountPct =
    bike.oldPrice && bike.oldPrice > bike.price
      ? Math.round(((bike.oldPrice - bike.price) / bike.oldPrice) * 100)
      : 0;

  return (
    <div className="bike-card">
      <div className="bike-card__img-wrap">
        <div className="bike-card__badges">
          {bike.isNew && <span className="bike-card__badge badge--new">{t.badgeNew}</span>}
          {bike.isHit && <span className="bike-card__badge badge--hit">{t.badgeHit}</span>}
          {discountPct > 0 && <span className="bike-card__badge badge--sale">-{discountPct}%</span>}
          {bike.rating && <span className="bike-card__badge badge--rating">★ {bike.rating}</span>}
        </div>

        <div className="bike-card__top-right">
          <button
            className={`bike-card__circle-btn ${isFavorite ? "fav-active" : ""}`}
            onClick={() => onToggleFavorite(bike)}
            title={t.favorites}
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
          <button
            className={`bike-card__circle-btn ${isCompared ? "comp-active" : ""}`}
            onClick={() => onToggleCompare(bike)}
            title={t.compare}
          >
            ⚖️
          </button>
        </div>

        <img
          src={currentImg}
          alt={bike.title}
          className="bike-card__img"
          onClick={() => onOpenQuickView(bike)}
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
          <button className="media-pill" onClick={() => onOpenQuickView(bike)}>
            🔍 {t.quickView}
          </button>
          {bike.videoUrl && (
            <button className="media-pill media-pill--video" onClick={() => onWatchVideo(bike)}>
              {t.videoReview}
            </button>
          )}
        </div>
      </div>

      <div className="bike-card__body">
        <div className="bike-card__meta-row">
          <span className="bike-card__category">{categoryLabel}</span>
          {bike.weight && <span className="bike-card__weight">⚖ {bike.weight}</span>}
        </div>
        <h3 className="bike-card__title" onClick={() => onOpenQuickView(bike)}>
          {bike.title}
        </h3>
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

const CART_KEY = "bicycles_cart_v9";
const FAV_KEY = "bicycles_favorites_v9";
const BIKES_KEY = "bicycles_items_v9";
const ORDERS_KEY = "bicycles_orders_crm_v9";
const SETTINGS_KEY = "bicycles_store_settings_v9";
const LANG_KEY = "bicycles_lang";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const adminFormRef = useRef(null);
  const calcSectionRef = useRef(null);

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return ["uz", "ru", "en"].includes(saved) ? saved : "uz";
  });

  const t = translations[lang];
  const ab = aboutContent[lang];

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  const [storeSettings, setStoreSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? JSON.parse(saved) : { bannerText: "", showroomPhone: "+998 (90) 123-45-67" };
    } catch {
      return { bannerText: "", showroomPhone: "+998 (90) 123-45-67" };
    }
  });

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(storeSettings));
  }, [storeSettings]);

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

  const [ordersHistory, setOrdersHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(ordersHistory));
  }, [ordersHistory]);

  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const [selectedCategoryKey, setSelectedCategoryKey] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const [activeVideoBike, setActiveVideoBike] = useState(null);
  const [quickViewBike, setQuickViewBike] = useState(null);
  const [quickViewPhotoIdx, setQuickViewPhotoIdx] = useState(0);
  const [installmentMonths, setInstallmentMonths] = useState(12);

  const [riderHeight, setRiderHeight] = useState(175);
  const [riderStyleKey, setRiderStyleKey] = useState("catMtb");
  const [openFaqId, setOpenFaqId] = useState(1);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const [orderName, setOrderName] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // Enterprise Admin Panel (login: salom, parol: 321)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminTab, setAdminTab] = useState("analytics");
  const [loginInput, setLoginInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [editingBikeId, setEditingBikeId] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newCategoryKey, setNewCategoryKey] = useState("catMtb");
  const [newPrice, setNewPrice] = useState("");
  const [newOldPrice, setNewOldPrice] = useState("");
  const [newRating, setNewRating] = useState("5.0");
  const [newWeight, setNewWeight] = useState("12.5 kg");
  const [newSpecs, setNewSpecs] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [markNew, setMarkNew] = useState(true);
  const [markHit, setMarkHit] = useState(false);
  const [adminSearch, setAdminSearch] = useState("");

  const [tempBanner, setTempBanner] = useState(storeSettings.bannerText);
  const [tempPhone, setTempPhone] = useState(storeSettings.showroomPhone);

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

  const navigatePage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const handleToggleCompare = (bike) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item.id === bike.id);
      if (exists) return prev.filter((item) => item.id !== bike.id);
      if (prev.length >= 3) {
        showToast(t.toastCompMax);
        return prev;
      }
      showToast(t.toastCompAdded);
      return [...prev, bike];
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
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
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

    const newOrderRecord = {
      id: Date.now(),
      customer: orderName,
      phone: orderPhone,
      items: cartItems.map((i) => `${i.title} (${i.qty}x)`).join(", "),
      total: totalPrice,
      status: "Yangi",
      date: new Date().toLocaleString("uz-UZ"),
    };
    setOrdersHistory((prev) => [newOrderRecord, ...prev]);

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
    setNewRating("5.0");
    setNewWeight("12.5 kg");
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
    setNewRating(bike.rating || "4.9");
    setNewWeight(bike.weight || "12.5 kg");
    setNewSpecs(getLocalized(bike.specs, lang));
    setNewImage(bike.image || "");
    setNewVideoUrl(bike.videoUrl || "");
    setMarkNew(Boolean(bike.isNew));
    setMarkHit(Boolean(bike.isHit));
    setAdminTab("products");
    setTimeout(() => {
      adminFormRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleDuplicateBike = (bike) => {
    const copy = { ...bike, id: Date.now(), title: `${bike.title} (Pro Edition)`, isNew: true };
    setBikes((prev) => [copy, ...prev]);
    showToast(t.toastDuplicated);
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
                rating: newRating || "4.9",
                weight: newWeight || "12.5 kg",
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
        rating: newRating || "5.0",
        weight: newWeight || "12.2 kg",
        isNew: markNew,
        isHit: markHit,
        specs: newSpecs || "2026 Flagship Model, 2 yillik rasmiy kafolat",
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

  const getRecommendedSize = () => {
    if (riderHeight < 155) return { frame: "XS (14\" / 48 sm)", wheel: "26\" / 27.5\"" };
    if (riderHeight < 168) return { frame: "S (16\" / 51 sm)", wheel: "27.5\" / 29\"" };
    if (riderHeight < 178) return { frame: "M (18\" / 54 sm)", wheel: "29\" / 700c" };
    if (riderHeight < 188) return { frame: "L (20\" / 56 sm)", wheel: "29\" / 700c" };
    return { frame: "XL (22\" / 59 sm)", wheel: "29\" / 700c" };
  };

  const sizeRec = getRecommendedSize();
  const categoryKeys = ["ALL", "catMtb", "catCity", "catRoad", "catEbike", "catBmx", "catKids"];

  const filteredBikes = bikes
    .filter((b) => {
      const matchCat = selectedCategoryKey === "ALL" || b.categoryKey === selectedCategoryKey;
      const matchSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchNew = !onlyNew || b.isNew;
      const matchDiscount = !onlyDiscount || (b.oldPrice && b.oldPrice > b.price);
      return matchCat && matchSearch && matchNew && matchDiscount;
    })
    .sort((a, b) => {
      if (sortBy === "priceAsc") return a.price - b.price;
      if (sortBy === "priceDesc") return b.price - a.price;
      if (sortBy === "rating") return Number(b.rating || 0) - Number(a.rating || 0);
      return 0;
    });

  const adminFilteredBikes = bikes.filter((b) =>
    b.title.toLowerCase().includes(adminSearch.toLowerCase())
  );

  const totalCatalogValue = bikes.reduce((sum, b) => sum + Number(b.price || 0), 0);
  const avgCatalogPrice = bikes.length ? Math.round(totalCatalogValue / bikes.length) : 0;

  const openQuickView = (bike) => {
    setQuickViewBike(bike);
    setQuickViewPhotoIdx(0);
    setInstallmentMonths(12);
  };

  const disciplineCards = [
    { key: "catMtb", icon: "⛰️", count: bikes.filter((b) => b.categoryKey === "catMtb").length },
    { key: "catRoad", icon: "⚡", count: bikes.filter((b) => b.categoryKey === "catRoad").length },
    { key: "catCity", icon: "🏙️", count: bikes.filter((b) => b.categoryKey === "catCity").length },
    { key: "catEbike", icon: "🔋", count: bikes.filter((b) => b.categoryKey === "catEbike").length },
    { key: "catBmx", icon: "🔥", count: bikes.filter((b) => b.categoryKey === "catBmx").length },
    { key: "catKids", icon: "🎈", count: bikes.filter((b) => b.categoryKey === "catKids").length },
  ];

  return (
    <div className="app">
      {/* YUQORI E'LONLAR LENTASI */}
      <div className="top-announcement">
        <div className="container top-announcement__inner">
          <span>{storeSettings.bannerText || t.topNoticeDefault}</span>
          <span className="top-phone">📞 {storeSettings.showroomPhone}</span>
        </div>
      </div>

      {/* GLASSMORPHIC NAVBAR */}
      <header className="navbar">
        <div className="container navbar__inner">
          <h1 className="logo" onClick={() => navigatePage("home")}>
            🚲 BICYCLES
          </h1>

          <nav className="nav-links">
            <button
              className={`nav-link ${activePage === "home" ? "active" : ""}`}
              onClick={() => navigatePage("home")}
            >
              {t.navHome}
            </button>
            <button
              className={`nav-link ${activePage === "catalog" ? "active" : ""}`}
              onClick={() => navigatePage("catalog")}
            >
              {t.navCatalog}
            </button>
            <button
              className={`nav-link ${activePage === "about" ? "active" : ""}`}
              onClick={() => navigatePage("about")}
            >
              {t.navAbout}
            </button>
            <button
              className={`nav-link ${activePage === "contact" ? "active" : ""}`}
              onClick={() => navigatePage("contact")}
            >
              {t.navContact}
            </button>
            <button
              className={`nav-link ${activePage === "admin" ? "active" : ""}`}
              onClick={() => navigatePage("admin")}
            >
              🔐 {t.navAdmin}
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

            <button className="icon-pill-btn" onClick={() => setIsCompareOpen(true)} title={t.compare}>
              ⚖️ <strong>{compareList.length}</strong>
            </button>

            <button className="fav-badge" onClick={() => setIsFavOpen(true)}>
              ❤️ <strong>{favorites.length}</strong>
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

      {/* BATAFSIL KO'RISH (QUICK VIEW) VA 0% MUDDATLI TO'LOV MODALI */}
      {quickViewBike && (
        <div className="modal-backdrop" onClick={() => setQuickViewBike(null)}>
          <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__header">
              <h3>
                🚲 {quickViewBike.title} ({t[quickViewBike.categoryKey] || quickViewBike.categoryKey})
              </h3>
              <button className="close-btn" onClick={() => setQuickViewBike(null)}>
                ✕
              </button>
            </div>

            {(() => {
              const photos =
                quickViewBike.gallery && quickViewBike.gallery.length > 0
                  ? quickViewBike.gallery
                  : [quickViewBike.image];
              const monthlyPay = Math.round(quickViewBike.price / installmentMonths);

              return (
                <div className="quickview-grid">
                  <div>
                    <img
                      src={photos[quickViewPhotoIdx]}
                      alt={quickViewBike.title}
                      className="quickview-main-img"
                    />
                    <div className="gallery-modal__thumbs">
                      {photos.map((url, idx) => (
                        <img
                          key={idx}
                          src={url}
                          alt=""
                          className={`gallery-thumb ${
                            quickViewPhotoIdx === idx ? "active" : ""
                          }`}
                          onClick={() => setQuickViewPhotoIdx(idx)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="quickview-info">
                    <div className="quickview-badges">
                      <span className="qv-tag">★ {quickViewBike.rating || "4.9"}</span>
                      <span className="qv-tag">⚖ {quickViewBike.weight || "12.5 kg"}</span>
                      <span className="qv-tag">🛡️ 24 oy kafolat</span>
                    </div>

                    <p className="quickview-specs">
                      {getLocalized(quickViewBike.specs, lang)}
                    </p>

                    <div className="quickview-price-box">
                      {quickViewBike.oldPrice && (
                        <small>
                          {Number(quickViewBike.oldPrice).toLocaleString("uz-UZ")} {t.currency}
                        </small>
                      )}
                      <h2>
                        {Number(quickViewBike.price).toLocaleString("uz-UZ")} {t.currency}
                      </h2>
                    </div>

                    <div className="installment-box">
                      <p className="installment-title">{t.installmentTitle}</p>
                      <div className="installment-months">
                        {[3, 6, 12, 24].map((m) => (
                          <button
                            key={m}
                            type="button"
                            className={`month-btn ${installmentMonths === m ? "active" : ""}`}
                            onClick={() => setInstallmentMonths(m)}
                          >
                            {m} {t.monthsLabel}
                          </button>
                        ))}
                      </div>
                      <div className="installment-result">
                        <strong>
                          {monthlyPay.toLocaleString("uz-UZ")} {t.currency}
                        </strong>{" "}
                        <span>{t.perMonth}</span>
                      </div>
                    </div>

                    <div className="quickview-actions">
                      <button
                        className="primary-btn"
                        onClick={() => {
                          handleAddToCart(quickViewBike);
                          setQuickViewBike(null);
                          setIsCartOpen(true);
                        }}
                      >
                        🛒 {t.addToCart}
                      </button>
                      {quickViewBike.videoUrl && (
                        <button
                          className="admin-secondary-btn dark-border"
                          onClick={() => {
                            const target = quickViewBike;
                            setQuickViewBike(null);
                            setActiveVideoBike(target);
                          }}
                        >
                          {t.videoReview}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TAQQOSLASH DRAWER */}
      {isCompareOpen && (
        <div className="cart-drawer-backdrop" onClick={() => setIsCompareOpen(false)}>
          <div className="cart-drawer wide-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-drawer__header">
              <h3>
                ⚖️ {t.compare} ({compareList.length}/3)
              </h3>
              <button className="close-btn" onClick={() => setIsCompareOpen(false)}>
                ✕
              </button>
            </div>

            {compareList.length === 0 ? (
              <p className="empty-cart">{t.emptyCompare}</p>
            ) : (
              <>
                <div className="compare-grid">
                  {compareList.map((item) => (
                    <div key={item.id} className="compare-card">
                      <img src={item.image} alt={item.title} />
                      <h4>{item.title}</h4>
                      <p className="comp-cat">{t[item.categoryKey]}</p>
                      <p className="comp-price">
                        {Number(item.price).toLocaleString("uz-UZ")} {t.currency}
                      </p>
                      <p className="comp-meta">★ {item.rating} | ⚖ {item.weight || "12.5 kg"}</p>
                      <p className="comp-spec">{getLocalized(item.specs, lang)}</p>
                      <button
                        className="mini-cart-btn"
                        onClick={() => handleAddToCart(item)}
                      >
                        🛒 {t.addToCart}
                      </button>
                      <button
                        className="comp-remove"
                        onClick={() => handleToggleCompare(item)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-drawer__footer">
                  <button className="clear-btn" onClick={() => setCompareList([])}>
                    {t.clearCompare}
                  </button>
                </div>
              </>
            )}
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
                🛒 {t.cart} ({totalCount})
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

      {/* ================= 1-SAHIFA: BOSH SAHIFA ================= */}
      {activePage === "home" && (
        <main>
          <div className="container">
            <section className="hero">
              <div className="hero__grid">
                <div className="hero__content">
                  <span className="hero__tag">{t.heroTag}</span>
                  <h2>{t.heroTitle}</h2>
                  <p>{t.heroSub}</p>
                  <div className="hero__btns">
                    <button
                      className="hero-primary-btn"
                      onClick={() => navigatePage("catalog")}
                    >
                      {t.heroCatalogBtn}
                    </button>
                    <button
                      className="secondary-btn"
                      onClick={() =>
                        calcSectionRef.current?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      📐 {t.heroCalcBtn}
                    </button>
                  </div>

                  <div className="hero__metrics">
                    <div>
                      <strong>5,000+</strong>
                      <span>{t.statClients}</span>
                    </div>
                    <div>
                      <strong>15+</strong>
                      <span>Top Brendlar</span>
                    </div>
                    <div>
                      <strong>0%</strong>
                      <span>Muddatli to'lov</span>
                    </div>
                  </div>
                </div>

                <div className="hero__visual">
                  <img
                    src="https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=950&q=85"
                    alt="Flagship Bicycle"
                    className="hero__img"
                  />
                  <div className="hero-float-card card-top">
                    <span>⭐</span>
                    <strong>{t.heroFloatRating}</strong>
                  </div>
                  <div className="hero-float-card card-bottom">
                    <span>🛡️</span>
                    <strong>{t.heroFloatWarranty}</strong>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="brands-marquee">
            <div className="brands-track">
              {[...brandsList, ...brandsList].map((brand, i) => (
                <span key={i} className="brand-item">
                  ✦ {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="container">
            <section className="section">
              <div className="section__header">
                <h2>{t.catSectionTitle}</h2>
                <p>{t.catSectionSub}</p>
              </div>
              <div className="disciplines-grid">
                {disciplineCards.map((d) => (
                  <div
                    key={d.key}
                    className="discipline-card"
                    onClick={() => {
                      setSelectedCategoryKey(d.key);
                      navigatePage("catalog");
                    }}
                  >
                    <span className="discipline-icon">{d.icon}</span>
                    <h4>{t[d.key]}</h4>
                    <p>{d.count} ta model →</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section__header section__header--row">
                <div>
                  <h2>{t.popularTitle}</h2>
                  <p>{t.popularSub}</p>
                </div>
                <button
                  className="primary-btn"
                  onClick={() => navigatePage("catalog")}
                >
                  {t.viewAllCatalogBtn}
                </button>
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
                    isCompared={compareList.some((item) => item.id === bike.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onToggleCompare={handleToggleCompare}
                    onAddToCart={handleAddToCart}
                    onWatchVideo={setActiveVideoBike}
                    onOpenQuickView={openQuickView}
                  />
                ))}
              </div>
            </section>

            <section className="section" ref={calcSectionRef}>
              <div className="calculator-banner">
                <div className="calc-left">
                  <h2>{t.calcTitle}</h2>
                  <p>{t.calcSub}</p>

                  <div className="calc-controls">
                    <div className="calc-slider-group">
                      <label>
                        {t.calcHeightLabel} <strong>{riderHeight} sm</strong>
                      </label>
                      <input
                        type="range"
                        min="140"
                        max="205"
                        value={riderHeight}
                        onChange={(e) => setRiderHeight(Number(e.target.value))}
                      />
                    </div>

                    <div className="calc-style-group">
                      <label>{t.calcStyleLabel}</label>
                      <div className="calc-pills">
                        {["catMtb", "catRoad", "catCity", "catEbike"].map((k) => (
                          <button
                            key={k}
                            type="button"
                            className={`pill-btn ${riderStyleKey === k ? "active" : ""}`}
                            onClick={() => setRiderStyleKey(k)}
                          >
                            {t[k]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="calc-right">
                  <div className="calc-result-card">
                    <span>{t.calcResultFrame}</span>
                    <h3>{sizeRec.frame}</h3>
                    <p>
                      {t.calcResultWheel} <strong>{sizeRec.wheel}</strong>
                    </p>
                    <button
                      className="primary-btn"
                      style={{ width: "100%", marginTop: "14px" }}
                      onClick={() => {
                        setSelectedCategoryKey(riderStyleKey);
                        navigatePage("catalog");
                      }}
                    >
                      {t.calcShowBikesBtn}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="section">
              <div className="section__header">
                <h2>{t.whyTitle}</h2>
                <p>{t.whySub}</p>
              </div>
              <div className="features-grid">
                {featuresData.map((item) => (
                  <div key={item.id} className="feature-card">
                    <div className="feature-card__icon">{item.icon}</div>
                    <h3 className="feature-card__title">
                      {getLocalized(item.title, lang)}
                    </h3>
                    <p className="feature-card__desc">
                      {getLocalized(item.description, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section__header">
                <h2>{t.reviewsTitle}</h2>
                <p>{t.reviewsSub}</p>
              </div>
              <div className="reviews-grid">
                {reviewsData.map((r) => (
                  <div key={r.id} className="review-card">
                    <div className="review-stars">{r.rating}</div>
                    <p className="review-text">“{getLocalized(r.text, lang)}”</p>
                    <div className="review-author">
                      <strong>{r.name}</strong>
                      <span>🚲 {r.bike}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section__header">
                <h2>{t.faqTitle}</h2>
                <p>{t.faqSub}</p>
              </div>
              <div className="faq-list">
                {faqData.map((f) => {
                  const isOpen = openFaqId === f.id;
                  return (
                    <div
                      key={f.id}
                      className={`faq-item ${isOpen ? "open" : ""}`}
                      onClick={() => setOpenFaqId(isOpen ? null : f.id)}
                    >
                      <div className="faq-question">
                        <h4>{getLocalized(f.q, lang)}</h4>
                        <span>{isOpen ? "−" : "+"}</span>
                      </div>
                      {isOpen && <p className="faq-answer">{getLocalized(f.a, lang)}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      )}

      {/* ================= 2-SAHIFA: KATALOG & VIDEOLAR ================= */}
      {activePage === "catalog" && (
        <main className="container">
          <section className="section">
            <div className="section__header">
              <h2>
                {t.catalogTitle} ({filteredBikes.length})
              </h2>
              <p>{t.catalogSub}</p>
            </div>

            <div className="catalog-toolbar">
              <input
                type="text"
                className="search-input"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">{t.sortDefault}</option>
                <option value="priceAsc">{t.sortPriceAsc}</option>
                <option value="priceDesc">{t.sortPriceDesc}</option>
                <option value="rating">{t.sortRating}</option>
              </select>

              <button
                className={`toggle-chip ${onlyNew ? "active" : ""}`}
                onClick={() => setOnlyNew((p) => !p)}
              >
                {t.filterNewOnly}
              </button>

              <button
                className={`toggle-chip ${onlyDiscount ? "active" : ""}`}
                onClick={() => setOnlyDiscount((p) => !p)}
              >
                {t.filterDiscountOnly}
              </button>
            </div>

            <div className="filter-pills" style={{ marginBottom: "24px" }}>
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

            <div className="bikes-grid">
              {filteredBikes.map((bike) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  lang={lang}
                  t={t}
                  isSaved={cartItems.some((item) => item.id === bike.id)}
                  isFavorite={favorites.some((item) => item.id === bike.id)}
                  isCompared={compareList.some((item) => item.id === bike.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onAddToCart={handleAddToCart}
                  onWatchVideo={setActiveVideoBike}
                  onOpenQuickView={openQuickView}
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

      {/* ================= 3-SAHIFA: KATTALASHTIRILGAN "BIZ HAQIMIZDA" ================= */}
      {activePage === "about" && (
        <main className="container">
          {/* 1. Flagship About Hero */}
          <section className="about-hero">
            <div className="about-hero__grid">
              <div className="about-hero__text">
                <span className="hero__tag">{ab.badge}</span>
                <h2>{ab.heroTitle}</h2>
                <p>{ab.heroP1}</p>
                <p>{ab.heroP2}</p>
                <div className="hero__btns" style={{ marginTop: "24px" }}>
                  <button
                    className="hero-primary-btn"
                    onClick={() => navigatePage("catalog")}
                  >
                    {ab.ctaCatalog}
                  </button>
                  <button
                    className="secondary-btn"
                    onClick={() => navigatePage("contact")}
                  >
                    {ab.ctaContact}
                  </button>
                </div>
              </div>

              <div className="about-hero__visual">
                <img
                  src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=950&q=85"
                  alt="BICYCLES Flagship Showroom"
                  className="about-hero__img"
                />
                <div className="about-exp-badge">
                  <span>🏅</span>
                  <strong>{ab.expBadge}</strong>
                </div>
              </div>
            </div>
          </section>

          {/* 2. 4 ta Katta KPI Statistika */}
          <section className="about-kpi-row">
            {ab.kpiList.map((k, idx) => (
              <div key={idx} className="about-kpi-box">
                <h3>{k.value}</h3>
                <p>{k.label}</p>
              </div>
            ))}
          </section>

          {/* 3. Missiyamiz va 4 ta Asosiy Qadriyat */}
          <section className="section">
            <div className="section__header">
              <h2>{ab.valuesTitle}</h2>
              <p>{ab.valuesSub}</p>
            </div>
            <div className="about-values-grid">
              {ab.values.map((val, idx) => (
                <div key={idx} className="about-value-card">
                  <div className="about-value-icon">{val.icon}</div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. 2020–2026 Rivojlanish Tarixi (Timeline) */}
          <section className="section">
            <div className="section__header">
              <h2>{ab.timelineTitle}</h2>
              <p>{ab.timelineSub}</p>
            </div>
            <div className="about-timeline-grid">
              {ab.timeline.map((step, idx) => (
                <div key={idx} className="timeline-card">
                  <span className="timeline-year">{step.year}</span>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Professional Servis Markazi va Ustaxona */}
          <section className="section">
            <div className="workshop-banner">
              <div className="workshop-visual">
                <img
                  src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=85"
                  alt="BICYCLES Service Workshop"
                />
              </div>
              <div className="workshop-content">
                <span className="workshop-pill">{ab.workshopBadge}</span>
                <h2>{ab.workshopTitle}</h2>
                <p>{ab.workshopDesc}</p>
                <ul className="workshop-checklist">
                  {ab.workshopPoints.map((pt, idx) => (
                    <li key={idx}>✓ {pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Mutaxassislar Jamoasi */}
          <section className="section">
            <div className="section__header">
              <h2>{ab.teamTitle}</h2>
              <p>{ab.teamSub}</p>
            </div>
            <div className="team-grid">
              {ab.team.map((member, idx) => (
                <div key={idx} className="team-card">
                  <div className="team-avatar">{member.avatar}</div>
                  <span className="team-exp">{member.exp}</span>
                  <h3>{member.name}</h3>
                  <h5>{member.role}</h5>
                  <p>{member.bio}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Pastki Tezkor Harakat (CTA) Banneri */}
          <section className="section">
            <div className="about-bottom-cta">
              <div>
                <h2>{ab.ctaBannerTitle}</h2>
                <p>{ab.ctaBannerSub}</p>
              </div>
              <div className="hero__btns">
                <button
                  className="hero-primary-btn"
                  onClick={() => navigatePage("catalog")}
                >
                  {ab.ctaCatalog}
                </button>
                <button
                  className="secondary-btn"
                  onClick={() => navigatePage("contact")}
                >
                  {ab.ctaContact}
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ================= 4-SAHIFA: ALOQA ================= */}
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
                    <strong>{t.phoneLabel}</strong> {storeSettings.showroomPhone}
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

      {/* ================= 5-SAHIFA: ENTERPRISE ADMIN PANEL ================= */}
      {activePage === "admin" && (
        <main className="container">
          {!isLoggedIn ? (
            <div className="admin-login-wrapper">
              <form className="admin-login-card" onSubmit={handleAdminLogin}>
                <div className="admin-login-icon">👑</div>
                <span className="admin-login-pill">ENTERPRISE CONTROL CENTER</span>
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
              <div className="admin-topbar">
                <div>
                  <span className="admin-topbar__badge">✦ BICYCLES ENTERPRISE OS</span>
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

              <div className="admin-kpi-grid">
                <div className="admin-kpi-card">
                  <span className="kpi-icon">🚲</span>
                  <div>
                    <p>{t.statTotalBikes}</p>
                    <h3>{bikes.length} ta</h3>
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
                <div className="admin-kpi-card">
                  <span className="kpi-icon">📈</span>
                  <div>
                    <p>{t.statAvgPrice}</p>
                    <h3>
                      {avgCatalogPrice.toLocaleString("uz-UZ")} {t.currency}
                    </h3>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <span className="kpi-icon">📦</span>
                  <div>
                    <p>{t.statOrdersCount}</p>
                    <h3>{ordersHistory.length} ta</h3>
                  </div>
                </div>
              </div>

              <div className="admin-tabs">
                <button
                  className={`admin-tab-btn ${adminTab === "analytics" ? "active" : ""}`}
                  onClick={() => setAdminTab("analytics")}
                >
                  {t.adminTabAnalytics}
                </button>
                <button
                  className={`admin-tab-btn ${adminTab === "products" ? "active" : ""}`}
                  onClick={() => setAdminTab("products")}
                >
                  {t.adminTabProducts} ({bikes.length})
                </button>
                <button
                  className={`admin-tab-btn ${adminTab === "orders" ? "active" : ""}`}
                  onClick={() => setAdminTab("orders")}
                >
                  {t.adminTabOrders} ({ordersHistory.length})
                </button>
                <button
                  className={`admin-tab-btn ${adminTab === "settings" ? "active" : ""}`}
                  onClick={() => setAdminTab("settings")}
                >
                  {t.adminTabSettings}
                </button>
              </div>

              {adminTab === "analytics" && (
                <div className="admin-analytics-grid">
                  <div className="admin-card-box">
                    <h3>📊 {t.catDistributionTitle}</h3>
                    <div className="chart-bars">
                      {["catMtb", "catRoad", "catCity", "catEbike", "catBmx", "catKids"].map(
                        (catKey) => {
                          const count = bikes.filter((b) => b.categoryKey === catKey).length;
                          const pct = bikes.length ? Math.round((count / bikes.length) * 100) : 0;
                          return (
                            <div key={catKey} className="chart-row">
                              <div className="chart-label">
                                <span>{t[catKey]}</span>
                                <strong>
                                  {count} ta ({pct}%)
                                </strong>
                              </div>
                              <div className="chart-track">
                                <div
                                  className="chart-fill"
                                  style={{ width: `${Math.max(pct, 6)}%` }}
                                ></div>
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="admin-card-box">
                    <h3>⚡ {t.recentOrdersTitle}</h3>
                    {ordersHistory.length === 0 ? (
                      <p className="empty-admin-note">{t.noOrdersYet}</p>
                    ) : (
                      <div className="mini-orders-list">
                        {ordersHistory.slice(0, 5).map((ord) => (
                          <div key={ord.id} className="mini-order-item">
                            <div>
                              <strong>{ord.customer}</strong> ({ord.phone})
                              <p>{ord.items}</p>
                            </div>
                            <span className="order-badge">{ord.status}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {adminTab === "products" && (
                <>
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
                            placeholder="7500000"
                            value={newPrice}
                            onChange={(e) => setNewPrice(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label>{t.oldPriceLabel}</label>
                          <input
                            type="number"
                            placeholder="8200000"
                            value={newOldPrice}
                            onChange={(e) => setNewOldPrice(e.target.value)}
                          />
                        </div>

                        <div className="form-group">
                          <label>{t.ratingLabel}</label>
                          <input
                            type="text"
                            placeholder="5.0"
                            value={newRating}
                            onChange={(e) => setNewRating(e.target.value)}
                          />
                        </div>

                        <div className="form-group">
                          <label>{t.weightLabel}</label>
                          <input
                            type="text"
                            placeholder="12.5 kg"
                            value={newWeight}
                            onChange={(e) => setNewWeight(e.target.value)}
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
                          placeholder="29 dyuym, Shimano Deore 1x10"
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
                                <button
                                  type="button"
                                  className={`quick-toggle-tag ${b.isNew ? "on" : "off"}`}
                                  onClick={() =>
                                    setBikes((prev) =>
                                      prev.map((x) =>
                                        x.id === b.id ? { ...x, isNew: !x.isNew } : x
                                      )
                                    )
                                  }
                                >
                                  {t.badgeNew}
                                </button>
                                <button
                                  type="button"
                                  className={`quick-toggle-tag ${b.isHit ? "on-hit" : "off"}`}
                                  onClick={() =>
                                    setBikes((prev) =>
                                      prev.map((x) =>
                                        x.id === b.id ? { ...x, isHit: !x.isHit } : x
                                      )
                                    )
                                  }
                                >
                                  {t.badgeHit}
                                </button>
                              </div>
                              <span className="admin-product-cat">
                                {t[b.categoryKey] || b.categoryKey} • ★ {b.rating}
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
                                onClick={() => handleDuplicateBike(b)}
                                title="Nusxalash"
                              >
                                📋
                              </button>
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
                </>
              )}

              {adminTab === "orders" && (
                <div className="admin-card-box">
                  <h3>📦 {t.adminTabOrders}</h3>
                  {ordersHistory.length === 0 ? (
                    <p className="empty-admin-note">{t.noOrdersYet}</p>
                  ) : (
                    <div className="admin-products-list" style={{ marginTop: "16px" }}>
                      {ordersHistory.map((ord) => (
                        <div key={ord.id} className="admin-product-row">
                          <div>
                            <strong>
                              👤 {ord.customer} — 📞 {ord.phone}
                            </strong>
                            <p style={{ fontSize: "13px", margin: "4px 0" }}>
                              🛒 {ord.items}
                            </p>
                            <small style={{ color: "var(--text-muted)" }}>
                              🕒 {ord.date} • 💰 {Number(ord.total).toLocaleString("uz-UZ")}{" "}
                              {t.currency}
                            </small>
                          </div>

                          <div className="admin-row-btns">
                            <select
                              className="status-select"
                              value={ord.status}
                              onChange={(e) =>
                                setOrdersHistory((prev) =>
                                  prev.map((o) =>
                                    o.id === ord.id ? { ...o, status: e.target.value } : o
                                  )
                                )
                              }
                            >
                              <option value="Yangi">🟡 Yangi</option>
                              <option value="Yo'lda">🔵 Yo'lda</option>
                              <option value="Yetkazildi">🟢 Yetkazildi</option>
                            </select>
                            <button
                              type="button"
                              className="admin-del-btn"
                              onClick={() =>
                                setOrdersHistory((prev) => prev.filter((o) => o.id !== ord.id))
                              }
                            >
                              🗑️
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {adminTab === "settings" && (
                <div className="admin-card-box">
                  <h3>{t.settingsTitle}</h3>
                  <form
                    style={{ marginTop: "16px" }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStoreSettings({
                        bannerText: tempBanner,
                        showroomPhone: tempPhone,
                      });
                      showToast(t.toastSettingsSaved);
                    }}
                  >
                    <div className="form-group">
                      <label>{t.settingsBannerLabel}</label>
                      <input
                        type="text"
                        placeholder={t.topNoticeDefault}
                        value={tempBanner}
                        onChange={(e) => setTempBanner(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>{t.settingsPhoneLabel}</label>
                      <input
                        type="text"
                        value={tempPhone}
                        onChange={(e) => setTempPhone(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="admin-submit-btn">
                      {t.saveSettingsBtn}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <h3 className="logo">🚲 BICYCLES</h3>
            <p style={{ marginTop: "6px" }}>{t.footerRights}</p>
          </div>
          <div className="footer__links">
            <span onClick={() => navigatePage("home")}>{t.navHome}</span>
            <span onClick={() => navigatePage("catalog")}>{t.navCatalog}</span>
            <span onClick={() => navigatePage("about")}>{t.navAbout}</span>
            <span onClick={() => navigatePage("contact")}>{t.navContact}</span>
            <span onClick={() => navigatePage("admin")}>{t.navAdmin}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}