// Lesson 3 — Plätze, Verkehr, Weg, Events
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W3 = [
  {de:"der Mensch",      ar:"الإنسان / الشخص",       cat:"stadttour", art:"der", pl:"die Menschen",     ex:"Der Mensch ist sehr wichtig.",          exar:"الإنسان مهم جداً."},
  {de:"das Haus",        ar:"البيت",                  cat:"stadttour", art:"das", pl:"die Häuser",        ex:"Das Haus ist sehr groß.",                exar:"البيت كبير جداً."},
  {de:"das Rathaus",     ar:"مبنى البلدية",           cat:"stadttour", art:"das", pl:"die Rathäuser",     ex:"Das Rathaus ist sehr alt.",              exar:"البلدية قديمة جداً."},
  {de:"das Konzerthaus", ar:"دار الحفلات",            cat:"stadttour", art:"das", pl:"die Konzerthäuser", ex:"Das Konzerthaus ist sehr bekannt.",      exar:"دار الحفلات مشهورة."},
  {de:"die Kirche",      ar:"الكنيسة",                cat:"stadttour", art:"die", pl:"die Kirchen",       ex:"Die Kirche ist sehr schön.",             exar:"الكنيسة جميلة جداً."},
  {de:"der Turm",        ar:"البرج",                  cat:"stadttour", art:"der", pl:"die Türme",         ex:"Der Turm ist 132 Meter hoch.",           exar:"البرج ارتفاعه 132 متر."},
  {de:"das Hotel",       ar:"الفندق",                 cat:"stadttour", art:"das", pl:"die Hotels",        ex:"Das Hotel ist sehr komfortabel.",        exar:"الفندق مريح جداً."},
  {de:"die Brücke",      ar:"الجسر / الكوبري",        cat:"stadttour", art:"die", pl:"die Brücken",       ex:"Die Brücke ist 12 Kilometer lang.",      exar:"الجسر طوله 12 كيلومتر."},
  {de:"der Park",        ar:"الحديقة العامة",          cat:"stadttour", art:"der", pl:"die Parks",         ex:"Der Park ist sehr groß.",                exar:"الحديقة كبيرة جداً."},
  {de:"der Markt",       ar:"السوق",                  cat:"stadttour", art:"der", pl:"die Märkte",        ex:"Der Markt ist jeden Tag offen.",         exar:"السوق مفتوح كل يوم."},
  {de:"der Bahnhof",     ar:"محطة القطار",             cat:"stadttour", art:"der", pl:"die Bahnhöfe",      ex:"Der Bahnhof ist sehr groß.",             exar:"محطة القطار كبيرة."},
  {de:"der Hafen",       ar:"الميناء",                cat:"stadttour", art:"der", pl:"die Häfen",         ex:"Der Hafen von Hamburg ist bekannt.",     exar:"ميناء هامبورغ مشهور."},
  {de:"der See",         ar:"البحيرة",                cat:"stadttour", art:"der", pl:"die Seen",          ex:"Der See ist sehr schön.",                exar:"البحيرة جميلة."},
  {de:"der Fluss",       ar:"النهر",                  cat:"stadttour", art:"der", pl:"die Flüsse",        ex:"Der Fluss heißt Weser.",                exar:"اسم النهر فيزر."},
  {de:"das Meer",        ar:"البحر",                  cat:"stadttour", art:"das", pl:"die Meere",         ex:"Das Meer ist sehr groß.",                exar:"البحر كبير جداً."},
  {de:"die Station",     ar:"المحطة",                 cat:"stadttour", art:"die", pl:"die Stationen",     ex:"Die Station ist nicht weit.",            exar:"المحطة مش بعيدة."},
  {de:"der Ort",         ar:"المكان / البلدة",         cat:"stadttour", art:"der", pl:"die Orte",          ex:"Das ist ein schöner Ort.",               exar:"ده مكان جميل."},
  {de:"sehen",           ar:"يرى / يشوف",             cat:"stadttour",             ex:"Da sieht man den Hafen.",               exar:"من هنا بتشوف الميناء."},
  {de:"interessant",     ar:"مثير للاهتمام",           cat:"stadttour",             ex:"Das Museum ist sehr interessant.",       exar:"المتحف مثير للاهتمام."},
  {de:"schön",           ar:"جميل",                   cat:"stadttour",             ex:"Hamburg ist sehr schön.",                exar:"هامبورغ جميلة جداً."},
  {de:"der Meter",       ar:"المتر",                  cat:"masse",     art:"der", pl:"die Meter",         ex:"Der Turm ist 132 Meter hoch.",           exar:"البرج ارتفاعه 132 متر."},
  {de:"der Kilometer",   ar:"الكيلومتر",              cat:"masse",     art:"der", pl:"die Kilometer",     ex:"Die Brücke ist 12 Kilometer lang.",      exar:"الجسر طوله 12 كيلومتر."},
  {de:"lang",            ar:"طويل",                   cat:"masse",                 ex:"Die Brücke ist lang.",                  exar:"الجسر طويل."},
  {de:"breit",           ar:"عريض",                   cat:"masse",                 ex:"Das Rathaus ist 111 Meter breit.",       exar:"البلدية عرضها 111 متر."},
  {de:"hoch",            ar:"عالٍ",                   cat:"masse",                 ex:"Der Turm ist 132 Meter hoch.",           exar:"البرج ارتفاعه 132 متر."},
  {de:"groß",            ar:"كبير",                   cat:"masse",                 ex:"Der Hafen ist sehr groß.",               exar:"الميناء كبير جداً."},
  {de:"klein",           ar:"صغير",                   cat:"masse",                 ex:"Das Hotel ist klein.",                   exar:"الفندق صغير."},
  {de:"alt",             ar:"قديم",                   cat:"masse",                 ex:"Das Rathaus ist über 120 Jahre alt.",    exar:"البلدية عمرها أكتر من 120 سنة."},
  {de:"über",            ar:"أكتر من",                cat:"masse",                 ex:"Das Haus ist über 100 Jahre alt.",       exar:"البيت عمره أكتر من 100 سنة."},
  {de:"der Euro",        ar:"اليورو",                 cat:"masse",     art:"der", pl:"die Euros",          ex:"Das Ticket kostet 11 Euro.",             exar:"التذكرة بـ 11 يورو."},
  {de:"zu Fuß gehen",    ar:"يمشي على قدميه",         cat:"verkehr",               ex:"Ich gehe zu Fuß.",                      exar:"أنا بمشي على قدمي."},
  {de:"das Fahrrad",     ar:"الدراجة",                cat:"verkehr",   art:"das", pl:"die Fahrräder",      ex:"Ich fahre Fahrrad.",                     exar:"أنا بركب الدراجة."},
  {de:"der Bus",         ar:"الأتوبيس",               cat:"verkehr",   art:"der", pl:"die Busse",          ex:"Der Bus fährt zum Bahnhof.",             exar:"الأتوبيس رايح المحطة."},
  {de:"die Straßenbahn", ar:"الترام",                 cat:"verkehr",   art:"die", pl:"die Straßenbahnen",  ex:"Die Straßenbahn ist Nummer 42.",         exar:"الترام رقم 42."},
  {de:"der Zug",         ar:"القطار",                 cat:"verkehr",   art:"der", pl:"die Züge",           ex:"Der Zug fährt nach Berlin.",             exar:"القطار رايح برلين."},
  {de:"die U-Bahn",      ar:"المترو",                 cat:"verkehr",   art:"die", pl:"die U-Bahnen",       ex:"Die U-Bahn ist schnell.",                exar:"المترو سريع."},
  {de:"die S-Bahn",      ar:"قطار الضواحي",           cat:"verkehr",   art:"die", pl:"die S-Bahnen",       ex:"Die S-Bahn fährt in die Innenstadt.",    exar:"قطار الضواحي رايح وسط البلد."},
  {de:"das Schiff",      ar:"السفينة",                cat:"verkehr",   art:"das", pl:"die Schiffe",        ex:"Das Schiff fährt nach Hamburg.",         exar:"السفينة رايحة هامبورغ."},
  {de:"das Flugzeug",    ar:"الطيارة",                cat:"verkehr",   art:"das", pl:"die Flugzeuge",      ex:"Das Flugzeug ist sehr schnell.",         exar:"الطيارة سريعة جداً."},
  {de:"die Fahrkarte",   ar:"التذكرة",                cat:"verkehr",   art:"die", pl:"die Fahrkarten",     ex:"Die Fahrkarte kostet 11 Euro.",          exar:"التذكرة بـ 11 يورو."},
  {de:"schnell",         ar:"سريع",                   cat:"verkehr",               ex:"Der Zug ist sehr schnell.",              exar:"القطار سريع جداً."},
  {de:"nach",            ar:"إلى",                    cat:"verkehr",               ex:"Der Zug fährt nach Berlin.",             exar:"القطار رايح برلين."},
  {de:"der Weg",         ar:"الطريق",                 cat:"weg",       art:"der", pl:"die Wege",           ex:"Wie komme ich zum Bahnhof?",             exar:"إزاي أوصل المحطة؟"},
  {de:"rechts",          ar:"يمين",                   cat:"weg",                   ex:"Gehen Sie rechts.",                     exar:"اتجه يمين."},
  {de:"links",           ar:"شمال",                   cat:"weg",                   ex:"Gehen Sie links.",                      exar:"اتجه شمال."},
  {de:"geradeaus",       ar:"على طول",                cat:"weg",                   ex:"Gehen Sie immer geradeaus.",            exar:"امشي على طول."},
  {de:"zuerst",          ar:"أول",                    cat:"weg",                   ex:"Gehen Sie zuerst rechts.",              exar:"اتجه أول يمين."},
  {de:"dann",            ar:"وبعدين",                 cat:"weg",                   ex:"Dann gehen Sie geradeaus.",             exar:"وبعدين امشي على طول."},
  {de:"die Mitte",       ar:"المنتصف",                cat:"weg",       art:"die",                          ex:"Das Hotel ist in der Mitte.",            exar:"الفندق في النص."},
  {de:"der Plan",        ar:"الخريطة",                cat:"weg",       art:"der", pl:"die Pläne",           ex:"Haben Sie einen Plan?",                  exar:"عندك خريطة؟"},
  {de:"das Ziel",        ar:"الوجهة",                 cat:"weg",       art:"das", pl:"die Ziele",           ex:"Das Ziel ist der Bahnhof.",              exar:"الوجهة هي المحطة."},
  {de:"zeigen",          ar:"يشير",                   cat:"weg",                   ex:"Zeigen Sie mir den Weg.",               exar:"وريني الطريق."},
  {de:"richtig",         ar:"صح",                     cat:"weg",                   ex:"Ist das richtig?",                      exar:"ده صح؟"},
  {de:"genau",           ar:"بالظبط",                 cat:"weg",                   ex:"Ja, genau.",                            exar:"أيوه، بالظبط."},
  {de:"ganz einfach",    ar:"سهل جداً",               cat:"weg",                   ex:"Das ist ganz einfach.",                 exar:"ده سهل جداً."},
  {de:"das Event",       ar:"الإيفنت",                cat:"events",    art:"das", pl:"die Events",          ex:"Das Event ist sehr interessant.",        exar:"الإيفنت مثير للاهتمام."},
  {de:"das Festival",    ar:"المهرجان",               cat:"events",    art:"das", pl:"die Festivals",       ex:"Das Festival ist in Hamburg.",           exar:"المهرجان في هامبورغ."},
  {de:"das Ticket",      ar:"التذكرة",                cat:"events",    art:"das", pl:"die Tickets",         ex:"Das Ticket kostet 40 Euro.",             exar:"التذكرة بـ 40 يورو."},
  {de:"das Publikum",    ar:"الجمهور",                cat:"events",    art:"das",                           ex:"Das Publikum ist sehr groß.",            exar:"الجمهور كتير جداً."},
  {de:"der Besucher",    ar:"الزائر",                 cat:"events",    art:"der", pl:"die Besucher",        ex:"530 Besucher kommen täglich.",           exar:"530 زائر كل يوم."},
  {de:"der Gast",        ar:"الضيف",                  cat:"events",    art:"der", pl:"die Gäste",           ex:"Der Gast kommt aus München.",            exar:"الضيف جاي من ميونخ."},
  {de:"das Konzert",     ar:"الحفلة الموسيقية",        cat:"events",    art:"das", pl:"die Konzerte",        ex:"Das Konzert beginnt um 19:00 Uhr.",     exar:"الحفلة بتبدأ الساعة 7 بالليل."},
  {de:"das Orchester",   ar:"الأوركسترا",             cat:"events",    art:"das", pl:"die Orchester",       ex:"Das Orchester spielt Mozart.",           exar:"الأوركسترا بتعزف موزارت."},
  {de:"der Film",        ar:"الفيلم",                 cat:"events",    art:"der", pl:"die Filme",           ex:"Der Film ist sehr gut.",                 exar:"الفيلم كويس جداً."},
  {de:"der Schauspieler",ar:"الممثل",                 cat:"events",    art:"der", pl:"die Schauspieler",    ex:"Der Schauspieler ist berühmt.",          exar:"الممثل مشهور."},
  {de:"der Star",        ar:"النجم",                  cat:"events",    art:"der", pl:"die Stars",           ex:"Der Star kommt aus Amerika.",            exar:"النجم جاي من أمريكا."},
  {de:"der Regisseur",   ar:"المخرج",                 cat:"events",    art:"der", pl:"die Regisseure",      ex:"Der Regisseur macht einen neuen Film.",  exar:"المخرج بيعمل فيلم جديد."},
  {de:"die Ausstellung", ar:"المعرض",                 cat:"events",    art:"die", pl:"die Ausstellungen",   ex:"Die Ausstellung ist interessant.",       exar:"المعرض مثير للاهتمام."},
  {de:"finden",          ar:"يجد / يعتقد",            cat:"events",                ex:"Findest du das Konzert gut?",           exar:"بتحب الحفلة؟"},
  {de:"die Jahreszeit",  ar:"الفصل",                  cat:"jahreszeiten",art:"die",pl:"die Jahreszeiten",  ex:"Welche Jahreszeit magst du?",            exar:"أنهي فصل بتحبه؟"},
  {de:"der Frühling",    ar:"الربيع",                 cat:"jahreszeiten",art:"der",                        ex:"Im Frühling ist es schön.",              exar:"في الربيع الجو جميل."},
  {de:"der Sommer",      ar:"الصيف",                  cat:"jahreszeiten",art:"der",                        ex:"Im Sommer schwimme ich gern.",           exar:"في الصيف بحب أسبح."},
  {de:"der Herbst",      ar:"الخريف",                 cat:"jahreszeiten",art:"der",                        ex:"Im Herbst fahre ich Fahrrad.",           exar:"في الخريف بركب الدراجة."},
  {de:"der Winter",      ar:"الشتاء",                 cat:"jahreszeiten",art:"der",                        ex:"Im Winter ist es kalt.",                 exar:"في الشتاء الجو بارد."},
  {de:"der Monat",       ar:"الشهر",                  cat:"jahreszeiten",art:"der",pl:"die Monate",         ex:"Welchen Monat magst du?",                exar:"أنهي شهر بتحبه؟"},
  {de:"der Januar",      ar:"يناير",                  cat:"jahreszeiten",art:"der",                        ex:"Im Januar ist es sehr kalt.",            exar:"في يناير الجو بارد جداً."},
  {de:"der Februar",     ar:"فبراير",                 cat:"jahreszeiten",art:"der",                        ex:"Im Februar gibt es Schnee.",             exar:"في فبراير بيكون في تلج."},
  {de:"der März",        ar:"مارس",                   cat:"jahreszeiten",art:"der",                        ex:"Im März beginnt der Frühling.",          exar:"في مارس بيبدأ الربيع."},
  {de:"der April",       ar:"أبريل",                  cat:"jahreszeiten",art:"der",                        ex:"Im April regnet es oft.",                exar:"في أبريل بتنزل أمطار."},
  {de:"der Mai",         ar:"مايو",                   cat:"jahreszeiten",art:"der",                        ex:"Im Mai ist es sehr schön.",              exar:"في مايو الجو جميل."},
  {de:"der Juni",        ar:"يونيو",                  cat:"jahreszeiten",art:"der",                        ex:"Im Juni beginnt der Sommer.",            exar:"في يونيو بيبدأ الصيف."},
  {de:"der Juli",        ar:"يوليو",                  cat:"jahreszeiten",art:"der",                        ex:"Im Juli ist es sehr heiß.",              exar:"في يوليو الجو حار جداً."},
  {de:"der August",      ar:"أغسطس",                  cat:"jahreszeiten",art:"der",                        ex:"Im August fahre ich in Urlaub.",         exar:"في أغسطس بسافر إجازة."},
  {de:"der September",   ar:"سبتمبر",                 cat:"jahreszeiten",art:"der",                        ex:"Im September beginnt der Herbst.",       exar:"في سبتمبر بيبدأ الخريف."},
  {de:"der Oktober",     ar:"أكتوبر",                 cat:"jahreszeiten",art:"der",                        ex:"Im Oktober sind die Blätter bunt.",      exar:"في أكتوبر الأوراق ملونة."},
  {de:"der November",    ar:"نوفمبر",                 cat:"jahreszeiten",art:"der",                        ex:"Im November ist es oft kalt.",           exar:"في نوفمبر الجو بارد."},
  {de:"der Dezember",    ar:"ديسمبر",                 cat:"jahreszeiten",art:"der",                        ex:"Im Dezember feiern wir Weihnachten.",    exar:"في ديسمبر بنحتفل بالكريسماس."},
  {de:"Entschuldigung!", ar:"لو سمحت! / آسف!",        cat:"wendungen3", ex:"Entschuldigung, wo ist der Bahnhof?",  exar:"لو سمحت، فين المحطة؟"},
  {de:"Wo ist bitte …?", ar:"فين … من فضلك؟",           cat:"wendungen3", ex:"Wo ist bitte das Hotel?",              exar:"فين الفندق من فضلك؟"},
  {de:"Vielen Dank!",    ar:"شكراً جزيلاً!",          cat:"wendungen3", ex:"Vielen Dank! Auf Wiedersehen.",        exar:"شكراً جزيلاً! مع السلامة."},
  {de:"Bitte, gern.",    ar:"بكل سرور.",              cat:"wendungen3", ex:"Bitte, gern. Hier ist der Park.",      exar:"بكل سرور. الحديقة هنا."},
  {de:"Ja, genau.",      ar:"أيوه، بالظبط.",          cat:"wendungen3", ex:"Ist das das Rathaus? Ja, genau.",      exar:"ده البلدية؟ أيوه، بالظبط."},
  {de:"Was ist das?",    ar:"ده إيه؟",                cat:"wendungen3", ex:"Was ist das? Das ist ein Museum.",     exar:"ده إيه؟ ده متحف."},
  {de:"heute",           ar:"النهارده",               cat:"wendungen3", ex:"Heute ist kein Test!",                 exar:"النهارده مفيش اختبار!"},
  {de:"jetzt",           ar:"دلوقتي",                 cat:"wendungen3", ex:"Jetzt aber schnell!",                  exar:"بسرعة دلوقتي!"},
  {de:"okay",            ar:"أوكي / تمام",             cat:"wendungen3", ex:"Okay, das ist richtig.",               exar:"أوكي، ده صح."},
  {de:"das Glück",       ar:"الحظ",                   cat:"wendungen3", art:"das", ex:"So ein Glück!",             exar:"يا حظي!"},
  {de:"die Gruppe",      ar:"المجموعة",               cat:"wendungen3", art:"die", pl:"die Gruppen", ex:"Die Gruppe ist groß.", exar:"المجموعة كبيرة."},
  {de:"das Bild",        ar:"الصورة",                 cat:"wendungen3", art:"das", pl:"die Bilder",  ex:"Das Bild ist schön.",  exar:"الصورة جميلة."},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"da", ar:"هناك", cat:"fragen3", ex:"Da ist der Hafen.", exar:"هناك الميناء."},
  {de:"sehen", ar:"يشوف", cat:"fragen3", note:"er sieht (شاذ)", conj:["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], ex:"Da sieht man den Hafen.", exar:"من هناك تشوف الميناء."},
  {de:"man", ar:"الواحد / الناس (فاعل عام)", cat:"fragen3", ex:"Da sieht man den Hafen.", exar:"من هناك الواحد يشوف الميناء."},
  {de:"den", ar:"الـ (للمذكر لما يكون مفعول)", cat:"fragen3", note:"der ← den", ex:"Ich sehe den Hafen.", exar:"أنا شايف الميناء."},
  {de:"finden", ar:"يلاقي / شايف إن (رأي)", cat:"fragen3", conj:["finde", "findest", "findet", "finden", "findet", "finden"], ex:"Findest du das Konzert gut?", exar:"شايف الحفلة حلوة؟"},
  {de:"kalt", ar:"برد / بارد", cat:"fragen3", ex:"Im Winter ist es sehr kalt.", exar:"في الشتا الجو برد جداً."},
];

// Vocabulary categories
const CATS3 = [
  { key:"stadttour",    name:"جولة في المدينة",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"masse",        name:"المقاييس والأوصاف",      icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H3"/><path d="M10 12H3"/><path d="M10 18H3"/><polyline points="15 13 17 15 21 11"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"verkehr",      name:"وسائل المواصلات",        icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"weg",          name:"الاتجاهات والطريق",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"events",       name:"الفعاليات والترفيه",      icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"jahreszeiten", name:"الفصول والشهور",          icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"wendungen3",   name:"تعبيرات مهمة",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"fragen3", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#14b8a6", bg:"#ccfbf1" },
];

// Textbook exercises quiz
const BOOK_QUIZ3 = [
  // ── A tour of the city ──
  { type:"mc", section:"جولة في المدينة", q:"ما الـ Artikel الصحيح لكلمة Rathaus؟", opts:["der","die","das","den"], a:"das" },
  { type:"mc", section:"جولة في المدينة", q:"ما الـ Artikel الصحيح لكلمة Brücke؟", opts:["der","die","das","den"], a:"die" },
  { type:"mc", section:"جولة في المدينة", q:"ما الـ Artikel الصحيح لكلمة Bahnhof؟", opts:["der","die","das","den"], a:"der" },
  { type:"mc", section:"جولة في المدينة", q:"ما الـ Artikel الصحيح لكلمة Kirche؟", opts:["der","die","das","den"], a:"die" },
  { type:"mc", section:"جولة في المدينة", q:"ما الـ Artikel الصحيح لكلمة Hafen؟", opts:["der","die","das","den"], a:"der" },
  { type:"mc", section:"جولة في المدينة", q:"ما الـ Artikel الصحيح لكلمة Meer؟", opts:["der","die","das","den"], a:"das" },
  { type:"mc", section:"جولة في المدينة", q:"ما معنى: Das Rathaus ist sehr alt.", opts:["البلدية سريعة","البلدية كبيرة","البلدية قديمة","البلدية جميلة"], a:"البلدية قديمة" },
  { type:"mc", section:"جولة في المدينة", q:"'Da sieht man den Hafen.' — ما معناها؟", opts:["الميناء بعيد","من هنا بتشوف الميناء","الميناء مغلق","روح الميناء"], a:"من هنا بتشوف الميناء" },

  // ── Measurements ──
  { type:"mc", section:"المقاييس والأوصاف", q:"Der Turm ist 132 Meter _____.", opts:["lang","breit","hoch","groß"], a:"hoch" },
  { type:"mc", section:"المقاييس والأوصاف", q:"Die Brücke ist 12 Kilometer _____.", opts:["hoch","breit","lang","alt"], a:"lang" },
  { type:"mc", section:"المقاييس والأوصاف", q:"Das Haus ist über 100 Jahre _____.", opts:["hoch","lang","breit","alt"], a:"alt" },
  { type:"mc", section:"المقاييس والأوصاف", q:"Das Rathaus ist 111 Meter _____.", opts:["hoch","lang","breit","alt"], a:"breit" },
  { type:"mc", section:"المقاييس والأوصاف", q:"ما معنى: Der Hafen ist sehr groß.", opts:["الميناء سريع","الميناء جميل","الميناء كبير","الميناء قديم"], a:"الميناء كبير" },

  // ── Articles ──
  { type:"mc", section:"الـ Artikel — bestimmt / unbestimmt / kein", q:"Das ist ___ Hafen. (مجهول، مذكر)", opts:["ein","eine","der","das"], a:"ein" },
  { type:"mc", section:"الـ Artikel — bestimmt / unbestimmt / kein", q:"Das ist ___ Kirche. (مجهول، مؤنث)", opts:["ein","einen","eine","die"], a:"eine" },
  { type:"mc", section:"الـ Artikel — bestimmt / unbestimmt / kein", q:"Das ist ___ Rathaus. (نفي، محايد)", opts:["kein","keine","nicht","ein"], a:"kein" },
  { type:"mc", section:"الـ Artikel — bestimmt / unbestimmt / kein", q:"Das sind ___ Schiffe. (نفي، جمع)", opts:["kein","keine","nicht","die"], a:"keine" },
  { type:"mc", section:"الـ Artikel — bestimmt / unbestimmt / kein", q:"___ Brücke heißt Alsterbrücke. (معروف)", opts:["Eine","Ein","Die","Der"], a:"Die" },
  { type:"mc", section:"الـ Artikel — bestimmt / unbestimmt / kein", q:"Nein, das ist ___ Museum, das ist ein Theater.", opts:["kein","keine","nicht","ein"], a:"kein" },

  // ── Means of transport ──
  { type:"mc", section:"وسائل المواصلات", q:"ما الـ Artikel الصحيح لكلمة U-Bahn؟", opts:["der","die","das","den"], a:"die" },
  { type:"mc", section:"وسائل المواصلات", q:"ما الـ Artikel الصحيح لكلمة Flugzeug؟", opts:["der","die","das","den"], a:"das" },
  { type:"mc", section:"وسائل المواصلات", q:"Der Zug fährt _____ Berlin.", opts:["in","nach","zu","von"], a:"nach" },
  { type:"mc", section:"وسائل المواصلات", q:"ما معنى 'zu Fuß gehen'؟", opts:["يركب الأتوبيس","يركب الدراجة","يمشي على قدميه","يسوق عربية"], a:"يمشي على قدميه" },

  // ── Directions ──
  { type:"mc", section:"الاتجاهات والطريق", q:"ما معنى 'geradeaus'؟", opts:["يمين","شمال","على طول","وراء"], a:"على طول" },
  { type:"mc", section:"الاتجاهات والطريق", q:"Imperativ mit Sie — أي جملة صحيحة؟", opts:["Sie gehen links.","Geh links!","Gehen Sie links.","Geht links."], a:"Gehen Sie links." },
  { type:"mc", section:"الاتجاهات والطريق", q:"_____ Sie zuerst rechts und dann geradeaus.", opts:["Machen","Gehen","Nehmen","Zeigen"], a:"Gehen" },
  { type:"mc", section:"الاتجاهات والطريق", q:"ما معنى 'Ja, genau.'؟", opts:["لأ، خطأ","أيوه، بالظبط","مش متأكد","شكراً"], a:"أيوه، بالظبط" },

  // ── Events ──
  { type:"mc", section:"الفعاليات والترفيه", q:"ما الـ Artikel الصحيح لكلمة Konzert؟", opts:["der","die","das","den"], a:"das" },
  { type:"mc", section:"الفعاليات والترفيه", q:"ما معنى 'das Ticket'؟", opts:["الفندق","التذكرة","الجسر","المهرجان"], a:"التذكرة" },
  { type:"mc", section:"الفعاليات والترفيه", q:"ما الـ Artikel الصحيح لكلمة Festival؟", opts:["der","die","das","den"], a:"das" },
  { type:"mc", section:"الفعاليات والترفيه", q:"'Findest du das Konzert gut?' — ما معناها؟", opts:["امتى الحفلة؟","فين الحفلة؟","بتحب الحفلة؟","كام التذكرة؟"], a:"بتحب الحفلة؟" },

  // ── Seasons and months ──
  { type:"mc", section:"الفصول والشهور", q:"ما الفصل الذي يأتي بعد الصيف؟", opts:["der Frühling","der Winter","der Herbst","der Januar"], a:"der Herbst" },
  { type:"mc", section:"الفصول والشهور", q:"'Im _____ ist es sehr kalt.' (الشتاء)", opts:["Sommer","Herbst","Frühling","Winter"], a:"Winter" },
  { type:"mc", section:"الفصول والشهور", q:"أنهي شهر هو الشهر الثالث؟", opts:["der Februar","der März","der April","der Januar"], a:"der März" },
  { type:"mc", section:"الفصول والشهور", q:"'Ich fotografiere gern im Winter.' — ما معناها؟", opts:["بحب أسبح في الشتاء","بحب أصوّر في الشتاء","بحب أقرأ في الشتاء","بحب أطبخ في الشتاء"], a:"بحب أصوّر في الشتاء" },
  { type:"mc", section:"الفصول والشهور", q:"في أنهي شهر يبدأ الربيع؟", opts:["في يناير","في مارس","في يوليو","في أكتوبر"], a:"في مارس" },

  // ── Important expressions ──
  { type:"mc", section:"تعبيرات مهمة", q:"ما معنى 'Entschuldigung'؟", opts:["شكراً","مع السلامة","معلش / آسف","أهلاً"], a:"معلش / آسف" },
  { type:"mc", section:"تعبيرات مهمة", q:"'Das ist ganz einfach.' — ما معناها؟", opts:["ده صعب جداً","ده مش صح","ده سهل جداً","ده كبير جداً"], a:"ده سهل جداً" },
  { type:"mc", section:"تعبيرات مهمة", q:"'Vielen Dank!' — ما معناها؟", opts:["مع السلامة","شكراً جزيلاً","أهلاً وسهلاً","آسف"], a:"شكراً جزيلاً" },
];

// Reading dialogues
var _RD_L3=[
  {scene:"A",title:"Der Bahnhof 🚂",lines:[
    {spk:"Text",de:"In 8 Stunden nach Warschau, in 6 Stunden nach München,",ar:"في 8 ساعات لوارسو، في 6 ساعات لميونخ،",
     tokens:[{t:"In 8 Stunden",ar:"في 8 ساعات"},{t:"nach",ar:"إلى"},{t:"Warschau,",ar:"وارسو"},{t:"in 6 Stunden",ar:"في 6 ساعات"},{t:"nach",ar:"إلى"},{t:"München,",ar:"ميونخ"}]},
    {spk:"Text",de:"in 5 Stunden nach Kopenhagen, in 2 Stunden nach Berlin.",ar:"في 5 ساعات لكوبنهاغن، في ساعتين لبرلين.",
     tokens:[{t:"in 5 Stunden",ar:"في 5 ساعات"},{t:"nach",ar:"إلى"},{t:"Kopenhagen,",ar:"كوبنهاغن"},{t:"in 2 Stunden",ar:"في ساعتين"},{t:"nach",ar:"إلى"},{t:"Berlin.",ar:"برلين"}]},
    {spk:"Text",de:"Jeden Tag fahren hier 720 Züge.",ar:"كل يوم بيمشي من هنا 720 قطار.",
     tokens:[{t:"Jeden Tag",ar:"كل يوم"},{t:"fahren",ar:"بيمشوا"},{t:"hier",ar:"هنا"},{t:"720",ar:"سبعمئة وعشرون"},{t:"Züge.",ar:"قطار"}]}
  ]},
  {scene:"B",title:"Die Elbphilharmonie 🎵",lines:[
    {spk:"Text",de:"Die Elbphilharmonie ist der Star in Hamburg.",ar:"الإلب فيلهارموني هو نجم هامبورغ.",
     tokens:[{t:"Die Elbphilharmonie",ar:"الإلب فيلهارموني (دار أوبرا)"},{t:"ist",ar:"هو"},{t:"der Star",ar:"النجم"},{t:"in Hamburg.",ar:"في هامبورغ"}]},
    {spk:"Text",de:"Bauzeit: 9 Jahre (2007 bis 2016)",ar:"مدة البناء: 9 سنين (2007 لـ 2016)",
     tokens:[{t:"Bauzeit:",ar:"مدة البناء"},{t:"9 Jahre",ar:"9 سنوات"},{t:"(2007 bis 2016)",ar:"من 2007 لـ 2016"}]},
    {spk:"Text",de:"Kosten: 866 Millionen Euro",ar:"التكلفة: 866 مليون يورو",
     tokens:[{t:"Kosten:",ar:"التكلفة"},{t:"866 Millionen",ar:"ثمانمئة وستة وستون مليون"},{t:"Euro",ar:"يورو"}]},
    {spk:"Text",de:"Im ersten Jahr (2017) 4,5 Millionen Besucher und 600 Konzerte.",ar:"في السنة الأولى (2017) 4.5 مليون زائر و600 حفلة.",
     tokens:[{t:"Im ersten Jahr",ar:"في السنة الأولى"},{t:"(2017)",ar:"2017"},{t:"4,5 Millionen",ar:"أربعة ونصف مليون"},{t:"Besucher",ar:"زائر"},{t:"und",ar:"و"},{t:"600 Konzerte.",ar:"ستمئة حفلة"}]}
  ]},
  {scene:"C",title:"Der Hafen ⚓",lines:[
    {spk:"Text",de:"12.000 Schiffe pro Jahr!",ar:"12,000 سفينة في السنة!",
     tokens:[{t:"12.000",ar:"اثنا عشر ألف"},{t:"Schiffe",ar:"سفينة"},{t:"pro Jahr!",ar:"في السنة"}]},
    {spk:"Text",de:"Bis zum Meer sind es von Hamburg circa 100 km.",ar:"المسافة من هامبورغ للبحر حوالي 100 كم.",
     tokens:[{t:"Bis zum Meer",ar:"حتى البحر"},{t:"sind es",ar:"المسافة"},{t:"von Hamburg",ar:"من هامبورغ"},{t:"circa",ar:"حوالي"},{t:"100 km.",ar:"مئة كيلومتر"}]},
    {spk:"Text",de:"Die Schiffe fahren auf dem Fluss Elbe.",ar:"السفن بتمشي على نهر إلبه.",
     tokens:[{t:"Die Schiffe",ar:"السفن"},{t:"fahren",ar:"بتمشي"},{t:"auf dem Fluss",ar:"على نهر"},{t:"Elbe.",ar:"إلبه"}]},
    {spk:"Text",de:"Die Schiffe fahren in 175 Länder.",ar:"السفن بتروح لـ 175 دولة.",
     tokens:[{t:"Die Schiffe",ar:"السفن"},{t:"fahren",ar:"بتروح"},{t:"in",ar:"إلى"},{t:"175",ar:"مئة وخمسة وسبعون"},{t:"Länder.",ar:"دولة"}]}
  ]},
  {scene:"D",title:"Der Michel ⛪",lines:[
    {spk:"Text",de:"Der Michel ist das Symbol von Hamburg.",ar:"الميشيل هو رمز هامبورغ.",
     tokens:[{t:"Der Michel",ar:"الميشيل (كنيسة مشهورة)"},{t:"ist",ar:"هو"},{t:"das Symbol",ar:"الرمز"},{t:"von Hamburg.",ar:"بتاع هامبورغ"}]},
    {spk:"Text",de:"Hier ist Platz für 2.500 Menschen.",ar:"فيه مكان لـ 2,500 شخص.",
     tokens:[{t:"Hier ist",ar:"هنا يوجد"},{t:"Platz",ar:"مكان"},{t:"für",ar:"لـ"},{t:"2.500",ar:"ألفان وخمسمئة"},{t:"Menschen.",ar:"شخص"}]},
    {spk:"Text",de:"Der Turm ist 132 m hoch.",ar:"البرج ارتفاعه 132 متر.",
     tokens:[{t:"Der Turm",ar:"البرج"},{t:"ist",ar:"هو"},{t:"132 m",ar:"مئة واثنان وثلاثون متراً"},{t:"hoch.",ar:"ارتفاعاً"}]},
    {spk:"Text",de:"Da sieht man den Hafen.",ar:"من هناك بتشوف الميناء.",
     tokens:[{t:"Da",ar:"من هناك"},{t:"sieht man",ar:"بتشوف / يرى المرء"},{t:"den Hafen.",ar:"الميناء"}]}
  ]},
  {scene:"E",title:"Das Rathaus 🏛️",lines:[
    {spk:"Text",de:"Es ist über 120 Jahre alt und 111 Meter breit.",ar:"عمره أكتر من 120 سنة وعرضه 111 متر.",
     tokens:[{t:"Es ist",ar:"هو"},{t:"über",ar:"أكتر من"},{t:"120 Jahre",ar:"مئة وعشرون سنة"},{t:"alt",ar:"قديم / عمره"},{t:"und",ar:"و"},{t:"111 Meter",ar:"مئة وأحد عشر متراً"},{t:"breit.",ar:"عرضاً"}]},
    {spk:"Text",de:"Der Turm in der Mitte ist 112 Meter hoch.",ar:"البرج في المنتصف ارتفاعه 112 متر.",
     tokens:[{t:"Der Turm",ar:"البرج"},{t:"in der Mitte",ar:"في المنتصف"},{t:"ist",ar:"هو"},{t:"112 Meter",ar:"مئة واثنا عشر متراً"},{t:"hoch.",ar:"ارتفاعاً"}]}
  ]},
  {scene:"F",title:"Die Taxifahrt 🚕",lines:[
    {spk:"Tourist",de:"Guten Tag. Zum Hotel Michel bitte.",ar:"أهلاً. للفندق ميشيل من فضلك.",
     tokens:[{t:"Guten Tag.",ar:"أهلاً"},{t:"Zum Hotel",ar:"للفندق"},{t:"Michel",ar:"ميشيل"},{t:"bitte.",ar:"من فضلك"}]},
    {spk:"Fahrer",de:"Moin. Hotel Michel, okay. Kennen Sie Hamburg?",ar:"صباح الخير. فندق ميشيل، أوكي. عارف هامبورغ؟",
     tokens:[{t:"Moin.",ar:"صباح الخير (لهجة هامبورغ)"},{t:"Hotel Michel,",ar:"فندق ميشيل"},{t:"okay.",ar:"أوكي"},{t:"Kennen Sie Hamburg?",ar:"عارف هامبورغ؟"}]},
    {spk:"Tourist",de:"Nein.",ar:"لأ.",tokens:[{t:"Nein.",ar:"لأ"}]},
    {spk:"Fahrer",de:"Na, das ist der Bahnhof.",ar:"إيه، ده محطة القطار.",
     tokens:[{t:"Na,",ar:"إيه"},{t:"das ist",ar:"ده"},{t:"der Bahnhof.",ar:"محطة القطار"}]},
    {spk:"Fahrer",de:"Und das hier rechts ist die Kunsthalle. Das ist ein Museum.",ar:"وده على اليمين الكونستهاله. ده متحف.",
     tokens:[{t:"Und das hier rechts",ar:"وده هنا على اليمين"},{t:"ist die Kunsthalle.",ar:"هو الكونستهاله"},{t:"Das ist ein Museum.",ar:"ده متحف"}]},
    {spk:"Tourist",de:"Interessant. Und wie heißt der See?",ar:"مثير للاهتمام. وإيه اسم البحيرة دي؟",
     tokens:[{t:"Interessant.",ar:"مثير للاهتمام"},{t:"Und wie heißt",ar:"وإيه اسم"},{t:"der See?",ar:"البحيرة؟"}]},
    {spk:"Fahrer",de:"See? Das ist kein See, das ist ein Fluss. Der Fluss heißt Alster.",ar:"بحيرة؟ ده مش بحيرة، ده نهر. اسمه ألستر.",
     tokens:[{t:"See?",ar:"بحيرة؟"},{t:"Das ist kein See,",ar:"ده مش بحيرة"},{t:"das ist ein Fluss.",ar:"ده نهر"},{t:"Der Fluss heißt Alster.",ar:"النهر اسمه ألستر"}]},
    {spk:"Tourist",de:"Ach so. Und was ist das? Ist das eine Kirche?",ar:"آه فاهم. وده إيه؟ ده كنيسة؟",
     tokens:[{t:"Ach so.",ar:"آه فاهم"},{t:"Und was ist das?",ar:"وده إيه؟"},{t:"Ist das eine Kirche?",ar:"ده كنيسة؟"}]},
    {spk:"Fahrer",de:"Nein, das ist das Rathaus.",ar:"لأ، ده مبنى البلدية.",
     tokens:[{t:"Nein,",ar:"لأ"},{t:"das ist das Rathaus.",ar:"ده مبنى البلدية"}]},
    {spk:"Tourist",de:"Ah ja.",ar:"آه أوكي.",tokens:[{t:"Ah ja.",ar:"آه، أوكي"}]},
    {spk:"Fahrer",de:"Hier ist eine Kirche. Das ist die Michaeliskirche. Wir sagen der Michel.",ar:"هنا كنيسة. دي كنيسة ميخائيل. إحنا بنقولها الميشيل.",
     tokens:[{t:"Hier ist eine Kirche.",ar:"هنا كنيسة"},{t:"Das ist die Michaeliskirche.",ar:"دي كنيسة ميخائيل"},{t:"Wir sagen der Michel.",ar:"إحنا بنقول الميشيل"}]},
    {spk:"Tourist",de:"Ah, sehr schön.",ar:"آه، جميل جداً.",tokens:[{t:"Ah, sehr schön.",ar:"آه، جميل جداً"}]},
    {spk:"Fahrer",de:"Und da ist auch schon das Hotel.",ar:"وهناك خلاص الفندق.",
     tokens:[{t:"Und da ist auch schon",ar:"وهناك خلاص"},{t:"das Hotel.",ar:"الفندق"}]}
  ]},
  {scene:"G",title:"Wo ist der Park? 🗺️",lines:[
    {spk:"Tourist",de:"Entschuldigung, wo ist der Park?",ar:"معلش، فين الحديقة؟",
     tokens:[{t:"Entschuldigung,",ar:"معلش"},{t:"wo ist",ar:"فين"},{t:"der Park?",ar:"الحديقة؟"}]},
    {spk:"Passant",de:"Gehen Sie rechts und dann geradeaus. Da ist der Park.",ar:"اتجه يمين وبعدين على طول. الحديقة هناك.",
     tokens:[{t:"Gehen Sie rechts",ar:"اتجه يمين"},{t:"und dann geradeaus.",ar:"وبعدين على طول"},{t:"Da ist der Park.",ar:"الحديقة هناك"}]},
    {spk:"Tourist",de:"Vielen Dank!",ar:"شكراً جزيلاً!",
     tokens:[{t:"Vielen Dank!",ar:"شكراً جزيلاً"}]}
  ]}
];

// Grammar topics
var GR_DATA3 = [
  {
    id:0,
    title:"Artikel — bestimmt / unbestimmt / Negation",
    sections:[
      {tag:"القاعدة",title:"ثلاثة أنواع من الـ Artikel",content:"عندنا تلات أنواع من الأدوات، وكل نوع له شغلانة. bestimmt للحاجة المعروفة، أدواتها der و die و das. و unbestimmt للحاجة اللي لسه بنذكرها أول مرة، أدواتها ein للمذكر والمحايد، و eine للمؤنث، والجمع بيمشي من غير أداة خالص. و Negation للنفي، أدواتها kein و keine. المعروف der، والجديد ein، والمنفي kein. جرب انت تحط أداة على كلمة جديدة.",
       table:{headers:["الجنس","مجهول (ein)","معروف (der)","نفي (kein)"],rows:[["مذكر","Das ist ein Hafen.","Das ist der Hafen.","Das ist kein Bahnhof."],["محايد","Das ist ein Hotel.","Das Hotel heißt Linde.","Das ist kein Rathaus."],["مؤنث","Das ist eine Brücke.","Die Brücke heißt Alsterbrücke.","Das ist keine Straße."],["جمع","Das sind Schiffe.","Die Schiffe sind im Hafen.","Das sind keine Autos."]]}},
      {tag:"متى نستخدم؟",title:"الفرق بين المعروف والمجهول",rules:[{de:"Das ist ein Museum.",ar:"ده متحف. (مجهول)"},{de:"Das Museum ist sehr alt.",ar:"المتحف قديم. (معروف)"},{de:"Das ist kein Museum.",ar:"ده مش متحف. (نفي)"},{de:"Das sind keine Autos.",ar:"دول مش عربيات. (نفي جمع)"}]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Das ist ___ Bahnhof. (معروف، مذكر)",opts:["ein","der","eine","kein"],ans:1,explain:"المذكر المعروف → der"},
      {type:"mc",cat:"اختيار من متعدد",q:"Das ist ___ Hotel. (مجهول، محايد)",opts:["ein","das","eine","der"],ans:0,explain:"المحايد المجهول → ein"},
      {type:"mc",cat:"اختيار من متعدد",q:"Das ist ___ Kirche. (مؤنث، مجهول)",opts:["ein","der","eine","die"],ans:2,explain:"المؤنث المجهول → eine"},
      {type:"mc",cat:"اختيار من متعدد",q:"Das ist ___ Rathaus. (نفي، محايد)",opts:["kein","keine","nicht","ein"],ans:0,explain:"النفي للمحايد → kein"},
      {type:"mc",cat:"اختيار من متعدد",q:"Das sind ___ Schiffe. (نفي، جمع)",opts:["kein","keine","nicht","die"],ans:1,explain:"النفي للجمع → keine"},
      {type:"mc",cat:"صح أم خطأ",q:"Das ist keine Brücke. — هل keine صح؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"Brücke مؤنث والنفي للمؤنث → keine"},
      {type:"trans",cat:"ترجمة",q:"ده مش فندق.",opts:["Das ist kein Hotel.","Das ist keine Hotel.","Das ist nicht Hotel.","Das ist ein kein Hotel."],ans:0,explain:"Hotel محايد → kein"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Brücke heißt Alsterbrücke.",opts:["Ein","Eine","Die","Der"],ans:2,explain:"مؤنث معروف → Die"},
      {type:"fill",cat:"أكمل الجملة",q:"Das ist ___ Museum. Nein, das ist ___ Museum.",opts:["ein / kein","der / kein","eine / keine","ein / nicht"],ans:0,explain:"مجهول محايد → ein، النفي → kein"},
      {type:"trans",cat:"ترجمة",q:"دول مش عربيات.",opts:["Das sind keine Autos.","Das ist kein Auto.","Das sind nicht Autos.","Das sind kein Autos."],ans:0,explain:"جمع + نفي → keine"}
    ]
  },
  {
    id:1,
    title:"Imperativ mit Sie — الأمر الرسمي",
    sections:[
      {tag:"القاعدة",title:"تعليمات بطريقة رسمية",content:"لو بتطلب من حد باحترام، الأمر بيبقى بسيط. الفعل الأول، وبعده Sie، وبعدهم الباقي: Kommen Sie bitte. شكله شبه السؤال، الفعل برضه في الأول، لكن المعنى طلب مؤدب مش استفسار. جرب تطلب من حد يدخل بأدب، وقولها بنغمة هادية.",
       table:{headers:["الفعل","الأمر الرسمي","المعنى"],rows:[["gehen","Gehen Sie links.","اتجه شمال."],["fahren","Fahren Sie rechts.","اتجه يمين."],["nehmen","Nehmen Sie die U-Bahn.","خد المترو."],["gehen","Gehen Sie geradeaus.","امشي على طول."]]}},
      {tag:"الاتجاهات",title:"تعليمات الطريق",rules:[{de:"Gehen Sie zuerst rechts und dann geradeaus.",ar:"اتجه أول يمين وبعدين على طول."},{de:"Nehmen Sie die erste Straße links.",ar:"خد الشارع الأول شمال."},{de:"Da ist der Bahnhof!",ar:"المحطة هناك!"}]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"اتجه يمين. (رسمي)",opts:["Geh rechts!","Gehen Sie rechts.","Sie gehen rechts.","Fahren rechts Sie."],ans:1,explain:"Imperativ mit Sie: فعل + Sie"},
      {type:"mc",cat:"اختيار من متعدد",q:"خد المترو. (رسمي)",opts:["Sie nehmen die U-Bahn.","Nehmen Sie die U-Bahn.","Nehmen die U-Bahn Sie.","Die U-Bahn nehmen."],ans:1,explain:"Imperativ: فعل أولاً → Nehmen Sie"},
      {type:"fill",cat:"أكمل التعليمة",q:"_____ Sie zuerst rechts.",opts:["Gehen","Gehe","Geht","Sie gehen"],ans:0,explain:"Imperativ mit Sie → Gehen Sie"},
      {type:"mc",cat:"صح أم خطأ",q:"Sie fahren rechts. — هل ده Imperativ؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! ده جملة عادية. الصح: Fahren Sie rechts."},
      {type:"order",cat:"رتّب الكلمات",q:"Sie / links / Gehen",opts:["Sie Gehen links.","links Sie Gehen.","Gehen Sie links.","Gehen links Sie."],ans:2,explain:"Imperativ: فعل + Sie → Gehen Sie links."},
      {type:"trans",cat:"ترجمة",q:"امشي على طول. (رسمي)",opts:["Gehen Sie geradeaus.","Sie gehen geradeaus.","Geh geradeaus!","Geradeaus gehen Sie."],ans:0,explain:"Imperativ mit Sie → Gehen Sie geradeaus."},
      {type:"mc",cat:"اختيار من متعدد",q:"أي جملة هي Imperativ mit Sie؟",opts:["Sie gehen zum Bahnhof.","Gehen Sie zum Bahnhof.","Er geht zum Bahnhof.","Ich gehe zum Bahnhof."],ans:1,explain:"الفعل أولاً + Sie → Gehen Sie zum Bahnhof."},
      {type:"trans",cat:"ترجمة",q:"وريني الطريق. (رسمي)",opts:["Zeigen Sie mir den Weg.","Sie zeigen mir den Weg.","Zeig mir den Weg!","Weg zeigen Sie."],ans:0,explain:"Imperativ mit Sie: Zeigen Sie mir den Weg."}
    ]
  },
  {
    id:2,
    title:"Adjektiv mit sein — الصفة مع يكون",
    sections:[
      {tag:"القاعدة",title:"وصف الأماكن والأشياء",content:"لو عايز توصف حاجة، الدنيا سهلة. الاسم الأول، بعده ist لو واحد، أو sind لو جمع، وبعدين الصفة: Das Zimmer ist groß. وخد بالك، الصفة هنا واقفة زي ما هي، ما بتاخدش نهاية ولا بتتغير. جرب توصف أوضتك انت، قولها كده بالظبط.",
       rules:[{de:"Der Turm ist 132 Meter hoch.",ar:"البرج ارتفاعه 132 متر."},{de:"Der Hafen ist groß.",ar:"الميناء كبير."},{de:"Die Brücke ist 12 Kilometer lang.",ar:"الجسر طوله 12 كيلومتر."},{de:"Das Rathaus ist sehr alt.",ar:"البلدية قديمة جداً."}]},
      {tag:"الصفات الشائعة",title:"صفات بنستخدمها كتير",
       table:{headers:["الصفة","المعنى","مثال"],rows:[["groß","كبير","Der Markt ist groß."],["klein","صغير","Das Hotel ist klein."],["alt","قديم","Das Rathaus ist über 120 Jahre alt."],["schön","جميل","Hamburg ist sehr schön."],["interessant","مثير للاهتمام","Das Museum ist interessant."],["lang","طويل","Die Brücke ist lang."],["hoch","عالٍ","Der Turm ist hoch."],["schnell","سريع","Das Flugzeug ist schnell."]]}}
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Der Turm ist 132 Meter _____.",opts:["hoch","lang","breit","groß"],ans:0,explain:"hoch = عالٍ، للارتفاع"},
      {type:"fill",cat:"أكمل الجملة",q:"Die Brücke ist 12 Kilometer _____.",opts:["hoch","lang","breit","klein"],ans:1,explain:"lang = طويل، للطول"},
      {type:"mc",cat:"اختيار من متعدد",q:"معنى: Der Hafen ist sehr groß.",opts:["الميناء سريع.","الميناء جميل.","الميناء كبير.","الميناء قديم."],ans:2,explain:"groß = كبير"},
      {type:"trans",cat:"ترجمة",q:"المتحف مثير للاهتمام.",opts:["Das Museum ist interessant.","Das Museum ist schön.","Das Museum ist groß.","Das Museum ist alt."],ans:0,explain:"interessant = مثير للاهتمام"},
      {type:"mc",cat:"اختيار من متعدد",q:"Die Straßenbahn ist _____. (سريعة)",opts:["groß","schnell","lang","schön"],ans:1,explain:"schnell = سريع"},
      {type:"mc",cat:"صح أم خطأ",q:"Das Rathaus ist sehr alte. — هل ده صح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! الصفة مع sein بدون نهاية → alt"},
      {type:"trans",cat:"ترجمة",q:"هامبورغ جميلة جداً.",opts:["Hamburg ist sehr schön.","Hamburg ist sehr groß.","Hamburg ist sehr interessant.","Hamburg ist sehr alt."],ans:0,explain:"schön = جميل"},
      {type:"fill",cat:"أكمل الجملة",q:"Das Haus ist über 100 Jahre _____.",opts:["hoch","lang","alt","groß"],ans:2,explain:"alt = قديم / عمره"},
      {type:"mc",cat:"اختيار من متعدد",q:"Das Rathaus ist 111 Meter _____.",opts:["hoch","lang","breit","alt"],ans:2,explain:"breit = عريض، للعرض"},
      {type:"order",cat:"رتّب الكلمات",q:"groß / sehr / ist / der Hafen",opts:["Der Hafen groß sehr ist.","Groß sehr der Hafen ist.","Der Hafen ist sehr groß.","Sehr groß der Hafen ist."],ans:2,explain:"الاسم + ist + sehr + صفة → Der Hafen ist sehr groß."}
    ]
  }
];
