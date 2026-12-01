/* BIO-LAB AI — hayvonlar bazasi. Raqamlar taxminiy o‘rtacha qiymatlar. */
window.ANIMALS = [
  {
    id: "sigir", name: "Sigir", img: "img/sigir.jpg", big: "img/sigir_big.jpg", group: "qishloq",
    tag: "Sut beradi, go‘sht uchun ham boqiladi.",
    stat: { icon: "🥛", label: "Sut mahsuldorligi", value: "18–25 litr/kun" },
    size: "Katta (yirik)", weight: "500–700 kg", milk: "Kuniga 10–30 litr", eats: "O‘t va pichan",
    life: "15–20 yil", benefit: "Sut, go‘sht",
    intro: "Sigirlar uchun to‘g‘ri va muvozanatli ovqatlanish yuqori sut mahsuldorligi va sog‘lom hayot garovidir.",
    nutrients: ["Yashil o‘t (beda, maysalar)", "Silos va senaj", "Don (bug‘doy, arpa, makkajo‘xori)", "Mineral qo‘shimchalar", "Toza suv"],
    ration: [
      { icon: "🌿", img: "img/f_green.jpg", n: "Yashil o‘t", a: "20–30 kg" },
      { icon: "🌾", img: "img/f_hay.jpg", n: "Seno", a: "5–8 kg" },
      { icon: "🌽", img: "img/f_grain.jpg", n: "Don", a: "3–6 kg" },
      { icon: "🧂", img: "img/f_salt.jpg", n: "Mineral tuz", a: "50–100 g" }
    ],
    tips: ["O‘tni toza va sifatli tanlang.", "Suvni doim oldida qo‘ying.", "Mineral qo‘shimchalarni unutmang.", "Semirishni nazorat qiling."],
    schedule: [
      { t: "Ertalab", h: "6:00 – 9:00", w: "Yashil o‘t + don" },
      { t: "Kunduzi", h: "12:00 – 14:00", w: "Seno" },
      { t: "Kechqurun", h: "18:00 – 20:00", w: "Yashil o‘t + mineral" }
    ],
    dm: [2.5, 3.5], protein: "Sog‘iladigan sigirda ratsionning 14–18% i xom protein (beda, kunjara, soya shroti).",
    gain: "Tez semirish uchun don va silos ulushini oshiring, lekin bir tekis — keskin o‘tish shishib ketish (timpaniya) va kislotali oshqozon xavfini tug‘diradi. Buzoq 1 yoshgacha kuniga ~0,7–1 kg qo‘shadi.",
    habitat: "Quruq, shamollamaydigan, yorug‘ molxona; 1 bosh uchun kamida 6–8 m², har kuni almashtiriladigan to‘shama va sayr maydoni.",
    organs: "Oshqozoni 4 bo‘limli: katta qorin (rumen), to‘rsimon, kitobcha va shirdon. Ovqat kavsh qaytariladi — kuniga 6–8 soat. Rumen mikroblari tolani hazm qiladi, shuning uchun ratsionni birdan o‘zgartirmang.",
    vaccines: [
      { n: "Kuydirgi (Sibir yarasi)", w: "Yiliga 1 marta" },
      { n: "Oyoq-og‘iz (og‘iz-tuyoq) kasalligi", w: "Hudud talabiga qarab, yiliga 1–2 marta" },
      { n: "Brutsellyoz va sil tekshiruvi", w: "Yiliga 1 marta (veterinar)" },
      { n: "Ichki va tashqi parazitlarga qarshi", w: "Yiliga 2 marta" }
    ],
    diseases: [
      { n: "Mastit (yelin yallig‘lanishi)", s: "Yelin qizarishi, qattiq bo‘lishi, sutda ivindi." },
      { n: "Timpaniya (shishib ketish)", s: "Chap biqin shishadi, bezovtalik, nafas qiyinlashadi." },
      { n: "Oqsoqlik (tuyoq kasalliklari)", s: "Oyoqni bosmaydi, tuyoq orasi qizaradi." },
      { n: "Gelmintoz", s: "Ozish, junning xiralashishi, sut kamayishi." }
    ],
    care: ["Yelinni sog‘ishdan oldin va keyin yuving.", "Tuyoqni yilda 1–2 marta tekshirtiring.", "Kasal hayvonni boshqalardan ajrating.", "Dori va antibiotikni faqat veterinar tayinlaganda bering."],
    curve: [60, 80, 105, 135, 165, 195, 225, 255, 285, 315, 340, 365]
  },
  {
    id: "qoy", name: "Qo‘y", img: "img/qoy.jpg", big: "img/qoy_big.jpg", group: "qishloq",
    tag: "Jun beradi, go‘sht uchun boqiladi.",
    stat: { icon: "🧶", label: "Jun miqdori", value: "2–6 kg/yil" },
    size: "O‘rtacha", weight: "60–120 kg", milk: "Kam (asosan go‘sht uchun)", eats: "O‘t, pichan, don",
    life: "12–15 yil", benefit: "Go‘sht, jun",
    intro: "Qo‘y bardoshli va sharoitga moslashuvchan: yaylovda yaxshi o‘sadi, go‘sht va jun beradi.",
    nutrients: ["Yaylov o‘ti va yashil massa", "Pichan va beda", "Arpa, makkajo‘xori doni", "Mineral tuz-lizunets", "Toza suv"],
    ration: [
      { icon: "🌿", n: "Yashil o‘t", a: "4–6 kg" },
      { icon: "🌾", n: "Pichan", a: "1,5–2,5 kg" },
      { icon: "🌽", n: "Don", a: "200–500 g" },
      { icon: "🧂", n: "Mineral tuz", a: "10–15 g" }
    ],
    tips: ["Yaylovga asta-sekin chiqaring.", "Suv doim toza bo‘lsin.", "Qirqim oldidan va keyin ozuqani kuchaytiring.", "Podani oyiga bir marta ko‘zdan kechiring."],
    schedule: [
      { t: "Ertalab", h: "6:00 – 9:00", w: "Yaylovga chiqarish" },
      { t: "Kunduzi", h: "12:00 – 14:00", w: "Suv va dam" },
      { t: "Kechqurun", h: "18:00 – 20:00", w: "Pichan + don" }
    ],
    dm: [2, 4], protein: "Ratsionda 10–14% xom protein; qo‘zilar va qo‘zi ko‘targan sovliqlarga 14–16% gacha.",
    gain: "Boqib semirtirishda don (arpa, makkajo‘xori) ulushini 1–2 haftada asta oshiring. Qo‘zi 6 oyda taxminan 40–47 kg ga yetadi.",
    habitat: "Quruq, shamollamaydigan qo‘ra; 1 bosh uchun 1,5–2 m², yozda soya va yaylov, qishda yopiq joy.",
    organs: "4 bo‘limli oshqozon (rumen, to‘rsimon, kitobcha, shirdon) — sigirga o‘xshash, lekin kichik. Yung o‘sadigan teri bezlari va jun uchun oltingugurt, mis kabi minerallar muhim.",
    vaccines: [
      { n: "Kuydirgi", w: "Yiliga 1 marta" },
      { n: "Enterotoksemiya (klostridioz)", w: "Qo‘zilash oldidan va qo‘zilarga" },
      { n: "Qo‘y chechagi", w: "Hudud talabiga qarab" },
      { n: "Gelmintlarga qarshi davolash", w: "Yiliga 2–3 marta" }
    ],
    diseases: [
      { n: "Enterotoksemiya", s: "To‘satdan holsizlanish, qorin og‘rig‘i, o‘lim tez bo‘lishi mumkin." },
      { n: "Oqsoqlik (tuyoq chirishi)", s: "Tizzalab yuradi, tuyoq orasidan hid keladi." },
      { n: "Qoraqo‘tir (qo‘tir)", s: "Jun to‘kiladi, qichishish, teri qotadi." },
      { n: "Gelmintoz", s: "Ozish, ko‘z shilliq qavati oqarishi." }
    ],
    care: ["Tuyoqlarni yiliga 2 marta tekshiring.", "Qirqishdan keyin vannada tashqi parazitlarga qarshi ishlov bering.", "Yangi qo‘ylarni 2 hafta alohida saqlang.", "Dorini faqat veterinar maslahati bilan ishlating."],
    curve: [12, 20, 28, 35, 41, 47, 52, 57, 61, 65, 68, 70]
  },
  {
    id: "echki", name: "Echki", img: "img/echki.jpg", big: "img/echki.jpg", group: "uy",
    tag: "Sut va go‘sht beradi.",
    stat: { icon: "🥛", label: "Sut mahsuldorligi", value: "2–6 litr/kun" },
    size: "O‘rtacha", weight: "40–80 kg", milk: "Kuniga 2–6 litr", eats: "Buta, o‘t, pichan",
    life: "12–15 yil", benefit: "Sut, go‘sht, tuk",
    intro: "Echki serharakat va tanlamaydi: buta barglari, o‘t va pichan bilan yaxshi sut va go‘sht beradi.",
    nutrients: ["Buta va daraxt shoxlari", "Yashil o‘t va beda", "Sifatli pichan", "Don aralashmasi", "Mineral tuz va toza suv"],
    ration: [
      { icon: "🌿", n: "Yashil o‘t / shox", a: "3–5 kg" },
      { icon: "🌾", n: "Pichan", a: "1,5–2 kg" },
      { icon: "🌽", n: "Don", a: "300–500 g" },
      { icon: "🧂", n: "Mineral tuz", a: "10–15 g" }
    ],
    tips: ["Oziqani yerga to‘kmasdan, yuqori oxurdan bering.", "Sut beruvchi echkiga qo‘shimcha kalsiy bering.", "Suv har kuni yangilansin.", "Nam va loy joyda ushlamang."],
    schedule: [
      { t: "Ertalab", h: "6:00 – 9:00", w: "Sog‘ish + don" },
      { t: "Kunduzi", h: "12:00 – 14:00", w: "Yaylov / shox" },
      { t: "Kechqurun", h: "18:00 – 20:00", w: "Sog‘ish + pichan" }
    ],
    dm: [3, 5], protein: "Ratsionda 12–16% xom protein; sutli echkiga 16% gacha.",
    gain: "Go‘sht uchun boqilgan taylorda don va beda ulushini oshiring. 6 oyda taxminan 35 kg ga yetadi.",
    habitat: "Quruq va baland to‘shamali qo‘ra; 1 bosh uchun 1,5–2 m², sakrash uchun balandroq to‘siq va chiqib yuradigan platformalar.",
    organs: "4 bo‘limli oshqozon (kavsh qaytaruvchi). Echki tanlab yeydi, shuning uchun kam toza oziqani rad etadi — oziq sifati hazmga bevosita ta’sir qiladi.",
    vaccines: [
      { n: "Kuydirgi", w: "Yiliga 1 marta" },
      { n: "Enterotoksemiya", w: "Yiliga 1–2 marta" },
      { n: "Brutsellyoz tekshiruvi", w: "Yiliga 1 marta (veterinar)" },
      { n: "Parazitlarga qarshi", w: "Yiliga 2–3 marta" }
    ],
    diseases: [
      { n: "Mastit", s: "Yelin qattiq, sut o‘zgargan." },
      { n: "Tuyoq chirishi", s: "Oqsoqlanish, yoqimsiz hid." },
      { n: "Ichki parazitlar", s: "Ozish, ich ketishi, junning xiralashishi." },
      { n: "Pnevmoniya", s: "Yo‘tal, burundan oqma, isitma." }
    ],
    care: ["Tuyoqni 1,5–2 oyda qirqing.", "Qo‘rada qoralama bo‘lmasin.", "Sog‘ishdan oldin yelin va qo‘lni yuving.", "O‘zboshimchalik bilan antibiotik bermang."],
    curve: [8, 14, 20, 26, 31, 35, 39, 42, 45, 47, 49, 50]
  },
  {
    id: "ot", name: "Ot", img: "img/ot.jpg", big: "img/ot.jpg", group: "qishloq",
    tag: "Yuk tashiydi, sportda ishlatiladi.",
    stat: { icon: "🐎", label: "Yuqori tezlik", value: "60 km/soat" },
    size: "Juda katta", weight: "400–600 kg", milk: "Sut kam; ish va sport uchun", eats: "Pichan, o‘t, suli",
    life: "25–30 yil", benefit: "Yuk, sport, transport",
    intro: "Otning hazm tizimi sezgir: oz-ozdan, tez-tez va sifatli oziq bilan boqish kolikaning oldini oladi.",
    nutrients: ["Sifatli pichan (asosiy)", "Yashil o‘t", "Suli va arpa", "Mineral tuz va vitaminlar", "Toza suv (doim)"],
    ration: [
      { icon: "🌾", n: "Pichan", a: "8–12 kg" },
      { icon: "🌿", n: "Yashil o‘t", a: "yaylovda" },
      { icon: "🌽", n: "Suli / don", a: "2–5 kg" },
      { icon: "🧂", n: "Mineral tuz", a: "30–50 g" }
    ],
    tips: ["Pichan chang va mog‘orsiz bo‘lsin.", "Donni bir martada ko‘p bermang.", "Ishdan keyin ter qurigach suv bering.", "Tishlarini yiliga bir marta tekshirtiring."],
    schedule: [
      { t: "Ertalab", h: "6:00 – 9:00", w: "Pichan + suli" },
      { t: "Kunduzi", h: "12:00 – 14:00", w: "Pichan va suv" },
      { t: "Kechqurun", h: "18:00 – 20:00", w: "Pichan + don" }
    ],
    dm: [1.5, 2.5], protein: "Ratsionda 10–12% xom protein; qulun va og‘ir ishdagi otga 12–14%.",
    gain: "Vazn yetishmasa, pichanga sifatli yog‘li oziq (guruch kepagi, suli) qo‘shing; donni bo‘lib bering. Qulun 1 yoshda ~400 kg ga yaqinlashadi.",
    habitat: "Quruq, havosi almashadigan boks (taxminan 3×3 m), kundalik sayr va yaylov; qoralamasiz, tekis qoplamali yer.",
    organs: "Bitta kichik oshqozon va juda uzun ichak (katta ko‘r ichak) — tolani ichak bijg‘ishi orqali hazm qiladi. Otda qusish deyarli yo‘q, shuning uchun qorin og‘rig‘i (kolika) xavfli.",
    vaccines: [
      { n: "Qoqshol", w: "Yiliga 1 marta" },
      { n: "Gripp (ot grippi)", w: "Yiliga 1–2 marta, sportda ko‘proq" },
      { n: "Kuydirgi", w: "Hudud talabiga qarab" },
      { n: "Gelmintlarga qarshi", w: "Yiliga 2–4 marta" }
    ],
    diseases: [
      { n: "Kolika (qorin og‘rig‘i)", s: "Yerga yotadi, qornini tepadi, ter bosadi — zudlik bilan veterinar." },
      { n: "Oqsoqlik / laminit", s: "Tuyoqni bosmaydi, tuyoq issiq." },
      { n: "Gelmintoz", s: "Ozish, tuk xiralashishi." },
      { n: "Yo‘tal / nafas yo‘llari", s: "Yo‘tal, burundan oqma, isitma." }
    ],
    care: ["Tuyoqni har 6–8 haftada tozalab, taqalang.", "Tishlarni yiliga bir marta tekshirtiring.", "Kolika belgisida yurg‘izib turing va veterinarni chaqiring.", "Dorini o‘zboshimchalik bilan bermang."],
    curve: [90, 130, 165, 200, 235, 265, 295, 320, 345, 370, 390, 410]
  },
  {
    id: "tovuq", name: "Tovuq", img: "img/tovuq.jpg", big: "img/tovuq.jpg", group: "uy",
    tag: "Tuxum beradi, go‘sht uchun boqiladi.",
    stat: { icon: "🥚", label: "Tuxum soni", value: "150–300 dona/yil" },
    size: "Kichik", weight: "1,5–3 kg", milk: "Yiliga 150–300 dona tuxum", eats: "Don, ko‘katlar, mineral",
    life: "5–8 yil", benefit: "Tuxum, go‘sht",
    intro: "Tovuqning mahsuldorligi ozuqadagi oqsil va kalsiyga bog‘liq: aralash yem va toza suv — asosiy shart.",
    nutrients: ["Aralash yem (don + shrot)", "Yashil ko‘katlar", "Kalsiy (chig‘anoq, bo‘r)", "Mayda shag‘al (hazm uchun)", "Toza suv"],
    ration: [
      { icon: "🌽", n: "Don aralashmasi", a: "110–130 g" },
      { icon: "🥬", n: "Ko‘katlar", a: "30–50 g" },
      { icon: "🐚", n: "Kalsiy (chig‘anoq)", a: "5–8 g" },
      { icon: "💧", n: "Suv", a: "200–300 ml" }
    ],
    tips: ["Yemni ho‘llanmaydigan idishda saqlang.", "Suv hamisha toza va sovuq bo‘lmasin.", "Kunduzi kamida 14 soat yorug‘lik bering (tuxum uchun).", "Uyani har hafta tozalang."],
    schedule: [
      { t: "Ertalab", h: "6:00 – 9:00", w: "Yem + suv" },
      { t: "Kunduzi", h: "12:00 – 14:00", w: "Ko‘katlar" },
      { t: "Kechqurun", h: "18:00 – 20:00", w: "Don + kalsiy" }
    ],
    dm: [4, 7], protein: "Tuxum qo‘yuvchi tovuqda yemda 16–18% xom protein; jo‘jalarda 20–22%.",
    gain: "Go‘shtdor zotlarda to‘yimli yem va ko‘p oqsil tez o‘sishni beradi; tuxumdor zotlarni ortiqcha semirtirmang — tuxum kamayadi.",
    habitat: "Quruq, yorug‘ va shamollatiladigan tovuqxona: 1 m² ga 4–5 ta tovuq, 4–5 tovuqqa 1 ta uya, tunash uchun to‘sin va kuniga tashqarida yurish joyi.",
    organs: "Tishi yo‘q: ovqat jig‘ildonda saqlanadi, mushakli oshqozonda (shag‘al yordamida) maydalanadi. Kloaka orqali ham siydik, ham najas, ham tuxum chiqadi.",
    vaccines: [
      { n: "Nyukasl kasalligi", w: "Jo‘jalikdan boshlab, jadval bo‘yicha" },
      { n: "Marek kasalligi", w: "Bir kunlik jo‘jaga" },
      { n: "Infeksion bronxit", w: "Jadval bo‘yicha" },
      { n: "Gelmintlarga qarshi", w: "Yiliga 2 marta" }
    ],
    diseases: [
      { n: "Nyukasl kasalligi", s: "Burun va og‘izdan oqma, bo‘yin buralishi, ko‘plab nobud bo‘lish." },
      { n: "Koksidioz", s: "Qonli ich ketishi, patlar hurpayadi." },
      { n: "Tashqi parazitlar (oqsil, qurt)", s: "Qichish, patlar to‘kilishi." },
      { n: "Nafas yo‘llari kasalligi", s: "Xirillash, aksirish, ko‘z oqishi." }
    ],
    care: ["Yangi tovuqlarni 2–3 hafta alohida saqlang.", "Qum va kuldan cho‘milish joyi qo‘ying.", "Kasal qushni darhol ajrating.", "Antibiotikni faqat veterinar bilan ishlating."],
    curve: [0.4, 0.9, 1.3, 1.6, 1.8, 1.9, 2.0, 2.0, 2.1, 2.1, 2.1, 2.1]
  },
  {
    id: "quyon", name: "Quyon", img: "img/quyon.jpg", big: "img/quyon.jpg", group: "uy",
    tag: "Go‘sht va mo‘yna uchun boqiladi.",
    stat: { icon: "🥕", label: "Vazni", value: "3–6 kg" },
    size: "Kichik", weight: "3–6 kg", milk: "Go‘sht va mo‘yna", eats: "Pichan, sabzi, granula",
    life: "8–10 yil", benefit: "Go‘sht, mo‘yna",
    intro: "Quyon uchun pichan — ratsionning asosi: hazm va tishlar sog‘lom bo‘lishi uchun doim pichan bo‘lsin.",
    nutrients: ["Cheksiz sifatli pichan", "Granula (quyon yemi)", "Yangi sabzavot va ko‘katlar", "Mineral tosh", "Toza suv"],
    ration: [
      { icon: "🌾", n: "Pichan", a: "150–250 g (cheklanmagan)" },
      { icon: "🥕", n: "Granula / don", a: "50–100 g" },
      { icon: "🥬", n: "Ko‘katlar", a: "100–200 g" },
      { icon: "🧂", n: "Mineral tosh", a: "doim oldida" }
    ],
    tips: ["Pichan hech qachon tugamasin.", "Yangi sabzavotni oz-ozdan o‘rgating.", "Ho‘l ko‘kat yoki ivigan yem bermang.", "Suv idishini kuniga 1–2 marta yangilang."],
    schedule: [
      { t: "Ertalab", h: "6:00 – 9:00", w: "Granula + pichan" },
      { t: "Kunduzi", h: "12:00 – 14:00", w: "Ko‘katlar" },
      { t: "Kechqurun", h: "18:00 – 20:00", w: "Pichan + sabzavot" }
    ],
    dm: [4, 6], protein: "Granulada 16–18% xom protein; o‘sayotgan va emizuvchi quyonda yuqoriroq.",
    gain: "Go‘sht uchun granula va pichanni muntazam bering; ko‘p shirin (sabzi) ichak buzilishiga olib keladi. 3–4 oyda 2,5–3 kg ga yetadi.",
    habitat: "Quruq, qoralamasiz, soyali katak: kamida 4× tana uzunligi (taxminan 0,5–1 m²), yumshoq to‘shama, yozda issiqdan, qishda sovuqdan himoya.",
    organs: "Katta ko‘r ichak (sekum) tolani bijg‘itadi. Quyon tunda yumshoq ko‘r ichak axlatini (sekotrof) qayta yeydi — bu me’yor. Tishlari butun umr o‘sib boradi, shuning uchun pichan va kemirish uchun yog‘och kerak.",
    vaccines: [
      { n: "Miksomatoz", w: "Yiliga 1–2 marta" },
      { n: "Virusli gemorragik kasallik (VGBK)", w: "Yiliga 1–2 marta" },
      { n: "Tashqi va ichki parazitlarga qarshi", w: "Yiliga 2 marta" }
    ],
    diseases: [
      { n: "Ichak dimlanishi (GI stazis)", s: "Yemaydi, najas kamayadi, qorni shishadi — shoshilinch veterinar." },
      { n: "Miksomatoz", s: "Ko‘z va burun atrofida shish, bezovtalik." },
      { n: "Quloq qo‘tiri", s: "Quloq ichida qobiq, qichish." },
      { n: "Tishlar o‘sib ketishi", s: "Chaynay olmaydi, so‘lak oqadi." }
    ],
    care: ["Tirnoqni 1–2 oyda qirqing.", "Katakni har hafta tozalang.", "Yeyishni to‘xtatgan quyonni shu kunning o‘zida veterinarga ko‘rsating.", "Dori va antibiotiklarni faqat veterinar bilan ishlating."],
    curve: [0.6, 1.4, 2.2, 2.9, 3.5, 4.0, 4.3, 4.5, 4.6, 4.7, 4.8, 4.8]
  }
];
