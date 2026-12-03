
    /* ========================================================================
       1. CURATED HIGH-RES AUTOMOTIVE PHOTO POOLS (VERIFIED UNSPLASH URLS)
       ======================================================================== */
    const CAR_IMAGES = {
      sedanLuxury: [
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80"
      ],
      sedanSport: [
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
      ],
      suvLuxury: [
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80"
      ],
      suvOffroad: [
        "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=900&q=80"
      ],
      evModern: [
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=80"
      ],
      supercar: [
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=900&q=80"
      ],
      crossoverModern: [
        "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=900&q=80"
      ]
    };

    /* ========================================================================
       2. INITIAL 22 REALISTIC CARS DATASET ACROSS ALL 18 REQUIRED BRANDS
       ======================================================================== */
    const INITIAL_CARS = [
      {
        id: 101,
        brand: "Chevrolet",
        model: "Malibu 2 Turbo Premier",
        year: 2023,
        price: 365000000,
        mileage: 18500,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "2.0L Turbo",
        body: "Sedan",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Azizbek Toshmatov",
        phone: "+998 90 912 34 56",
        date: "Bugun, 09:30",
        isNew: true,
        negotiable: true,
        isPremium: false,
        views: 842,
        recommended: true,
        discount: false,
        description: "Holati ideal, kraska toza (100% radnoy). Panorama lyuk, Bose audio tizimi, o'rindiqlar isitish va sovutish funksiyasi mavjud.",
        images: CAR_IMAGES.sedanSport
      },
      {
        id: 102,
        brand: "Mercedes-Benz",
        model: "E-Class E300 AMG Line",
        year: 2023,
        price: 890000000,
        mileage: 12000,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "2.0L Turbo",
        body: "Sedan",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Premium Auto Tashkent",
        phone: "+998 97 700 11 22",
        date: "Bugun, 08:45",
        isNew: true,
        negotiable: true,
        isPremium: true,
        views: 1520,
        recommended: true,
        discount: false,
        description: "AMG paket, Burmester 3D audio, 360 kamera, Distronic, MBUX keng ekranli panel. Rasmiy dilerdan olingan.",
        images: CAR_IMAGES.sedanLuxury
      },
      {
        id: 103,
        brand: "BMW",
        model: "X5 M Competition",
        year: 2024,
        price: 1650000000,
        mileage: 0,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "4.4L V8 TwinTurbo",
        body: "Krossover",
        region: "Toshkent",
        condition: "Yangi",
        seller: "Bavaria Motors UZ",
        phone: "+998 99 888 05 05",
        date: "Kecha, 19:20",
        isNew: true,
        negotiable: false,
        isPremium: true,
        views: 2140,
        recommended: true,
        discount: false,
        description: "Yangi 2024 yil BMW X5 M Competition. 625 ot kuchi, lazer faralar, karbon salon bezaklari, Bowers & Wilkins akustika.",
        images: CAR_IMAGES.suvLuxury
      },
      {
        id: 104,
        brand: "BYD",
        model: "Song Plus Champion Flagship",
        year: 2024,
        price: 388000000,
        mileage: 0,
        fuel: "Elektr",
        transmission: "Avtomat",
        engine: "Elektr (605 km)",
        body: "Krossover",
        region: "Samarqand",
        condition: "Yangi",
        seller: "BYD Samarqand Center",
        phone: "+998 91 555 44 33",
        date: "Bugun, 10:15",
        isNew: true,
        negotiable: true,
        isPremium: false,
        views: 1930,
        recommended: true,
        discount: true,
        description: "Eng so'nggi Champion pozitsiya, 605 km yurish zaxirasi, ruscha va inglizcha interfeys o'rnatilgan, zaryadlovchi qurilmasi sovg'a.",
        images: CAR_IMAGES.evModern
      },
      {
        id: 105,
        brand: "Kia",
        model: "K5 GT-Line",
        year: 2023,
        price: 395000000,
        mileage: 21000,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "2.5L GDI",
        body: "Sedan",
        region: "Buxoro",
        condition: "Ishlatilgan",
        seller: "Rustam Safarov",
        phone: "+998 93 401 22 11",
        date: "Kecha, 16:00",
        isNew: false,
        negotiable: true,
        isPremium: false,
        views: 980,
        recommended: true,
        discount: true,
        description: "To'liq komplektatsiya GT-Line, proyeksiyali displey, ko'r zonalar nazorati, ikki zonali klimat kontrol.",
        images: CAR_IMAGES.sedanSport
      },
      {
        id: 106,
        brand: "Hyundai",
        model: "Tucson Calligraphy",
        year: 2023,
        price: 410000000,
        mileage: 15400,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "2.5L",
        body: "Krossover",
        region: "Andijon",
        condition: "Ishlatilgan",
        seller: "Dilshod Xolmatov",
        phone: "+998 90 250 77 88",
        date: "2 kun oldin",
        isNew: false,
        negotiable: true,
        isPremium: false,
        views: 740,
        recommended: false,
        discount: false,
        description: "Avtomobil ehtiyotkorlik bilan haydalgan, barcha moylari va filtrlari vaqtida almashtirilgan. Hech qanday xarajati yo'q.",
        images: CAR_IMAGES.crossoverModern
      },
      {
        id: 107,
        brand: "Toyota",
        model: "Land Cruiser 300 GR Sport",
        year: 2024,
        price: 1580000000,
        mileage: 0,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "3.5L V6 TwinTurbo",
        body: "Yo'ltanlamas",
        region: "Toshkent",
        condition: "Yangi",
        seller: "Japan Auto Impex",
        phone: "+998 98 300 99 00",
        date: "Bugun, 07:50",
        isNew: true,
        negotiable: false,
        isPremium: true,
        views: 1760,
        recommended: true,
        discount: false,
        description: "Afsonaviy Land Cruiser 300 GR Sport. E-KDSS osma tizimi, JBL 14 dinamikli audio, 3 ta differensial blokirovkasi.",
        images: CAR_IMAGES.suvOffroad
      },
      {
        id: 108,
        brand: "Lexus",
        model: "LX 600 VIP",
        year: 2023,
        price: 1920000000,
        mileage: 6500,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "3.5L V6 TwinTurbo",
        body: "Yo'ltanlamas",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Elite Motors",
        phone: "+998 90 100 00 77",
        date: "Kecha, 14:10",
        isNew: false,
        negotiable: true,
        isPremium: true,
        views: 1610,
        recommended: true,
        discount: false,
        description: "4 o'rinli VIP versiya, orqa o'rindiqlar massaj va ottoman bilan, Mark Levinson 25 dinamikli akustika.",
        images: CAR_IMAGES.suvLuxury
      },
      {
        id: 109,
        brand: "Audi",
        model: "Q8 S-Line Quattro",
        year: 2023,
        price: 1120000000,
        mileage: 14200,
        fuel: "Gibrid",
        transmission: "Avtomat",
        engine: "3.0L TFSI",
        body: "Krossover",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Bekzod Nurmatov",
        phone: "+998 97 444 88 99",
        date: "3 kun oldin",
        isNew: false,
        negotiable: true,
        isPremium: true,
        views: 890,
        recommended: false,
        discount: true,
        description: "Pnevmo podveska, HD Matrix LED faralar, Bang & Olufsen audio, 22 dyuymli Audi Sport disklar.",
        images: CAR_IMAGES.suvLuxury
      },
      {
        id: 110,
        brand: "Volkswagen",
        model: "ID.4 Crozz Prime",
        year: 2024,
        price: 355000000,
        mileage: 0,
        fuel: "Elektr",
        transmission: "Avtomat",
        engine: "Elektr (560 km)",
        body: "Krossover",
        region: "Farg'ona",
        condition: "Yangi",
        seller: "EcoDrive Farg'ona",
        phone: "+998 91 660 12 34",
        date: "Bugun, 11:05",
        isNew: true,
        negotiable: true,
        isPremium: false,
        views: 1120,
        recommended: true,
        discount: true,
        description: "Nemis sifati, IQ.Light matritsali faralar, 360 kamera, massajli o'rindiqlar, issiqlik nasosi (Heat Pump) mavjud.",
        images: CAR_IMAGES.evModern
      },
      {
        id: 111,
        brand: "Tesla",
        model: "Model Y Long Range Dual Motor",
        year: 2024,
        price: 540000000,
        mileage: 1200,
        fuel: "Elektr",
        transmission: "Avtomat",
        engine: "Elektr (533 km)",
        body: "Krossover",
        region: "Toshkent",
        condition: "Yangi",
        seller: "EV Hub Uzbekistan",
        phone: "+998 95 111 22 33",
        date: "Kecha, 20:00",
        isNew: true,
        negotiable: true,
        isPremium: true,
        views: 1840,
        recommended: true,
        discount: false,
        description: "HW4 avtopilot kompyuteri, to'liq uzatma (AWD), 0-100 km/soat 4.8 soniyada, oq premium salon.",
        images: CAR_IMAGES.evModern
      },
      {
        id: 112,
        brand: "Porsche",
        model: "Cayenne Coupe GTS",
        year: 2023,
        price: 1750000000,
        mileage: 9800,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "4.0L V8",
        body: "Krossover",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Luxury Car Club",
        phone: "+998 90 777 99 88",
        date: "2 kun oldin",
        isNew: false,
        negotiable: true,
        isPremium: true,
        views: 1450,
        recommended: false,
        discount: false,
        description: "Sport Chrono paketi, PDCC tizimi, alkantara shift va sport o'rindiqlar. Ideal texnik holatda.",
        images: CAR_IMAGES.supercar
      },
      {
        id: 113,
        brand: "Rolls-Royce",
        model: "Cullinan Black Badge",
        year: 2023,
        price: 5800000000,
        mileage: 3200,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "6.75L V12",
        body: "Yo'ltanlamas",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Royal Motors Tashkent",
        phone: "+998 90 001 00 01",
        date: "3 kun oldin",
        isNew: false,
        negotiable: false,
        isPremium: true,
        views: 3420,
        recommended: true,
        discount: false,
        description: "Yulduzli osmon shifti (Shooting Star Headliner), Bespoke Audio, to'liq bronya plyonka bilan qoplangan.",
        images: CAR_IMAGES.suvLuxury
      },
      {
        id: 114,
        brand: "Lamborghini",
        model: "Urus Performante",
        year: 2024,
        price: 4200000000,
        mileage: 500,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "4.0L V8 TwinTurbo",
        body: "Krossover",
        region: "Toshkent",
        condition: "Yangi",
        seller: "Exotic Cars UZ",
        phone: "+998 97 101 01 01",
        date: "Bugun, 09:00",
        isNew: true,
        negotiable: true,
        isPremium: true,
        views: 2980,
        recommended: true,
        discount: false,
        description: "666 ot kuchi, Akrapovic titan egzoz tizimi, karbon kapot va tom, keramika tormozlar.",
        images: CAR_IMAGES.supercar
      },
      {
        id: 115,
        brand: "Ferrari",
        model: "F8 Tributo",
        year: 2022,
        price: 3950000000,
        mileage: 4100,
        fuel: "Benzin",
        transmission: "Robot",
        engine: "3.9L V8 TwinTurbo",
        body: "Kupe",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Exotic Cars UZ",
        phone: "+998 97 101 01 01",
        date: "4 kun oldin",
        isNew: false,
        negotiable: false,
        isPremium: true,
        views: 2670,
        recommended: false,
        discount: false,
        description: "Rosso Corsa rangi, karbon poyga o'rindiqlari, 720 ot kuchi, Ferrari rasmiy servis tarixi bilan.",
        images: CAR_IMAGES.supercar
      },
      {
        id: 116,
        brand: "Range Rover",
        model: "Autobiography P530",
        year: 2024,
        price: 2450000000,
        mileage: 0,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "4.4L V8",
        body: "Yo'ltanlamas",
        region: "Toshkent",
        condition: "Yangi",
        seller: "British Motors",
        phone: "+998 99 500 50 50",
        date: "Kecha, 17:30",
        isNew: true,
        negotiable: true,
        isPremium: true,
        views: 1590,
        recommended: true,
        discount: false,
        description: "Yangi avlod Range Rover Autobiography, Meridian Signature 35 dinamikli audio, orqa g'ildiraklar burilishi.",
        images: CAR_IMAGES.suvOffroad
      },
      {
        id: 117,
        brand: "Chery",
        model: "Tiggo 8 Pro Max AWD",
        year: 2024,
        price: 375000000,
        mileage: 0,
        fuel: "Benzin",
        transmission: "Robot",
        engine: "2.0L Turbo",
        body: "Krossover",
        region: "Namangan",
        condition: "Yangi",
        seller: "Chery Namangan",
        phone: "+998 91 345 67 89",
        date: "Bugun, 10:40",
        isNew: true,
        negotiable: true,
        isPremium: false,
        views: 870,
        recommended: false,
        discount: true,
        description: "7 o'rinli oilaviy krossover, 5 yil rasmiy kafolat, Sony 10 dinamikli audio, ADAS xavfsizlik tizimi.",
        images: CAR_IMAGES.crossoverModern
      },
      {
        id: 118,
        brand: "Haval",
        model: "H6 Supreme 4WD",
        year: 2024,
        price: 335000000,
        mileage: 0,
        fuel: "Benzin",
        transmission: "Robot",
        engine: "2.0L Turbo",
        body: "Krossover",
        region: "Xorazm",
        condition: "Yangi",
        seller: "Haval Urganch",
        phone: "+998 93 740 55 66",
        date: "Kecha, 12:15",
        isNew: true,
        negotiable: true,
        isPremium: false,
        views: 690,
        recommended: false,
        discount: true,
        description: "Avtomatik parkovka, proyeksiya displeyi, panorama lyuk, to'liq uzatma (4WD).",
        images: CAR_IMAGES.crossoverModern
      },
      {
        id: 119,
        brand: "Chevrolet",
        model: "Tahoe High Country",
        year: 2023,
        price: 1080000000,
        mileage: 19000,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "6.2L V8",
        body: "Yo'ltanlamas",
        region: "Toshkent",
        condition: "Ishlatilgan",
        seller: "Otabek Mirzayev",
        phone: "+998 90 321 65 43",
        date: "2 kun oldin",
        isNew: false,
        negotiable: true,
        isPremium: true,
        views: 1320,
        recommended: true,
        discount: false,
        description: "Pnevmo podveska, Magnetic Ride Control, orqa yo'lovchilar uchun ikkita monitor, 6.2 litrli kuchli V8 motor.",
        images: CAR_IMAGES.suvOffroad
      },
      {
        id: 120,
        brand: "Toyota",
        model: "Camry 75 Prestige",
        year: 2023,
        price: 445000000,
        mileage: 24000,
        fuel: "Benzin",
        transmission: "Avtomat",
        engine: "2.5L",
        body: "Sedan",
        region: "Qashqadaryo",
        condition: "Ishlatilgan",
        seller: "Shohruh Eshonqulov",
        phone: "+998 91 215 90 90",
        date: "3 kun oldin",
        isNew: false,
        negotiable: true,
        isPremium: false,
        views: 1150,
        recommended: true,
        discount: true,
        description: "Yapon yig'imi, kraska 100% toza, JBL audio tizimi, 3 zonali klimat kontrol.",
        images: CAR_IMAGES.sedanLuxury
      }
    ];

    /* ========================================================================
       3. MULTI-LANGUAGE DICTIONARY (UZ / RU / ENG)
       ======================================================================== */
    const TRANSLATIONS = {
      uz: {
        nav_home: "Bosh sahifa",
        nav_cars: "Avtomobillar",
        nav_sell: "Avtomobil sotish",
        nav_categories: "Kategoriyalar",
        nav_about: "Biz haqimizda",
        nav_contact: "Aloqa",
        nav_login: "Kirish",
        nav_cabinet: "Kabinet",
        nav_post_ad: "E'lon joylashtirish",
        hero_badge: "O'zbekiston №1 Avtomobil Bozori",
        hero_title: "O'zingizga mos avtomobilni toping!",
        hero_subtitle: "Ishonchli sotuvchilar, tekshirilgan avtomobillar, tezkor qidiruv va Telegram kanalga avtomatik e'lon joylashtirish imkoniyati bir platformada.",
        hero_buy_btn: "Avtomobil sotib olish",
        hero_sell_btn: "Avtomobil sotish",
        stat_active_ads: "Faol e'lonlar",
        stat_brands: "Jahon brendlari",
        stat_verified: "Ishonchli savdo",
        hero_card_title: "Tekshirilgan E'lonlar",
        hero_card_sub: "Telegram bot integratsiyasi faol",
        filter_title: "Avtomobil qidirish va filtrlash",
        filter_more: "Kengaytirilgan filtrlar",
        lbl_brand: "Marka",
        lbl_model: "Model",
        lbl_year: "Yili (dan)",
        lbl_min_price: "Min narx (so'm)",
        lbl_max_price: "Max narx (so'm)",
        lbl_body: "Kuzov turi",
        lbl_fuel: "Yoqilg'i turi",
        lbl_transmission: "Uzatma turi",
        lbl_engine: "Dvigatel hajmi",
        lbl_mileage: "Max masofa (km)",
        lbl_region: "Hudud",
        lbl_condition: "Holati",
        opt_all: "Barchasi",
        btn_clear_filters: "Filtrlarni tozalash",
        btn_search: "Qidirish",
        sec_brands: "Avtomobil markalari",
        sec_brands_sub: "O'zingiz yoqtirgan brendni tanlang va mavjud e'lonlarni ko'ring",
        btn_view_all: "Barchasini ko'rish",
        sec_latest: "Eng yangi e'lonlar",
        btn_all_cars: "Barcha avtomobillar",
        sec_premium: "Premium e'lonlar",
        sec_categories: "Avtomobil kategoriyalari",
        sec_categories_sub: "Kuzov turi bo'yicha tezkor tanlov",
        sec_curated: "Maxsus tanlovlar",
        tab_popular: "Eng ko'p ko'rilgan",
        tab_recommended: "Tavsiya etilgan",
        tab_discount: "Chegirmadagi",
        about_title: "AVTOELON — Zamonaviy va shaffof avtomobil savdo ekotizimi",
        about_desc: "Biz O'zbekistondagi avtomobil xaridorlari va sotuvchilarini birlashtiruvchi eng qulay raqamli platformani yaratdik.",
        about_feat1: "Tezkor E'lon",
        about_feat2: "Haqiqiy Narxlar",
        sec_testimonials: "Foydalanuvchilar fikrlari",
        sec_testimonials_sub: "AVTOELON orqali avtomobil sotgan va olgan mijozlarimiz",
        sec_faq: "Ko'p beriladigan savollar (FAQ)",
        sec_contact: "Biz bilan bog'laning",
        sec_contact_sub: "Savol yoki takliflaringiz bo'lsa, xabar qoldiring — Telegram botimizga darhol yetib boradi.",
        lbl_your_name: "Ismingiz",
        lbl_phone: "Telefon raqamingiz",
        lbl_message: "Xabar matni",
        btn_send_message: "Xabarni yuborish",
        catalog_title: "Barcha avtomobillar",
        lbl_sort: "Saralash:",
        btn_back: "Orqaga qaytish",
        btn_details: "Batafsil",
        badge_negotiable: "Kelishilgan",
        currency: "so'm",
        add_car_title: "Yangi avtomobil e'lonini joylashtirish",
        add_car_sub: "Ma'lumotlarni to'ldiring — e'lon darhol saytga va Telegram kanalga yuboriladi",
        btn_publish_ad: "E'lonni joylashtirish",
        fav_title: "Sevimli avtomobillar",
        fav_sub: "Siz saqlab qo'ygan barcha e'lonlar ro'yxati"
      },
      ru: {
        nav_home: "Главная",
        nav_cars: "Автомобили",
        nav_sell: "Продать авто",
        nav_categories: "Категории",
        nav_about: "О нас",
        nav_contact: "Контакты",
        nav_login: "Войти",
        nav_cabinet: "Кабинет",
        nav_post_ad: "Подать объявление",
        hero_badge: "Авторынок №1 в Узбекистане",
        hero_title: "Найдите идеальный автомобиль для себя!",
        hero_subtitle: "Проверенные продавцы, надежные автомобили, умный поиск и автоматическая публикация объявлений в Telegram-канал.",
        hero_buy_btn: "Купить автомобиль",
        hero_sell_btn: "Продать автомобиль",
        stat_active_ads: "Активных объявлений",
        stat_brands: "Мировых брендов",
        stat_verified: "Надежных сделок",
        hero_card_title: "Проверенные объявления",
        hero_card_sub: "Интеграция Telegram-бота активна",
        filter_title: "Поиск и фильтрация автомобилей",
        filter_more: "Расширенные фильтры",
        lbl_brand: "Марка",
        lbl_model: "Модель",
        lbl_year: "Год (от)",
        lbl_min_price: "Мин. цена (сум)",
        lbl_max_price: "Макс. цена (сум)",
        lbl_body: "Тип кузова",
        lbl_fuel: "Тип топлива",
        lbl_transmission: "Коробка передач",
        lbl_engine: "Объем двигателя",
        lbl_mileage: "Макс. пробег (км)",
        lbl_region: "Регион",
        lbl_condition: "Состояние",
        opt_all: "Все",
        btn_clear_filters: "Сбросить фильтры",
        btn_search: "Найти",
        sec_brands: "Марки автомобилей",
        sec_brands_sub: "Выберите интересующий бренд для просмотра доступных авто",
        btn_view_all: "Смотреть все",
        sec_latest: "Свежие объявления",
        btn_all_cars: "Все автомобили",
        sec_premium: "Премиум объявления",
        sec_categories: "Категории автомобилей",
        sec_categories_sub: "Быстрый выбор по типу кузова",
        sec_curated: "Специальные подборки",
        tab_popular: "Популярные",
        tab_recommended: "Рекомендуемые",
        tab_discount: "Со скидкой",
        about_title: "AVTOELON — Современная и прозрачная экосистема автоторговли",
        about_desc: "Мы создали удобную цифровую платформу, объединяющую покупателей и продавцов автомобилей по всему Узбекистану.",
        about_feat1: "Быстрая публикация",
        about_feat2: "Честные цены",
        sec_testimonials: "Отзывы пользователей",
        sec_testimonials_sub: "Клиенты, которые уже купили или продали авто через AVTOELON",
        sec_faq: "Часто задаваемые вопросы (FAQ)",
        sec_contact: "Свяжитесь с нами",
        sec_contact_sub: "Оставьте сообщение — оно мгновенно поступит в наш Telegram-бот.",
        lbl_your_name: "Ваше имя",
        lbl_phone: "Номер телефона",
        lbl_message: "Текст сообщения",
        btn_send_message: "Отправить сообщение",
        catalog_title: "Все автомобили",
        lbl_sort: "Сортировка:",
        btn_back: "Назад",
        btn_details: "Подробнее",
        badge_negotiable: "Торг уместен",
        currency: "сум",
        add_car_title: "Разместить новое объявление",
        add_car_sub: "Заполните данные — объявление сразу появится на сайте и в Telegram-канале",
        btn_publish_ad: "Опубликовать объявление",
        fav_title: "Избранные автомобили",
        fav_sub: "Список сохраненных вами объявлений"
      },
      eng: {
        nav_home: "Home",
        nav_cars: "Cars",
        nav_sell: "Sell Car",
        nav_categories: "Categories",
        nav_about: "About Us",
        nav_contact: "Contact",
        nav_login: "Sign In",
        nav_cabinet: "Dashboard",
        nav_post_ad: "Post Ad",
        hero_badge: "#1 Automotive Marketplace in Uzbekistan",
        hero_title: "Find the perfect car for you!",
        hero_subtitle: "Trusted sellers, verified vehicles, instant smart search, and automated Telegram channel broadcasting in one platform.",
        hero_buy_btn: "Buy a Car",
        hero_sell_btn: "Sell a Car",
        stat_active_ads: "Active Listings",
        stat_brands: "Global Brands",
        stat_verified: "Verified Deals",
        hero_card_title: "Verified Listings",
        hero_card_sub: "Telegram bot integration active",
        filter_title: "Search & Filter Vehicles",
        filter_more: "Advanced Filters",
        lbl_brand: "Brand",
        lbl_model: "Model",
        lbl_year: "Year (from)",
        lbl_min_price: "Min Price (UZS)",
        lbl_max_price: "Max Price (UZS)",
        lbl_body: "Body Type",
        lbl_fuel: "Fuel Type",
        lbl_transmission: "Transmission",
        lbl_engine: "Engine Volume",
        lbl_mileage: "Max Mileage (km)",
        lbl_region: "Region",
        lbl_condition: "Condition",
        opt_all: "All",
        btn_clear_filters: "Clear Filters",
        btn_search: "Search",
        sec_brands: "Car Brands",
        sec_brands_sub: "Select your favorite brand to browse available listings",
        btn_view_all: "View All",
        sec_latest: "Latest Listings",
        btn_all_cars: "All Cars",
        sec_premium: "Premium Listings",
        sec_categories: "Vehicle Categories",
        sec_categories_sub: "Quick browse by body style",
        sec_curated: "Curated Selections",
        tab_popular: "Most Viewed",
        tab_recommended: "Recommended",
        tab_discount: "Discounted",
        about_title: "AVTOELON — Modern & Transparent Automotive Ecosystem",
        about_desc: "We built the most convenient digital marketplace connecting car buyers and sellers across Uzbekistan.",
        about_feat1: "Instant Publishing",
        about_feat2: "Direct Prices",
        sec_testimonials: "User Reviews",
        sec_testimonials_sub: "Customers who bought or sold cars via AVTOELON",
        sec_faq: "Frequently Asked Questions (FAQ)",
        sec_contact: "Contact Us",
        sec_contact_sub: "Leave a message — it will be forwarded straight to our Telegram bot.",
        lbl_your_name: "Your Name",
        lbl_phone: "Phone Number",
        lbl_message: "Message",
        btn_send_message: "Send Message",
        catalog_title: "All Vehicles",
        lbl_sort: "Sort by:",
        btn_back: "Go Back",
        btn_details: "Details",
        badge_negotiable: "Negotiable",
        currency: "UZS",
        add_car_title: "Post a New Car Listing",
        add_car_sub: "Fill in the details — your listing goes live immediately and notifies our Telegram channel",
        btn_publish_ad: "Publish Listing",
        fav_title: "Favorite Vehicles",
        fav_sub: "All listings you have saved"
      }
    };

    /* ========================================================================
       4. APPLICATION STATE & STORAGE INITIALIZATION
       ======================================================================== */
    let carsData = JSON.parse(localStorage.getItem('avtoelon_cars')) || [...INITIAL_CARS];
    let favoriteIds = JSON.parse(localStorage.getItem('avtoelon_favorites')) || [102, 104];
    let currentUser = JSON.parse(localStorage.getItem('avtoelon_user')) || null;
    let currentLang = localStorage.getItem('avtoelon_lang') || 'uz';
    let currentTheme = localStorage.getItem('avtoelon_theme') || 'light';
    let telegramApiEndpoint = localStorage.getItem('avtoelon_tg_endpoint') || '/api/telegram/notify';
    let cardSlideIndices = {}; // Tracks current image slide per card
    let uploadedBase64Previews = [];
    let currentCuratedTab = 'popular';
    let currentLightboxImages = [];
    let currentLightboxIndex = 0;

    const ALL_BRANDS = [
      "Chevrolet", "Mercedes-Benz", "BMW", "BYD", "Kia", "Hyundai",
      "Toyota", "Lexus", "Audi", "Volkswagen", "Tesla", "Porsche",
      "Rolls-Royce", "Lamborghini", "Ferrari", "Range Rover", "Chery", "Haval"
    ];

    /* ========================================================================
       5. INITIALIZATION ON DOM LOAD
       ======================================================================== */
    document.addEventListener('DOMContentLoaded', () => {
      applyTheme(currentTheme);
      setLanguage(currentLang);
      populateBrandDropdowns();
      renderBrandsDirectory();
      renderCategoriesDirectory();
      updateFavoritesBadges();
      updateAuthUI();
      document.getElementById('tgApiEndpointInput').value = telegramApiEndpoint;
      refreshAllCarGrids();

      // Sticky navbar scroll shadow effect
      window.addEventListener('scroll', () => {
        const nav = document.getElementById('mainNavbar');
        if (window.scrollY > 25) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      });
    });

    /* ========================================================================
       6. NAVIGATION & SPA ROUTING
       ======================================================================== */
    function navigateTo(viewName) {
      document.querySelectorAll('.spa-view').forEach(v => v.classList.remove('active'));
      const target = document.getElementById(`view-${viewName}`);
      if (target) target.classList.add('active');

      document.querySelectorAll('.nav-link-custom').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-nav') === viewName);
      });

      // Collapse mobile navbar if open
      const navCollapse = document.getElementById('navbarMainContent');
      if (navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(navCollapse)?.hide();
      }

      if (viewName === 'cars') renderCatalogCars();
      if (viewName === 'favorites') renderFavoritesView();
      if (viewName === 'cabinet') renderUserCabinet();

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function navigateToSection(sectionId) {
      navigateTo('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }

    /* ========================================================================
       7. DARK / LIGHT THEME ENGINE
       ======================================================================== */
    function toggleTheme() {
      currentTheme = currentTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('avtoelon_theme', currentTheme);
      applyTheme(currentTheme);
    }

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-bs-theme', theme);
      const iconClass = theme === 'dark' ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill';
      const desktopIcon = document.getElementById('themeIconDesktop');
      const mobileIcon = document.getElementById('themeIconMobile');
      if (desktopIcon) desktopIcon.className = `bi ${iconClass}`;
      if (mobileIcon) mobileIcon.className = `bi ${iconClass}`;
    }

    /* ========================================================================
       8. MULTI-LANGUAGE TRANSLATION ENGINE (UZ / RU / ENG)
       ======================================================================== */
    function setLanguage(lang) {
      currentLang = lang;
      localStorage.setItem('avtoelon_lang', lang);
      document.getElementById('currentLangLabel').textContent = lang.toUpperCase();

      const dict = TRANSLATIONS[lang] || TRANSLATIONS.uz;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });

      updateAuthUI();
      refreshAllCarGrids();
    }

    function t(key) {
      return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.uz[key] || key;
    }

    /* ========================================================================
       9. DROPDOWNS, BRANDS & CATEGORIES RENDERERS
       ======================================================================== */
    function populateBrandDropdowns() {
      const selects = ['filterBrand', 'catFilterBrand', 'newCarBrand'];
      selects.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const firstOpt = id === 'newCarBrand' ? '' : `<option value="">${t('opt_all')}</option>`;
        el.innerHTML = firstOpt + ALL_BRANDS.map(b => `<option value="${b}">${b}</option>`).join('');
      });
    }

    function populateModelDropdown(brandSelectId, modelSelectId) {
      const brand = document.getElementById(brandSelectId).value;
      const modelSelect = document.getElementById(modelSelectId);
      const models = [...new Set(carsData.filter(c => !brand || c.brand === brand).map(c => c.model))];
      modelSelect.innerHTML = `<option value="">${t('opt_all')}</option>` +
        models.map(m => `<option value="${m}">${m}</option>`).join('');
    }

    function renderBrandsDirectory() {
      const container = document.getElementById('brandsGridContainer');
      container.innerHTML = ALL_BRANDS.map(brand => {
        const count = carsData.filter(c => c.brand === brand).length;
        return `
          <div class="col-4 col-sm-3 col-md-2">
            <div class="brand-pill-card" onclick="filterByBrandAndGo('${brand}')">
              <div class="fw-bold small text-truncate">${brand}</div>
              <div class="text-muted-dynamic" style="font-size:0.75rem;">${count} ta e'lon</div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderCategoriesDirectory() {
      const categories = [
        { name: "Sedan", icon: "bi-car-front", desc: "Qulay shahar va trassa avtomobillari" },
        { name: "Krossover", icon: "bi-truck-front", desc: "Oilaviy va zamonaviy krossoverlar" },
        { name: "Yo'ltanlamas", icon: "bi-compass", desc: "Kuchli 4x4 va premium SUVlar" },
        { name: "Kupe", icon: "bi-speedometer2", desc: "Yuqori tezlik va sport dizayn" }
      ];
      const container = document.getElementById('categoriesGridContainer');
      container.innerHTML = categories.map(cat => `
        <div class="col-6 col-md-3">
          <div class="category-box h-100" onclick="filterByCategoryAndGo('${cat.name}')">
            <div class="fs-1 mb-2"><i class="bi ${cat.icon}"></i></div>
            <h5 class="fw-bold mb-1">${cat.name}</h5>
            <p class="small text-muted-dynamic mb-0">${cat.desc}</p>
          </div>
        </div>
      `).join('');
    }

    /* ========================================================================
       10. CAR CARD COMPONENT & INTERACTIVE CAROUSEL
       ======================================================================== */
    function formatPrice(num) {
      return Number(num).toLocaleString('ru-RU') + ' ' + t('currency');
    }

    function handleImageFallback(imgEl, labelText = 'AVTOELON') {
      imgEl.onerror = null;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="bold" font-size="32">${labelText}</text>
        <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="18">AVTOELON.UZ</text>
      </svg>`;
      imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function createCarCardHTML(car, colClass = 'col-12 col-sm-6 col-lg-3') {
      if (cardSlideIndices[car.id] === undefined) cardSlideIndices[car.id] = 0;
      const activeIdx = cardSlideIndices[car.id];
      const isFav = favoriteIds.includes(car.id);
      const imgs = car.images && car.images.length ? car.images : CAR_IMAGES.sedanLuxury;

      return `
        <div class="${colClass}">
          <article class="car-card">
            <!-- Image Carousel Header -->
            <div class="car-img-wrapper" onclick="openCarLightbox(${car.id})">
              <img id="car-img-${car.id}" src="${imgs[activeIdx]}" alt="${car.brand} ${car.model}" loading="lazy"
                   onerror="handleImageFallback(this, '${car.brand} ${car.model}')">

              <!-- Badges -->
              <div class="card-badges-top">
                ${car.isNew ? `<span class="badge-new">NEW</span>` : ''}
                ${car.isPremium ? `<span class="badge-premium">PREMIUM</span>` : ''}
                ${car.negotiable ? `<span class="badge-negotiable">${t('badge_negotiable')}</span>` : ''}
              </div>

              <!-- Favorite Heart Button -->
              <button type="button" class="btn-fav-heart ${isFav ? 'active' : ''}" 
                      onclick="event.stopPropagation(); toggleFavorite(${car.id})" title="Sevimlilarga qo'shish">
                <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
              </button>

              <!-- Left / Right Carousel Controls -->
              ${imgs.length > 1 ? `
                <button type="button" class="carousel-nav-btn carousel-nav-prev" onclick="event.stopPropagation(); slideCardImage(${car.id}, -1)">
                  <i class="bi bi-chevron-left"></i>
                </button>
                <button type="button" class="carousel-nav-btn carousel-nav-next" onclick="event.stopPropagation(); slideCardImage(${car.id}, 1)">
                  <i class="bi bi-chevron-right"></i>
                </button>
                <div class="img-dots-indicator" id="car-dots-${car.id}">
                  ${imgs.map((_, i) => `<span class="img-dot ${i === activeIdx ? 'active' : ''}"></span>`).join('')}
                </div>
              ` : ''}
            </div>

            <!-- Card Body -->
            <div class="car-card-body">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                <h6 class="fw-bold mb-0 text-truncate" title="${car.brand} ${car.model}">${car.brand} ${car.model}</h6>
                <span class="badge bg-secondary bg-opacity-10 text-body fw-semibold">${car.year}</span>
              </div>

              <div class="car-price-tag">${formatPrice(car.price)}</div>

              <div class="car-specs-grid">
                <div class="car-spec-item"><i class="bi bi-speedometer2"></i><span>${Number(car.mileage).toLocaleString()} km</span></div>
                <div class="car-spec-item"><i class="bi bi-fuel-pump"></i><span>${car.fuel}</span></div>
                <div class="car-spec-item"><i class="bi bi-gear-wide-connected"></i><span>${car.transmission}</span></div>
                <div class="car-spec-item"><i class="bi bi-cpu"></i><span>${car.engine}</span></div>
              </div>

              <div class="d-flex justify-content-between align-items-center small text-muted-dynamic mb-3 mt-auto">
                <span><i class="bi bi-geo-alt-fill text-primary me-1"></i>${car.region}</span>
                <span>${car.date}</span>
              </div>

              <div class="d-flex gap-2">
                <button class="btn btn-primary-gradient w-100 py-2" onclick="openCarDetails(${car.id})">
                  ${t('btn_details')}
                </button>
                <a href="tel:${car.phone.replace(/\s+/g, '')}" class="btn btn-outline-success rounded-3 px-3 d-flex align-items-center" title="${car.phone}">
                  <i class="bi bi-telephone-fill"></i>
                </a>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    function slideCardImage(carId, step) {
      const car = carsData.find(c => c.id === carId);
      if (!car || !car.images) return;
      const total = car.images.length;
      cardSlideIndices[carId] = ((cardSlideIndices[carId] || 0) + step + total) % total;
      const newIdx = cardSlideIndices[carId];

      const imgEl = document.getElementById(`car-img-${carId}`);
      if (imgEl) imgEl.src = car.images[newIdx];

      const dotsContainer = document.getElementById(`car-dots-${carId}`);
      if (dotsContainer) {
        dotsContainer.querySelectorAll('.img-dot').forEach((dot, idx) => {
          dot.classList.toggle('active', idx === newIdx);
        });
      }
    }

    /* ========================================================================
       11. RENDERING SECTIONS & FILTERING LOGIC
       ======================================================================== */
    function refreshAllCarGrids() {
      // Latest 8 cars
      const latestGrid = document.getElementById('latestCarsGrid');
      if (latestGrid) {
        latestGrid.innerHTML = carsData.slice(0, 8).map(c => createCarCardHTML(c)).join('');
      }

      // Premium 4 cars
      const premiumGrid = document.getElementById('premiumCarsGrid');
      if (premiumGrid) {
        const premiums = carsData.filter(c => c.isPremium).slice(0, 4);
        premiumGrid.innerHTML = premiums.map(c => createCarCardHTML(c)).join('');
      }

      renderCuratedCars();
      renderCatalogCars();
      renderBrandsDirectory();
    }

    function switchCuratedTab(tab, btnEl) {
      currentCuratedTab = tab;
      document.querySelectorAll('#curatedTabs .nav-link').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
      renderCuratedCars();
    }

    function renderCuratedCars() {
      const grid = document.getElementById('curatedCarsGrid');
      if (!grid) return;
      let list = [];
      if (currentCuratedTab === 'popular') {
        list = [...carsData].sort((a, b) => b.views - a.views).slice(0, 4);
      } else if (currentCuratedTab === 'recommended') {
        list = carsData.filter(c => c.recommended).slice(0, 4);
      } else {
        list = carsData.filter(c => c.discount).slice(0, 4);
      }
      grid.innerHTML = list.map(c => createCarCardHTML(c)).join('');
    }

    function applyFiltersAndGo(e) {
      if (e) e.preventDefault();
      // Sync home filter values to catalog quick filters
      document.getElementById('catFilterBrand').value = document.getElementById('filterBrand').value;
      document.getElementById('catFilterBody').value = document.getElementById('filterBody').value;
      document.getElementById('catFilterFuel').value = document.getElementById('filterFuel').value;
      document.getElementById('catFilterRegion').value = document.getElementById('filterRegion').value;
      navigateTo('cars');
    }

    function syncAndFilterCatalog() {
      document.getElementById('filterBrand').value = document.getElementById('catFilterBrand').value;
      document.getElementById('filterBody').value = document.getElementById('catFilterBody').value;
      document.getElementById('filterFuel').value = document.getElementById('catFilterFuel').value;
      document.getElementById('filterRegion').value = document.getElementById('catFilterRegion').value;
      renderCatalogCars();
    }

    function renderCatalogCars() {
      const brand = document.getElementById('filterBrand').value;
      const model = document.getElementById('filterModel').value;
      const minYear = Number(document.getElementById('filterYear').value) || 0;
      const minPrice = Number(document.getElementById('filterMinPrice').value) || 0;
      const maxPrice = Number(document.getElementById('filterMaxPrice').value) || Infinity;
      const body = document.getElementById('filterBody').value;
      const fuel = document.getElementById('filterFuel').value;
      const transmission = document.getElementById('filterTransmission').value;
      const engine = document.getElementById('filterEngine').value;
      const maxMileage = document.getElementById('filterMaxMileage').value !== '' ? Number(document.getElementById('filterMaxMileage').value) : Infinity;
      const region = document.getElementById('filterRegion').value;
      const condition = document.getElementById('filterCondition').value;
      const keyword = (document.getElementById('catSearchKeyword')?.value || '').trim().toLowerCase();

      let filtered = carsData.filter(car => {
        if (brand && car.brand !== brand) return false;
        if (model && car.model !== model) return false;
        if (minYear && car.year < minYear) return false;
        if (car.price < minPrice || car.price > maxPrice) return false;
        if (body && car.body !== body) return false;
        if (fuel && car.fuel !== fuel) return false;
        if (transmission && car.transmission !== transmission) return false;
        if (engine && !car.engine.toLowerCase().includes(engine.toLowerCase())) return false;
        if (car.mileage > maxMileage) return false;
        if (region && car.region !== region) return false;
        if (condition && car.condition !== condition) return false;
        if (keyword && !(`${car.brand} ${car.model} ${car.description}`.toLowerCase().includes(keyword))) return false;
        return true;
      });

      // Sorting
      const sortBy = document.getElementById('catalogSortSelect')?.value || 'newest';
      if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      if (sortBy === 'year-desc') filtered.sort((a, b) => b.year - a.year);

      document.getElementById('catalogTotalBadge').textContent = filtered.length;
      const grid = document.getElementById('catalogCarsGrid');

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5">
            <i class="bi bi-search fs-1 text-muted-dynamic"></i>
            <h4 class="fw-bold mt-3">Mos avtomobillar topilmadi</h4>
            <p class="text-muted-dynamic">Filtr parametrlarini o'zgartirib qayta urinib ko'ring.</p>
            <button class="btn btn-primary-gradient px-4" onclick="resetAllFilters()">Filtrlarni tozalash</button>
          </div>
        `;
      } else {
        grid.innerHTML = filtered.map(c => createCarCardHTML(c, 'col-12 col-sm-6 col-lg-3')).join('');
      }
    }

    function resetAllFilters() {
      document.getElementById('homeSearchForm').reset();
      if (document.getElementById('catFilterBrand')) document.getElementById('catFilterBrand').value = '';
      if (document.getElementById('catFilterBody')) document.getElementById('catFilterBody').value = '';
      if (document.getElementById('catFilterFuel')) document.getElementById('catFilterFuel').value = '';
      if (document.getElementById('catFilterRegion')) document.getElementById('catFilterRegion').value = '';
      if (document.getElementById('catSearchKeyword')) document.getElementById('catSearchKeyword').value = '';
      populateModelDropdown('filterBrand', 'filterModel');
      renderCatalogCars();
      showToast("Barcha filtrlar tozalandi", "info");
    }

    function filterByBrandAndGo(brand) {
      resetAllFilters();
      document.getElementById('filterBrand').value = brand;
      document.getElementById('catFilterBrand').value = brand;
      navigateTo('cars');
    }

    function filterByCategoryAndGo(bodyType) {
      resetAllFilters();
      document.getElementById('filterBody').value = bodyType;
      document.getElementById('catFilterBody').value = bodyType;
      navigateTo('cars');
    }

    function filterByFuelAndGo(fuelType) {
      resetAllFilters();
      document.getElementById('filterFuel').value = fuelType;
      document.getElementById('catFilterFuel').value = fuelType;
      navigateTo('cars');
    }

    function filterByTagAndGo(tag) {
      resetAllFilters();
      navigateTo('cars');
    }

    /* ========================================================================
       12. CAR DETAILS PAGE & LIGHTBOX GALLERY
       ======================================================================== */
    function openCarDetails(carId) {
      const car = carsData.find(c => c.id === carId);
      if (!car) return;

      car.views = (car.views || 0) + 1;
      const isFav = favoriteIds.includes(car.id);
      const imgs = car.images && car.images.length ? car.images : CAR_IMAGES.sedanLuxury;

      const html = `
        <div class="row g-4">
          <!-- Left Gallery Column -->
          <div class="col-lg-7">
            <div class="surface-card p-3">
              <div class="position-relative mb-3">
                <img id="detailMainPhoto" src="${imgs[0]}" alt="${car.brand} ${car.model}" 
                     class="w-100 rounded-4" style="aspect-ratio:16/10; object-fit:cover; cursor:pointer;"
                     onclick="openCarLightbox(${car.id})"
                     onerror="handleImageFallback(this, '${car.brand} ${car.model}')">
                <button class="btn btn-dark btn-sm position-absolute bottom-0 end-0 m-3 rounded-3 opacity-75" onclick="openCarLightbox(${car.id})">
                  <i class="bi bi-arrows-fullscreen me-1"></i>Kattalashtirish
                </button>
              </div>
              <div class="d-flex flex-wrap gap-2">
                ${imgs.map((src, idx) => `
                  <img src="${src}" class="detail-thumb ${idx === 0 ? 'active' : ''}" 
                       onclick="document.getElementById('detailMainPhoto').src='${src}'; document.querySelectorAll('.detail-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');"
                       onerror="handleImageFallback(this, 'RASM')">
                `).join('')}
              </div>
            </div>

            <!-- Description Card -->
            <div class="surface-card p-4 mt-4">
              <h5 class="fw-bold mb-3">Avtomobil haqida batafsil tavsif</h5>
              <p class="mb-0" style="line-height: 1.7;">${car.description}</p>
            </div>
          </div>

          <!-- Right Info & Seller Column -->
          <div class="col-lg-5">
            <div class="surface-card p-4">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <div>
                  <span class="badge bg-primary bg-opacity-10 text-primary mb-1">${car.condition}</span>
                  <h2 class="fw-bold mb-0">${car.brand} ${car.model}</h2>
                </div>
                <button class="icon-action-btn ${isFav ? 'text-danger border-danger' : ''}" onclick="toggleFavorite(${car.id}); openCarDetails(${car.id});">
                  <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'} fs-5"></i>
                </button>
              </div>

              <div class="fs-2 fw-extrabold text-primary my-3">${formatPrice(car.price)}</div>
              ${car.negotiable ? `<span class="badge bg-warning text-dark mb-3"><i class="bi bi-check-circle me-1"></i>Narxi kelishiladi</span>` : ''}

              <!-- Technical Specs Table -->
              <div class="border rounded-4 p-3 mb-4" style="background: var(--bg-surface-alt);">
                <div class="d-flex justify-content-between py-2 border-bottom">
                  <span class="text-muted-dynamic">Ishlab chiqarilgan yili:</span>
                  <span class="fw-bold">${car.year}</span>
                </div>
                <div class="d-flex justify-content-between py-2 border-bottom">
                  <span class="text-muted-dynamic">Yurgan masofasi:</span>
                  <span class="fw-bold">${Number(car.mileage).toLocaleString()} km</span>
                </div>
                <div class="d-flex justify-content-between py-2 border-bottom">
                  <span class="text-muted-dynamic">Kuzov turi:</span>
                  <span class="fw-bold">${car.body}</span>
                </div>
                <div class="d-flex justify-content-between py-2 border-bottom">
                  <span class="text-muted-dynamic">Yoqilg'i turi:</span>
                  <span class="fw-bold">${car.fuel}</span>
                </div>
                <div class="d-flex justify-content-between py-2 border-bottom">
                  <span class="text-muted-dynamic">Uzatma qutisi:</span>
                  <span class="fw-bold">${car.transmission}</span>
                </div>
                <div class="d-flex justify-content-between py-2 border-bottom">
                  <span class="text-muted-dynamic">Dvigatel hajmi:</span>
                  <span class="fw-bold">${car.engine}</span>
                </div>
                <div class="d-flex justify-content-between pt-2">
                  <span class="text-muted-dynamic">Hudud:</span>
                  <span class="fw-bold">${car.region}</span>
                </div>
              </div>

              <!-- Seller Box -->
              <div class="border rounded-4 p-3 mb-3">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <div class="brand-logo-icon"><i class="bi bi-person-fill"></i></div>
                  <div>
                    <div class="fw-bold">${car.seller}</div>
                    <div class="small text-muted-dynamic">Joylashtirildi: ${car.date} • <i class="bi bi-eye"></i> ${car.views}</div>
                  </div>
                </div>
                <div class="d-grid gap-2">
                  <a href="tel:${car.phone.replace(/\s+/g, '')}" class="btn btn-success btn-lg fw-bold rounded-3">
                    <i class="bi bi-telephone-fill me-2"></i>${car.phone}
                  </a>
                  <button class="btn btn-info text-white btn-lg fw-bold rounded-3" onclick="contactSellerViaTelegram(${car.id})">
                    <i class="bi bi-telegram me-2"></i>Telegram orqali bog'lanish
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('carDetailsContent').innerHTML = html;
      navigateTo('car-details');
    }

    function openCarLightbox(carId) {
      const car = carsData.find(c => c.id === carId);
      if (!car) return;
      currentLightboxImages = car.images;
      currentLightboxIndex = cardSlideIndices[carId] || 0;
      document.getElementById('lightboxTitle').textContent = `${car.brand} ${car.model} (${car.year})`;
      updateLightboxDisplay();
      new bootstrap.Modal(document.getElementById('lightboxModal')).show();
    }

    function changeLightboxSlide(step) {
      const len = currentLightboxImages.length;
      currentLightboxIndex = (currentLightboxIndex + step + len) % len;
      updateLightboxDisplay();
    }

    function updateLightboxDisplay() {
      document.getElementById('lightboxMainImg').src = currentLightboxImages[currentLightboxIndex];
      document.getElementById('lightboxThumbs').innerHTML = currentLightboxImages.map((src, i) => `
        <img src="${src}" class="detail-thumb ${i === currentLightboxIndex ? 'active' : ''}" 
             onclick="currentLightboxIndex=${i}; updateLightboxDisplay();">
      `).join('');
    }

    /* ========================================================================
       13. FAVORITES ENGINE (LOCALSTORAGE)
       ======================================================================== */
    function toggleFavorite(carId) {
      const index = favoriteIds.indexOf(carId);
      if (index === -1) {
        favoriteIds.push(carId);
        showToast("Avtomobil sevimlilarga qo'shildi ❤️", "success");
      } else {
        favoriteIds.splice(index, 1);
        showToast("Sevimlilardan olib tashlandi", "info");
      }
      localStorage.setItem('avtoelon_favorites', JSON.stringify(favoriteIds));
      updateFavoritesBadges();
      refreshAllCarGrids();
      if (document.getElementById('view-favorites').classList.contains('active')) {
        renderFavoritesView();
      }
    }

    function updateFavoritesBadges() {
      const count = favoriteIds.length;
      document.getElementById('favCountDesktop').textContent = count;
      document.getElementById('favCountMobile').textContent = count;
    }

    function renderFavoritesView() {
      const grid = document.getElementById('favoritesCarsGrid');
      const favCars = carsData.filter(c => favoriteIds.includes(c.id));
      if (favCars.length === 0) {
        grid.innerHTML = `
          <div class="col-12 text-center py-5 surface-card">
            <i class="bi bi-heartbreak fs-1 text-danger"></i>
            <h4 class="fw-bold mt-3">Sevimlilar ro'yxati bo'sh</h4>
            <p class="text-muted-dynamic">Yoqtirgan avtomobillaringizdagi yurakcha belgisini bosing.</p>
            <button class="btn btn-primary-gradient px-4" onclick="navigateTo('cars')">Avtomobillarni ko'rish</button>
          </div>
        `;
      } else {
        grid.innerHTML = favCars.map(c => createCarCardHTML(c)).join('');
      }
    }

    /* ========================================================================
       14. ADD NEW CAR LISTING & FILE PREVIEW
       ======================================================================== */
    function previewUploadedImages(event) {
      const files = Array.from(event.target.files).slice(0, 4);
      const container = document.getElementById('uploadedImagesPreview');
      container.innerHTML = '';
      uploadedBase64Previews = [];

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          uploadedBase64Previews.push(e.target.result);
          const img = document.createElement('img');
          img.src = e.target.result;
          img.style.cssText = 'width:110px;height:75px;object-fit:cover;border-radius:10px;border:2px solid var(--brand-primary);';
          container.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    }

    function getDefaultImagesForBody(body) {
      if (body === 'Sedan') return CAR_IMAGES.sedanLuxury;
      if (body === "Yo'ltanlamas") return CAR_IMAGES.suvOffroad;
      if (body === 'Kupe') return CAR_IMAGES.supercar;
      return CAR_IMAGES.crossoverModern;
    }

    async function submitNewCarListing(e) {
      e.preventDefault();
      const brand = document.getElementById('newCarBrand').value;
      const model = document.getElementById('newCarModel').value.trim();
      const year = Number(document.getElementById('newCarYear').value);
      const price = Number(document.getElementById('newCarPrice').value);
      const mileage = Number(document.getElementById('newCarMileage').value);
      const body = document.getElementById('newCarBody').value;
      const fuel = document.getElementById('newCarFuel').value;
      const transmission = document.getElementById('newCarTransmission').value;
      const engine = document.getElementById('newCarEngine').value.trim();
      const region = document.getElementById('newCarRegion').value;
      const seller = document.getElementById('newCarSeller').value.trim();
      const phone = document.getElementById('newCarPhone').value.trim();
      const negotiable = document.getElementById('newCarNegotiable').checked;
      const description = document.getElementById('newCarDesc').value.trim();

      const images = uploadedBase64Previews.length > 0 ? [...uploadedBase64Previews] : getDefaultImagesForBody(body);

      const newCar = {
        id: Date.now(),
        brand,
        model,
        year,
        price,
        mileage,
        fuel,
        transmission,
        engine,
        body,
        region,
        condition: mileage === 0 ? "Yangi" : "Ishlatilgan",
        seller,
        phone,
        date: "Hozirgina",
        isNew: true,
        negotiable,
        isPremium: price >= 800000000,
        views: 1,
        recommended: true,
        discount: false,
        description,
        images,
        ownerEmail: currentUser ? currentUser.email : null
      };

      // Prepend to top of list and save
      carsData.unshift(newCar);
      localStorage.setItem('avtoelon_cars', JSON.stringify(carsData));

      // Format Telegram Channel Message per specification
      const tgMessage = `🚗 <b>YANGI AVTOMOBIL E'LONI</b>\n` +
        `🚘 <b>Avtomobil:</b> ${brand} ${model}\n` +
        `📅 <b>Yili:</b> ${year}\n` +
        `💰 <b>Narxi:</b> ${Number(price).toLocaleString('ru-RU')} so'm\n` +
        `📍 <b>Hudud:</b> ${region}\n` +
        `⛽ <b>Yoqilg'i:</b> ${fuel}\n` +
        `⚙️ <b>Uzatma:</b> ${transmission}\n` +
        `📏 <b>Yurgan masofasi:</b> ${Number(mileage).toLocaleString()} km\n` +
        `👤 <b>Sotuvchi:</b> ${seller}\n` +
        `📞 <b>Telefon:</b> ${phone}\n` +
        `📝 <b>Tavsif:</b> ${description}\n` +
        `🖼 <b>Rasmlar:</b> ${images.length} ta rasm biriktirilgan`;

      await sendTelegramNotification('NEW_CAR_AD', tgMessage, newCar);

      document.getElementById('addCarForm').reset();
      document.getElementById('uploadedImagesPreview').innerHTML = '';
      uploadedBase64Previews = [];
      refreshAllCarGrids();
      navigateTo('home');
    }

    /* ========================================================================
       15. AUTHENTICATION (LOGIN / REGISTER / USER CABINET)
       ======================================================================== */
    function handleAuthNavClick() {
      if (currentUser) {
        navigateTo('cabinet');
      } else {
        new bootstrap.Modal(document.getElementById('authModal')).show();
      }
    }

    function switchAuthTab(tab) {
      const isLogin = tab === 'login';
      document.getElementById('tabLoginBtn').classList.toggle('active', isLogin);
      document.getElementById('tabRegisterBtn').classList.toggle('active', !isLogin);
      document.getElementById('loginForm').classList.toggle('d-none', !isLogin);
      document.getElementById('registerForm').classList.toggle('d-none', isLogin);
    }

    function togglePasswordVisibility(inputId, btn) {
      const input = document.getElementById(inputId);
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      btn.innerHTML = `<i class="bi ${isPass ? 'bi-eye-slash' : 'bi-eye'}"></i>`;
    }

    function handleLoginSubmit(e) {
      e.preventDefault();
      const identifier = document.getElementById('loginIdentifier').value.trim();
      const savedUsers = JSON.parse(localStorage.getItem('avtoelon_users_db')) || [];
      const found = savedUsers.find(u => u.email === identifier || u.phone === identifier);

      currentUser = found || {
        firstName: "Foydalanuvchi",
        lastName: "AVTOELON",
        phone: identifier.includes('@') ? "+998 90 123 45 67" : identifier,
        email: identifier.includes('@') ? identifier : "user@avtoelon.uz"
      };

      localStorage.setItem('avtoelon_user', JSON.stringify(currentUser));
      updateAuthUI();
      bootstrap.Modal.getInstance(document.getElementById('authModal'))?.hide();
      showToast(`Xush kelibsiz, ${currentUser.firstName}!`, "success");
      navigateTo('cabinet');
    }

    async function handleRegisterSubmit(e) {
      e.preventDefault();
      const firstName = document.getElementById('regFirstName').value.trim();
      const lastName = document.getElementById('regLastName').value.trim();
      const phone = document.getElementById('regPhone').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const pass = document.getElementById('regPassword').value;
      const confirmPass = document.getElementById('regConfirmPassword').value;

      if (pass !== confirmPass) {
        showToast("Parollar bir-biriga mos kelmadi!", "danger");
        return;
      }

      const newUser = { firstName, lastName, phone, email };
      const db = JSON.parse(localStorage.getItem('avtoelon_users_db')) || [];
      db.push(newUser);
      localStorage.setItem('avtoelon_users_db', JSON.stringify(db));

      currentUser = newUser;
      localStorage.setItem('avtoelon_user', JSON.stringify(currentUser));
      updateAuthUI();
      bootstrap.Modal.getInstance(document.getElementById('authModal'))?.hide();

      const tgMsg = `👤 <b>YANGI FOYDALANUVCHI RO'YXATDAN O'TDI</b>\n` +
        `Ism: ${firstName} ${lastName}\n` +
        `Telefon: ${phone}\n` +
        `Email: ${email}`;
      await sendTelegramNotification('NEW_USER_REGISTERED', tgMsg, newUser);

      showToast("Muvaffaqiyatli ro'yxatdan o'tdingiz!", "success");
      navigateTo('cabinet');
    }

    function updateAuthUI() {
      const btn = document.getElementById('authNavBtn');
      if (!btn) return;
      if (currentUser) {
        btn.innerHTML = `<i class="bi bi-person-check-fill me-1"></i> ${currentUser.firstName}`;
      } else {
        btn.innerHTML = `<i class="bi bi-person-circle me-1"></i> ${t('nav_login')}`;
      }
    }

    function renderUserCabinet() {
      if (!currentUser) {
        navigateTo('home');
        return;
      }
      document.getElementById('cabinetUserName').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
      document.getElementById('cabinetUserContact').textContent = `${currentUser.email} • ${currentUser.phone}`;

      const myCars = carsData.filter(c => c.ownerEmail === currentUser.email || c.seller.includes(currentUser.firstName));
      const grid = document.getElementById('userPostedCarsGrid');
      grid.innerHTML = myCars.length
        ? myCars.map(c => createCarCardHTML(c)).join('')
        : `<div class="col-12 surface-card p-4 text-center text-muted-dynamic">Siz hali e'lon joylashtirmagansiz.</div>`;
    }

    function logoutUser() {
      currentUser = null;
      localStorage.removeItem('avtoelon_user');
      updateAuthUI();
      navigateTo('home');
      showToast("Tizimdan chiqdingiz", "info");
    }

    /* ========================================================================
       16. SECURE TELEGRAM BOT API SERVICE (FRONTEND -> BACKEND ENDPOINT)
       ======================================================================== */
    function saveTelegramEndpoint() {
      const val = document.getElementById('tgApiEndpointInput').value.trim();
      if (!val) return;
      telegramApiEndpoint = val;
      localStorage.setItem('avtoelon_tg_endpoint', val);
      showToast("Telegram Backend API manzili saqlandi", "success");
    }

    async function sendTelegramNotification(eventType, formattedMessage, dataObj = {}) {
      // Log formatted payload in UI log box for transparency
      const logBox = document.getElementById('lastTelegramLogBox');
      if (logBox) {
        logBox.textContent = `[${new Date().toLocaleTimeString()}] EVENT: ${eventType}\nENDPOINT: ${telegramApiEndpoint}\nCHANNEL: https://t.me/+TPgQNG5Gc342NDAy\n\n${formattedMessage.replace(/<[^>]*>/g, '')}`;
      }

      try {
        const response = await fetch(telegramApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            eventType,
            channelInvite: 'https://t.me/+TPgQNG5Gc342NDAy',
            formattedMessage,
            data: dataObj
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        showToast("E'lon va xabar Telegram kanalga muvaffaqiyatli yuborildi!", "success");
      } catch (err) {
        // Clear, user-friendly explanation when backend server is not running locally
        showToast(
          "Ma'lumot saqlandi! Telegram kanalga avtomatik yuborish uchun Backend API endpointni (" + telegramApiEndpoint + ") ulang.",
          "warning"
        );
      }
    }

    async function contactSellerViaTelegram(carId) {
      const car = carsData.find(c => c.id === carId);
      if (!car) return;

      const inquiryMsg = `📩 <b>SOTUVCHIGA YANGI MUROJAAT</b>\n` +
        `🚘 Avtomobil: ${car.brand} ${car.model} (${car.year})\n` +
        `💰 Narxi: ${formatPrice(car.price)}\n` +
        `👤 Sotuvchi: ${car.seller} (${car.phone})\n` +
        `👥 Xaridor: ${currentUser ? currentUser.firstName + ' (' + currentUser.phone + ')' : 'Sayt mehmoni'}`;

      await sendTelegramNotification('SELLER_INQUIRY', inquiryMsg, { carId: car.id });
      window.open('https://t.me/+TPgQNG5Gc342NDAy', '_blank');
    }

    async function submitContactForm(e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      const contactMsg = `📨 <b>ALOQA FORMASIDAN YANGI XABAR</b>\n` +
        `👤 Ism: ${name}\n` +
        `📞 Telefon: ${phone}\n` +
        `💬 Xabar: ${message}`;

      await sendTelegramNotification('CONTACT_FORM', contactMsg, { name, phone, message });
      document.getElementById('contactForm').reset();
    }

    /* ========================================================================
       17. NON-BLOCKING TOAST NOTIFICATION HELPER
       ======================================================================== */
    function showToast(message, type = 'primary') {
      const container = document.getElementById('toastContainer');
      const id = 'toast-' + Date.now();
      const bgMap = {
        success: 'bg-success text-white',
        danger: 'bg-danger text-white',
        warning: 'bg-warning text-dark',
        info: 'bg-primary text-white',
        primary: 'bg-primary text-white'
      };

      const toastHTML = `
        <div id="${id}" class="toast align-items-center ${bgMap[type] || bgMap.primary} border-0 rounded-4 shadow-lg mb-2" role="alert">
          <div class="d-flex">
            <div class="toast-body fw-semibold small">${message}</div>
            <button type="button" class="btn-close ${type === 'warning' ? '' : 'btn-close-white'} me-2 m-auto" data-bs-dismiss="toast"></button>
          </div>
        </div>
      `;
      container.insertAdjacentHTML('beforeend', toastHTML);
      const toastEl = document.getElementById(id);
      const bsToast = new bootstrap.Toast(toastEl, { delay: 4500 });
      bsToast.show();
      toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    }
