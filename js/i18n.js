/* Dahlia Home — FR / EN / AR dictionary and language switcher */
(function () {
  const DICT = {
  "fr": {
    "nav.home": "Accueil",
    "nav.showcase": "Galerie",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "brand.tag": "Articles de déco et vaisselle",
    "a11y.menu": "Ouvrir le menu",
    "a11y.nav": "Navigation principale",
    "a11y.lang": "Langue",
    "a11y.skip": "Aller au contenu",
    "t.index": "Dahlia Home — Déco et vaisselle à Camp Chevalier, Jijel",
    "t.showcase": "Galerie — Dahlia Home",
    "t.about": "À propos — Dahlia Home",
    "t.contact": "Contact — Dahlia Home",
    "d.index": "Dahlia Home, boutique d’articles de déco et de vaisselle à Camp Chevalier, avenue Kaaoula Mokhtar, Jijel.",
    "d.showcase": "Photos de la boutique Dahlia Home et de ses collections : vannerie, céramique, plantes, art de la table.",
    "d.about": "Dahlia Home : déco, vannerie, céramique, plantes décoratives et art de la table à Jijel.",
    "d.contact": "Adresse, itinéraire Google Maps, Facebook et Instagram de Dahlia Home à Camp Chevalier, Jijel.",
    "hero.title": "Décoration et vaisselle pour une maison qui vous ressemble",
    "hero.text": "Vannerie, céramique, plantes et art de la table, réunis à Camp Chevalier, à Jijel.",
    "hero.cta1": "Voir la galerie",
    "hero.cta2": "Nous trouver",
    "rooms.title": "Dans la boutique",
    "r1t": "Vannerie et fibres naturelles",
    "r1d": "Paniers, tressages muraux et objets en fibres.",
    "r2t": "Céramique et vaisselle",
    "r2d": "Bouteilles, vases et pièces à motifs.",
    "r3t": "Art de la table",
    "r3d": "Chemins de table, bougies et accessoires pour dresser la table.",
    "r4t": "Plantes et verdure",
    "r4d": "Feuillages et plantes décoratives en pot.",
    "mos.title": "Des détails qui font la maison",
    "mos.text": "Un chemin de table, une bougie, un vase : de petits objets qui changent une pièce.",
    "mos.link": "Voir la galerie",
    "cta.title": "Passez nous voir à Camp Chevalier",
    "cta.text": "Avenue Kaaoula Mokhtar, Jijel",
    "cta.btn": "Ouvrir dans Google Maps",
    "sc.title": "Galerie",
    "sc.text": "Un aperçu de la boutique et de ses collections.",
    "c1": "La façade de Dahlia Home",
    "c2": "Vannerie, plantes et décors muraux",
    "c3": "Bouteilles en céramique à motifs",
    "c4": "Chemin de table et art de la table",
    "lb.close": "Fermer",
    "ab.title": "À propos de Dahlia Home",
    "ab.p1": "Dahlia Home est une boutique d’articles de déco et de vaisselle, installée à Camp Chevalier, avenue Kaaoula Mokhtar, à Jijel.",
    "ab.p2": "On y trouve de la vannerie, de la céramique, des plantes décoratives et des objets pour la table.",
    "ab.list": "Ce que vous trouverez",
    "ab.visit": "Venir à la boutique",
    "ab.visitText": "Camp Chevalier, avenue Kaaoula Mokhtar, Jijel. L’itinéraire est sur Google Maps.",
    "ct.title": "Nous trouver",
    "ct.text": "La boutique est à Camp Chevalier. Suivez-nous aussi sur Facebook et Instagram.",
    "ct.addrL": "Adresse",
    "ct.addr": "Camp Chevalier, avenue Kaaoula Mokhtar, Jijel, Algérie",
    "ct.mapsN": "Itinéraire et informations pratiques",
    "ct.fbN": "Nos publications",
    "ct.igN": "Nos publications",
    "ct.mapTitle": "Dahlia Home sur Google Maps",
    "ft.nav": "Navigation",
    "ft.find": "Nous trouver",
    "ft.rights": "Tous droits réservés.",
    "alt.hero": "Façade de Dahlia Home : paniers et tressages suspendus, plantes en pot",
    "alt.front": "Entrée de Dahlia Home sous l’enseigne dorée « Article de déco et vaisselle »",
    "alt.bottles": "Bouteilles d’huile en céramique à motifs colorés sur une étagère",
    "alt.table": "Table en bois avec chemin de table tressé, bougie et vase"
  },
  "en": {
    "nav.home": "Home",
    "nav.showcase": "Gallery",
    "nav.about": "About",
    "nav.contact": "Contact",
    "brand.tag": "Home décor and tableware",
    "a11y.menu": "Open menu",
    "a11y.nav": "Main navigation",
    "a11y.lang": "Language",
    "a11y.skip": "Skip to content",
    "t.index": "Dahlia Home — Décor and tableware in Camp Chevalier, Jijel",
    "t.showcase": "Gallery — Dahlia Home",
    "t.about": "About — Dahlia Home",
    "t.contact": "Contact — Dahlia Home",
    "d.index": "Dahlia Home, a home décor and tableware shop in Camp Chevalier, Avenue Kaaoula Mokhtar, Jijel.",
    "d.showcase": "Photos of the Dahlia Home shop and its collections: baskets, ceramics, plants and tableware.",
    "d.about": "Dahlia Home: décor, baskets, ceramics, decorative plants and table accessories in Jijel.",
    "d.contact": "Address, Google Maps directions, Facebook and Instagram for Dahlia Home in Camp Chevalier, Jijel.",
    "hero.title": "Décor and tableware for a home that feels like yours",
    "hero.text": "Baskets, ceramics, plants and table accessories, all in one shop in Camp Chevalier, Jijel.",
    "hero.cta1": "View the gallery",
    "hero.cta2": "Find us",
    "rooms.title": "In the shop",
    "r1t": "Baskets and natural fibres",
    "r1d": "Baskets, woven wall pieces and fibre objects.",
    "r2t": "Ceramics and tableware",
    "r2d": "Bottles, vases and patterned pieces.",
    "r3t": "The table",
    "r3d": "Table runners, candles and accessories for setting the table.",
    "r4t": "Plants and greenery",
    "r4d": "Foliage and decorative potted plants.",
    "mos.title": "The details that make a home",
    "mos.text": "A table runner, a candle, a vase: small objects that change a room.",
    "mos.link": "View the gallery",
    "cta.title": "Come and see us in Camp Chevalier",
    "cta.text": "Avenue Kaaoula Mokhtar, Jijel",
    "cta.btn": "Open in Google Maps",
    "sc.title": "Gallery",
    "sc.text": "A look at the shop and its collections.",
    "c1": "The Dahlia Home storefront",
    "c2": "Baskets, plants and wall pieces",
    "c3": "Patterned ceramic bottles",
    "c4": "Table runner and table accessories",
    "lb.close": "Close",
    "ab.title": "About Dahlia Home",
    "ab.p1": "Dahlia Home is a home décor and tableware shop in Camp Chevalier, Avenue Kaaoula Mokhtar, Jijel.",
    "ab.p2": "You will find baskets, ceramics, decorative plants and objects for the table.",
    "ab.list": "What you will find",
    "ab.visit": "Visit the shop",
    "ab.visitText": "Camp Chevalier, Avenue Kaaoula Mokhtar, Jijel. Directions are on Google Maps.",
    "ct.title": "Find us",
    "ct.text": "The shop is in Camp Chevalier. You can also follow us on Facebook and Instagram.",
    "ct.addrL": "Address",
    "ct.addr": "Camp Chevalier, Avenue Kaaoula Mokhtar, Jijel, Algeria",
    "ct.mapsN": "Directions and practical information",
    "ct.fbN": "Our posts",
    "ct.igN": "Our posts",
    "ct.mapTitle": "Dahlia Home on Google Maps",
    "ft.nav": "Navigation",
    "ft.find": "Find us",
    "ft.rights": "All rights reserved.",
    "alt.hero": "Dahlia Home storefront with hanging baskets and woven pieces, and potted plants",
    "alt.front": "Entrance of Dahlia Home under the golden sign “Article de déco et vaisselle”",
    "alt.bottles": "Patterned ceramic oil bottles on a shelf",
    "alt.table": "Wooden table with a woven table runner, a candle and a vase"
  },
  "ar": {
    "nav.home": "الرئيسية",
    "nav.showcase": "المعرض",
    "nav.about": "من نحن",
    "nav.contact": "تواصل معنا",
    "brand.tag": "أدوات الديكور والأواني المنزلية",
    "a11y.menu": "فتح القائمة",
    "a11y.nav": "القائمة الرئيسية",
    "a11y.lang": "اللغة",
    "a11y.skip": "انتقل إلى المحتوى",
    "t.index": "Dahlia Home — ديكور وأواني في Camp Chevalier بجيجل",
    "t.showcase": "المعرض — Dahlia Home",
    "t.about": "من نحن — Dahlia Home",
    "t.contact": "تواصل معنا — Dahlia Home",
    "d.index": "Dahlia Home متجر لمستلزمات الديكور والأواني المنزلية في Camp Chevalier، شارع Kaaoula Mokhtar، جيجل.",
    "d.showcase": "صور متجر Dahlia Home ومجموعاته: سلال وسيراميك ونباتات ولوازم المائدة.",
    "d.about": "Dahlia Home: ديكور وسلال وسيراميك ونباتات زينة ولوازم المائدة في جيجل.",
    "d.contact": "عنوان Dahlia Home ومسار خرائط جوجل وصفحتا فيسبوك وإنستغرام في Camp Chevalier بجيجل.",
    "hero.title": "ديكور وأواني لبيتٍ يشبهكم",
    "hero.text": "سلال وسيراميك ونباتات ولوازم المائدة، مجتمعة في Camp Chevalier بجيجل.",
    "hero.cta1": "تصفّح المعرض",
    "hero.cta2": "كيف تجدوننا",
    "rooms.title": "داخل المتجر",
    "r1t": "السلال والألياف الطبيعية",
    "r1d": "سلال وقطع جدارية منسوجة ومنتجات من الألياف.",
    "r2t": "السيراميك والأواني",
    "r2d": "قوارير ومزهريات وقطع بزخارف.",
    "r3t": "فنّ المائدة",
    "r3d": "طرّاحات طاولة وشموع ولوازم لتزيين المائدة.",
    "r4t": "النباتات والخضرة",
    "r4d": "أوراق شجر ونباتات زينة في أصص.",
    "mos.title": "تفاصيل تصنع البيت",
    "mos.text": "طرّاحة طاولة، شمعة، مزهرية: قطع صغيرة تغيّر وجه الغرفة.",
    "mos.link": "تصفّح المعرض",
    "cta.title": "زورونا في Camp Chevalier",
    "cta.text": "شارع Kaaoula Mokhtar، جيجل",
    "cta.btn": "افتح في خرائط جوجل",
    "sc.title": "المعرض",
    "sc.text": "لمحة عن المتجر ومجموعاته.",
    "c1": "واجهة Dahlia Home",
    "c2": "سلال ونباتات وقطع جدارية",
    "c3": "قوارير سيراميك بزخارف",
    "c4": "طرّاحة طاولة ولوازم المائدة",
    "lb.close": "إغلاق",
    "ab.title": "عن Dahlia Home",
    "ab.p1": "Dahlia Home متجر لمستلزمات الديكور والأواني المنزلية، يقع في Camp Chevalier، شارع Kaaoula Mokhtar، بجيجل.",
    "ab.p2": "تجدون فيه السلال والسيراميك ونباتات الزينة ولوازم المائدة.",
    "ab.list": "ما ستجدونه",
    "ab.visit": "زيارة المتجر",
    "ab.visitText": "Camp Chevalier، شارع Kaaoula Mokhtar، جيجل. المسار متوفر على خرائط جوجل.",
    "ct.title": "كيف تجدوننا",
    "ct.text": "المتجر في Camp Chevalier. تابعونا أيضًا على فيسبوك وإنستغرام.",
    "ct.addrL": "العنوان",
    "ct.addr": "Camp Chevalier، شارع Kaaoula Mokhtar، جيجل، الجزائر",
    "ct.mapsN": "المسار والمعلومات العملية",
    "ct.fbN": "منشوراتنا",
    "ct.igN": "منشوراتنا",
    "ct.mapTitle": "Dahlia Home على خرائط جوجل",
    "ft.nav": "التنقل",
    "ft.find": "كيف تجدوننا",
    "ft.rights": "جميع الحقوق محفوظة.",
    "alt.hero": "واجهة متجر Dahlia Home بسلال ومنسوجات معلّقة ونباتات في أصص",
    "alt.front": "مدخل Dahlia Home تحت اللافتة الذهبية «Article de déco et vaisselle»",
    "alt.bottles": "قوارير زيت من السيراميك بزخارف ملونة على رف",
    "alt.table": "طاولة خشبية عليها طرّاحة منسوجة وشمعة ومزهرية"
  }
};
  const KEY = "dh-lang";
  let lang = "fr";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && DICT[saved]) lang = saved;
    else if (/^ar/i.test(navigator.language)) lang = "ar";
    else if (/^en/i.test(navigator.language)) lang = "en";
  } catch (e) {}

  const t = (k) => (DICT[lang] && DICT[lang][k]) || DICT.fr[k] || k;

  function apply() {
    const root = document.documentElement, page = root.dataset.page;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    document.title = t("t." + page);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t("d." + page);
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".lang button");
    if (!b || !DICT[b.dataset.lang]) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(KEY, lang); } catch (err) {}
    apply();
  });

  window.DH = { t, apply };
  document.addEventListener("DOMContentLoaded", apply);
})();
