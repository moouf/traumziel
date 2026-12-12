// Lesson 4 — Guten Appetit! (Essen, Trinken, Einkaufen)
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W4 = [
  // ── Lebensmittel ──
  {de:"der Käse",         ar:"الجبنة",                    cat:"lebensmittel4", art:"der", pl:"die Käse",        ex:"Ich kaufe den Käse im Supermarkt.",      exar:"بشتري الجبنة من السوبرماركت."},
  {de:"das Brot",         ar:"العيش / الخبز",             cat:"lebensmittel4", art:"das", pl:"die Brote",       ex:"Ich esse Brot mit Käse.",                exar:"باكل عيش بالجبنة."},
  {de:"das Brötchen",     ar:"العيش الصغير (الفينو)",     cat:"lebensmittel4", art:"das", pl:"die Brötchen",    ex:"Nikolaj isst in der Arbeit nur ein Brötchen.", exar:"نيكولاي بياكل في الشغل حتة عيش صغيرة بس."},
  {de:"die Butter",       ar:"الزبدة",                    cat:"lebensmittel4", art:"die",                       ex:"Ich esse Brot mit Butter.",              exar:"باكل عيش بالزبدة."},
  {de:"der Schinken",     ar:"اللحم المدخّن (الشينكن)",   cat:"lebensmittel4", art:"der", pl:"die Schinken",    ex:"Ich möchte 100 Gramm Schinken.",         exar:"عايز 100 جرام لحم مدخّن."},
  {de:"die Wurst",        ar:"السجق / اللانشون",          cat:"lebensmittel4", art:"die", pl:"die Würste",      ex:"Die Wurst ist sehr lecker.",             exar:"السجق لذيذ جداً."},
  {de:"das Würstchen",    ar:"السوسيس (سجق صغير)",        cat:"lebensmittel4", art:"das", pl:"die Würstchen",   ex:"Möchtest du noch ein Würstchen?",        exar:"عايز سوسيس تاني؟"},
  {de:"das Fleisch",      ar:"اللحمة",                    cat:"lebensmittel4", art:"das",                       ex:"Das Fleisch schmeckt sehr gut.",         exar:"اللحمة طعمها حلو جداً."},
  {de:"das Hähnchen",     ar:"الفراخ",                    cat:"lebensmittel4", art:"das", pl:"die Hähnchen",    ex:"Heute essen wir Hähnchen mit Reis.",     exar:"النهارده هناكل فراخ برز."},
  {de:"der Fisch",        ar:"السمك",                     cat:"lebensmittel4", art:"der", pl:"die Fische",      ex:"Max kauft frischen Fisch.",              exar:"ماكس بيشتري سمك طازة."},
  {de:"das Ei",           ar:"البيضة",                    cat:"lebensmittel4", art:"das", pl:"die Eier",        ex:"Wir brauchen Eier und Tomaten.",         exar:"محتاجين بيض وطماطم."},
  {de:"die Milch",        ar:"اللبن (الحليب)",            cat:"lebensmittel4", art:"die",                       ex:"Lina isst Müsli mit Milch.",             exar:"لينا بتاكل موسلي بلبن."},
  {de:"der Joghurt",      ar:"الزبادي",                   cat:"lebensmittel4", art:"der", pl:"die Joghurts",    ex:"Vormittags esse ich oft einen Joghurt.", exar:"قبل الضهر باكل زبادي كتير."},
  {de:"das Müsli",        ar:"الموسلي (حبوب الفطار)",     cat:"lebensmittel4", art:"das", pl:"die Müslis",      ex:"Morgens isst Lina Müsli.",               exar:"الصبح لينا بتاكل موسلي."},
  {de:"die Marmelade",    ar:"المربى",                    cat:"lebensmittel4", art:"die", pl:"die Marmeladen",  ex:"Lars mag Brötchen mit Marmelade.",       exar:"لارس بيحب العيش الصغير بالمربى."},
  {de:"die Nudeln",       ar:"المكرونة",                  cat:"lebensmittel4", note:"بتستخدم غالباً جمع — المفرد: die Nudel", ex:"In der Kantine esse ich oft Nudeln.", exar:"في الكانتين باكل مكرونة كتير."},
  {de:"der Reis",         ar:"الرز",                      cat:"lebensmittel4", art:"der",                       ex:"Wir essen Fisch mit Reis.",              exar:"بناكل سمك برز."},
  {de:"die Suppe",        ar:"الشوربة",                   cat:"lebensmittel4", art:"die", pl:"die Suppen",      ex:"Abends essen wir oft eine Suppe.",       exar:"بالليل كتير بناكل شوربة."},
  {de:"der Kuchen",       ar:"الكيكة",                    cat:"lebensmittel4", art:"der", pl:"die Kuchen",      ex:"Am Nachmittag mögen wir gern Kuchen.",   exar:"بعد الضهر بنحب ناكل كيك."},
  {de:"die Schokolade",   ar:"الشوكولاتة",                cat:"lebensmittel4", art:"die", pl:"die Schokoladen", ex:"Ich mag Schokolade.",                    exar:"بحب الشوكولاتة."},
  {de:"das Öl",           ar:"الزيت",                     cat:"lebensmittel4", art:"das", pl:"die Öle",         ex:"Wir brauchen noch Öl für den Salat.",    exar:"لسه محتاجين زيت للسلطة."},

  // ── Obst und Gemüse ──
  {de:"das Obst",         ar:"الفاكهة",                   cat:"obstgemuese4", art:"das",                        ex:"Obst schmeckt gut und ist gesund.",      exar:"الفاكهة طعمها حلو وصحية."},
  {de:"der Apfel",        ar:"التفاحة",                   cat:"obstgemuese4", art:"der", pl:"die Äpfel",        ex:"Ich esse jeden Tag einen Apfel.",        exar:"باكل تفاحة كل يوم."},
  {de:"die Birne",        ar:"الكمترى",                   cat:"obstgemuese4", art:"die", pl:"die Birnen",       ex:"Die Birne ist sehr süß.",                exar:"الكمترى مسكّرة جداً."},
  {de:"die Banane",       ar:"الموزة",                    cat:"obstgemuese4", art:"die", pl:"die Bananen",      ex:"Lars mag Äpfel, Birnen und Bananen.",    exar:"لارس بيحب التفاح والكمترى والموز."},
  {de:"das Gemüse",       ar:"الخضار",                    cat:"obstgemuese4", art:"das",                        ex:"Wir essen Fleisch mit Gemüse.",          exar:"بناكل لحمة بالخضار."},
  {de:"die Tomate",       ar:"الطماطم",                   cat:"obstgemuese4", art:"die", pl:"die Tomaten",      ex:"Wir brauchen Tomaten für den Salat.",    exar:"محتاجين طماطم للسلطة."},
  {de:"die Gurke",        ar:"الخيارة",                   cat:"obstgemuese4", art:"die", pl:"die Gurken",       ex:"Ich esse keine Gurken.",                 exar:"أنا مش باكل خيار."},
  {de:"die Kartoffel",    ar:"البطاطس",                   cat:"obstgemuese4", art:"die", pl:"die Kartoffeln",   ex:"Wir essen Fisch mit Kartoffeln.",        exar:"بناكل سمك ببطاطس."},
  {de:"die Zwiebel",      ar:"البصلة",                    cat:"obstgemuese4", art:"die", pl:"die Zwiebeln",     ex:"Max braucht auch Zwiebeln.",             exar:"ماكس محتاج بصل كمان."},
  {de:"der Champignon",   ar:"عيش الغراب (المشروم)",      cat:"obstgemuese4", art:"der", pl:"die Champignons",  ex:"Er kauft Tomaten und Champignons.",      exar:"بيشتري طماطم ومشروم."},
  {de:"der Salat",        ar:"السلطة / الخس",             cat:"obstgemuese4", art:"der", pl:"die Salate",       ex:"Wir machen den Salat.",                  exar:"إحنا هنعمل السلطة."},

  // ── Getränke ──
  {de:"das Getränk",      ar:"المشروب",                   cat:"getraenke4", art:"das", pl:"die Getränke",       ex:"Ich kaufe die Getränke.",                exar:"أنا هشتري المشروبات."},
  {de:"das Wasser",       ar:"المية",                     cat:"getraenke4", art:"das",                          ex:"Ich trinke viel Wasser.",                exar:"بشرب مية كتير."},
  {de:"der Saft",         ar:"العصير",                    cat:"getraenke4", art:"der", pl:"die Säfte",          ex:"Ich nehme einen Apfelsaft, bitte.",      exar:"هاخد عصير تفاح لو سمحت."},
  {de:"der Kaffee",       ar:"القهوة",                    cat:"getraenke4", art:"der", pl:"die Kaffees",        ex:"Ich möchte einen Kaffee, bitte.",        exar:"عايز قهوة لو سمحت."},
  {de:"der Tee",          ar:"الشاي",                     cat:"getraenke4", art:"der", pl:"die Tees",           ex:"Ich trinke gern Tee.",                   exar:"بحب أشرب شاي."},

  // ── Einkaufen ──
  {de:"der Supermarkt",   ar:"السوبرماركت",               cat:"einkaufen4", art:"der", pl:"die Supermärkte",    ex:"Ich gehe zum Supermarkt.",               exar:"أنا رايح السوبرماركت."},
  {de:"die Bäckerei",     ar:"المخبز",                    cat:"einkaufen4", art:"die", pl:"die Bäckereien",     ex:"Die Brötchen kaufe ich in der Bäckerei.", exar:"العيش الصغير بشتريه من المخبز."},
  {de:"die Metzgerei",    ar:"الجزارة",                   cat:"einkaufen4", art:"die", pl:"die Metzgereien",    ex:"In der Metzgerei kaufe ich Fleisch.",    exar:"من الجزارة بشتري لحمة."},
  {de:"das Kilo",         ar:"الكيلو",                    cat:"einkaufen4", art:"das", pl:"die Kilos",          ex:"Ein Kilo Tomaten, bitte.",               exar:"كيلو طماطم لو سمحت."},
  {de:"das Gramm",        ar:"الجرام",                    cat:"einkaufen4", art:"das", pl:"die Gramm",          ex:"Ich möchte 200 Gramm Käse.",             exar:"عايز 200 جرام جبنة."},
  {de:"der Liter",        ar:"اللتر",                     cat:"einkaufen4", art:"der", pl:"die Liter",          ex:"Ich brauche einen Liter Milch.",         exar:"محتاج لتر لبن."},
  {de:"die Dose",         ar:"العلبة (الكانز)",           cat:"einkaufen4", art:"die", pl:"die Dosen",          ex:"Eine Dose Tomaten, bitte.",              exar:"علبة طماطم لو سمحت."},
  {de:"die Packung",      ar:"العلبة / الباكو",           cat:"einkaufen4", art:"die", pl:"die Packungen",      ex:"Eine Packung Nudeln, bitte.",            exar:"باكو مكرونة لو سمحت."},
  {de:"das Stück",        ar:"الحتة / القطعة",            cat:"einkaufen4", art:"das", pl:"die Stücke",         ex:"Ich esse ein Stück Schokolade.",         exar:"باكل حتة شوكولاتة."},
  {de:"teuer",            ar:"غالي",                      cat:"einkaufen4",                                     ex:"Der Käse ist da so teuer.",              exar:"الجبنة هناك غالية قوي."},
  {de:"Was kostet das?",  ar:"ده بكام؟",                  cat:"einkaufen4",                                     ex:"Was kostet ein Kilo Äpfel?",             exar:"كيلو التفاح بكام؟"},

  // ── Mahlzeiten und Tageszeiten ──
  {de:"das Essen",        ar:"الأكل / الوجبة",            cat:"mahlzeiten4", art:"das", pl:"die Essen",         ex:"Das Essen ist sehr lecker.",             exar:"الأكل لذيذ جداً."},
  {de:"das Frühstück",    ar:"الفطار",                    cat:"mahlzeiten4", art:"das", pl:"die Frühstücke",    ex:"Das Frühstück ist um sieben Uhr.",       exar:"الفطار الساعة سبعة."},
  {de:"das Mittagessen",  ar:"الغدا",                     cat:"mahlzeiten4", art:"das", pl:"die Mittagessen",   ex:"Zum Mittagessen esse ich eine Suppe.",   exar:"على الغدا باكل شوربة."},
  {de:"das Abendessen",   ar:"العشا",                     cat:"mahlzeiten4", art:"das", pl:"die Abendessen",    ex:"Zum Abendessen essen wir alle zusammen.", exar:"على العشا بناكل كلنا مع بعض."},
  {de:"die Kantine",      ar:"الكانتين (مطعم الشغل)",     cat:"mahlzeiten4", art:"die", pl:"die Kantinen",      ex:"Ich esse in der Kantine.",               exar:"باكل في الكانتين."},
  {de:"morgens",          ar:"الصبح",                     cat:"mahlzeiten4",                                    ex:"Morgens trinke ich Kaffee.",             exar:"الصبح بشرب قهوة."},
  {de:"vormittags",       ar:"قبل الضهر",                 cat:"mahlzeiten4",                                    ex:"Vormittags esse ich oft einen Joghurt.", exar:"قبل الضهر باكل زبادي كتير."},
  {de:"mittags",          ar:"الضهر",                     cat:"mahlzeiten4",                                    ex:"Mittags essen wir meistens nichts.",     exar:"الضهر غالباً مش بناكل حاجة."},
  {de:"nachmittags",      ar:"بعد الضهر / العصر",         cat:"mahlzeiten4",                                    ex:"Nachmittags esse ich manchmal Schokolade.", exar:"بعد الضهر أحياناً باكل شوكولاتة."},
  {de:"abends",           ar:"بالليل",                    cat:"mahlzeiten4",                                    ex:"Abends essen wir oft Brot.",             exar:"بالليل كتير بناكل عيش."},
  {de:"zusammen",         ar:"مع بعض",                    cat:"mahlzeiten4",                                    ex:"Am Wochenende essen wir zusammen.",      exar:"في الويك إند بناكل مع بعض."},
  {de:"allein",           ar:"لوحدي / لوحده",             cat:"mahlzeiten4",                                    ex:"Ich frühstücke schnell und allein.",     exar:"بفطر بسرعة ولوحدي."},

  // ── Verben ──
  {de:"essen",       ar:"ياكل",                 cat:"verben4", conj:["ich esse","du isst","er/sie isst","wir essen","ihr esst","sie/Sie essen"], note:"e → i: du isst / er isst", ex:"Was isst du gern?", exar:"بتحب تاكل إيه؟"},
  {de:"trinken",     ar:"يشرب",                 cat:"verben4", conj:["ich trinke","du trinkst","er/sie trinkt","wir trinken","ihr trinkt","sie/Sie trinken"], ex:"Ich trinke viel Wasser.", exar:"بشرب مية كتير."},
  {de:"frühstücken", ar:"يفطر",                 cat:"verben4", conj:["ich frühstücke","du frühstückst","er/sie frühstückt","wir frühstücken","ihr frühstückt","sie/Sie frühstücken"], ex:"Wir frühstücken morgens zusammen.", exar:"إحنا بنفطر الصبح مع بعض."},
  {de:"kaufen",      ar:"يشتري",                cat:"verben4", conj:["ich kaufe","du kaufst","er/sie kauft","wir kaufen","ihr kauft","sie/Sie kaufen"], ex:"Wir kaufen die Getränke.", exar:"إحنا هنشتري المشروبات."},
  {de:"brauchen",    ar:"يحتاج",                cat:"verben4", conj:["ich brauche","du brauchst","er/sie braucht","wir brauchen","ihr braucht","sie/Sie brauchen"], ex:"Was brauchen wir noch?", exar:"محتاجين إيه تاني؟"},
  {de:"nehmen",      ar:"ياخد",                 cat:"verben4", conj:["ich nehme","du nimmst","er/sie nimmt","wir nehmen","ihr nehmt","sie/Sie nehmen"], note:"e → i: du nimmst / er nimmt", ex:"Ich nehme den Fisch.", exar:"هاخد السمك."},
  {de:"mögen",       ar:"يحب (بشكل عام)",       cat:"verben4", conj:["ich mag","du magst","er/sie mag","wir mögen","ihr mögt","sie/Sie mögen"], note:"mögen = بيحب حاجة بشكل عام", ex:"Ich mag Kaffee.", exar:"بحب القهوة."},
  {de:"möchten",     ar:"عايز (طلب مؤدب)",      cat:"verben4", conj:["ich möchte","du möchtest","er/sie möchte","wir möchten","ihr möchtet","sie/Sie möchten"], note:"möchten = عايز دلوقتي (بأدب)", ex:"Ich möchte einen Tee, bitte.", exar:"عايز شاي لو سمحت."},
  {de:"schmecken",   ar:"يبقى طعمه (حلو / وحش)", cat:"verben4",                                   ex:"Das Fleisch schmeckt sehr gut.",        exar:"اللحمة طعمها حلو جداً."},
  {de:"kosten",      ar:"يكلّف / بكام",          cat:"verben4",                                   ex:"Was kostet der Käse?",                  exar:"الجبنة بكام؟"},
  {de:"grillen",     ar:"يشوي",                  cat:"verben4",                                   ex:"Am Samstag grillen wir im Garten.",     exar:"يوم السبت هنشوي في الجنينة."},

  // ── Wendungen ──
  {de:"Guten Appetit!",     ar:"بالهنا والشفا!",             cat:"wendungen4", ex:"Guten Appetit! – Danke, gleichfalls!", exar:"بالهنا والشفا! – وانت كمان!"},
  {de:"Danke, gleichfalls!",ar:"شكراً، وانت كمان!",           cat:"wendungen4", ex:"Guten Appetit! – Danke, gleichfalls!", exar:"بالهنا والشفا! – شكراً، وانت كمان!"},
  {de:"Schmeckt's?",        ar:"عاجبك الأكل؟ / طعمه حلو؟",   cat:"wendungen4", ex:"Schmeckt's? – Ja, sehr gut!",          exar:"عاجبك الأكل؟ – أيوه، جداً!"},
  {de:"lecker",             ar:"لذيذ",                       cat:"wendungen4", ex:"Die Würstchen sind wirklich lecker.",  exar:"السوسيس لذيذ فعلاً."},
  {de:"süß",                ar:"مسكّر / حلو (في الطعم)",      cat:"wendungen4", ex:"Die Schokolade ist sehr süß.",         exar:"الشوكولاتة مسكّرة قوي."},
  {de:"frisch",             ar:"طازة",                       cat:"wendungen4", ex:"Der Fisch ist frisch.",                exar:"السمك طازة."},
  {de:"gesund",             ar:"صحي",                        cat:"wendungen4", ex:"Obst ist gesund.",                     exar:"الفاكهة صحية."},
  {de:"satt",               ar:"شبعان",                      cat:"wendungen4", ex:"Nein, danke, ich bin satt.",           exar:"لأ، شكراً، أنا شبعان."},
  {de:"Ja, gerne!",         ar:"أيوه، بكل سرور!",            cat:"wendungen4", ex:"Möchtet ihr noch ein Würstchen? – Ja, gerne!", exar:"عايزين سوسيس تاني؟ – أيوه، بكل سرور!"},
  {de:"Nein, danke.",       ar:"لأ، شكراً.",                 cat:"wendungen4", ex:"Möchtest du Salat? – Nein, danke.",    exar:"عايز سلطة؟ – لأ، شكراً."},
  {de:"kein ... mehr",      ar:"مفيش ... تاني (خلص)",        cat:"wendungen4", ex:"Wir haben keinen Käse mehr.",          exar:"مفيش جبنة تاني (الجبنة خلصت)."},
];

