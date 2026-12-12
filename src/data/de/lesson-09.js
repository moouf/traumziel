// Lesson 9 — Wohnen
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W9 = [
  // ── Wohnformen ──
  {de:"die Wohnung",      ar:"الشقة",                     cat:"wohnform9", art:"die", pl:"die Wohnungen",     ex:"Ich suche eine neue Wohnung.",         exar:"بدور على شقة جديدة."},
  {de:"das Hochhaus",     ar:"العمارة العالية",           cat:"wohnform9", art:"das", pl:"die Hochhäuser",     ex:"Sie wohnt in einem Hochhaus.",         exar:"هي ساكنة في عمارة عالية."},
  {de:"die WG",           ar:"السكن المشترك",             cat:"wohnform9", art:"die", pl:"die WGs",           ex:"Ich wohne in einer WG.",               exar:"ساكن في سكن مشترك."},
  {de:"das Apartment",    ar:"الشقة الصغيرة",             cat:"wohnform9", art:"das", pl:"die Apartments",    ex:"Das Apartment ist klein, aber fein.",  exar:"الشقة صغيرة بس حلوة."},
  {de:"das Reihenhaus",   ar:"البيت المتلاصق",            cat:"wohnform9", art:"das", pl:"die Reihenhäuser",  ex:"Sie wohnen in einem Reihenhaus.",      exar:"ساكنين في بيت متلاصق."},
  // ── Zimmer ──
  {de:"der Raum",         ar:"الغرفة / الحيز",            cat:"zimmer9",   art:"der", pl:"die Räume",         ex:"Die Wohnung hat vier Räume.",          exar:"الشقة فيها 4 أوض."},
  {de:"das Bad",          ar:"الحمام",                    cat:"zimmer9",   art:"das", pl:"die Bäder",         ex:"Das Bad ist klein.",                   exar:"الحمام صغير."},
  {de:"die Dusche",       ar:"الدش",                      cat:"zimmer9",   art:"die", pl:"die Duschen",       ex:"Apartment mit Dusche.",                exar:"شقة فيها دش."},
  {de:"der Flur",         ar:"الممر / المدخل",            cat:"zimmer9",   art:"der", pl:"die Flure",         ex:"Der Flur ist lang.",                   exar:"الممر طويل."},
  {de:"die Küche",        ar:"المطبخ",                    cat:"zimmer9",   art:"die", pl:"die Küchen",        ex:"Die Küche ist klein.",                 exar:"المطبخ صغير."},
  {de:"das Schlafzimmer", ar:"أوضة النوم",                cat:"zimmer9",   art:"das", pl:"die Schlafzimmer",  ex:"Das Schlafzimmer ist dunkel.",         exar:"أوضة النوم ضلمة."},
  {de:"das Wohnzimmer",   ar:"الصالة",                    cat:"zimmer9",   art:"das", pl:"die Wohnzimmer",    ex:"Das Wohnzimmer ist ganz toll.",        exar:"الصالة حلوة جداً."},
  {de:"das Kinderzimmer", ar:"أوضة الأطفال",              cat:"zimmer9",   art:"das", pl:"die Kinderzimmer",  ex:"Mein Kinderzimmer passt nicht mehr zu mir.", exar:"أوضتي من وأنا صغير مابقتش تناسبني."},
  {de:"der Balkon",       ar:"البلكونة",                  cat:"zimmer9",   art:"der", pl:"die Balkone",       ex:"Mein Balkon ist mein Lieblingsort.",   exar:"بلكوني مكاني المفضل."},
  {de:"die Terrasse",     ar:"التراس",                    cat:"zimmer9",   art:"die", pl:"die Terrassen",     ex:"Die Wohnung hat eine Terrasse.",       exar:"الشقة فيها تراس."},
  {de:"der Garten",       ar:"الحديقة",                   cat:"zimmer9",   art:"der", pl:"die Gärten",        ex:"Wir gehen in den Garten.",             exar:"بنروح الحديقة."},
  {de:"die Treppe",       ar:"السلم",                     cat:"zimmer9",   art:"die", pl:"die Treppen",       ex:"Die Treppen sind aus Holz.",           exar:"السلالم من الخشب."},
  {de:"die Tür",          ar:"الباب",                     cat:"zimmer9",   art:"die", pl:"die Türen",         ex:"Bitte schließ die Tür.",               exar:"اقفل الباب لو سمحت."},
  {de:"die Decke",        ar:"السقف",                     cat:"zimmer9",   art:"die", pl:"die Decken",        ex:"Die Decken sind hoch.",                exar:"الأسقف عالية."},
  // ── eine Wohnung beschreiben ──
  {de:"das Erdgeschoss",  ar:"الدور الأرضي",              cat:"beschreiben9", art:"das", pl:"die Erdgeschosse", ex:"Die Wohnung ist im Erdgeschoss.",    exar:"الشقة في الدور الأرضي."},
  {de:"der Stock",        ar:"الدور (في عمارة)",          cat:"beschreiben9", art:"der", pl:"die Stockwerke",   ex:"Im zweiten Stock.",                    exar:"في الدور التاني."},
  {de:"die Lage",         ar:"الموقع",                    cat:"beschreiben9", art:"die",                       ex:"Die Lage ist zentral.",                exar:"الموقع في الوسط."},
  {de:"die Nähe",         ar:"القرب",                     cat:"beschreiben9", art:"die",                       ex:"In der Nähe der Uni.",                 exar:"قريب من الجامعة."},
  {de:"das Zentrum",      ar:"وسط البلد",                 cat:"beschreiben9", art:"das", pl:"die Zentren",     ex:"Die Wohnung ist im Zentrum.",          exar:"الشقة في وسط البلد."},
  {de:"zentral",          ar:"وسطاني / مركزي",            cat:"beschreiben9",                                  ex:"Die Wohnung ist zentral.",             exar:"الشقة في الوسط."},
  {de:"direkt",           ar:"على طول / مباشرة",          cat:"beschreiben9",                                  ex:"Die Wohnung ist direkt am Bahnhof.",   exar:"الشقة على طول جمب المحطة."},
  {de:"weit",             ar:"بعيد",                      cat:"beschreiben9",                                  ex:"Es ist nicht weit zur Uni.",           exar:"مش بعيد عن الجامعة."},
  {de:"billig",           ar:"رخيص",                      cat:"beschreiben9",                                  ex:"Die Wohnung ist billig.",              exar:"الشقة رخيصة."},
  {de:"günstig",          ar:"بسعر كويس",                 cat:"beschreiben9",                                  ex:"Eine günstige Wohnung.",               exar:"شقة بسعر كويس."},
  {de:"dunkel",           ar:"ضلمة",                      cat:"beschreiben9",                                  ex:"Das Zimmer ist dunkel.",               exar:"الأوضة ضلمة."},
  {de:"hell",             ar:"فيها ضو / مضيئة",           cat:"beschreiben9",                                  ex:"Die Wohnung ist sehr hell.",           exar:"الشقة فيها ضو كتير."},
  {de:"gemütlich",        ar:"مريحة ودافية",              cat:"beschreiben9",                                  ex:"Ich finde die Wohnung echt gemütlich!", exar:"لاقيت الشقة مريحة جداً!"},
  {de:"elegant",          ar:"أنيقة",                     cat:"beschreiben9",                                  ex:"Eine elegante Wohnung im Zentrum.",    exar:"شقة أنيقة في الوسط."},
  {de:"der Blick",        ar:"المنظر / الإطلالة",         cat:"beschreiben9", art:"der", pl:"die Blicke",      ex:"Der Blick aus dem Fenster ist toll.",  exar:"المنظر من الشباك رهيب."},
  {de:"aussehen",         ar:"يبان شكله",                 cat:"beschreiben9",                                  ex:"Die Wohnung sieht schön aus.",         exar:"الشقة شكلها حلو."},
  // ── Möbel und Geräte ──
  {de:"die Möbel",        ar:"الأثاث",                    cat:"moebel9",   art:"die",                          ex:"Die Möbel sind neu.",                  exar:"الأثاث جديد."},
  {de:"das Gerät",        ar:"الجهاز",                    cat:"moebel9",   art:"das", pl:"die Geräte",         ex:"Über welche Geräte sprechen sie?",     exar:"بيتكلموا عن أنهي أجهزة؟"},
  {de:"die Lampe",        ar:"اللمبة",                    cat:"moebel9",   art:"die", pl:"die Lampen",         ex:"Die Lampe ist hässlich.",              exar:"اللمبة وحشة."},
  {de:"das Licht",        ar:"الضو",                      cat:"moebel9",   art:"das", pl:"die Lichter",        ex:"Bitte mach das Licht aus.",            exar:"اطفي الضو لو سمحت."},
  {de:"die Pflanze",      ar:"النبتة",                    cat:"moebel9",   art:"die", pl:"die Pflanzen",       ex:"Wo ist die Pflanze?",                  exar:"فين النبتة؟"},
  {de:"das Regal",        ar:"الرف",                      cat:"moebel9",   art:"das", pl:"die Regale",         ex:"Stellen wir die Bücher ins Regal.",    exar:"نحط الكتب في الرف."},
  {de:"der Schrank",      ar:"الدولاب",                   cat:"moebel9",   art:"der", pl:"die Schränke",       ex:"Der Schlüssel ist auf dem Schrank.",   exar:"المفتاح فوق الدولاب."},
  {de:"der Schreibtisch", ar:"مكتب الكتابة",              cat:"moebel9",   art:"der", pl:"die Schreibtische",  ex:"Ich stelle den Drucker auf den Schreibtisch.", exar:"هحط البرنتر على المكتب."},
  {de:"der Sessel",       ar:"الكرسي المريح",             cat:"moebel9",   art:"der", pl:"die Sessel",         ex:"Der Sessel ist rot.",                  exar:"الكرسي المريح أحمر."},
  {de:"das Sofa",         ar:"الكنبة",                    cat:"moebel9",   art:"das", pl:"die Sofas",          ex:"Das Sofa finde ich super.",            exar:"لاقيت الكنبة رهيبة."},
  {de:"der Stuhl",        ar:"الكرسي",                    cat:"moebel9",   art:"der", pl:"die Stühle",         ex:"Der Stuhl ist lila.",                  exar:"الكرسي بنفسجي."},
  {de:"der Tisch",        ar:"الترابيزة",                 cat:"moebel9",   art:"der", pl:"die Tische",         ex:"Der Tisch ist braun.",                 exar:"الترابيزة بني."},
  {de:"der Teppich",      ar:"السجادة",                   cat:"moebel9",   art:"der", pl:"die Teppiche",       ex:"Der Teppich ist grün.",                exar:"السجادة خضرا."},
  {de:"das Bett",         ar:"السرير",                    cat:"moebel9",   art:"das", pl:"die Betten",         ex:"Mein Bett ist zu groß.",               exar:"سريري كبير قوي."},
  {de:"der Fernseher",    ar:"التلفزيون",                 cat:"moebel9",   art:"der", pl:"die Fernseher",      ex:"Der Fernseher ist schwarz.",           exar:"التلفزيون أسود."},
  {de:"der Herd",         ar:"الفرن / البوتاجاز",         cat:"moebel9",   art:"der", pl:"die Herde",          ex:"Waschmaschine, Spülmaschine, Herd — das ist super.", exar:"غسالة، غسالة أطباق، بوتاجاز — ده رهيب."},
  {de:"die Kaffeemaschine", ar:"ماكينة القهوة",           cat:"moebel9",   art:"die", pl:"die Kaffeemaschinen", ex:"Die Kaffeemaschine ist neu.",         exar:"ماكينة القهوة جديدة."},
  {de:"der Kühlschrank",  ar:"التلاجة",                   cat:"moebel9",   art:"der", pl:"die Kühlschränke",   ex:"Der Kühlschrank ist rot.",             exar:"التلاجة حمرا."},
  {de:"die Spülmaschine", ar:"غسالة الأطباق",             cat:"moebel9",   art:"die", pl:"die Spülmaschinen",  ex:"Wir stellen die Spülmaschine ins Bad.", exar:"هنحط غسالة الأطباق في الحمام."},
  {de:"die Waschmaschine", ar:"الغسالة",                  cat:"moebel9",   art:"die", pl:"die Waschmaschinen", ex:"Sie stellen die Waschmaschine ins Bad.", exar:"هيحطوا الغسالة في الحمام."},
  // ── Umzug ──
  {de:"die Anzeige",      ar:"الإعلان",                   cat:"umzug9",    art:"die", pl:"die Anzeigen",       ex:"Lesen Sie die Wohnungsanzeige.",       exar:"اقرا إعلان الشقة."},
  {de:"besichtigen",      ar:"يعاين",                     cat:"umzug9",                                        ex:"Wir besichtigen eine Wohnung.",        exar:"بنعاين شقة."},
  {de:"unterschreiben",   ar:"يوقع",                      cat:"umzug9",                                        ex:"Den Vertrag unterschreiben.",          exar:"يوقع العقد."},
  {de:"der Vertrag",      ar:"العقد",                     cat:"umzug9",    art:"der", pl:"die Verträge",       ex:"Wir treffen den Vermieter und unterschreiben den Vertrag.", exar:"بنقابل المؤجر ونوقع العقد."},
  {de:"vermieten",        ar:"يؤجر",                      cat:"umzug9",                                        ex:"Wir vermieten eine Wohnung.",          exar:"بنأجر شقة."},
  {de:"mieten",           ar:"يستأجر",                    cat:"umzug9",                                        ex:"Wir möchten eine Wohnung im Zentrum mieten.", exar:"عايزين نأجر شقة في وسط البلد."},
  {de:"die Miete",        ar:"الإيجار",                   cat:"umzug9",    art:"die", pl:"die Mieten",         ex:"Miete maximal 1.100 Euro.",            exar:"إيجار بحد أقصى 1100 يورو."},
  {de:"der Vermieter",    ar:"المؤجر / صاحب الشقة",       cat:"umzug9",    art:"der", pl:"die Vermieter",      ex:"Wir treffen den Vermieter.",           exar:"بنقابل صاحب الشقة."},
  {de:"packen",           ar:"يحزم",                      cat:"umzug9",                                        ex:"Kisten packen.",                       exar:"يحزم كراتين."},
  {de:"ziehen",           ar:"ينتقل / يسكن",              cat:"umzug9",                                        ex:"In eine Wohnung ziehen.",              exar:"ينتقل لشقة."},
  {de:"umziehen",         ar:"ينقل بيته",                 cat:"umzug9",                                        ex:"Ich möchte nicht sofort umziehen.",    exar:"مش عايز أنقل بيتي فوراً."},
  {de:"der Umzug",        ar:"نقل البيت",                 cat:"umzug9",    art:"der", pl:"die Umzüge",         ex:"Beschreiben Sie einen Umzug.",         exar:"اوصف عملية نقل بيت."},
  {de:"stellen",          ar:"يحط (حاجة واقفة)",          cat:"umzug9",                                        ex:"Ich stelle den Schrank ins Bad.",      exar:"هحط الدولاب في الحمام."},
  {de:"die Feier",        ar:"الحفلة",                    cat:"umzug9",    art:"die", pl:"die Feiern",         ex:"Die Feier beginnt um 19 Uhr.",         exar:"الحفلة هتبدأ الساعة 7 بالليل."},
  // ── Ortsangaben ──
  {de:"hinter",           ar:"ورا",                       cat:"ortsangaben9",                                  ex:"Der Schlüssel ist hinter dem Schrank.", exar:"المفتاح ورا الدولاب."},
  {de:"neben",            ar:"جمب",                       cat:"ortsangaben9",                                  ex:"Die Teller sind neben den Gläsern.",   exar:"الأطباق جنب الكبايات."},
  {de:"über",             ar:"فوق (معلق)",                cat:"ortsangaben9",                                  ex:"Das Bild ist über dem Fernseher.",     exar:"اللوحة فوق التلفزيون."},
  {de:"unter",            ar:"تحت",                       cat:"ortsangaben9",                                  ex:"Die Katze ist unter dem Tisch.",       exar:"القطة تحت الترابيزة."},
  {de:"zwischen",         ar:"بين",                       cat:"ortsangaben9",                                  ex:"Der Schlüssel ist zwischen den Büchern.", exar:"المفتاح بين الكتب."},
  // ── Farben ──
  {de:"blau",             ar:"أزرق",                      cat:"farben9",                                       ex:"Der Teppich ist blau.",                exar:"السجادة زرقا."},
  {de:"braun",            ar:"بني",                       cat:"farben9",                                       ex:"Der Tisch ist braun.",                 exar:"الترابيزة بني."},
  {de:"gelb",             ar:"أصفر",                      cat:"farben9",                                       ex:"Das Sofa ist gelb.",                   exar:"الكنبة صفرا."},
  {de:"grau",             ar:"رمادي",                     cat:"farben9",                                       ex:"Der Teppich ist grau.",                exar:"السجادة رمادي."},
  {de:"grün",             ar:"أخضر",                      cat:"farben9",                                       ex:"Der Teppich ist grün.",                exar:"السجادة خضرا."},
  {de:"lila",             ar:"بنفسجي",                    cat:"farben9",                                       ex:"Der Stuhl ist lila.",                  exar:"الكرسي بنفسجي."},
  {de:"orange",           ar:"برتقالي",                   cat:"farben9",                                       ex:"Die Kaffeemaschine ist orange.",       exar:"ماكينة القهوة برتقالي."},
  {de:"rot",              ar:"أحمر",                      cat:"farben9",                                       ex:"Der Sessel ist rot.",                  exar:"الكرسي المريح أحمر."},
  {de:"schwarz",          ar:"أسود",                      cat:"farben9",                                       ex:"Der Fernseher ist schwarz.",           exar:"التلفزيون أسود."},
  {de:"weiß",             ar:"أبيض",                      cat:"farben9",                                       ex:"Die Spülmaschine ist weiß.",           exar:"غسالة الأطباق بيضا."},
  // ── andere wichtige Wörter und Wendungen ──
  {de:"schließen",        ar:"يقفل",                      cat:"wendungen9",                                    ex:"Bitte schließ die Tür.",               exar:"اقفل الباب لو سمحت."},
  {de:"bald",             ar:"قريب",                      cat:"wendungen9",                                    ex:"Hoffentlich sehen wir uns bald.",      exar:"نتمنى نشوف بعض قريب."},
  {de:"nie",              ar:"أبداً",                     cat:"wendungen9",                                    ex:"Ich war nie dort.",                    exar:"ماكنتش هناك أبداً."},
  {de:"ein paar",         ar:"كام / شوية",                cat:"wendungen9",                                    ex:"Ein paar Jahre.",                      exar:"كام سنة."},
  {de:"genau",            ar:"بالظبط",                    cat:"wendungen9",                                    ex:"Wo genau sind die Dinge?",             exar:"فين بالظبط الحاجات؟"},
  {de:"hässlich",         ar:"وحش / قبيح",                cat:"wendungen9",                                    ex:"Ich finde die Lampe hässlich.",        exar:"لاقيت اللمبة وحشة."},
  {de:"jung",             ar:"صغير السن",                 cat:"wendungen9",                                    ex:"Super für junge Leute.",               exar:"رهيب للشباب."},
  {de:"zufrieden",        ar:"راضي",                      cat:"wendungen9",                                    ex:"Ich bin zufrieden.",                   exar:"أنا راضي."},
  {de:"besonders",        ar:"خصوصاً",                    cat:"wendungen9",                                    ex:"Wichtig ist besonders: kein Stress.",  exar:"المهم خصوصاً: من غير ضغط."},
  {de:"positiv",          ar:"إيجابي",                    cat:"wendungen9",                                    ex:"Markieren Sie positive Äußerungen.",   exar:"حدد العبارات الإيجابية."},
  {de:"negativ",          ar:"سلبي",                      cat:"wendungen9",                                    ex:"Markieren Sie negative Äußerungen.",   exar:"حدد العبارات السلبية."},
  {de:"oben",             ar:"فوق",                       cat:"wendungen9",                                    ex:"Von oben sieht man die ganze Stadt.",  exar:"من فوق بتشوف المدينة كلها."},
  {de:"die Blume",        ar:"الورد / الزهرة",            cat:"wendungen9", art:"die", pl:"die Blumen",        ex:"Ich kaufe Blumen.",                    exar:"هاشتري ورد."},
  {de:"der Baum",         ar:"الشجرة",                    cat:"wendungen9", art:"der", pl:"die Bäume",         ex:"Im Garten steht ein Baum.",            exar:"في الحديقة فيه شجرة."},
  {de:"das Holz",         ar:"الخشب",                     cat:"wendungen9", art:"das",                         ex:"Die Treppen sind aus Holz.",           exar:"السلالم من الخشب."},
  {de:"das Heft",         ar:"الكراسة",                   cat:"wendungen9", art:"das", pl:"die Hefte",         ex:"Ich brauche ein neues Heft.",          exar:"محتاج كراسة جديدة."},
  {de:"der Wunsch",       ar:"الأمنية / الطلب",           cat:"wendungen9", art:"der", pl:"die Wünsche",       ex:"Haben Sie noch einen Wunsch?",         exar:"عندك أمنية كمان؟"},
  {de:"der Glückwunsch",  ar:"التهنئة / مبروك",           cat:"wendungen9", art:"der", pl:"die Glückwünsche",  ex:"Glückwunsch, ich komme sehr gern!",    exar:"مبروك، هاجي بكل سرور!"},
  {de:"nicht mehr",       ar:"مش هتفضل / خلاص مش",        cat:"wendungen9",                                    ex:"Mein Kinderzimmer passt nicht mehr zu mir.", exar:"أوضتي خلاص مابقتش تناسبني."},
  {de:"zurzeit",          ar:"حالياً",                    cat:"wendungen9",                                    ex:"Ich habe zurzeit kein Geld.",          exar:"معيش فلوس حالياً."},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"stehen", ar:"يقف / يكون موجود (واقف)", cat:"fragen9", conj:["stehe", "stehst", "steht", "stehen", "steht", "stehen"], ex:"Der Schrank steht im Flur.", exar:"الدولاب في الطرقة."},
  {de:"dem", ar:"الـ (بعد in, mit, bei… للمذكر والمحايد)", cat:"fragen9", note:"in + dem = im", ex:"Der Schrank steht in dem Flur.", exar:"الدولاب في الطرقة."},
];