// Vocabulary categories
const CATS4 = [
  { key:"lebensmittel4", name:"الأكل",                     icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"obstgemuese4",  name:"الفاكهة والخضار",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>`, color:"#22c55e", bg:"#d1fae5" },
  { key:"getraenke4",    name:"المشروبات",                 icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"einkaufen4",    name:"التسوق والكميات",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"mahlzeiten4",   name:"الوجبات وأوقات اليوم",      icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"verben4",       name:"أفعال الأكل والشرب",        icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"wendungen4",    name:"تعبيرات مهمة",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
];

// Reading dialogues
var _RD_L4=[
  {scene:"A",title:"Die Grillparty 🍖",lines:[
    {spk:"Person1",de:"Wir machen den Salat und kaufen die Getränke.",ar:"إحنا هنعمل السلطة ونشتري المشروبات.",
     tokens:[{t:"Wir",ar:"إحنا"},{t:"machen",ar:"بنعمل"},{t:"den Salat",ar:"السلطة"},{t:"und",ar:"و"},{t:"kaufen",ar:"بنشتري"},{t:"die Getränke.",ar:"المشروبات"}]},
    {spk:"Person2",de:"Okay. Was brauchen wir noch für den Salat? Haben wir alles?",ar:"أوكي. إيه اللي محتاجينه تاني للسلطة؟ عندنا كل حاجة؟",
     tokens:[{t:"Okay.",ar:"أوكي"},{t:"Was",ar:"إيه"},{t:"brauchen wir",ar:"بنحتاج"},{t:"noch",ar:"تاني"},{t:"für den Salat?",ar:"للسلطة؟"},{t:"Haben wir",ar:"عندنا"},{t:"alles?",ar:"كل حاجة؟"}]},
    {spk:"Person1",de:"Moment... Salat haben wir. Wir brauchen Tomaten, Eier, Öl und eine Gurke.",ar:"لحظة... السلطة عندنا. محتاجين طماطم وبيض وزيت وخيارة.",
     tokens:[{t:"Moment...",ar:"لحظة..."},{t:"Salat haben wir.",ar:"السلطة عندنا."},{t:"Wir brauchen",ar:"محتاجين"},{t:"Tomaten,",ar:"طماطم"},{t:"Eier,",ar:"بيض"},{t:"Öl",ar:"زيت"},{t:"und",ar:"و"},{t:"eine Gurke.",ar:"خيارة"}]},
    {spk:"Person1",de:"Wir haben keinen Käse mehr. Wir haben auch keine Getränke.",ar:"مفيش جبنة تاني. وبرضو مفيش مشروبات.",
     tokens:[{t:"Wir haben",ar:"عندنا"},{t:"keinen Käse",ar:"مفيش جبنة"},{t:"mehr.",ar:"تاني"},{t:"Wir haben auch",ar:"وبرضو عندنا"},{t:"keine Getränke.",ar:"مفيش مشروبات"}]},
    {spk:"Person2",de:"Gut. Ich gehe zum Markt und kaufe die Eier, die Tomaten und die Gurke.",ar:"كويس. أنا هروح السوق وأشتري البيض والطماطم والخيارة.",
     tokens:[{t:"Gut.",ar:"كويس"},{t:"Ich gehe",ar:"أنا هروح"},{t:"zum Markt",ar:"للسوق"},{t:"und kaufe",ar:"وأشتري"},{t:"die Eier,",ar:"البيض"},{t:"die Tomaten",ar:"الطماطم"},{t:"und die Gurke.",ar:"والخيارة"}]},
    {spk:"Person2",de:"Der Käse ist da so teuer. Kaufst du den Käse im Supermarkt?",ar:"الجبنة هناك غالية جداً. أنت هتشتري الجبنة من السوبرماركت؟",
     tokens:[{t:"Der Käse",ar:"الجبنة"},{t:"ist da",ar:"هناك"},{t:"so teuer.",ar:"غالية جداً"},{t:"Kaufst du",ar:"أنت هتشتري"},{t:"den Käse",ar:"الجبنة"},{t:"im Supermarkt?",ar:"من السوبرماركت؟"}]},
    {spk:"Person1",de:"Ja, stimmt. Ich gehe zum Supermarkt und kaufe Käse, Öl und die Getränke.",ar:"أيوه، صح. أنا هروح السوبرماركت وأشتري جبنة وزيت والمشروبات.",
     tokens:[{t:"Ja, stimmt.",ar:"أيوه، صح"},{t:"Ich gehe",ar:"أنا هروح"},{t:"zum Supermarkt",ar:"للسوبرماركت"},{t:"und kaufe",ar:"وأشتري"},{t:"Käse,",ar:"جبنة"},{t:"Öl",ar:"زيت"},{t:"und die Getränke.",ar:"والمشروبات"}]}
  ]},
  {scene:"B",title:"Beim Essen 🍽️",lines:[
    {spk:"A",de:"Guten Appetit!",ar:"بالهنا والشفا!",tokens:[{t:"Guten Appetit!",ar:"بالهنا والشفا!"}]},
    {spk:"B",de:"Danke, gleichfalls!",ar:"وأنت كمان!",tokens:[{t:"Danke,",ar:"شكراً"},{t:"gleichfalls!",ar:"وأنت كمان!"}]},
    {spk:"C",de:"Schmeckt's?",ar:"عاجبك الأكل؟",tokens:[{t:"Schmeckt's?",ar:"عاجبك الأكل؟ / طعمه حلو؟"}]},
    {spk:"D",de:"Mmh, ja, das Fleisch schmeckt sehr gut!",ar:"مممه، أيوه، اللحمة لذيذة جداً!",tokens:[{t:"Mmh,",ar:"مممه"},{t:"ja,",ar:"أيوه"},{t:"das Fleisch",ar:"اللحمة"},{t:"schmeckt",ar:"بتتعجب / لذيذ"},{t:"sehr gut!",ar:"جداً"}]},
    {spk:"A",de:"Möchtet ihr noch ein Würstchen?",ar:"عايزين نقانق تاني؟",tokens:[{t:"Möchtet ihr",ar:"عايزين (أنتم)"},{t:"noch",ar:"تاني"},{t:"ein Würstchen?",ar:"نقانقة؟"}]},
    {spk:"B",de:"Ja, gerne, die Würstchen sind wirklich lecker.",ar:"أيوه، بكل سرور، النقانق لذيذة فعلاً.",tokens:[{t:"Ja, gerne,",ar:"أيوه، بكل سرور"},{t:"die Würstchen",ar:"النقانق"},{t:"sind wirklich",ar:"فعلاً"},{t:"lecker.",ar:"لذيذة"}]},
    {spk:"C",de:"Und du, Lukas?",ar:"وأنت يا لوكاس؟",tokens:[{t:"Und du,",ar:"وأنت"},{t:"Lukas?",ar:"يا لوكاس؟"}]},
    {spk:"D",de:"Nein, danke, ich bin satt.",ar:"لأ، شكراً، أنا شبعان.",tokens:[{t:"Nein, danke,",ar:"لأ، شكراً"},{t:"ich bin satt.",ar:"أنا شبعان"}]},
    {spk:"E",de:"Möchtest du Salat?",ar:"عايز سلطة؟",tokens:[{t:"Möchtest du",ar:"عايز (أنت)"},{t:"Salat?",ar:"سلطة؟"}]},
    {spk:"F",de:"Nein, danke. Ich esse keine Gurken.",ar:"لأ، شكراً. أنا مش باكل خيار.",tokens:[{t:"Nein, danke.",ar:"لأ، شكراً"},{t:"Ich esse",ar:"أنا باكل"},{t:"keine Gurken.",ar:"مفيش خيار"}]}
  ]},
  {scene:"C",title:"Maria, Nikolaj und Lina 👨‍👩‍👧",lines:[
    {spk:"Text",de:"Wir frühstücken morgens zusammen.",ar:"إحنا بنتفطر الصبح مع بعض.",
     tokens:[{t:"Wir",ar:"إحنا"},{t:"frühstücken",ar:"بنتفطر"},{t:"morgens",ar:"الصبح"},{t:"zusammen.",ar:"مع بعض"}]},
    {spk:"Text",de:"Mein Mann und ich essen Brot mit Käse oder Schinken. Lina isst Müsli mit Milch.",ar:"جوزي وأنا بناكل عيش بجبنة أو لحم مدخّن. لينا بتاكل موسلي بلبن.",
     tokens:[{t:"Mein Mann",ar:"جوزي"},{t:"und ich",ar:"وأنا"},{t:"essen",ar:"بناكل"},{t:"Brot",ar:"خبز"},{t:"mit Käse",ar:"بجبنة"},{t:"oder Schinken.",ar:"أو لحم مدخّن (شينكن)"},{t:"Lina isst",ar:"لينا بتاكل"},{t:"Müsli mit Milch.",ar:"موسلي بلبن"}]},
    {spk:"Text",de:"Am Mittag isst Lina im Kindergarten und Nikolaj isst in der Arbeit nur ein Brötchen.",ar:"الضهر لينا بتاكل في الحضانة ونيكولاي بيأكل في الشغل بس خبزة صغيرة.",
     tokens:[{t:"Am Mittag",ar:"الضهر"},{t:"isst Lina",ar:"لينا بتاكل"},{t:"im Kindergarten",ar:"في الحضانة"},{t:"und",ar:"و"},{t:"Nikolaj isst",ar:"نيكولاي بيأكل"},{t:"in der Arbeit",ar:"في الشغل"},{t:"nur",ar:"بس"},{t:"ein Brötchen.",ar:"خبزة صغيرة"}]},
    {spk:"Text",de:"Ich esse in der Kantine oft Nudeln oder eine Suppe.",ar:"أنا بآكل في الكانتينة كتير مكرونة أو شوربة.",
     tokens:[{t:"Ich esse",ar:"أنا بآكل"},{t:"in der Kantine",ar:"في الكانتينة"},{t:"oft",ar:"كتير"},{t:"Nudeln",ar:"مكرونة"},{t:"oder eine Suppe.",ar:"أو شوربة"}]},
    {spk:"Text",de:"Nachmittags esse ich manchmal ein Stück Schokolade.",ar:"بالعصر بآكل أحياناً قطعة شكولاتة.",
     tokens:[{t:"Nachmittags",ar:"بالعصر"},{t:"esse ich",ar:"بآكل"},{t:"manchmal",ar:"أحياناً"},{t:"ein Stück",ar:"قطعة"},{t:"Schokolade.",ar:"شكولاتة"}]},
    {spk:"Text",de:"Abends essen wir alle zusammen: Wir mögen gerne Fisch oder Fleisch mit Gemüse und Reis oder Kartoffeln.",ar:"بالليل بناكل كلنا مع بعض: بنحب سمك أو لحمة بخضار وأرز أو بطاطس.",
     tokens:[{t:"Abends",ar:"بالليل"},{t:"essen wir alle",ar:"بناكل كلنا"},{t:"zusammen:",ar:"مع بعض:"},{t:"Wir mögen gerne",ar:"بنحب"},{t:"Fisch oder Fleisch",ar:"سمك أو لحمة"},{t:"mit Gemüse",ar:"بخضار"},{t:"und Reis oder Kartoffeln.",ar:"وأرز أو بطاطس"}]}
  ]},
  {scene:"D",title:"Lars frühstückt 🍎",lines:[
    {spk:"Lars",de:"Von Montag bis Freitag frühstücke ich nur schnell und allein.",ar:"من الاتنين للجمعة بتفطر بسرعة ولوحدي.",
     tokens:[{t:"Von Montag bis Freitag",ar:"من الاتنين للجمعة"},{t:"frühstücke ich",ar:"بتفطر"},{t:"nur schnell",ar:"بسرعة بس"},{t:"und allein.",ar:"ولوحدي"}]},
    {spk:"Lars",de:"Ich bin schon um halb sechs wach. Vormittags esse ich dann oft noch einen Joghurt.",ar:"أنا صاحي الساعة 5:30. الصبح بآكل يوغرت تاني.",
     tokens:[{t:"Ich bin schon",ar:"أنا خلاص"},{t:"um halb sechs",ar:"الساعة 5:30"},{t:"wach.",ar:"صاحي"},{t:"Vormittags",ar:"الصبح"},{t:"esse ich dann",ar:"بآكل بعدين"},{t:"oft noch",ar:"كتير تاني"},{t:"einen Joghurt.",ar:"يوغرت"}]},
    {spk:"Lars",de:"Aber am Wochenende essen wir zusammen. Ich mag sehr gerne Obst: Äpfel, Birnen oder Bananen.",ar:"بس في الويك إند بناكل مع بعض. أنا بحب الفاكهة جداً: تفاح أو كمثرى أو موز.",
     tokens:[{t:"Aber am Wochenende",ar:"بس في الويك إند"},{t:"essen wir zusammen.",ar:"بناكل مع بعض"},{t:"Ich mag sehr gerne",ar:"أنا بحب جداً"},{t:"Obst:",ar:"الفاكهة:"},{t:"Äpfel,",ar:"تفاح"},{t:"Birnen",ar:"كمثرى"},{t:"oder Bananen.",ar:"أو موز"}]},
    {spk:"Lars",de:"Obst schmeckt gut und ist gesund. Lars mag Brötchen mit Marmelade.",ar:"الفاكهة لذيذة وصحية. لارس بيحب خبز صغير بمربى.",
     tokens:[{t:"Obst",ar:"الفاكهة"},{t:"schmeckt gut",ar:"لذيذة"},{t:"und ist gesund.",ar:"وصحية"},{t:"Lars mag",ar:"لارس بيحب"},{t:"Brötchen mit Marmelade.",ar:"خبز صغير بمربى"}]},
    {spk:"Lars",de:"Mittags essen wir meistens nichts. Am Nachmittag mögen wir gern Kuchen.",ar:"الضهر عادةً مش بناكل حاجة. بالعصر بنحب كيك.",
     tokens:[{t:"Mittags",ar:"الضهر"},{t:"essen wir",ar:"بناكل"},{t:"meistens nichts.",ar:"عادةً مش حاجة"},{t:"Am Nachmittag",ar:"بالعصر"},{t:"mögen wir gern",ar:"بنحب"},{t:"Kuchen.",ar:"كيك"}]},
    {spk:"Lars",de:"Abends essen wir oft Brot, Salat oder eine Suppe.",ar:"بالليل كتير بناكل خبز أو سلطة أو شوربة.",
     tokens:[{t:"Abends",ar:"بالليل"},{t:"essen wir oft",ar:"كتير بناكل"},{t:"Brot,",ar:"خبز"},{t:"Salat",ar:"سلطة"},{t:"oder eine Suppe.",ar:"أو شوربة"}]}
  ]},
  {scene:"E",title:"Max Schmidt — Koch 👨‍🍳",lines:[
    {spk:"Text",de:"Max Schmidt und sein Chef planen zusammen das Essen für die Woche.",ar:"ماكس شميت وشيفه بيخططوا الأكل للأسبوع مع بعض.",
     tokens:[{t:"Max Schmidt",ar:"ماكس شميت"},{t:"und sein Chef",ar:"وشيفه"},{t:"planen zusammen",ar:"بيخططوا مع بعض"},{t:"das Essen",ar:"الأكل"},{t:"für die Woche.",ar:"للأسبوع"}]},
    {spk:"Text",de:"Dann geht Max Schmidt auf den Markt. Er kauft Tomaten, Champignons und Salat.",ar:"بعدين ماكس يروح السوق. بيشتري طماطم وعيش الغراب وسلطة.",
     tokens:[{t:"Dann geht",ar:"بعدين يروح"},{t:"Max Schmidt",ar:"ماكس شميت"},{t:"auf den Markt.",ar:"السوق"},{t:"Er kauft",ar:"بيشتري"},{t:"Tomaten,",ar:"طماطم"},{t:"Champignons",ar:"عيش الغراب"},{t:"und Salat.",ar:"وسلطة"}]},
    {spk:"Text",de:"Kartoffeln und Zwiebeln braucht er auch. Dann kauft er noch frischen Fisch.",ar:"بيحتاج برضو بطاطس وبصل. وبعدين بيشتري سمك طازج.",
     tokens:[{t:"Kartoffeln",ar:"بطاطس"},{t:"und Zwiebeln",ar:"وبصل"},{t:"braucht er auch.",ar:"بيحتاج برضو"},{t:"Dann kauft er",ar:"وبعدين بيشتري"},{t:"noch frischen Fisch.",ar:"سمك طازج"}]},
    {spk:"Text",de:"Max Schmidt arbeitet seit zwei Jahren als Koch im Restaurant Esszimmer in der Altstadt von Konstanz.",ar:"ماكس شميت بيشتغل من سنتين طباخ في مطعم Esszimmer في وسط البلد في كونستانتز.",
     tokens:[{t:"Max Schmidt",ar:"ماكس شميت"},{t:"arbeitet",ar:"بيشتغل"},{t:"seit zwei Jahren",ar:"من سنتين"},{t:"als Koch",ar:"طباخ"},{t:"im Restaurant",ar:"في المطعم"},{t:"Esszimmer",ar:"إيسزيمر"},{t:"in der Altstadt",ar:"في وسط البلد"},{t:"von Konstanz.",ar:"في كونستانتز"}]},
    {spk:"Text",de:"Da gibt es jeden Tag ein anderes Fischgericht: Fische frisch aus dem Bodensee.",ar:"هناك كل يوم فيه طبق سمك مختلف: سمك طازة من بحيرة بودنزيه.",
     tokens:[{t:"Da gibt es",ar:"هناك في"},{t:"jeden Tag",ar:"كل يوم"},{t:"ein anderes",ar:"تانية مختلفة"},{t:"Fischgericht:",ar:"وجبة سمك:"},{t:"Fische frisch",ar:"سمك طازج"},{t:"aus dem Bodensee.",ar:"من بحيرة بودنزيه"}]},
    {spk:"Max",de:"Kochen ist mein Beruf, aber auch mein Hobby.",ar:"الطبخ مهنتي، بس برضو هوايتي.",
     tokens:[{t:"Kochen",ar:"الطبخ"},{t:"ist",ar:"هو"},{t:"mein Beruf,",ar:"مهنتي"},{t:"aber auch",ar:"بس برضو"},{t:"mein Hobby.",ar:"هوايتي"}]},
    {spk:"Max",de:"Ich arbeite gern in einem kleinen Team und die Kollegen sind sehr nett.",ar:"أنا بحب أشتغل في فريق صغير والزملاء طيبين جداً.",
     tokens:[{t:"Ich arbeite gern",ar:"بحب أشتغل"},{t:"in einem kleinen Team",ar:"في فريق صغير"},{t:"und die Kollegen",ar:"والزملاء"},{t:"sind sehr nett.",ar:"طيبين جداً"}]},
    {spk:"Max",de:"Kochen ist auch sehr kreativ – das macht viel Spaß.",ar:"الطبخ إبداعي جداً — وده ممتع قوي.",
     tokens:[{t:"Kochen ist",ar:"الطبخ"},{t:"auch sehr kreativ",ar:"إبداعي جداً"},{t:"– das macht",ar:"— وده"},{t:"viel Spaß.",ar:"ممتع قوي"}]},
    {spk:"Max",de:"Und die Arbeitszeiten sind nicht toll. Ich arbeite von 6 bis 15 Uhr oder von 13 bis 22 Uhr.",ar:"وساعات الشغل مش حلوة. بشتغل من 6 للـ3 العصر أو من 1 للـ10 بالليل.",
     tokens:[{t:"Und die Arbeitszeiten",ar:"وساعات الشغل"},{t:"sind nicht toll.",ar:"مش حلوة"},{t:"Ich arbeite",ar:"بشتغل"},{t:"von 6 bis 15 Uhr",ar:"من 6 للـ3 العصر"},{t:"oder",ar:"أو"},{t:"von 13 bis 22 Uhr.",ar:"من 1 للـ10 بالليل"}]}
  ]}
];

// Grammar topics
var GR_DATA4 = [
  {
    id:0,
    title:"Nominativ & Akkusativ — الحالة الفاعلية والمفعولية",
    sections:[
      {tag:"القاعدة",title:"الـ Artikel بيتغير في الـ Akkusativ",
       content:"الحالة بتقول وظيفة الاسم في الجملة. Nominativ للفاعل، أدواته der و die و das. و Akkusativ للمفعول به، أدواته den و die و das. واللي بيتغير في الحقيقة حاجة واحدة بس، المذكر: der بتبقى den. الباقي زي ما هو. زي Ich sehe den Mann، لأن Mann هنا مفعول به. جرب انت تعمل جملة فيها مفعول به.",
       table:{headers:["الجنس","Nominativ","Akkusativ","مثال Akkusativ"],rows:[
         ["مذكر","der Käse","den Käse","Ich kaufe den Käse."],
         ["محايد","das Brot","das Brot","Ich kaufe das Brot."],
         ["مؤنث","die Gurke","die Gurke","Ich kaufe die Gurke."],
         ["جمع","die Tomaten","die Tomaten","Ich kaufe die Tomaten."]
       ]}},
      {tag:"ein / kein في Akkusativ",title:"التغيير في المذكر فقط",
       table:{headers:["الجنس","Nominativ","Akkusativ"],rows:[
         ["مذكر","ein Käse / kein Käse","einen Käse / keinen Käse"],
         ["محايد","ein Brot / kein Brot","ein Brot / kein Brot"],
         ["مؤنث","eine Gurke / keine Gurke","eine Gurke / keine Gurke"],
         ["جمع","– / keine Tomaten","– / keine Tomaten"]
       ]},
       note:"في Akkusativ المذكر هو اللي بيتعب شوية. ein بتبقى einen، و kein بتبقى keinen، و der بتبقى den. المؤنث والمحايد ما بيتحركوش خالص، بيفضلوا زي ما هم. فلو الاسم مذكر ومفعول به، افتكر الـ n اللي بتزيد في الآخر. قولها في جملة من عندك."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Ich kaufe ___ Käse. (مذكر، مجهول)",opts:["ein","einen","der","den"],ans:1,explain:"مذكر Akkusativ مجهول → einen: Ich kaufe einen Käse."},
      {type:"mc",cat:"اختيار من متعدد",q:"Ich kaufe ___ Brot. (محايد، معروف)",opts:["das","den","dem","die"],ans:0,explain:"محايد Akkusativ لا يتغير → das: Ich kaufe das Brot."},
      {type:"mc",cat:"اختيار من متعدد",q:"Wir brauchen ___ Tomaten. (جمع، نفي)",opts:["kein","keine","keinen","keinem"],ans:1,explain:"جمع Akkusativ نفي → keine: Wir brauchen keine Tomaten."},
      {type:"mc",cat:"اختيار من متعدد",q:"Er kauft ___ Salat. (مذكر، نفي)",opts:["kein","keine","keinen","keinem"],ans:2,explain:"مذكر Akkusativ نفي → keinen: Er kauft keinen Salat."},
      {type:"mc",cat:"اختيار من متعدد",q:"Ich esse ___ Gurke. (مؤنث، مجهول)",opts:["ein","einen","eine","einer"],ans:2,explain:"مؤنث Akkusativ → eine (لا تتغير)"},
      {type:"fill",cat:"أكمل الجملة",q:"Ich kaufe ___ Käse im Supermarkt. (معروف، مذكر)",opts:["der","den","dem","die"],ans:1,explain:"مذكر Akkusativ معروف → den: Ich kaufe den Käse."},
      {type:"mc",cat:"صح أم خطأ",q:"Ich kaufe die Gurke. — هل ده Akkusativ صح؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! المؤنث لا يتغير في Akkusativ → die Gurke."},
      {type:"mc",cat:"صح أم خطأ",q:"Ich esse der Salat. — هل ده صح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! المذكر في Akkusativ → den وليس der: Ich esse den Salat."},
      {type:"trans",cat:"ترجمة",q:"أنا مش باكل سمك.",opts:["Ich esse keinen Fisch.","Ich esse kein Fisch.","Ich esse keine Fisch.","Ich esse nicht Fisch."],ans:0,explain:"Fisch مذكر Akkusativ نفي → keinen: Ich esse keinen Fisch."},
      {type:"trans",cat:"ترجمة",q:"إحنا بنشتري الخبز.",opts:["Wir kaufen das Brot.","Wir kaufen den Brot.","Wir kaufen die Brot.","Wir kaufen ein Brot."],ans:0,explain:"Brot محايد Akkusativ معروف → das (لا يتغير)"}
    ]
  },
  {
    id:1,
    title:"mögen & möchten — بيحب / يريد",
    sections:[
      {tag:"mögen — يحب",title:"تصريف mögen (الرغبة الدائمة)",
       table:{headers:["الضمير","التصريف","المعنى"],rows:[
         ["ich","mag","أنا بحب"],
         ["du","magst","أنت بتحب"],
         ["er/sie/es","mag","هو/هي بيحب"],
         ["wir","mögen","إحنا بنحب"],
         ["ihr","mögt","أنتم بتحبوا"],
         ["sie/Sie","mögen","هم/حضرتك بيحبوا"]
       ]},
       note:"عندك طريقتين تقول بتحب حاجة. Ich esse gern Schokolade، أو Ich mag Schokolade. المعنى قريب جدًا من بعض، بس gern بتيجي بعد الفعل، وبتدي إحساس إنك بتستمتع وانت بتعمل الحاجة، مش بس إنك بتحبها. جرب قول حاجة بتحبها بالطريقتين."},
      {tag:"möchten — يريد",title:"تصريف möchten (طلب شيء الآن)",
       table:{headers:["الضمير","التصريف","المعنى"],rows:[
         ["ich","möchte","أنا عايز"],
         ["du","möchtest","أنت عايز"],
         ["er/sie/es","möchte","هو/هي عايز"],
         ["wir","möchten","إحنا عايزين"],
         ["ihr","möchtet","أنتم عايزين"],
         ["sie/Sie","möchten","هم/حضرتك عايز"]
       ]},
       note:"فيه فرق صغير بين möchten و mögen. möchten طلب مؤدب في اللحظة دي، زي Ich möchte einen Kaffee، يعني عايز قهوة دلوقتي. و mögen حب ثابت، زي Ich mag Kaffee، يعني بتحب القهوة عمومًا. الطلب دلوقتي، والحب بيفضل. جرب تطلب حاجة بأدب دلوقتي."},
      {tag:"الفرق",title:"متى نستخدم كل واحد؟",
       rules:[
         {de:"Ich mag Kaffee.",ar:"أنا بحب القهوة. (عموماً)"},
         {de:"Ich möchte einen Kaffee, bitte.",ar:"عايز قهوة دلوقتي، من فضلك."},
         {de:"Er mag kein Fleisch.",ar:"هو مش بيحب اللحمة. (دايماً)"},
         {de:"Möchtest du noch etwas?",ar:"عايز حاجة تانية؟"}
       ]}
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Ich ___ Schokolade. (بيحب — ich)",opts:["mag","magst","mögen","möchte"],ans:0,explain:"mögen مع ich → mag: Ich mag Schokolade."},
      {type:"fill",cat:"أكمل الجملة",q:"Er ___ keine Pizza. (مش بيحب — er)",opts:["mag","magst","mögen","mögt"],ans:0,explain:"mögen مع er/sie/es → mag: Er mag keine Pizza."},
      {type:"fill",cat:"أكمل الجملة",q:"Wir ___ Fisch sehr gern. (بيحبوا — wir)",opts:["mag","magst","mögen","mögt"],ans:2,explain:"mögen مع wir → mögen: Wir mögen Fisch."},
      {type:"fill",cat:"أكمل الجملة",q:"Ich ___ einen Tee, bitte. (عايز — ich)",opts:["mag","möchte","möchten","möchtest"],ans:1,explain:"möchten مع ich → möchte: Ich möchte einen Tee."},
      {type:"fill",cat:"أكمل الجملة",q:"___ du noch ein Würstchen? (عايز — du)",opts:["Magst","Möchtest","Möchten","Mögt"],ans:1,explain:"möchten مع du → möchtest: Möchtest du noch ein Würstchen?"},
      {type:"mc",cat:"اختيار من متعدد",q:"هل mögen أو möchten؟ 'بحب الأرز في العموم'",opts:["Ich möchte Reis.","Ich mag Reis.","Ich mag einen Reis.","Ich möchten Reis."],ans:1,explain:"حب دائم → mögen: Ich mag Reis."},
      {type:"mc",cat:"اختيار من متعدد",q:"هل mögen أو möchten؟ 'عايز شاي دلوقتي'",opts:["Ich mag einen Tee.","Ich möchten Tee.","Ich möchte einen Tee.","Ich mag Tee gern."],ans:2,explain:"طلب الآن → möchten: Ich möchte einen Tee."},
      {type:"mc",cat:"صح أم خطأ",q:"Du magst = Du möchtest — معناهم واحد؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! mag = حب دائم / möchtest = طلب الآن"}
    ]
  },
  {
    id:2,
    title:"Verben mit Akkusativ — أفعال المفعول به",
    sections:[
      {tag:"القاعدة",title:"أفعال بتحتاج Akkusativ",
       content:"بعض الأفعال بتحتاج مفعول به مباشر في حالة Akkusativ، وإلا الكلام يبقى ناقص. عشان تعرف المفعول به، اسأل wen يعني مين، لو الحد شخص، أو was يعني إيه، لو الحاجة حاجة. زي Ich kaufe das Buch، الكتاب هنا هو اللي وقع عليه الفعل. جرب تسأل wen على جملة سمعتها.",
       rules:[
         {de:"brauchen — يحتاج",ar:"Wir brauchen einen Salat."},
         {de:"haben — يملك",ar:"Ich habe keinen Käse mehr."},
         {de:"machen — يعمل",ar:"Er macht einen Salat."},
         {de:"kochen — يطبخ",ar:"Sie kocht die Suppe."},
         {de:"essen — يأكل",ar:"Ich esse das Fleisch."},
         {de:"kaufen — يشتري",ar:"Wir kaufen die Getränke."},
         {de:"nehmen — ياخد",ar:"Er nimmt den Schinken."},
         {de:"mögen — يحب",ar:"Ich mag die Schokolade."},
         {de:"möchten — يريد",ar:"Ich möchte ein Würstchen."}
       ]},
      {tag:"Akkusativ جدول",title:"ازاي تتصرف الـ Artikel؟",
       table:{headers:["الجنس","bestimmt","unbestimmt","Negation"],rows:[
         ["مذكر","den","einen","keinen"],
         ["محايد","das","ein","kein"],
         ["مؤنث","die","eine","keine"],
         ["جمع","die","–","keine"]
       ]}}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Wir brauchen ___ Tomaten. (جمع، مجهول)",opts:["die","den","–","eine"],ans:2,explain:"جمع مجهول في Akkusativ → بدون artikel (–): Wir brauchen Tomaten."},
      {type:"mc",cat:"اختيار من متعدد",q:"Er kauft ___ Fisch. (مذكر، مجهول)",opts:["ein","einen","der","den"],ans:1,explain:"مذكر Akkusativ مجهول → einen: Er kauft einen Fisch."},
      {type:"fill",cat:"أكمل الجملة",q:"Sie kocht ___ Suppe. (مؤنث، معروف)",opts:["die","der","das","den"],ans:0,explain:"مؤنث Akkusativ لا يتغير → die: Sie kocht die Suppe."},
      {type:"mc",cat:"اختيار من متعدد",q:"'Was brauchen wir?' — ما معنى السؤال؟",opts:["مين بنحتاج؟","إيه اللي بنحتاجه؟","فين بنروح؟","إمتى بنشتري؟"],ans:1,explain:"was = إيه — السؤال عن المفعول به"},
      {type:"trans",cat:"ترجمة",q:"إحنا بنشتري المشروبات.",opts:["Wir kaufen die Getränke.","Wir kaufen den Getränke.","Wir kaufen das Getränk.","Wir kaufen eine Getränke."],ans:0,explain:"Getränke جمع Akkusativ معروف → die (لا تتغير)"},
      {type:"fill",cat:"أكمل الجملة",q:"Ich nehme ___ Schinken. (مذكر، معروف)",opts:["der","den","dem","die"],ans:1,explain:"مذكر Akkusativ معروف → den: Ich nehme den Schinken."},
      {type:"mc",cat:"اختيار من متعدد",q:"مين من الأفعال دي بيحتاج Akkusativ؟",opts:["gehen","kommen","kaufen","wohnen"],ans:2,explain:"kaufen = يشتري → يحتاج مفعول به: Ich kaufe den Apfel."},
      {type:"trans",cat:"ترجمة",q:"أنا مش عايز خبز.",opts:["Ich möchte kein Brot.","Ich möchte keinen Brot.","Ich möchte keine Brot.","Ich mag kein Brot nicht."],ans:0,explain:"Brot محايد → kein في Akkusativ: Ich möchte kein Brot."}
    ]
  },
  {
    id:3,
    title:"Positionen im Satz — ترتيب الجملة",
    sections:[
      {tag:"القاعدة",title:"الفعل دايماً في الموضع الثاني",
       content:"الفعل المصرف عنده مكان ثابت، الموضع التاني، ما بيتزحزحش. إنما الفاعل مرن، ممكن ييجي قبله أو بعده. Ich lerne heute Deutsch، و Heute lerne ich Deutsch، نفس المعنى بالظبط. اللي بدأ الجملة هو اللي بيزق الفاعل لورا. جرب انت تبدا بكلمة heute وقول جملتك.",
       table:{headers:["الموضع 1","الموضع 2 (الفعل)","باقي الجملة"],rows:[
         ["Lina","isst","morgens Müsli."],
         ["Morgens","isst","Lina Müsli."],
         ["Ich","kaufe","den Käse im Supermarkt."],
         ["Im Supermarkt","kaufe","ich den Käse."]
       ]},
       note:"لو بدأت الجملة بكلمة زي Morgens، يعني في الصباح، فهي خدت المكان الأول لوحدها. والفعل isst لازم يفضل في الموضع التاني، فمفيش مكان للفاعل غير بعده. Morgens isst Lina ein Brot. لو قلت Lina قبل الفعل، الترتيب يبوظ. جرب انت تبدا بوقت وتشوف الفاعل بيروح فين."},
      {tag:"W-Fragen",title:"أسئلة W تساعد في فهم النصوص",
       rules:[
         {de:"Wer? = من؟",ar:"Wer arbeitet hier? — مين بيشتغل هنا؟"},
         {de:"Was? = إيه؟",ar:"Was macht er? — هو بيعمل إيه؟"},
         {de:"Wo? = فين؟",ar:"Wo arbeitet er? — هو بيشتغل فين؟"},
         {de:"Wann? = إمتى؟",ar:"Wann arbeitet er? — هو بيشتغل إمتى؟"},
         {de:"Wie? = إزاي؟",ar:"Wie findet er seinen Beruf? — بيحب شغله إزاي؟"}
       ]}
    ],
    quiz:[
      {type:"order",cat:"رتّب الكلمات",q:"رتّب: kaufe / im Supermarkt / ich / den Käse",opts:["Ich kaufe den Käse im Supermarkt.","Kaufe ich den Käse im Supermarkt.","Ich den Käse kaufe im Supermarkt.","Den Käse ich kaufe im Supermarkt."],ans:0,explain:"الفعل في الموضع 2 → Ich kaufe den Käse im Supermarkt."},
      {type:"order",cat:"رتّب الكلمات",q:"رتّب: Lina / Müsli / isst / morgens",opts:["Morgens isst Lina Müsli.","Morgens Lina isst Müsli.","Isst morgens Lina Müsli.","Lina Müsli isst morgens."],ans:0,explain:"لو بدأنا بـ Morgens: الفعل يبقى في الموضع 2 → Morgens isst Lina Müsli."},
      {type:"mc",cat:"اختيار من متعدد",q:"أنهي سؤال W بيسأل عن المهنة؟",opts:["Wer?","Was?","Wo?","Wie?"],ans:1,explain:"Was macht er beruflich? = هو شغله إيه؟ — Was بيسأل عن الشيء أو الفعل"},
      {type:"mc",cat:"اختيار من متعدد",q:"الفعل في الجملة الألمانية بييجي في الموضع؟",opts:["الأول","الثاني","الثالث","الأخير"],ans:1,explain:"الفعل دايماً في الموضع الثاني في الجملة العادية"},
      {type:"mc",cat:"اختيار من متعدد",q:"'Wann arbeitet er?' — بيسأل عن إيه؟",opts:["المكان","الشخص","الوقت","السبب"],ans:2,explain:"Wann = إمتى — بيسأل عن الوقت"},
      {type:"mc",cat:"صح أم خطأ",q:"'Morgens isst Lina Müsli.' — الجملة دي صح؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! الفعل (isst) في الموضع 2 حتى لما Morgens بتيجي الأول."}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ4 = [
  {type:"mc",section:"الطعام — Lebensmittel",q:"ما الـ Artikel الصحيح لكلمة Käse؟",opts:["der","die","das","den"],a:"der"},
  {type:"mc",section:"الطعام — Lebensmittel",q:"ما الـ Artikel الصحيح لكلمة Milch؟",opts:["der","die","das","den"],a:"die"},
  {type:"mc",section:"الطعام — Lebensmittel",q:"ما الـ Artikel الصحيح لكلمة Brot؟",opts:["der","die","das","den"],a:"das"},
  {type:"mc",section:"الطعام — Lebensmittel",q:"ما الـ Artikel الصحيح لكلمة Apfel؟",opts:["der","die","das","den"],a:"der"},
  {type:"mc",section:"الطعام — Lebensmittel",q:"ما معنى das Hähnchen؟",opts:["السمك","الدجاج","اللحم","النقانق"],a:"الدجاج"},
  {type:"mc",section:"الطعام — Lebensmittel",q:"ما معنى die Wurst؟",opts:["الجبنة","النقانق / السجق","الخبز","الزبدة"],a:"النقانق / السجق"},
  {type:"mc",section:"المشروبات — Getränke",q:"ما الـ Artikel الصحيح لكلمة Saft؟",opts:["der","die","das","den"],a:"der"},
  {type:"mc",section:"المشروبات — Getränke",q:"ما معنى das Getränk؟",opts:["الطعام","المشروب","الفاكهة","الخضار"],a:"المشروب"},
  {type:"mc",section:"المحلات — Geschäfte",q:"ما معنى die Bäckerei؟",opts:["الجزارة","المطعم","المخبز","السوبرماركت"],a:"المخبز"},
  {type:"mc",section:"المحلات — Geschäfte",q:"ما معنى die Metzgerei؟",opts:["المخبز","الجزارة","الكشك","المطعم"],a:"الجزارة"},
  {type:"mc",section:"Nominativ & Akkusativ",q:"Ich kaufe ___ Käse. (مذكر، مجهول)",opts:["ein","einen","der","den"],a:"einen"},
  {type:"mc",section:"Nominativ & Akkusativ",q:"Ich esse ___ Brot. (محايد، معروف)",opts:["den","das","die","dem"],a:"das"},
  {type:"mc",section:"Nominativ & Akkusativ",q:"Wir kaufen ___ Tomaten. (جمع، نفي)",opts:["kein","keine","keinen","keinem"],a:"keine"},
  {type:"mc",section:"Nominativ & Akkusativ",q:"Er kauft ___ Salat. (مذكر، نفي)",opts:["kein","keine","keinen","keinem"],a:"keinen"},
  {type:"mc",section:"Nominativ & Akkusativ",q:"Sie braucht ___ Gurke. (مؤنث، مجهول)",opts:["ein","einen","eine","einer"],a:"eine"},
  {type:"mc",section:"mögen & möchten",q:"Ich ___ Schokolade. (بيحب، دائم)",opts:["mag","magst","möchte","mögen"],a:"mag"},
  {type:"mc",section:"mögen & möchten",q:"___ du noch ein Würstchen?",opts:["Magst","Möchtest","Mögen","Möchten"],a:"Möchtest"},
  {type:"mc",section:"mögen & möchten",q:"Wir ___ Fisch sehr gern.",opts:["mag","magst","mögen","mögt"],a:"mögen"},
  {type:"mc",section:"mögen & möchten",q:"'بحب القهوة في العموم' — أي جملة صحيحة؟",opts:["Ich möchte Kaffee.","Ich mag Kaffee.","Ich mag einen Kaffee.","Ich möchte keinen Kaffee."],a:"Ich mag Kaffee."},
  {type:"mc",section:"Verben mit Akkusativ",q:"الفعل 'kaufen' بيحتاج إيه بعده؟",opts:["Nominativ","Akkusativ","Dativ","لا شيء"],a:"Akkusativ"},
  {type:"mc",section:"Verben mit Akkusativ",q:"Ich nehme ___ Schinken. (مذكر، معروف)",opts:["der","den","dem","die"],a:"den"},
  {type:"mc",section:"Positionen im Satz",q:"الفعل في الجملة الألمانية بييجي في الموضع؟",opts:["1","2","3","الأخير"],a:"2"},
  {type:"mc",section:"Positionen im Satz",q:"رتّب الجملة وابدأ بـ Morgens: Morgens / isst / Müsli / Lina",opts:["Morgens Müsli isst Lina.","Morgens isst Lina Müsli.","Morgens Lina isst Müsli.","Isst Lina morgens Müsli."],a:"Morgens isst Lina Müsli."},
  {type:"mc",section:"الأوزان والتعبيرات",q:"ما معنى das Kilo؟",opts:["الجرام","الكيلوجرام","اللتر","البيكت"],a:"الكيلوجرام"},
  {type:"mc",section:"الأوزان والتعبيرات",q:"ما معنى die Dose؟",opts:["الزجاجة","الكيس","العلبة","الصندوق"],a:"العلبة"},
  {type:"mc",section:"عند الشراء",q:"'Was kostet das?' — ما معناها؟",opts:["فين ده؟","بكام ده؟","إيه ده؟","كام واحد؟"],a:"بكام ده؟"},
  {type:"mc",section:"عند الشراء",q:"'Ich möchte 100 Gramm Schinken.' — أنا عايز؟",opts:["100 جرام جبنة","100 جرام لحم مدخّن (شينكن)","100 جرام سمك","100 جرام فراخ"],a:"100 جرام لحم مدخّن (شينكن)"},
  {type:"mc",section:"عند الأكل",q:"ما معنى 'Guten Appetit!'؟",opts:["مع السلامة","بالهنا والشفا","أهلاً وسهلاً","شكراً جزيلاً"],a:"بالهنا والشفا"},
  {type:"mc",section:"عند الأكل",q:"ما معنى 'Ich bin satt.'؟",opts:["أنا جعان","أنا مش بحب","أنا شبعان","أنا مش عايز"],a:"أنا شبعان"},
  {type:"mc",section:"عند الأكل",q:"'Schmeckt's?' — ما معناها؟",opts:["عايز تاني؟","بيكلف كام؟","عاجبك الأكل؟","خلص؟"],a:"عاجبك الأكل؟"},
  {type:"mc",section:"وصف الطعام",q:"ما معنى lecker؟",opts:["مر","حامض","لذيذ","حار"],a:"لذيذ"},
  {type:"mc",section:"وصف الطعام",q:"ما معنى süß؟",opts:["حامض","حلو","مالح","مر"],a:"حلو"},
  {type:"mc",section:"وصف الطعام",q:"ما معنى frisch؟",opts:["قديم","مجمد","طازج","مطبوخ"],a:"طازج"},
  {type:"mc",section:"وجبات اليوم",q:"ما معنى das Frühstück؟",opts:["الغداء","العشاء","الفطار","وجبة خفيفة"],a:"الفطار"},
  {type:"mc",section:"وجبات اليوم",q:"ما معنى das Mittagessen؟",opts:["الفطار","الغداء","العشاء","السحور"],a:"الغداء"},
  {type:"mc",section:"وجبات اليوم",q:"Zum Frühstück esse ich ___ (وقت الفطار)",opts:["morgens","mittags","abends","nachts"],a:"morgens"},
];