// Vocabulary categories
const CATS9 = [
  { key:"wohnform9",    name:"أشكال السكن",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"zimmer9",      name:"الأوض",                  icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><circle cx="14" cy="12" r="1"/></svg>`, color:"#14b8a6", bg:"#ccfbf1" },
  { key:"beschreiben9", name:"وصف الشقة",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"moebel9",      name:"الأثاث والأجهزة",        icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v2"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M4 18v2"/><path d="M20 18v2"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"umzug9",       name:"نقل البيت والإيجار",     icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="7" width="15" height="13" rx="1"/><path d="M16 11h4l3 3v6h-7z"/><circle cx="5.5" cy="20.5" r="1.5"/><circle cx="18.5" cy="20.5" r="1.5"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"ortsangaben9", name:"تحديد المكان",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"farben9",      name:"الألوان",                icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d946ef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a10 10 0 1 1 0-20 8 8 0 0 1 8 8c0 2-1 3-3 3h-2a2 2 0 0 0-2 2c0 1 1 1 1 2a2 2 0 0 1-2 2z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg>`, color:"#d946ef", bg:"#fae8ff" },
  { key:"wendungen9",   name:"تعبيرات مهمة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#06b6d4", bg:"#ecfeff" },
  { key:"fragen9", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#14b8a6", bg:"#ccfbf1" },
];

// Reading dialogues
var _RD_L9=[
  {scene:"A",title:"Daniel in Aachen 🚐",lines:[
    {spk:"Text",de:"Ich war ein Jahr als Student in Paris. Seit September bin ich wieder hier in Aachen, aber schon seit August sind keine WG-Zimmer mehr frei.",ar:"كنت سنة طالب في باريس. من شهر سبتمبر رجعت تاني هنا في آخن، بس من شهر أغسطس مفيش أوض سكن مشترك فاضية خالص.",
     tokens:[{t:"Ich war ein Jahr",ar:"كنت سنة"},{t:"als Student",ar:"طالب"},{t:"in Paris.",ar:"في باريس"},{t:"Seit September",ar:"من شهر سبتمبر"},{t:"bin ich wieder",ar:"رجعت تاني"},{t:"hier in Aachen,",ar:"هنا في آخن،"},{t:"aber schon seit August",ar:"بس من شهر أغسطس"},{t:"sind keine WG-Zimmer",ar:"مفيش أوض سكن مشترك"},{t:"mehr frei.",ar:"فاضية خالص"}]},
    {spk:"Text",de:"Ich habe auch kein Geld für eine Wohnung. Zum Glück habe ich schon lange einen Camping-Bus, dort lebe ich jetzt.",ar:"ومعيش فلوس لشقة كمان. لحسن الحظ من زمان معايا عربية كامبينج، فيها باعيش دلوقتي.",
     tokens:[{t:"Ich habe auch",ar:"ومعيش كمان"},{t:"kein Geld",ar:"فلوس"},{t:"für eine Wohnung.",ar:"لشقة"},{t:"Zum Glück",ar:"لحسن الحظ"},{t:"habe ich schon lange",ar:"من زمان معايا"},{t:"einen Camping-Bus,",ar:"عربية كامبينج،"},{t:"dort lebe ich jetzt.",ar:"فيها باعيش دلوقتي"}]},
    {spk:"Text",de:"Die Küche ist klein, ich schlafe und wohne in einem Zimmer, aber alles ist da. Es ist eine Mini-Wohnung und jetzt mein Zuhause.",ar:"المطبخ صغير، بنام وباعيش في أوضة واحدة، بس كل حاجة موجودة. دي شقة صغيرة قوي ودلوقتي بيتي.",
     tokens:[{t:"Die Küche ist klein,",ar:"المطبخ صغير،"},{t:"ich schlafe und wohne",ar:"بنام وباعيش"},{t:"in einem Zimmer,",ar:"في أوضة واحدة،"},{t:"aber alles ist da.",ar:"بس كل حاجة موجودة"},{t:"Es ist eine Mini-Wohnung",ar:"دي شقة صغيرة قوي"},{t:"und jetzt mein Zuhause.",ar:"ودلوقتي بيتي"}]},
    {spk:"Text",de:"Hier wohne ich seit 8 Monaten und finde es eigentlich ziemlich cool.",ar:"من 8 شهور وأنا عايش هنا ولاقيته حلو جداً في الحقيقة.",
     tokens:[{t:"Hier wohne ich",ar:"هنا عايش"},{t:"seit 8 Monaten",ar:"من 8 شهور"},{t:"und finde es",ar:"ولاقيته"},{t:"eigentlich",ar:"في الحقيقة"},{t:"ziemlich cool.",ar:"حلو جداً"}]},
    {spk:"Text",de:"Aber nicht alles ist einfach, zum Beispiel die Post. Ich habe keine Adresse. Eine Freundin bekommt jetzt meine Post und ich hole sie dort ab.",ar:"بس مش كل حاجة سهلة، زي مثلاً البريد. مفيش عندي عنوان. صاحبتي بتستلم بريدي دلوقتي وباروحلها آخده.",
     tokens:[{t:"Aber nicht alles",ar:"بس مش كل حاجة"},{t:"ist einfach,",ar:"سهلة،"},{t:"zum Beispiel die Post.",ar:"زي مثلاً البريد"},{t:"Ich habe",ar:"مفيش عندي"},{t:"keine Adresse.",ar:"عنوان"},{t:"Eine Freundin bekommt",ar:"صاحبتي بتستلم"},{t:"jetzt meine Post",ar:"دلوقتي بريدي"},{t:"und ich hole sie",ar:"وباروحلها آخده"},{t:"dort ab.",ar:"من هناك (abholen = يستلم)"}]},
    {spk:"Text",de:"Im Winter ist es manchmal ziemlich kalt, dann schlafe ich bei einem Freund. Ich gehe dann für uns einkaufen und koche etwas.",ar:"في الشتا أحياناً بيكون بردان قوي، وقتها بانام عند صاحبي. وباروح أشتري لينا وأعمل أكل.",
     tokens:[{t:"Im Winter ist es",ar:"في الشتا بيكون"},{t:"manchmal",ar:"أحياناً"},{t:"ziemlich kalt,",ar:"بردان قوي،"},{t:"dann schlafe ich",ar:"وقتها بانام"},{t:"bei einem Freund.",ar:"عند صاحبي"},{t:"Ich gehe dann",ar:"وباروح"},{t:"für uns einkaufen",ar:"أشتري لينا"},{t:"und koche etwas.",ar:"وأعمل أكل"}]},
    {spk:"Text",de:"Das Leben ist billig, ich zahle keine Miete. Das ist super! Und meine Freunde kommen mich oft besuchen – mein Bus steht auf dem Uni-Parkplatz.",ar:"الحياة رخيصة، مش بادفع إيجار. ده رهيب! وأصحابي بيزوروني كتير — عربيتي واقفة في جراج الجامعة.",
     tokens:[{t:"Das Leben ist billig,",ar:"الحياة رخيصة،"},{t:"ich zahle",ar:"مش بادفع"},{t:"keine Miete.",ar:"إيجار"},{t:"Das ist super!",ar:"ده رهيب!"},{t:"Und meine Freunde",ar:"وأصحابي"},{t:"kommen mich oft",ar:"بيزوروني كتير"},{t:"besuchen –",ar:"يزوروني"},{t:"mein Bus steht",ar:"عربيتي واقفة"},{t:"auf dem Uni-Parkplatz.",ar:"في جراج الجامعة"}]},
    {spk:"Text",de:"Leider kommen sie manchmal schon sehr früh und wollen einen Kaffee bei mir trinken. Sie bringen Brötchen mit, dann ist das schon okay.",ar:"للأسف أحياناً بيجوا بدري جداً وعايزين يشربوا قهوة عندي. بيجيبوا معاهم عيش، وقتها بيبقى الموضوع تمام.",
     tokens:[{t:"Leider kommen sie",ar:"للأسف بيجوا"},{t:"manchmal",ar:"أحياناً"},{t:"schon sehr früh",ar:"بدري جداً"},{t:"und wollen",ar:"وعايزين"},{t:"einen Kaffee",ar:"قهوة"},{t:"bei mir trinken.",ar:"يشربوا عندي"},{t:"Sie bringen",ar:"بيجيبوا معاهم"},{t:"Brötchen mit,",ar:"عيش،"},{t:"dann ist das",ar:"وقتها بيبقى الموضوع"},{t:"schon okay.",ar:"تمام"}]},
    {spk:"Text",de:"Bis zum Herbst bleibe ich noch hier und dann suche ich mir ein Zimmer. Ich kenne jetzt viele Leute, dann ist das nicht so schwer.",ar:"لحد الخريف هاقعد هنا لسه وبعدين هادور على أوضة. دلوقتي باعرف ناس كتير، فمش هيبقى صعب كده.",
     tokens:[{t:"Bis zum Herbst",ar:"لحد الخريف"},{t:"bleibe ich noch hier",ar:"هاقعد هنا لسه"},{t:"und dann",ar:"وبعدين"},{t:"suche ich mir",ar:"هادور على"},{t:"ein Zimmer.",ar:"أوضة"},{t:"Ich kenne jetzt",ar:"دلوقتي باعرف"},{t:"viele Leute,",ar:"ناس كتير،"},{t:"dann ist das",ar:"فمش هيبقى"},{t:"nicht so schwer.",ar:"صعب كده"}]}
  ]},
  {scene:"B",title:"Mail von Mario — die neue Wohnung 📧",lines:[
    {spk:"Mario",de:"Hallo Kevin, endlich habe ich eine Wohnung, nächste Woche kann ich einziehen. Die Wohnung ist echt super, zentral und groß.",ar:"أهلاً كيفن، أخيراً لقيت شقة، الأسبوع الجاي هقدر أنقل فيها. الشقة رهيبة فعلاً، في الوسط وكبيرة.",
     tokens:[{t:"Hallo Kevin,",ar:"أهلاً كيفن،"},{t:"endlich habe ich",ar:"أخيراً لقيت"},{t:"eine Wohnung,",ar:"شقة،"},{t:"nächste Woche",ar:"الأسبوع الجاي"},{t:"kann ich einziehen.",ar:"هقدر أنقل فيها"},{t:"Die Wohnung ist echt super,",ar:"الشقة رهيبة فعلاً،"},{t:"zentral und groß.",ar:"في الوسط وكبيرة"}]},
    {spk:"Mario",de:"Aber ich muss noch viel tun: meine Bücher, Teller und alle Küchensachen packen – ich nehme fast alles mit.",ar:"بس لسه لازم أعمل حاجات كتير: أحزم كتبي وأطباقي وكل حاجات المطبخ — هاخد كل حاجة تقريباً معايا.",
     tokens:[{t:"Aber ich muss noch",ar:"بس لسه لازم"},{t:"viel tun:",ar:"أعمل حاجات كتير:"},{t:"meine Bücher, Teller",ar:"أحزم كتبي وأطباقي"},{t:"und alle Küchensachen",ar:"وكل حاجات المطبخ"},{t:"packen –",ar:"أحزم"},{t:"ich nehme fast alles",ar:"هاخد كل حاجة تقريباً"},{t:"mit.",ar:"معايا"}]},
    {spk:"Mario",de:"Die Sachen sind alle noch schön und die brauche ich weiter. Mein Schrank passt auch perfekt in die Wohnung, aber mein Sofa ist schon etwas kaputt und ich finde es total hässlich.",ar:"الحاجات دي لسه حلوة ومحتاجها. دولابي كمان هيكون مظبوط في الشقة، بس كنبتي مكسورة شوية ولاقيتها وحشة خالص.",
     tokens:[{t:"Die Sachen sind alle",ar:"الحاجات دي كلها"},{t:"noch schön",ar:"لسه حلوة"},{t:"und die brauche ich",ar:"ومحتاجها"},{t:"weiter.",ar:"لسه (هفضل محتاجها)"},{t:"Mein Schrank passt auch",ar:"دولابي كمان هيكون"},{t:"perfekt in die Wohnung,",ar:"مظبوط في الشقة،"},{t:"aber mein Sofa ist schon",ar:"بس كنبتي"},{t:"etwas kaputt",ar:"مكسورة شوية"},{t:"und ich finde es",ar:"ولاقيتها"},{t:"total hässlich.",ar:"وحشة خالص"}]},
    {spk:"Mario",de:"Das Wohnzimmer ist ganz toll und hat einen Balkon. Vor dem Balkonfenster ist viel Licht und da ist Platz für ein Sofa.",ar:"الصالة حلوة جداً وفيها بلكونة. قدام شباك البلكونة فيه ضو كتير وفيه مكان لكنبة.",
     tokens:[{t:"Das Wohnzimmer ist",ar:"الصالة"},{t:"ganz toll",ar:"حلوة جداً"},{t:"und hat einen Balkon.",ar:"وفيها بلكونة"},{t:"Vor dem Balkonfenster",ar:"قدام شباك البلكونة"},{t:"ist viel Licht",ar:"فيه ضو كتير"},{t:"und da ist Platz",ar:"وفيه مكان"},{t:"für ein Sofa.",ar:"لكنبة"}]},
    {spk:"Mario",de:"Und auf dem Balkon ist es wirklich schön, da können wir im Sommer grillen und feiern.",ar:"وفي البلكونة حلو جداً فعلاً، هنقدر نشوي ونحتفل فيها في الصيف.",
     tokens:[{t:"Und auf dem Balkon",ar:"وفي البلكونة"},{t:"ist es wirklich schön,",ar:"حلو جداً فعلاً،"},{t:"da können wir",ar:"هنقدر"},{t:"im Sommer",ar:"في الصيف"},{t:"grillen und feiern.",ar:"نشوي ونحتفل"}]},
    {spk:"Mario",de:"Die Küche ist schon perfekt, alles ist da: Waschmaschine, Spülmaschine, Herd – das ist super.",ar:"المطبخ خلاص تمام، كل حاجة موجودة: غسالة، غسالة أطباق، بوتاجاز — ده رهيب.",
     tokens:[{t:"Die Küche ist schon",ar:"المطبخ خلاص"},{t:"perfekt,",ar:"تمام،"},{t:"alles ist da:",ar:"كل حاجة موجودة:"},{t:"Waschmaschine, Spülmaschine,",ar:"غسالة، غسالة أطباق،"},{t:"Herd –",ar:"بوتاجاز —"},{t:"das ist super.",ar:"ده رهيب"}]},
    {spk:"Mario",de:"Aber das Schlafzimmer … Mein Schrank sieht noch gut aus, aber mein Bett ist zu groß und auch nicht mehr schön!",ar:"بس أوضة النوم... دولابي شكله لسه حلو، بس سريري كبير قوي ومابقاش حلو برضو!",
     tokens:[{t:"Aber das Schlafzimmer …",ar:"بس أوضة النوم..."},{t:"Mein Schrank sieht",ar:"دولابي شكله"},{t:"noch gut aus,",ar:"لسه حلو،"},{t:"aber mein Bett",ar:"بس سريري"},{t:"ist zu groß",ar:"كبير قوي"},{t:"und auch nicht mehr",ar:"ومابقاش"},{t:"schön!",ar:"حلو برضو!"}]},
    {spk:"Mario",de:"Kommst du am Wochenende mit Shoppen? Ich brauche Hilfe … Viele Grüße, Mario",ar:"هتيجي معايا تتسوق في الويك إند؟ محتاج مساعدة... تحياتي، ماريو",
     tokens:[{t:"Kommst du am Wochenende",ar:"هتيجي في الويك إند"},{t:"mit Shoppen?",ar:"تتسوق معايا؟"},{t:"Ich brauche Hilfe …",ar:"محتاج مساعدة..."},{t:"Viele Grüße, Mario",ar:"تحياتي، ماريو"}]}
  ]},
  {scene:"C",title:"Wer wohnt denn da? — Forum 💬",lines:[
    {spk:"sonne23",de:"Seit heute ist mein Balkon mein Lieblingsort – der Sommer ist da und das finde ich super! Ich habe einen Tisch und einen Sessel auf dem Balkon und sitze dort und höre Musik.",ar:"من النهارده بلكوني بقى مكاني المفضل — الصيف جه وده رهيب! عندي ترابيزة وكرسي مريح في البلكونة وباقعد هناك وباسمع موسيقى.",
     tokens:[{t:"Seit heute ist",ar:"من النهارده"},{t:"mein Balkon",ar:"بلكوني"},{t:"mein Lieblingsort –",ar:"مكاني المفضل —"},{t:"der Sommer ist da",ar:"الصيف جه"},{t:"und das finde ich super!",ar:"وده رهيب!"},{t:"Ich habe einen Tisch",ar:"عندي ترابيزة"},{t:"und einen Sessel",ar:"وكرسي مريح"},{t:"auf dem Balkon",ar:"في البلكونة"},{t:"und sitze dort",ar:"وباقعد هناك"},{t:"und höre Musik.",ar:"وباسمع موسيقى"}]},
    {spk:"mr.wichtig",de:"Also, mein Arbeitszimmer mag ich im Moment nicht. Ich muss viel im Büro arbeiten und komme spät nach Hause. Manchmal muss ich auch am Wochenende noch zu Hause arbeiten.",ar:"يعني، أوضة مكتبي مش بحبها دلوقتي. لازم أشتغل كتير في المكتب وباروح البيت متأخر. أحياناً لازم أشتغل في البيت كمان في الويك إند.",
     tokens:[{t:"Also, mein Arbeitszimmer",ar:"يعني، أوضة مكتبي"},{t:"mag ich im Moment",ar:"مش بحبها دلوقتي"},{t:"nicht.",ar:"مش"},{t:"Ich muss viel",ar:"لازم"},{t:"im Büro arbeiten",ar:"أشتغل كتير في المكتب"},{t:"und komme spät",ar:"وباروح متأخر"},{t:"nach Hause.",ar:"البيت"},{t:"Manchmal muss ich auch",ar:"أحياناً لازم كمان"},{t:"am Wochenende",ar:"في الويك إند"},{t:"noch zu Hause arbeiten.",ar:"أشتغل في البيت"}]},
    {spk:"mr.wichtig",de:"Ich sehe mein Arbeitszimmer und denke: So ein Stress – ich brauche Urlaub!",ar:"باشوف أوضة مكتبي وباقول: يا ضغط عصبي — محتاج إجازة!",
     tokens:[{t:"Ich sehe",ar:"باشوف"},{t:"mein Arbeitszimmer",ar:"أوضة مكتبي"},{t:"und denke:",ar:"وباقول:"},{t:"So ein Stress –",ar:"يا ضغط عصبي —"},{t:"ich brauche Urlaub!",ar:"محتاج إجازة!"}]},
    {spk:"NachtEule33",de:"Am Wochenende bin ich im Club tanzen und dann schlafe ich am Vormittag lange. Also ist mein Schlafzimmer auch mein Lieblingsort. Dort sehe ich Filme und trinke Kaffee. Wichtig ist nur: kein Stress!",ar:"في الويك إند بروح النادي أرقص وبعدين بانام لحد الضهر. يعني أوضة نومي كمان مكاني المفضل. هناك باتفرج أفلام وباشرب قهوة. المهم بس: من غير ضغط!",
     tokens:[{t:"Am Wochenende",ar:"في الويك إند"},{t:"bin ich im Club",ar:"بروح النادي"},{t:"tanzen",ar:"أرقص"},{t:"und dann schlafe ich",ar:"وبعدين بانام"},{t:"am Vormittag lange.",ar:"لحد الضهر"},{t:"Also ist mein Schlafzimmer",ar:"يعني أوضة نومي"},{t:"auch mein Lieblingsort.",ar:"كمان مكاني المفضل"},{t:"Dort sehe ich Filme",ar:"هناك باتفرج أفلام"},{t:"und trinke Kaffee.",ar:"وباشرب قهوة"},{t:"Wichtig ist nur:",ar:"المهم بس:"},{t:"kein Stress!",ar:"من غير ضغط!"}]},
    {spk:"c.aus.köln",de:"Mein 'Kinderzimmer' passt nicht mehr zu mir. Ich bin jetzt 15 Jahre und meine Möbel sind alt. Meine Freunde lade ich nicht ein oder wir gehen in den Garten.",ar:"'أوضة أطفالي' خلاص مابقتش تناسبني. أنا دلوقتي عندي 15 سنة وأثاثي قديم. مش بادعي أصحابي أو بنروح الحديقة بدل كده.",
     tokens:[{t:"Mein 'Kinderzimmer'",ar:"'أوضة أطفالي'"},{t:"passt nicht mehr",ar:"خلاص مابقتش تناسبني"},{t:"zu mir.",ar:"ليا / عليا"},{t:"Ich bin jetzt",ar:"أنا دلوقتي"},{t:"15 Jahre",ar:"عندي 15 سنة"},{t:"und meine Möbel",ar:"وأثاثي"},{t:"sind alt.",ar:"قديم"},{t:"Meine Freunde",ar:"أصحابي"},{t:"lade ich nicht ein",ar:"مش بادعيهم"},{t:"oder wir gehen",ar:"أو بنروح"},{t:"in den Garten.",ar:"الحديقة بدل كده"}]},
    {spk:"c.aus.köln",de:"Wann habe ich endlich genug Geld für ein Bett und einen Schrank?",ar:"إمتى أخيراً هيكون معايا فلوس كفاية لسرير ودولاب؟",
     tokens:[{t:"Wann habe ich",ar:"إمتى هيكون معايا"},{t:"endlich",ar:"أخيراً"},{t:"genug Geld",ar:"فلوس كفاية"},{t:"für ein Bett",ar:"لسرير"},{t:"und einen Schrank?",ar:"ودولاب؟"}]}
  ]},
  {scene:"D",title:"Party-Einladung — Sabrina lädt ein 🎉",lines:[
    {spk:"Sabrina",de:"Liebe Freunde, endlich habe ich eine neue Wohnung – und das möchte ich mit euch feiern! Kommt doch am 22.9. in die Maistraße 23.",ar:"يا أصدقائي الأعزاء، أخيراً لقيت شقة جديدة — وعايزة أحتفل بيها معاكم! تعالوا يوم 22 سبتمبر في شارع ماي 23.",
     tokens:[{t:"Liebe Freunde,",ar:"يا أصدقائي الأعزاء،"},{t:"endlich habe ich",ar:"أخيراً لقيت"},{t:"eine neue Wohnung –",ar:"شقة جديدة —"},{t:"und das möchte ich",ar:"وعايزة"},{t:"mit euch feiern!",ar:"أحتفل بيها معاكم!"},{t:"Kommt doch",ar:"تعالوا"},{t:"am 22.9.",ar:"يوم 22 سبتمبر"},{t:"in die Maistraße 23.",ar:"في شارع ماي 23"}]},
    {spk:"Sabrina",de:"Die Feier beginnt um 19 Uhr, ihr könnt aber auch später kommen.",ar:"الحفلة هتبدأ الساعة 7 بالليل، بس تقدروا تيجوا بعدين كمان.",
     tokens:[{t:"Die Feier beginnt",ar:"الحفلة هتبدأ"},{t:"um 19 Uhr,",ar:"الساعة 7 بالليل،"},{t:"ihr könnt aber auch",ar:"بس تقدروا"},{t:"später kommen.",ar:"تيجوا بعدين"}]},
    {spk:"Sabrina",de:"Getränke gibt es, aber bitte bringt etwas zum Essen mit: Salat, Kuchen … Bitte schickt eure Antwort bis 20.9.! Viele Grüße, Sabrina",ar:"المشروبات هتكون موجودة، بس من فضلكم هاتوا حاجة للأكل: سلطة، كيك... من فضلكم ابعتوا ردكم لحد يوم 20 سبتمبر! تحياتي، سابرينا",
     tokens:[{t:"Getränke gibt es,",ar:"المشروبات موجودة،"},{t:"aber bitte bringt",ar:"بس من فضلكم هاتوا"},{t:"etwas zum Essen mit:",ar:"حاجة للأكل:"},{t:"Salat, Kuchen …",ar:"سلطة، كيك..."},{t:"Bitte schickt",ar:"من فضلكم ابعتوا"},{t:"eure Antwort",ar:"ردكم"},{t:"bis 20.9.!",ar:"لحد 20 سبتمبر!"},{t:"Viele Grüße, Sabrina",ar:"تحياتي، سابرينا"}]},
    {spk:"Moritz",de:"Liebe Sabrina, danke für deine Einladung. Ich komme sehr gern zur Party. Kann ich einen Freund mitbringen? Also, bis Samstag!",ar:"عزيزتي سابرينا، شكراً على دعوتك. هاجي للحفلة بكل سرور. أقدر أجيب صاحبي معايا؟ يبقى، لحد السبت!",
     tokens:[{t:"Liebe Sabrina,",ar:"عزيزتي سابرينا،"},{t:"danke für",ar:"شكراً على"},{t:"deine Einladung.",ar:"دعوتك"},{t:"Ich komme sehr gern",ar:"هاجي بكل سرور"},{t:"zur Party.",ar:"للحفلة"},{t:"Kann ich einen Freund",ar:"أقدر أجيب صاحبي"},{t:"mitbringen?",ar:"معايا؟"},{t:"Also, bis Samstag!",ar:"يبقى، لحد السبت!"}]},
    {spk:"Isabel",de:"Hallo Sabrina, vielen Dank für deine Einladung. Ich kann leider nicht kommen, schade! Aber vielleicht kann ich dich am Sonntag besuchen. Ich muss am Samstag arbeiten …",ar:"أهلاً سابرينا، شكراً جزيلاً على دعوتك. للأسف مش هقدر أجي، يا خسارة! بس يمكن أزورك يوم الحد. لازم أشتغل يوم السبت...",
     tokens:[{t:"Hallo Sabrina,",ar:"أهلاً سابرينا،"},{t:"vielen Dank für",ar:"شكراً جزيلاً على"},{t:"deine Einladung.",ar:"دعوتك"},{t:"Ich kann leider",ar:"للأسف"},{t:"nicht kommen,",ar:"مش هقدر أجي،"},{t:"schade!",ar:"يا خسارة!"},{t:"Aber vielleicht",ar:"بس يمكن"},{t:"kann ich dich",ar:"أزورك"},{t:"am Sonntag besuchen.",ar:"يوم الحد"},{t:"Ich muss am Samstag",ar:"لازم يوم السبت"},{t:"arbeiten …",ar:"أشتغل..."}]}
  ]}
];

// Grammar topics
var GR_DATA9 = [
  {
    id:0,
    title:"sein + Adjektiv — وصف الشقة",
    sections:[
      {tag:"القاعدة",title:"sein + صفة لوصف حاجة",
       content:"لو عايز توصف حاجة، استخدم sein وبعدها الصفة على طول. زي Die Wohnung ist groß. وعايز تغير الدرجة، تحط كلمة قبل الصفة. nicht للنفي، و sehr بمعنى جدًا، و zu بمعنى أكتر من اللازم. الصفة نفسها ما بتتغيرش، اللي بيتغير الكلمة اللي قبلها. جرب توصف بيتك انت.",
       rules:[
         {de:"Die Wohnung ist teuer.",ar:"الشقة غالية."},
         {de:"Die Wohnung ist nicht billig.",ar:"الشقة مش رخيصة."},
         {de:"Die Wohnung ist sehr teuer.",ar:"الشقة غالية جداً."},
         {de:"Die Wohnung ist zu teuer.",ar:"الشقة غالية أوي (زيادة عن اللزوم)."}
       ],
       note:"sehr teuer و zu teuer شبه بعض، بس الفرق مهم. sehr teuer يعني غالية جدًا، وده وصف عادي، مش شكوى. أما zu teuer، فمعناها غالية أكتر من اللازم، يعني السعر بقى مشكلة. كلمة zu دايمًا فيها إحساس إن الحاجة زادت عن حدها. جرب تقولها عن حاجة شوفتها غالية."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"الشقة غالية أوي بشكل مبالغ فيه — إزاي نقولها؟",opts:["Die Wohnung ist sehr teuer.","Die Wohnung ist zu teuer.","Die Wohnung ist nicht teuer.","Die Wohnung ist billig."],ans:1,explain:"zu teuer = غالية أكتر من اللازم، فيها مشكلة"},
      {type:"mc",cat:"اختيار من متعدد",q:"الشقة مش رخيصة — إزاي نقولها؟",opts:["Die Wohnung ist billig.","Die Wohnung ist sehr billig.","Die Wohnung ist nicht billig.","Die Wohnung ist zu billig."],ans:2,explain:"nicht billig = مش رخيصة"},
      {type:"mc",cat:"صح أم خطأ",q:"'sehr teuer' و'zu teuer' نفس المعنى بالظبط؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! zu teuer معناها غالية أكتر من اللازم (مشكلة)، مش مجرد وصف"},
      {type:"trans",cat:"ترجمة",q:"الشقة غالية جداً.",opts:["Die Wohnung ist sehr teuer.","Die Wohnung ist zu teuer.","Die Wohnung ist nicht teuer.","Die Wohnung ist billig."],ans:0,explain:"غالية جداً (وصف) = sehr teuer"}
    ]
  },
  {
    id:1,
    title:"Wechselpräpositionen — Wohin? (Akkusativ) و Wo? (Dativ)",
    sections:[
      {tag:"القاعدة",title:"Wohin? → in + Akkusativ",
       table:{headers:["السؤال","المثال"],rows:[
         ["Wohin stellen wir den Stuhl?","In den Flur."],
         ["Wohin stellen wir das Sofa?","Ins Bad. (in + das)"],
         ["Wohin stellen wir die Küchensachen?","In die Küche."],
         ["Wohin stellen wir die Bücher?","In die Regale."]
       ]},
       note:"Wohin معناها رايح فين، وفيها حركة واتجاه من مكان لمكان. عشان كده حرف in معاها بياخد Akkusativ على طول. زي Ich gehe in den Park، لاحظ den. الحركة هي العلامة اللي بتقولك اختار Akkusativ. جرب تقول انت رايح فين دلوقتي."},
      {tag:"القاعدة",title:"Wo? → in + Dativ",
       table:{headers:["السؤال","المثال"],rows:[
         ["Wo steht der Schrank?","Im Flur. (in + dem)"],
         ["Wo ist die Waschmaschine?","Im Bad. (in + dem)"],
         ["Wo sind die Bücher?","In den Regalen."]
       ]},
       note:"Wo معناها فين، بس لمكان ثابت، انت فيه ومش بتتحرك. هنا in بتاخد Dativ، زي Ich bin im Park. الثبات هو العلامة، مش الفعل. يعني نفس الحرف، واللي بيغير الأداة هو الحركة، مش الحرف نفسه. جرب تقول انت قاعد فين دلوقتي."},
      {tag:"الأشكال المختصرة",title:"Kurzformen",
       table:{headers:["الأصل","المختصر"],rows:[
         ["in + dem","im"],
         ["in + das","ins"]
       ]},
       note:"نفس الحكاية ماشية مع حروف تانية كتير، زي an و auf و hinter و neben و über و unter و vor و zwischen. كلها بتاخد Akkusativ مع الحركة، و Dativ مع المكان الثابت. فقبل ما تختار، اسأل نفسك سؤال واحد، فيه حركة ولا ثبات؟ جرب تحط حرف على جملة وتشوف."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Wohin stellen wir den Stuhl? — In ___ Flur.",opts:["der","den","dem","die"],ans:1,explain:"Wohin + Akkusativ، مذكر → den: In den Flur."},
      {type:"mc",cat:"اختيار من متعدد",q:"Wohin stellen wir das Sofa? — ___ Bad. (in + das)",opts:["Im","Ins","In den","In der"],ans:1,explain:"in + das = ins: Ins Bad."},
      {type:"mc",cat:"اختيار من متعدد",q:"Wo steht der Schrank? — ___ Flur. (in + dem)",opts:["Im","Ins","In den","In die"],ans:0,explain:"in + dem = im: Im Flur."},
      {type:"fill",cat:"أكمل الجملة",q:"Wo sind die Bücher? — In ___ Regalen. (جمع، Dativ)",opts:["die","der","den","dem"],ans:2,explain:"جمع في حالة Dativ → den: In den Regalen."},
      {type:"mc",cat:"صح أم خطأ",q:"'Wohin' بياخد Akkusativ و'Wo' بياخد Dativ؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! Wohin=حركة=Akkusativ / Wo=مكان ثابت=Dativ"},
      {type:"trans",cat:"ترجمة",q:"هحط الدولاب في الحمام. (حركة)",opts:["Ich stelle den Schrank ins Bad.","Ich stelle den Schrank im Bad.","Der Schrank ist im Bad.","Ich stelle den Schrank in dem Bad."],ans:0,explain:"حركة (Wohin) + das Bad → ins: Ich stelle den Schrank ins Bad."}
    ]
  },
  {
    id:2,
    title:"Wo genau? — حروف جر المكان (an/auf/hinter/in/neben/über/unter/vor/zwischen)",
    sections:[
      {tag:"القاعدة",title:"حروف جر تحديد المكان + Dativ",
       content:"الحروف دي بتجاوب على سؤال Wo، يعني فين بالظبط. وبتوصف مكان الحاجة بدقة، مش كلام عام. ولما المكان يبقى ثابت، الحاجة موجودة ومش بتتحرك، الحروف دي بتاخد Dativ. افتكر القاعدة الصغيرة، مكان ثابت يعني Dativ. جرب توصف حاجة موجودة قدامك دلوقتي.",
       rules:[
         {de:"Wo ist das Bild? — Über dem Fernseher.",ar:"فين اللوحة؟ — فوق التلفزيون."},
         {de:"Der Schlüssel ist hinter dem Schrank.",ar:"المفتاح ورا الدولاب."},
         {de:"Die Katze ist unter dem Tisch.",ar:"القطة تحت الترابيزة."},
         {de:"Der Schlüssel ist zwischen den Büchern.",ar:"المفتاح بين الكتب."}
       ],
       note:"تعال نراجع معاني حروف المكان بسرعة. an على سطح واقف أو جمب، و auf فوق وملاصق، و hinter ورا، و in جوه، و neben جمب، و über فوق بس معلق، و unter تحت، و vor قدام، و zwischen بين حاجتين. زي Das Buch liegt auf dem Tisch. جرب تحط كتابك وتقول هو فين."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"اللوحة فوق التلفزيون (معلقة) — أنهي حرف جر؟",opts:["auf","über","unter","an"],ans:1,explain:"über = فوق حاجة من غير ما تلمسها (معلقة)"},
      {type:"mc",cat:"اختيار من متعدد",q:"المفتاح ورا الدولاب — أنهي حرف جر؟",opts:["vor","neben","hinter","zwischen"],ans:2,explain:"hinter = ورا"},
      {type:"mc",cat:"اختيار من متعدد",q:"القطة تحت الترابيزة — أنهي حرف جر؟",opts:["über","auf","unter","in"],ans:2,explain:"unter = تحت"},
      {type:"mc",cat:"اختيار من متعدد",q:"المفتاح بين الكتب — أنهي حرف جر؟",opts:["neben","zwischen","hinter","vor"],ans:1,explain:"zwischen = بين (حاجتين)"},
      {type:"fill",cat:"أكمل الجملة",q:"Der Schlüssel ist ___ dem Schrank. (ورا)",opts:["vor","hinter","neben","über"],ans:1,explain:"ورا = hinter"},
      {type:"mc",cat:"صح أم خطأ",q:"كل حروف جر المكان دي بتجاوب على سؤال 'Wo genau?'؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! كلها بتحدد مكان بالظبط"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ9 = [
  {type:"mc",section:"أشكال السكن",q:"ما معنى 'die WG'؟",opts:["العمارة العالية","السكن المشترك","البيت المتلاصق","الشقة الصغيرة"],a:"السكن المشترك"},
  {type:"mc",section:"أشكال السكن",q:"ما معنى 'das Reihenhaus'؟",opts:["العمارة","البيت المتلاصق","الشقة","الفيلا"],a:"البيت المتلاصق"},
  {type:"mc",section:"الأوض",q:"ما معنى 'der Flur'؟",opts:["المطبخ","الممر / المدخل","الحمام","البلكونة"],a:"الممر / المدخل"},
  {type:"mc",section:"الأوض",q:"ما معنى 'die Decke'؟",opts:["الأرضية","الحيطة","السقف","الباب"],a:"السقف"},
  {type:"mc",section:"وصف الشقة",q:"ما معنى 'zentral'؟",opts:["بعيد","وسطاني / مركزي","ضلمة","رخيص"],a:"وسطاني / مركزي"},
  {type:"mc",section:"وصف الشقة",q:"ما معنى 'gemütlich'؟",opts:["وحشة","مريحة ودافية","غالية","صغيرة"],a:"مريحة ودافية"},
  {type:"mc",section:"وصف الشقة",q:"ما معنى 'der Blick'؟",opts:["الصوت","الريحة","المنظر / الإطلالة","اللون"],a:"المنظر / الإطلالة"},
  {type:"mc",section:"الأثاث والأجهزة",q:"ما معنى 'der Schreibtisch'؟",opts:["الكرسي","مكتب الكتابة","الدولاب","الرف"],a:"مكتب الكتابة"},
  {type:"mc",section:"الأثاث والأجهزة",q:"ما معنى 'die Spülmaschine'؟",opts:["الغسالة","غسالة الأطباق","التلاجة","ماكينة القهوة"],a:"غسالة الأطباق"},
  {type:"mc",section:"نقل البيت والإيجار",q:"ما معنى 'besichtigen'؟",opts:["يوقع","يعاين","يؤجر","يحزم"],a:"يعاين"},
  {type:"mc",section:"نقل البيت والإيجار",q:"ما معنى 'der Vermieter'؟",opts:["المستأجر","المؤجر / صاحب الشقة","الجار","العامل"],a:"المؤجر / صاحب الشقة"},
  {type:"mc",section:"نقل البيت والإيجار",q:"ما معنى 'die Miete'؟",opts:["العقد","الإيجار","الإعلان","الضريبة"],a:"الإيجار"},
  {type:"mc",section:"تحديد المكان",q:"ما معنى 'zwischen'؟",opts:["ورا","قدام","بين","تحت"],a:"بين"},
  {type:"mc",section:"تحديد المكان",q:"ما معنى 'hinter'؟",opts:["قدام","ورا","جمب","فوق"],a:"ورا"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'hässlich'؟",opts:["حلو","وحش / قبيح","كبير","صغير"],a:"وحش / قبيح"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'zufrieden'؟",opts:["زعلان","راضي","تعبان","مستعجل"],a:"راضي"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'zurzeit'؟",opts:["بكرة","إمبارح","حالياً","أبداً"],a:"حالياً"},
  {type:"mc",section:"sein + Adjektiv",q:"الشقة غالية أوي بشكل مبالغ فيه؟",opts:["Die Wohnung ist sehr teuer.","Die Wohnung ist zu teuer.","Die Wohnung ist billig.","Die Wohnung ist nicht teuer."],a:"Die Wohnung ist zu teuer."},
  {type:"mc",section:"Wechselpräpositionen",q:"Wohin stellen wir den Stuhl? — In ___ Flur.",opts:["der","den","dem","die"],a:"den"},
  {type:"mc",section:"Wechselpräpositionen",q:"Wo steht der Schrank? — ___ Flur. (in + dem)",opts:["Im","Ins","In den","In die"],a:"Im"},
  {type:"mc",section:"Wechselpräpositionen",q:"Wohin stellen wir das Sofa? — ___ Bad. (in + das)",opts:["Im","Ins","In dem","In der"],a:"Ins"},
  {type:"mc",section:"Ortspräpositionen",q:"اللوحة فوق التلفزيون (معلقة) — أنهي حرف جر؟",opts:["auf","über","unter","an"],a:"über"},
  {type:"mc",section:"Ortspräpositionen",q:"القطة تحت الترابيزة — أنهي حرف جر؟",opts:["über","auf","unter","in"],a:"unter"},
  {type:"mc",section:"Farben",q:"ما معنى 'lila'؟",opts:["أصفر","بنفسجي","برتقالي","رمادي"],a:"بنفسجي"},
];
