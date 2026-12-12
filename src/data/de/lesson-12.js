// Lesson 12
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W12 = [
  {de:"der Badeurlaub",     ar:"إجازة على البحر",  plural:"die Badeurlaube", cat:"urlaub12", ex:"Wir machen Badeurlaub an der Ostsee.", exar:"هناخد إجازة بحر على بحر البلطيق."},
  {de:"der Campingurlaub",  ar:"إجازة كامبينج",     plural:"die Campingurlaube", cat:"urlaub12", ex:"Camping am Arlberg war super.",        exar:"الكامبينج في أرلبرج كان جامد."},
  {de:"der Stadturlaub",    ar:"إجازة في مدينة",    plural:"die Stadturlaube", cat:"urlaub12", ex:"Städtereisen sind sehr beliebt.",      exar:"رحلات المدن شعبيتها عالية قوي."},
  {de:"der Berg",           ar:"جبل",         plural:"die Berge",   cat:"urlaub12", ex:"Die Berge in Deutschland sind schön.", exar:"الجبال في ألمانيا حلوة."},
  {de:"die Insel",          ar:"جزيرة",       plural:"die Inseln",  cat:"urlaub12", ex:"Sie machen Urlaub auf einer Insel.",   exar:"بياخدوا إجازة في جزيرة."},
  {de:"die Sehenswürdigkeit", ar:"معلم سياحي", plural:"die Sehenswürdigkeiten", cat:"urlaub12", ex:"München hat viele Sehenswürdigkeiten.", exar:"ميونخ فيها معالم سياحية كتير."},
  {de:"die Stadtführung",   ar:"جولة سياحية",  plural:"die Stadtführungen", cat:"urlaub12", ex:"Wir machen eine Stadtführung.",        exar:"هناخد جولة سياحية في المدينة."},
  {de:"der Strand",         ar:"شاطئ",        plural:"die Strände", cat:"urlaub12", ex:"Die Strände sind wunderbar.",          exar:"الشواطئ رائعة."},
  {de:"der Zoo",            ar:"حديقة حيوان", plural:"die Zoos",    cat:"urlaub12", ex:"Die Kinder lieben den Zoo.",           exar:"الأطفال بيحبوا حديقة الحيوان."},
  {de:"die Postkarte",      ar:"كارت بوستال", plural:"die Postkarten", cat:"urlaub12", ex:"Ich schreibe eine Postkarte.",         exar:"هكتب كارت بوستال."},

  {de:"einpacken",          ar:"يحزم الشنطة",                 cat:"kofferpacken12", ex:"Ich muss noch meinen Koffer einpacken.", exar:"لسه لازم أحزم شنطتي."},
  {de:"das Gepäck",         ar:"الأمتعة",                     cat:"kofferpacken12", ex:"Mein Gepäck ist sehr schwer.",         exar:"أمتعتي تقيلة قوي."},
  {de:"die Reisetasche",    ar:"شنطة سفر",    plural:"die Reisetaschen", cat:"kofferpacken12", ex:"Die Reisetasche ist zu klein.",     exar:"شنطة السفر صغيرة قوي."},
  {de:"der Badeanzug",      ar:"مايوه حريمي", plural:"die Badeanzüge", cat:"kofferpacken12", ex:"Ich packe meinen Badeanzug ein.",    exar:"هحط المايوه بتاعي."},
  {de:"die Badehose",       ar:"مايوه رجالي", plural:"die Badehosen", cat:"kofferpacken12", ex:"Er braucht eine neue Badehose.",     exar:"محتاج مايوه جديد."},
  {de:"der Bikini",         ar:"بيكيني",      plural:"die Bikinis", cat:"kofferpacken12", ex:"Der Bikini ist blau.",                exar:"البيكيني أزرق."},
  {de:"die Regenjacke",     ar:"چاكيت مطر",   plural:"die Regenjacken", cat:"kofferpacken12", ex:"Nimm die Regenjacke mit.",           exar:"خد چاكيت المطر معاك."},
  {de:"der Regenschirm",    ar:"شمسية/مظلة",  plural:"die Regenschirme", cat:"kofferpacken12", ex:"Hast du einen Regenschirm?",         exar:"معاك شمسية؟"},
  {de:"der Reiseführer",    ar:"دليل سياحي",  plural:"die Reiseführer", cat:"kofferpacken12", ex:"Der Reiseführer hilft bei der Planung.", exar:"الدليل السياحي بيساعد في التخطيط."},
  {de:"die Seife",          ar:"صابون",       plural:"die Seifen",  cat:"kofferpacken12", ex:"Ich brauche Seife.",                  exar:"محتاج صابون."},
  {de:"die Sonnenbrille",   ar:"نضارة شمس",   plural:"die Sonnenbrillen", cat:"kofferpacken12", ex:"Die Sonnenbrille ist neu.",          exar:"النضارة دي جديدة."},
  {de:"die Sonnencreme",    ar:"كريم شمس",    plural:"die Sonnencremes", cat:"kofferpacken12", ex:"Vergiss die Sonnencreme nicht!",     exar:"متنساش كريم الشمس!"},
  {de:"das Geschirr",       ar:"أطباق",                       cat:"kofferpacken12", ex:"Wir brauchen Geschirr zum Campen.",   exar:"محتاجين أطباق للكامبينج."},
  {de:"der Schlafsack",     ar:"كيس نوم",     plural:"die Schlafsäcke", cat:"kofferpacken12", ex:"Der Schlafsack ist warm.",           exar:"كيس النوم دافي."},
  {de:"das Zelt",           ar:"خيمة",        plural:"die Zelte",   cat:"kofferpacken12", ex:"Wir schlafen im Zelt.",               exar:"هننام في الخيمة."},
  {de:"der Löffel",         ar:"ملعقة",       plural:"die Löffel",  cat:"kofferpacken12", ex:"Wo ist der Löffel?",                  exar:"فين الملعقة؟"},
  {de:"die Gabel",          ar:"شوكة",        plural:"die Gabeln",  cat:"kofferpacken12", ex:"Gib mir bitte die Gabel.",             exar:"ادّيني الشوكة لو سمحت."},
  {de:"das Messer",         ar:"سكينة",       plural:"die Messer",  cat:"kofferpacken12", ex:"Das Messer ist scharf.",               exar:"السكينة حادة."},
  {de:"die Winterjacke",    ar:"چاكيت شتوي",  plural:"die Winterjacken", cat:"kofferpacken12", ex:"Ich ziehe meine Winterjacke an.",    exar:"هلبس الچاكيت الشتوي بتاعي."},
  {de:"die Handtasche",     ar:"شنطة يد",     plural:"die Handtaschen", cat:"kofferpacken12", ex:"Die Handtasche ist praktisch.",      exar:"شنطة اليد عملية."},
  {de:"die Handschuhe",     ar:"جوانتي",      plural:"die Handschuhe", cat:"kofferpacken12", artikel:"die (Pl.)", ex:"Nimm die Handschuhe mit.",           exar:"خد الجوانتي معاك."},
  {de:"der Helm",           ar:"خوذة",        plural:"die Helme",   cat:"kofferpacken12", ex:"Trag immer einen Helm beim Skifahren.", exar:"البس خوذة دايماً وإنت بتتزحلق."},
  {de:"das Handtuch",       ar:"فوطة",        plural:"die Handtücher", cat:"kofferpacken12", ex:"Wo ist mein Handtuch?",               exar:"فين الفوطة بتاعتي؟"},

  {de:"die Anmeldung",      ar:"الاستقبال/التسجيل", plural:"die Anmeldungen", cat:"imhotel12", ex:"Die Anmeldung ist gleich da vorne.",  exar:"الاستقبال قصادك على طول."},
  {de:"der Ausweis",        ar:"بطاقة هوية",  plural:"die Ausweise", cat:"imhotel12", ex:"Haben Sie Ihren Ausweis?",             exar:"معاك بطاقتك؟"},
  {de:"die Papiere",        ar:"الأوراق",                     cat:"imhotel12", artikel:"die (Pl.)", ex:"Kontrollieren Sie bitte Ihre Papiere.", exar:"راجع أوراقك لو سمحت."},
  {de:"der Pass",           ar:"جواز سفر",    plural:"die Pässe",   cat:"imhotel12", ex:"Kann ich bitte Ihren Pass haben?",     exar:"ممكن جوازك لو سمحت؟"},
  {de:"das Doppelzimmer",   ar:"أوضة دبل",    plural:"die Doppelzimmer", cat:"imhotel12", ex:"Ich habe ein Doppelzimmer reserviert.", exar:"حجزت أوضة دبل."},
  {de:"das Einzelzimmer",   ar:"أوضة فردي",   plural:"die Einzelzimmer", cat:"imhotel12", ex:"Haben Sie ein Einzelzimmer frei?",     exar:"عندكم أوضة فردي فاضية؟"},
  {de:"reservieren",        ar:"يحجز",                        cat:"imhotel12", ex:"Ich habe ein Zimmer reserviert.",     exar:"حجزت أوضة."},
  {de:"die Rezeption",      ar:"الريسبشن",    plural:"die Rezeptionen", cat:"imhotel12", ex:"Die Rezeption ist von 7 bis 22 Uhr geöffnet.", exar:"الريسبشن فاتح من 7 لحد 10 بالليل."},
  {de:"die Jugendherberge", ar:"بيت شباب",    plural:"die Jugendherbergen", cat:"imhotel12", ex:"Wir hatten ein Zimmer in einer Jugendherberge.", exar:"كان عندنا أوضة في بيت شباب."},
  {de:"die Pension",        ar:"بنسيون",      plural:"die Pensionen", cat:"imhotel12", ex:"Wir haben in Pensionen übernachtet.", exar:"بتنا في بنسيونات."},
  {de:"die Karte",          ar:"كارت/بطاقة",  plural:"die Karten",  cat:"imhotel12", ex:"Kann ich mit Karte zahlen?",          exar:"أقدر أدفع بالكارت؟"},
  {de:"übernachten",        ar:"يبيت",                        cat:"imhotel12", ex:"Wo habt ihr übernachtet?",            exar:"بتم فين؟"},

  {de:"die Reise",          ar:"رحلة",        plural:"die Reisen",  cat:"unterwegs12", ex:"Die Reise war total schön.",          exar:"الرحلة كانت حلوة قوي."},
  {de:"der Flug",           ar:"رحلة طيران",  plural:"die Flüge",   cat:"unterwegs12", ex:"Der Flug nach Salzburg war kurz.",    exar:"الرحلة لسالزبورج كانت قصيرة."},
  {de:"der Flughafen",      ar:"مطار",        plural:"die Flughäfen", cat:"unterwegs12", ex:"Am Flughafen nehmen Sie den Bus F.",  exar:"في المطار خد الباص F."},
  {de:"der Bahnsteig",      ar:"رصيف القطار", plural:"die Bahnsteige", cat:"unterwegs12", ex:"Der Bahnsteig ist gegenüber.",       exar:"الرصيف قصادك."},
  {de:"das Gleis",          ar:"خط القطار",   plural:"die Gleise",  cat:"unterwegs12", ex:"Die S-Bahn fährt von Gleis 1 ab.",    exar:"القطار بيتحرك من خط 1."},
  {de:"die Haltestelle",    ar:"محطة",        plural:"die Haltestellen", cat:"unterwegs12", ex:"Man steigt an der Haltestelle ein.", exar:"بتركب عند المحطة."},
  {de:"einsteigen",         ar:"يركب",                        cat:"unterwegs12", artikel:"er steigt ein, ist eingestiegen", ex:"Man steigt an der Haltestelle ein.", exar:"بتركب عند المحطة."},
  {de:"umsteigen",          ar:"يغير وسيلة",                  cat:"unterwegs12", artikel:"er steigt um, ist umgestiegen", ex:"Am Marktplatz steigt man um.",     exar:"عند الميدان بتغير الوسيلة."},
  {de:"aussteigen",         ar:"ينزل",                        cat:"unterwegs12", artikel:"er steigt aus, ist ausgestiegen", ex:"Steigen Sie am Theater aus.",      exar:"انزل عند المسرح."},
  {de:"abfahren",           ar:"يتحرك",                       cat:"unterwegs12", artikel:"er fährt ab, ist abgefahren", ex:"Der Zug fährt um 10 Uhr ab.",      exar:"القطار بيتحرك الساعة 10."},
  {de:"zurückfahren",       ar:"يرجع (بقطر/عربية)", cat:"unterwegs12", artikel:"er fährt zurück, ist zurückgefahren", ex:"Wir sind mit dem Zug zurückgefahren.", exar:"رجعنا بالقطار."},
  {de:"verpassen",          ar:"يفوّت",                 cat:"unterwegs12", ex:"Wir haben unseren Bahnhof verpasst.", exar:"فوّتنا محطتنا."},
  {de:"die Abfahrt",        ar:"موعد التحرك", plural:"die Abfahrten", cat:"unterwegs12", ex:"Die Abfahrt ist alle 10 Minuten.",   exar:"بتتحرك كل 10 دقايق."},
  {de:"die Ankunft",        ar:"الوصول",      plural:"die Ankünfte", cat:"unterwegs12", ex:"Vor der Ankunft hat uns der Schaffner geweckt.", exar:"قبل الوصول الكمساري صحّانا."},
  {de:"die Nummer",         ar:"رقم",         plural:"die Nummern", cat:"unterwegs12", ex:"Welche Nummer fährt zum Bahnhof?",    exar:"أنهي رقم بيروح المحطة؟"},
  {de:"benutzen",           ar:"يستخدم",                      cat:"unterwegs12", ex:"Man kann auch den Bus benutzen.",     exar:"ممكن تستخدم الباص كمان."},
  {de:"alle",               ar:"كل/جميع",                     cat:"unterwegs12", ex:"Die S-Bahn fährt alle 10 Minuten.",   exar:"القطار بيمشي كل 10 دقايق."},
  {de:"der Ausgang",        ar:"المخرج",      plural:"die Ausgänge", cat:"unterwegs12", ex:"Der Ausgang ist dort.",              exar:"المخرج هناك."},
  {de:"der Platz",          ar:"ميدان",       plural:"die Plätze",  cat:"unterwegs12", ex:"Am Marktplatz steigt man um.",        exar:"عند الميدان بتغير الوسيلة."},
  {de:"die Ecke",           ar:"ناصية",       plural:"die Ecken",   cat:"unterwegs12", ex:"Gehen Sie direkt nach der Ecke links.", exar:"امشي على طول بعد الناصية شمال."},
  {de:"liegen",             ar:"يقع",                         cat:"unterwegs12", artikel:"er liegt, hat gelegen", ex:"Wo liegt Zürich?",                 exar:"زيوريخ فين؟"},
  {de:"außerhalb",          ar:"خارج",                        cat:"unterwegs12", ex:"Das Hotel liegt etwas außerhalb.",    exar:"الفندق شوية برا المدينة."},
  {de:"etwas",              ar:"شوية/حاجة",                   cat:"unterwegs12", ex:"Das Hotel liegt etwas außerhalb.",    exar:"الفندق شوية برا المدينة."},
  {de:"gegenüber",          ar:"قصاد",                        cat:"unterwegs12", ex:"Der Bahnsteig ist gegenüber.",        exar:"الرصيف قصادك."},

  {de:"die Sonne",          ar:"الشمس",                       cat:"wetter12", ex:"Die Sonne scheint.",                  exar:"الشمس طالعة."},
  {de:"sonnig",             ar:"مشمس",                        cat:"wetter12", ex:"Es ist sonnig und warm.",             exar:"الجو مشمس ودافي."},
  {de:"scheinen",           ar:"يشرق",                        cat:"wetter12", artikel:"er scheint, hat geschienen", ex:"Die Sonne scheint den ganzen Tag.", exar:"الشمس طالعة طول اليوم."},
  {de:"die Hitze",          ar:"الحر",                        cat:"wetter12", ex:"So eine Hitze!",                      exar:"يا له من حر!"},
  {de:"die Wolke",          ar:"سحابة",       plural:"die Wolken",  cat:"wetter12", ex:"Es sind keine Wolken am Himmel.",     exar:"مفيش سحاب في السما."},
  {de:"bewölkt",            ar:"غائم",                        cat:"wetter12", ex:"Heute ist es bewölkt.",               exar:"النهارده الجو غائم."},
  {de:"der Regen",          ar:"المطر",                       cat:"wetter12", ex:"Wir haben viel Regen.",               exar:"عندنا شتا كتير."},
  {de:"regnen",             ar:"تمطر",                        cat:"wetter12", ex:"Es regnet.",                          exar:"بتمطر."},
  {de:"der Schnee",         ar:"الثلج",                       cat:"wetter12", ex:"Toll, dieser Schnee!",                exar:"رهيب الثلج ده!"},
  {de:"schneien",           ar:"تثلج",                        cat:"wetter12", ex:"Es schneit.",                         exar:"بتثلج."},
  {de:"Grad minus/plus",    ar:"درجة تحت/فوق الصفر",          cat:"wetter12", ex:"Wir hatten vier Grad minus.",         exar:"كانت عندنا 4 درجات تحت الصفر."},
  {de:"der Wind",           ar:"الريح",       plural:"die Winde",   cat:"wetter12", ex:"Super Wind heute!",                   exar:"ريح جامدة النهارده!"},
  {de:"windig",             ar:"فيه رياح (هوا)",              cat:"wetter12", ex:"Heute ist es windig.",                exar:"النهارده فيه هوا جامد."},
  {de:"der Wetterbericht",  ar:"نشرة الجو",   plural:"die Wetterberichte", cat:"wetter12", ex:"Hast du den Wetterbericht gesehen?", exar:"شفت نشرة الجو؟"},

  {de:"die Himmelsrichtung", ar:"جهة البوصلة", plural:"die Himmelsrichtungen", cat:"himmel12", ex:"Wo liegt die Stadt? Welche Himmelsrichtung?", exar:"المدينة فين؟ أنهي جهة؟"},
  {de:"der Norden",         ar:"الشمال",                      cat:"himmel12", ex:"Hamburg liegt im Norden.",            exar:"هامبورج في الشمال."},
  {de:"der Osten",          ar:"الشرق",                       cat:"himmel12", ex:"Dresden liegt im Osten.",             exar:"درسدن في الشرق."},
  {de:"der Süden",          ar:"الجنوب",                      cat:"himmel12", ex:"München liegt im Süden.",             exar:"ميونخ في الجنوب."},
  {de:"der Westen",         ar:"الغرب",                       cat:"himmel12", ex:"Köln liegt im Westen.",               exar:"كولن في الغرب."},

  {de:"denn",               ar:"لأن (رابط)",                  cat:"wendungen12", ex:"Die Stadt ist toll, denn man kann viel machen.", exar:"المدينة رائعة، لأنك تقدر تعمل حاجات كتير."},
  {de:"erst",               ar:"بس/لسه",                      cat:"wendungen12", ex:"Erst vor der Ankunft hat uns der Schaffner geweckt.", exar:"الكمساري ماصحّاناش غير قبل الوصول على طول."},
  {de:"zum Schluss",        ar:"في الآخر",                    cat:"wendungen12", ex:"Zum Schluss fahren wir ins Hotel.",   exar:"في الآخر هنروح الفندق."},
  {de:"unten",              ar:"تحت",                         cat:"wendungen12", ex:"Hier unten finden Sie die Information.", exar:"المعلومة تحت هنا."},
  {de:"vorne",              ar:"قدام",                        cat:"wendungen12", ex:"Die Anmeldung ist gleich da vorne.",  exar:"الاستقبال قصادك على طول."},
  {de:"die Kultur",         ar:"الثقافة",                     cat:"wendungen12", ex:"In den Städten gibt es viele Angebote für Kultur.", exar:"في المدن فيه عروض ثقافية كتير."},
  {de:"die Kunst",          ar:"الفن",        plural:"die Künste",  cat:"wendungen12", ex:"Er interessiert sich für Kunst.",     exar:"بيهتم بالفن."},
  {de:"die Landschaft",     ar:"المنظر الطبيعي", plural:"die Landschaften", cat:"wendungen12", ex:"Die Landschaft ist wunderbar.",     exar:"المنظر الطبيعي رائع."},
  {de:"das Dorf",           ar:"قرية",        plural:"die Dörfer",  cat:"wendungen12", ex:"Es gibt schöne Dörfer.",              exar:"فيه قرى حلوة."},
  {de:"spazieren gehen",    ar:"يتمشى",                       cat:"wendungen12", artikel:"er geht spazieren, ist spazieren gegangen", ex:"Ich gehe mit dem Hund spazieren.", exar:"هتمشى مع الكلب."},
  {de:"gehören",            ar:"ملك لـ",                      cat:"wendungen12", ex:"Wem gehören die Sachen?",             exar:"الحاجات دي ملك مين؟"},
  {de:"sauber",             ar:"نضيف",                        cat:"wendungen12", ex:"Das Zimmer war sauber und günstig.",  exar:"الأوضة كانت نضيفة ورخيصة."},
  {de:"froh",               ar:"مبسوط",                       cat:"wendungen12", ex:"Mann, waren wir froh!",               exar:"يا راجل كنا مبسوطين!"},
  {de:"wunderbar",          ar:"رائع",                        cat:"wendungen12", ex:"Das Wetter war wunderbar.",           exar:"الجو كان رائع."},
  {de:"der Traum",          ar:"حلم",         plural:"die Träume",  cat:"wendungen12", ex:"Der Blick war ein Traum.",            exar:"المنظر كان حلم."},
  {de:"der/die Bekannte",   ar:"معرفة/صاحب",  plural:"die Bekannten", cat:"wendungen12", ex:"Wir haben Bekannte besucht.",        exar:"زرنا معارفنا."},
  {de:"die Tante",          ar:"خالة/عمة",    plural:"die Tanten",  cat:"wendungen12", ex:"Liebe Tante, vielen Dank.",           exar:"خالتي الحبيبة، شكراً جزيلاً."},
  {de:"Auskunft geben",     ar:"يدّي معلومات",                cat:"wendungen12", ex:"Er hat uns geholfen und Auskunft gegeben.", exar:"ساعدنا وادّانا معلومات."},
  {de:"der Vorschlag",      ar:"اقتراح",      plural:"die Vorschläge", cat:"wendungen12", ex:"Welche Vorschläge hören Sie?",       exar:"سمعت أنهي اقتراحات؟"},
  {de:"wecken",             ar:"يصحّي",                       cat:"wendungen12", ex:"Der Schaffner hat uns geweckt.",      exar:"الكمساري صحّانا."},
  {de:"wünschen",           ar:"يتمنى",                       cat:"wendungen12", ex:"Ich wünsche Ihnen eine schöne Reise.", exar:"أتمنالك رحلة حلوة."},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"seit", ar:"من (وقت) / بقالي", cat:"fragen12", ex:"Seit einer Woche sind wir zu Hause.", exar:"إحنا في البيت بقالنا أسبوع."},
  {de:"losgehen — losgegangen", ar:"يبدأ يمشي / يطلع — طلع", cat:"fragen12", ex:"Nach dem Frühstück sind wir losgegangen.", exar:"بعد الفطار طلعنا."},
];

// Vocabulary categories
const CATS12 = [
  { key:"urlaub12",         name:"الإجازة",                icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-1 .1-1.3.5l-.7.9c-.4.5-.2 1.2.4 1.5L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.1 5.8c.3.6 1 .8 1.5.4l.9-.7c.4-.3.6-.8.5-1.3z"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"kofferpacken12",   name:"حزم الشنطة",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"imhotel12",        name:"في الفندق",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 9h1M9 13h1M14 9h1M14 13h1"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"unterwegs12",      name:"في الطريق",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="7" rx="2"/><path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"wetter12",         name:"الطقس",                  icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19a4.5 4.5 0 1 0-1.3-8.8 6 6 0 0 0-11.4 2.1A4 4 0 0 0 5.5 19h12z"/></svg>`, color:"#06b6d4", bg:"#ecfeff" },
  { key:"himmel12",         name:"الجهات",                 icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"wendungen12",      name:"تعبيرات مهمة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"fragen12", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#14b8a6", bg:"#ccfbf1" },
];

// Reading dialogues
var _RD_L12=[
  {scene:"A",title:"Urlaub zu Hause ist in! 🏡",lines:[
    {spk:"Text",de:"Die Deutschen reisen gern und viel, ins Ausland und auch in Deutschland. Dort machen 35 % Urlaub.",ar:"الألمان بيحبوا يسافروا كتير، سواء برا البلد أو جوا ألمانيا. 35% منهم بياخدوا إجازتهم جوا البلد.",
     tokens:[{t:"Die Deutschen",ar:"الألمان"},{t:"reisen gern und viel,",ar:"بيحبوا يسافروا كتير،"},{t:"ins Ausland",ar:"برا البلد"},{t:"und auch in Deutschland.",ar:"وكمان جوا ألمانيا"},{t:"Dort machen",ar:"هناك بياخدوا"},{t:"35 % Urlaub.",ar:"إجازتهم 35%"}]},
    {spk:"A — Nord- oder Ostsee?",de:"Die Deutschen fahren gern in den Norden von Deutschland und machen Urlaub am Meer oder auf einer Insel.",ar:"الألمان بيحبوا يروحوا شمال ألمانيا وياخدوا إجازتهم على البحر أو في جزيرة.",
     tokens:[{t:"Die Deutschen fahren gern",ar:"الألمان بيحبوا يروحوا"},{t:"in den Norden",ar:"شمال"},{t:"von Deutschland",ar:"ألمانيا"},{t:"und machen Urlaub",ar:"وياخدوا إجازتهم"},{t:"am Meer",ar:"على البحر"},{t:"oder auf einer Insel.",ar:"أو في جزيرة"}]},
    {spk:"A",de:"Dort kann man schwimmen, Sport machen und einfach den Urlaub genießen. Es ist nicht so warm wie im Süden, aber die Landschaft und die Strände sind wunderbar.",ar:"هناك تقدر تعوم، تمارس رياضة، وتستمتع بإجازتك بكل بساطة. مش دافي زي الجنوب، بس المنظر الطبيعي والشواطئ رائعة.",
     tokens:[{t:"Dort kann man",ar:"هناك تقدر"},{t:"schwimmen,",ar:"تعوم،"},{t:"Sport machen",ar:"تمارس رياضة"},{t:"und einfach",ar:"وبكل بساطة"},{t:"den Urlaub genießen.",ar:"تستمتع بإجازتك"},{t:"Es ist nicht so warm",ar:"مش دافي أوي"},{t:"wie im Süden,",ar:"زي الجنوب،"},{t:"aber die Landschaft",ar:"بس المنظر الطبيعي"},{t:"und die Strände",ar:"والشواطئ"},{t:"sind wunderbar.",ar:"رائعة"}]},
    {spk:"B — Städtereisen",de:"Städtereisen sind bei den Deutschen sehr beliebt. Nummer eins ist natürlich Berlin, die Hauptstadt, aber auch Hamburg, München, Dresden und Köln sind sehr populär.",ar:"رحلات المدن شعبيتها عالية عند الألمان. رقم واحد طبعاً برلين، العاصمة، بس كمان هامبورج وميونخ ودرسدن وكولن شعبيتهم عالية.",
     tokens:[{t:"Städtereisen sind",ar:"رحلات المدن"},{t:"bei den Deutschen",ar:"عند الألمان"},{t:"sehr beliebt.",ar:"شعبيتها عالية"},{t:"Nummer eins ist",ar:"رقم واحد"},{t:"natürlich Berlin,",ar:"طبعاً برلين،"},{t:"die Hauptstadt,",ar:"العاصمة،"},{t:"aber auch Hamburg,",ar:"بس كمان هامبورج،"},{t:"München, Dresden",ar:"ميونخ، درسدن"},{t:"und Köln",ar:"وكولن"},{t:"sind sehr populär.",ar:"شعبيتهم عالية"}]},
    {spk:"B",de:"In den Städten gibt es viele Angebote für Kultur, aber auch viel Natur in Parks – so ist der Urlaub nicht langweilig.",ar:"في المدن فيه عروض ثقافية كتير، وكمان طبيعة كتير في الحدائق — عشان كده الإجازة مش مملة.",
     tokens:[{t:"In den Städten",ar:"في المدن"},{t:"gibt es viele",ar:"فيه"},{t:"Angebote für Kultur,",ar:"عروض ثقافية كتير،"},{t:"aber auch viel Natur",ar:"وكمان طبيعة كتير"},{t:"in Parks –",ar:"في الحدائق —"},{t:"so ist der Urlaub",ar:"عشان كده الإجازة"},{t:"nicht langweilig.",ar:"مش مملة"}]},
    {spk:"C — Die Berge",de:"Die Berge in Deutschland sind vielleicht nicht so hoch, aber zum Wandern, Ski fahren und Natur genießen sind sie perfekt.",ar:"الجبال في ألمانيا يمكن مش عالية قوي، بس للمشي والتزلج والاستمتاع بالطبيعة مثالية.",
     tokens:[{t:"Die Berge",ar:"الجبال"},{t:"in Deutschland",ar:"في ألمانيا"},{t:"sind vielleicht",ar:"يمكن"},{t:"nicht so hoch,",ar:"مش عالية قوي،"},{t:"aber zum Wandern,",ar:"بس للمشي،"},{t:"Ski fahren",ar:"والتزلج"},{t:"und Natur genießen",ar:"والاستمتاع بالطبيعة"},{t:"sind sie perfekt.",ar:"مثالية"}]},
    {spk:"C",de:"Die Deutschen fahren zum Beispiel gern nach Garmisch-Partenkirchen oder Berchtesgaden. Viel Bewegung, schöne Dörfer und gutes Essen – ein Traumurlaub!",ar:"الألمان بيحبوا يروحوا مثلاً جارميش-بارتنكيرشن أو بيرشتسجادن. حركة كتير، قرى حلوة، وأكل كويس — إجازة أحلام!",
     tokens:[{t:"Die Deutschen fahren",ar:"الألمان بيروحوا"},{t:"zum Beispiel gern",ar:"بيحبوا مثلاً"},{t:"nach Garmisch-Partenkirchen",ar:"جارميش-بارتنكيرشن"},{t:"oder Berchtesgaden.",ar:"أو بيرشتسجادن"},{t:"Viel Bewegung,",ar:"حركة كتير،"},{t:"schöne Dörfer",ar:"قرى حلوة،"},{t:"und gutes Essen –",ar:"وأكل كويس —"},{t:"ein Traumurlaub!",ar:"إجازة أحلام!"}]}
  ]},
  {scene:"B",title:"Reiseberichte 📝",lines:[
    {spk:"Laura94",de:"Meine Freundin Tina und ich waren im August in München – schöne Geschäfte und viele, viele Sehenswürdigkeiten!",ar:"صاحبتي تينا وأنا كنا في ميونخ في أغسطس — محلات حلوة ومعالم سياحية كتير قوي!",
     tokens:[{t:"Meine Freundin Tina",ar:"صاحبتي تينا"},{t:"und ich waren",ar:"وأنا كنا"},{t:"im August",ar:"في أغسطس"},{t:"in München –",ar:"في ميونخ —"},{t:"schöne Geschäfte",ar:"محلات حلوة"},{t:"und viele, viele",ar:"وكتير قوي"},{t:"Sehenswürdigkeiten!",ar:"معالم سياحية"}]},
    {spk:"Laura94",de:"Wir hatten ein Zimmer in einer Jugendherberge etwas außerhalb, sauber und günstig.",ar:"كان عندنا أوضة في بيت شباب شوية برا المدينة، نضيفة ورخيصة.",
     tokens:[{t:"Wir hatten ein Zimmer",ar:"كان عندنا أوضة"},{t:"in einer Jugendherberge",ar:"في بيت شباب"},{t:"etwas außerhalb,",ar:"شوية برا المدينة،"},{t:"sauber und günstig.",ar:"نضيفة ورخيصة"}]},
    {spk:"Laura94",de:"Wir waren seit dem Frühstück in der Stadt unterwegs und am Abend waren wir echt k.o.",ar:"إحنا كنا في المدينة من بعد الفطار وبالليل كنا تعبانين قوي.",
     tokens:[{t:"Wir waren",ar:"إحنا كنا"},{t:"seit dem Frühstück",ar:"من بعد الفطار"},{t:"in der Stadt",ar:"في المدينة"},{t:"unterwegs",ar:"برا / بنلف"},{t:"und am Abend",ar:"وبالليل"},{t:"waren wir echt",ar:"كنا"},{t:"k.o.",ar:"تعبانين قوي"}]},
    {spk:"Laura94",de:"Aber wir haben nicht mehr zur Jugendherberge gefunden! Unsere Handy-Akkus waren leer, also hatten wir kein Internet und die Adresse hatten wir auch nicht.",ar:"بس احنا مالقيناش طريق الرجوع لبيت الشباب! بطاريات الموبايل كانت فاضية، يعني مكانش عندنا إنترنت والعنوان كمان مكانش عندنا.",
     tokens:[{t:"Aber wir haben",ar:"بس إحنا"},{t:"nicht mehr",ar:"مالقيناش طريق"},{t:"zur Jugendherberge",ar:"بيت الشباب"},{t:"gefunden!",ar:"لقينا (finden)!"},{t:"Unsere Handy-Akkus",ar:"بطاريات الموبايل"},{t:"waren leer,",ar:"كانت فاضية،"},{t:"also hatten wir",ar:"يعني مكانش عندنا"},{t:"kein Internet",ar:"إنترنت"},{t:"und die Adresse",ar:"والعنوان"},{t:"hatten wir auch nicht.",ar:"كمان مكانش عندنا"}]},
    {spk:"Laura94",de:"Zuerst war das noch lustig, aber nach einer Stunde nicht mehr! In der Nacht haben wir dann einen Taxifahrer gefragt – er hat uns geholfen und Auskunft gegeben! Mann, waren wir froh!",ar:"في الأول كان ده مضحك، بس بعد ساعة بطّل! بالليل سألنا سواق تاكسي — ساعدنا وادّانا المعلومات! يا راجل كنا مبسوطين!",
     tokens:[{t:"Zuerst war das",ar:"في الأول كان ده"},{t:"noch lustig,",ar:"مضحك،"},{t:"aber nach einer Stunde",ar:"بس بعد ساعة"},{t:"nicht mehr!",ar:"بطّل!"},{t:"In der Nacht",ar:"بالليل"},{t:"haben wir dann",ar:"سألنا"},{t:"einen Taxifahrer gefragt –",ar:"سواق تاكسي —"},{t:"er hat uns geholfen",ar:"ساعدنا"},{t:"und Auskunft gegeben!",ar:"وادّانا المعلومات!"},{t:"Mann, waren wir froh!",ar:"يا راجل كنا مبسوطين!"}]},
    {spk:"Bernd98",de:"Im Herbst waren vier Freunde und ich eine Woche an der Ostsee. Von Stralsund sind wir 300 km mit dem Fahrrad bis nach Lübeck gefahren.",ar:"في الخريف أنا وأربعة أصحاب كنا أسبوع على بحر البلطيق. من شترالزوند عملنا 300 كم بالعجلة لحد لوبيك.",
     tokens:[{t:"Im Herbst waren",ar:"في الخريف كنا"},{t:"vier Freunde",ar:"أربعة أصحاب"},{t:"und ich",ar:"وأنا"},{t:"eine Woche",ar:"أسبوع"},{t:"an der Ostsee.",ar:"على بحر البلطيق"},{t:"Von Stralsund",ar:"من شترالزوند"},{t:"sind wir 300 km",ar:"عملنا 300 كم"},{t:"mit dem Fahrrad",ar:"بالعجلة"},{t:"bis nach Lübeck",ar:"لحد لوبيك"},{t:"gefahren.",ar:"رحت / رجعت (fahren)"}]},
    {spk:"Bernd98",de:"Wir haben in Pensionen übernachtet und sind immer direkt nach dem Frühstück losgefahren. Die Tour war total schön, aber auch anstrengend.",ar:"بتنا في بنسيونات ودايماً بنتحرك على طول بعد الفطار. الرحلة كانت حلوة قوي، بس كمان متعبة.",
     tokens:[{t:"Wir haben",ar:"بتنا"},{t:"in Pensionen",ar:"في بنسيونات"},{t:"übernachtet",ar:"بتنا (übernachten)"},{t:"und sind immer",ar:"ودايماً"},{t:"direkt nach dem Frühstück",ar:"على طول بعد الفطار"},{t:"losgefahren.",ar:"بنتحرك"},{t:"Die Tour war",ar:"الرحلة كانت"},{t:"total schön,",ar:"حلوة قوي،"},{t:"aber auch",ar:"بس كمان"},{t:"anstrengend.",ar:"متعبة"}]},
    {spk:"Bernd98",de:"Nach einer Woche sind wir mit dem Zug wieder nach Hause gefahren. Wir waren alle total müde, haben geschlafen und dann tatsächlich unseren Bahnhof verpasst.",ar:"بعد أسبوع رجعنا البيت بالقطار. كنا كلنا تعبانين قوي، نمنا، وبعدين فعلاً فوّتنا محطتنا.",
     tokens:[{t:"Nach einer Woche",ar:"بعد أسبوع"},{t:"sind wir",ar:"رجعنا"},{t:"mit dem Zug",ar:"بالقطار"},{t:"wieder nach Hause",ar:"البيت"},{t:"gefahren.",ar:"رحت / رجعت (fahren)"},{t:"Wir waren alle",ar:"كنا كلنا"},{t:"total müde,",ar:"تعبانين قوي،"},{t:"haben geschlafen",ar:"نمنا"},{t:"und dann tatsächlich",ar:"وبعدين فعلاً"},{t:"unseren Bahnhof",ar:"محطتنا"},{t:"verpasst.",ar:"فوّتنا"}]},
    {spk:"Bernd98",de:"Erst vor der Ankunft in Kassel hat uns der Schaffner geweckt! Wir haben dann in Kassel kurz Bekannte besucht und sind dann 150 Kilometer zurückgefahren ... mit dem Zug natürlich.",ar:"بس قبل الوصول لكاسل الكمساري صحّانا! وبعدين زرنا معارفنا شوية في كاسل ورجعنا 150 كيلومتر... بالقطار طبعاً.",
     tokens:[{t:"Erst vor der Ankunft",ar:"بس قبل الوصول"},{t:"in Kassel",ar:"لكاسل"},{t:"hat uns der Schaffner",ar:"الكمساري"},{t:"geweckt!",ar:"صحّانا!"},{t:"Wir haben dann",ar:"وبعدين"},{t:"in Kassel kurz",ar:"في كاسل شوية"},{t:"Bekannte besucht",ar:"زرنا معارفنا"},{t:"und sind dann",ar:"ورجعنا"},{t:"150 Kilometer",ar:"150 كيلومتر"},{t:"zurückgefahren ...",ar:"..."},{t:"mit dem Zug natürlich.",ar:"بالقطار طبعاً"}]}
  ]},
  {scene:"C",title:"Der falsche Koffer 🧳",lines:[
    {spk:"Christian_Schneefan97",de:"Im Winter bin ich mit meiner Freundin zum Skifahren nach Salzburg geflogen.",ar:"في الشتا سافرت مع صاحبتي سالزبورج بالطيارة عشان نتزلج.",
     tokens:[{t:"Im Winter bin ich",ar:"في الشتا سافرت"},{t:"mit meiner Freundin",ar:"مع صاحبتي"},{t:"zum Skifahren",ar:"عشان نتزلج"},{t:"nach Salzburg",ar:"سالزبورج"},{t:"geflogen.",ar:"بالطيارة"}]},
    {spk:"Christian_Schneefan97",de:"Nach der Ankunft ist es passiert: Ich habe den falschen Koffer genommen. Mein Koffer ist schwarz wie ganz viele ...!",ar:"بعد الوصول حصلت: خدت شنطة غلط. شنطتي سودة زي شنط كتير قوي...!",
     tokens:[{t:"Nach der Ankunft",ar:"بعد الوصول"},{t:"ist es passiert:",ar:"حصلت:"},{t:"Ich habe",ar:"خدت"},{t:"den falschen Koffer",ar:"شنطة غلط"},{t:"genommen.",ar:"خدت (nehmen)"},{t:"Mein Koffer ist",ar:"شنطتي"},{t:"schwarz wie ganz viele ...!",ar:"سودة زي شنط كتير قوي...!"}]},
    {spk:"Christian_Schneefan97",de:"Ich habe das erst am Abend im Hotel gemerkt. Ich habe den Koffer aufgemacht, aber die Sachen haben nicht mir gehört.",ar:"ماحسيتش إلا بالليل في الفندق. فتحت الشنطة، بس الحاجات مكانتش ملكي.",
     tokens:[{t:"Ich habe das erst",ar:"ماحسيتش إلا"},{t:"am Abend",ar:"بالليل"},{t:"im Hotel",ar:"في الفندق"},{t:"gemerkt.",ar:"خدت بالي (merken)"},{t:"Ich habe den Koffer",ar:"فتحت الشنطة"},{t:"aufgemacht,",ar:"فتحت (aufmachen)"},{t:"aber die Sachen",ar:"بس الحاجات"},{t:"haben nicht mir",ar:"مكانتش ملكي"},{t:"gehört.",ar:"كانت ملكي (gehören)"}]},
    {spk:"Christian_Schneefan97",de:"Da waren nur T-Shirts und Badehosen! Ab dem Moment war ich total faul, denn ich habe auf meinen Koffer gewartet.",ar:"كان فيها بس تيشيرتات ومايوهات! من اللحظة دي كنت كسلان قوي، لأني كنت مستني شنطتي.",
     tokens:[{t:"Da waren nur",ar:"كان فيها بس"},{t:"T-Shirts und Badehosen!",ar:"تيشيرتات ومايوهات!"},{t:"Ab dem Moment",ar:"من اللحظة دي"},{t:"war ich total faul,",ar:"كنت كسلان قوي،"},{t:"denn ich habe",ar:"لأني كنت"},{t:"auf meinen Koffer",ar:"شنطتي"},{t:"gewartet.",ar:"مستني"}]},
    {spk:"Christian_Schneefan97",de:"In der Zeit habe ich einfach im Zimmer gechillt und Filme und Videos geschaut. Nach zwei Tagen war der Koffer da, das Wetter war wunderbar und ich bin viel Ski gefahren.",ar:"في الوقت ده كنت بس بقعد في الأوضة وأتفرج أفلام وفيديوهات. بعد يومين الشنطة وصلت، والجو كان رائع وتزلجت كتير.",
     tokens:[{t:"In der Zeit",ar:"في الوقت ده"},{t:"habe ich einfach",ar:"كنت بس"},{t:"im Zimmer gechillt",ar:"بقعد في الأوضة"},{t:"und Filme und Videos",ar:"وأتفرج أفلام وفيديوهات"},{t:"geschaut.",ar:"اتفرجت (schauen)"},{t:"Nach zwei Tagen",ar:"بعد يومين"},{t:"war der Koffer da,",ar:"الشنطة وصلت،"},{t:"das Wetter war",ar:"والجو كان"},{t:"wunderbar",ar:"رائع"},{t:"und ich bin",ar:"وتزلجت"},{t:"viel Ski gefahren.",ar:"كتير"}]},
    {spk:"Christian_Schneefan97",de:"Seit vier Wochen sind wir wieder zu Hause. Vor der nächsten Reise kaufe ich einen Koffer – in Grün! Das ist meine Lieblingsfarbe!",ar:"من 4 أسابيع إحنا رجعنا البيت. قبل الرحلة الجاية هشتري شنطة — أخضر! ده لوني المفضل!",
     tokens:[{t:"Seit vier Wochen",ar:"من 4 أسابيع"},{t:"sind wir wieder",ar:"إحنا رجعنا"},{t:"zu Hause.",ar:"البيت"},{t:"Vor der nächsten Reise",ar:"قبل الرحلة الجاية"},{t:"kaufe ich",ar:"هشتري"},{t:"einen Koffer –",ar:"شنطة —"},{t:"in Grün!",ar:"أخضر!"},{t:"Das ist meine",ar:"ده"},{t:"Lieblingsfarbe!",ar:"لوني المفضل!"}]}
  ]},
  {scene:"D",title:"Ab in den Urlaub! 🏖️",lines:[
    {spk:"Annette und Lia",de:"Hi Ilse, gestern waren wir im Thalia-Theater, das war toll! Heute machen wir eine Hafen-Rundfahrt und am Abend gehen wir ins Musical 'König der Löwen'.",ar:"هاي إيلسه، إمبارح كنا في مسرح ثاليا، ده كان حلو! النهارده هنعمل جولة في الميناء وبالليل هنروح موزيكال 'الأسد الملك'.",
     tokens:[{t:"Hi Ilse,",ar:"هاي إيلسه،"},{t:"gestern waren wir",ar:"إمبارح كنا"},{t:"im Thalia-Theater,",ar:"في مسرح ثاليا،"},{t:"das war toll!",ar:"ده كان حلو!"},{t:"Heute machen wir",ar:"النهارده هنعمل"},{t:"eine Hafen-Rundfahrt",ar:"جولة في الميناء"},{t:"und am Abend",ar:"وبالليل"},{t:"gehen wir ins Musical",ar:"هنروح موزيكال"},{t:"'König der Löwen'.",ar:"'الأسد الملك'"}]},
    {spk:"Annette und Lia",de:"Man kann hier so viele Sachen machen!!! Schöne Grüße aus dem Norden!",ar:"الواحد يقدر يعمل حاجات كتير قوي هنا!!! تحيات من الشمال!",
     tokens:[{t:"Man kann hier",ar:"الواحد يقدر"},{t:"so viele Sachen",ar:"يعمل حاجات كتير قوي"},{t:"machen!!!",ar:"تعمل"},{t:"Schöne Grüße",ar:"تحيات"},{t:"aus dem Norden!",ar:"من الشمال!"}]},
    {spk:"John",de:"Unser Zelt unter Bäumen, 100 Meter bis zum Wasser. Lesen, schwimmen und faul sein. Alles ist super – aber das Meer ist kalt!",ar:"خيمتنا تحت الشجر، 100 متر لحد المية. قراية وعوم وكسل. كل حاجة رائعة — بس البحر برد!",
     tokens:[{t:"Unser Zelt",ar:"خيمتنا"},{t:"unter Bäumen,",ar:"تحت الشجر،"},{t:"100 Meter",ar:"100 متر"},{t:"bis zum Wasser.",ar:"لحد المية"},{t:"Lesen, schwimmen",ar:"قراية وعوم"},{t:"und faul sein.",ar:"وكسل"},{t:"Alles ist super –",ar:"كل حاجة رائعة —"},{t:"aber das Meer",ar:"بس البحر"},{t:"ist kalt!",ar:"برد!"}]},
    {spk:"Evelyn",de:"Hier ist es super: Die Leute sind nett, die Partys cool und wir haben ganz viel Spaß! Das Essen ist auch lecker und es gibt immer genug.",ar:"هنا رائع: الناس لطاف، الحفلات كول، وإحنا بنستمتع قوي! الأكل كمان لذيذ وفيه دايماً كفاية.",
     tokens:[{t:"Hier ist es super:",ar:"هنا رائع:"},{t:"Die Leute sind nett,",ar:"الناس لطاف،"},{t:"die Partys cool",ar:"الحفلات كول"},{t:"und wir haben",ar:"وإحنا"},{t:"ganz viel Spaß!",ar:"بنستمتع قوي!"},{t:"Das Essen ist auch",ar:"الأكل كمان"},{t:"lecker",ar:"لذيذ"},{t:"und es gibt",ar:"وفيه"},{t:"immer genug.",ar:"دايماً كفاية"}]},
    {spk:"Evelyn",de:"Und der Pool ist toll, ich schwimme jeden Tag!!!",ar:"والحمام السباحة رائع، باعوم كل يوم!!!",
     tokens:[{t:"Und der Pool",ar:"والحمام السباحة"},{t:"ist toll,",ar:"رائع،"},{t:"ich schwimme",ar:"باعوم"},{t:"jeden Tag!!!",ar:"كل يوم!!!"}]},
    {spk:"Linus",de:"Liebe Oma, Berge, Sonne und super Schnee: ein Traum! Die Fahrt war leider sehr lang, es hat fast immer geschneit.",ar:"جدتي الحبيبة، جبال وشمس وثلج جامد: حلم! بس الرحلة كانت طويلة قوي، وكان بيثلج تقريباً طول الوقت.",
     tokens:[{t:"Liebe Oma,",ar:"جدتي الحبيبة،"},{t:"Berge, Sonne",ar:"جبال وشمس"},{t:"und super Schnee:",ar:"وثلج جامد:"},{t:"ein Traum!",ar:"حلم!"},{t:"Die Fahrt war leider",ar:"بس الرحلة كانت"},{t:"sehr lang,",ar:"طويلة قوي،"},{t:"es hat fast immer",ar:"وكان تقريباً طول الوقت"},{t:"geschneit.",ar:"بيثلج"}]},
    {spk:"Linus",de:"Aber das Hotel ist toll. Wir haben viel Spaß, nicht nur im Schnee. Viele Grüße!",ar:"بس الفندق رائع. بنستمتع قوي، مش بس في الثلج. تحياتي!",
     tokens:[{t:"Aber das Hotel",ar:"بس الفندق"},{t:"ist toll.",ar:"رائع"},{t:"Wir haben",ar:"بنستمتع"},{t:"viel Spaß,",ar:"قوي،"},{t:"nicht nur im Schnee.",ar:"مش بس في الثلج"},{t:"Viele Grüße!",ar:"تحياتي!"}]}
  ]}
];

// Grammar topics
const GR_DATA12 = [
  {
    id:0,
    title:"Pronomen man — الضمير العام",
    sections:[
      {tag:"القاعدة",title:"man + الفعل في Person 3 Singular",
       content:"man بنتكلم بيها عن الناس عمومًا، من غير ما نحدد مين بالظبط. زي الواحد، أو الناس في بلد، أو أي حد. Man spricht hier Deutsch، يعني الناس هنا بتتكلم ألماني. و Man kann hier parken، يعني الواحد يقدر يركن هنا. جرب تقول حاجة عن البلد اللي انت فيها.",
       rules:[
         {de:"Was kann man in Basel machen?",ar:"الواحد يقدر يعمل إيه في بازل؟"},
         {de:"Man kann Museen besichtigen.",ar:"الواحد يقدر يزور متاحف."},
         {de:"In der Altstadt kann man viele Restaurants finden.",ar:"في المدينة القديمة الواحد يقدر يلاقي مطاعم كتير."},
         {de:"Man steigt an der Haltestelle ein.",ar:"الواحد بيركب عند المحطة."}
       ],
       note:"man بتتصرف زي er و sie و es بالظبط. يعني الفعل بعدها بيبقى بصيغة الشخص التالت المفرد، من غير أي حاجة زيادة. man kann، و man ist، و man spricht. فما تحفظش تصريف جديد، خد صيغة er وحطها جنب man وخلاص. جرب انت تعمل جملة بـ man kann."}
    ],
    quiz:[
      {"type": "mc", "cat": "اختيار من متعدد", "q": "Was kann ___ in Basel machen?", "opts": ["man", "men", "Mann", "mann"], "ans": 0, "explain": "man = الواحد / الناس بشكل عام — مش der Mann (الراجل)"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Man ___ viele Museen besichtigen. (können)", "opts": ["können", "kann", "kannst", "könnt"], "ans": 1, "explain": "man + فعل بصيغة er/sie/es → kann"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Hier ___ man Deutsch. (sprechen)", "opts": ["sprechen", "sprichst", "spricht", "sprecht"], "ans": 2, "explain": "man زي er → spricht"},
      {"type": "trans", "cat": "ترجمة", "q": "الواحد بيركب عند المحطة.", "opts": ["Man steigt an der Haltestelle ein.", "Man steigen an der Haltestelle ein.", "Mann steigt an der Haltestelle ein.", "Man einsteigt an der Haltestelle."], "ans": 0, "explain": "man + steigt … ein (فعل منفصل)"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "man بيتصرف زي أنهي ضمير؟", "opts": ["ich", "er/sie/es", "wir", "sie (هم)"], "ans": 1, "explain": "الفعل مع man بياخد نفس صيغة er/sie/es"}
    ]
  },
  {
    id:1,
    title:"Sätze verbinden: denn — الربط بالسبب",
    sections:[
      {tag:"القاعدة",title:"denn = لأن",
       content:"denn معناها لأن، وبنوضح بيها السبب. والحلو إن ترتيب الجملة بعدها بيفضل عادي، الفعل في المركز التاني زي ما هو. Ich bleibe zu Hause, denn ich bin krank، يعني قاعد في البيت لأني تعبان. جرب انت تقول سبب حاجة بسيطة بـ denn.",
       rules:[
         {de:"Die Stadt ist toll, denn man kann viel machen.",ar:"المدينة رائعة، لأنك تقدر تعمل حاجات كتير."},
         {de:"Ich bin sehr müde, denn wir haben sehr viel gemacht.",ar:"أنا تعبان قوي، لأننا عملنا حاجات كتير."},
         {de:"Das Hotel ist super, denn es ist sehr zentral.",ar:"الفندق رائع، لأنه في وسط البلد."}
       ],
       note:"denn و weil معناهم واحد، لأن. الفرق كله في مكان الفعل. بعد denn الفعل بيفضل في المكان التاني، زي denn ich bin krank. وبعد weil الفعل بيروح آخر الجملة، زي weil ich krank bin. نفس المعنى، وترتيب مختلف، والاختيار بيدك. جرب تقول نفس السبب بالاتنين."}
    ],
    quiz:[
      {"type": "fill", "cat": "أكمل الجملة", "q": "Die Stadt ist toll, ___ man kann viel machen.", "opts": ["denn", "aber", "oder", "und"], "ans": 0, "explain": "بنوضح السبب → denn = لأن"},
      {"type": "order", "cat": "رتّب الكلمات", "q": "كمّل: Ich bin müde, …", "opts": ["denn ich habe viel gearbeitet.", "denn habe ich viel gearbeitet.", "denn ich viel gearbeitet habe.", "denn viel ich habe gearbeitet."], "ans": 0, "explain": "بعد denn الترتيب عادي: الفاعل + الفعل في المكان التاني"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "أنهي جملة صح؟", "opts": ["Das Hotel ist super, denn es ist sehr zentral.", "Das Hotel ist super, denn ist es sehr zentral.", "Das Hotel ist super, denn es sehr zentral ist.", "Das Hotel ist super denn, es ist sehr zentral."], "ans": 0, "explain": "فاصلة قبل denn، وبعدها الترتيب العادي"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "denn معناها إيه؟", "opts": ["لكن", "لأن", "أو", "بعدين"], "ans": 1, "explain": "denn = لأن"},
      {"type": "trans", "cat": "ترجمة", "q": "مش هاجي، لأني تعبان.", "opts": ["Ich komme nicht, denn ich bin müde.", "Ich komme nicht, denn bin ich müde.", "Ich komme nicht, aber ich bin müde.", "Ich komme nicht, denn ich müde bin."], "ans": 0, "explain": "denn + ich bin müde (ترتيب عادي)"}
    ]
  },
  {
    id:2,
    title:"Fragewörter — أدوات الاستفهام",
    sections:[
      {tag:"القاعدة",title:"السؤال عن شخص أو حاجة",
       table:{headers:["","Person","Sache"],rows:[
         ["Nominativ","Wer?","Was?"],
         ["Akkusativ","Wen?","Was?"],
         ["Dativ","Wem?",""]
       ]},
       note:"بص على السؤالين دول، وهتشوف الفرق. Wer hat dir geholfen؟ يعني مين ساعدك؟ وهنا Wer فاعل. و Wem gehören die Sachen؟ يعني الحاجات دي ملك مين؟ وهنا Wem في Dativ لأن gehören بياخد Dativ. شكل الأداة بيتغير حسب وظيفتها. جرب تسأل سؤال زي دول."},
      {tag:"القاعدة",title:"أدوات استفهام تانية",
       rules:[
         {de:"Wo? Wohin? Woher? — عن المكان",ar:"فين؟ رايح فين؟ جاي منين؟"},
         {de:"Wann? Wie lange? — عن الوقت",ar:"إمتى؟ قد إيه (مدة)؟"},
         {de:"Wie? — عن الطريقة",ar:"إزاي؟"},
         {de:"Warum? — عن السبب",ar:"ليه؟"}
       ],
       note:"فيه أدوات استفهام تانية، كل واحدة بتسأل عن حاجة. Wo hat Marco Urlaub gemacht؟ يعني ماركو قضى إجازته فين؟ و Wie lange war er dort؟ يعني قعد هناك قد إيه؟ و Warum war das Wetter schlecht؟ يعني ليه الجو كان وحش؟ مكان، ومدة، وسبب. جرب تسأل التلاتة عن حاجة حصلتلك."}
    ],
    quiz:[
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ hat dir geholfen? (مين — فاعل)", "opts": ["Wer", "Wen", "Wem", "Was"], "ans": 0, "explain": "الفاعل (Nominativ) → Wer"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ gehören die Sachen? (ملك مين؟)", "opts": ["Wer", "Wen", "Wem", "Wo"], "ans": 2, "explain": "gehören بياخد Dativ → Wem"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ hast du im Urlaub besucht? (مين — مفعول به)", "opts": ["Wer", "Wen", "Wem", "Wann"], "ans": 1, "explain": "besuchen بياخد Akkusativ → Wen"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ war das Wetter schlecht? (ليه)", "opts": ["Wie", "Warum", "Wo", "Wann"], "ans": 1, "explain": "السؤال عن السبب → Warum"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ war Marco in Spanien? — Zwei Wochen.", "opts": ["Wann", "Wie lange", "Wo", "Wohin"], "ans": 1, "explain": "السؤال عن المدة → Wie lange"}
    ]
  },
  {
    id:3,
    title:"Zeitangaben: Präpositionen mit Dativ",
    sections:[
      {tag:"القاعدة",title:"حروف جر الزمن اللي بتاخد Dativ",
       table:{headers:["حرف الجر","مثال"],rows:[
         ["ab","ab dem Moment"],
         ["an","am Montag"],
         ["in","im August"],
         ["nach","nach dem Urlaub"],
         ["seit","seit einer Woche"],
         ["vor","vor der Reise"]
       ]},
       note:"حروف جر الزمن بتاخد Dativ، على طول، مفيش استثناء. وافتكر المختصرات، an مع dem بتبقى am، زي am Montag. و in مع dem بتبقى im، زي im Januar. الاختصار بيحصل كتير، فمتعودش عليه من الأول، هتشوفه في كل حتة. جرب تقول موعد عندك بـ am."},
      {tag:"أمثلة",title:"استخدامات",
       rules:[
         {de:"Ab dem Moment war ich total faul.",ar:"من اللحظة دي كنت كسلان قوي."},
         {de:"Seit vier Wochen sind wir wieder zu Hause.",ar:"من 4 أسابيع إحنا رجعنا البيت."},
         {de:"Vor der nächsten Reise kaufe ich einen Koffer.",ar:"قبل الرحلة الجاية هشتري شنطة."},
         {de:"Nach dem Frühstück sind wir sofort losgegangen.",ar:"بعد الفطار مشينا على طول."}
       ]}
    ],
    quiz:[
      {"type": "fill", "cat": "أكمل الجملة", "q": "Seit ___ Woche sind wir zu Hause. (eine Woche)", "opts": ["eine", "einer", "einem", "einen"], "ans": 1, "explain": "seit + Dativ، مؤنث → einer"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Nach ___ Frühstück sind wir losgegangen. (das Frühstück)", "opts": ["das", "dem", "den", "der"], "ans": 1, "explain": "nach + Dativ، محايد → dem"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Vor ___ Reise kaufe ich einen Koffer. (die Reise)", "opts": ["die", "der", "dem", "den"], "ans": 1, "explain": "vor + Dativ، مؤنث → der"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "Wir fahren ___ August nach Hamburg.", "opts": ["am", "im", "um", "an"], "ans": 1, "explain": "مع الشهور → im (in + dem)"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ dem Moment war ich total faul.", "opts": ["Ab", "Um", "Bis", "Für"], "ans": 0, "explain": "ab + Dativ = من (اللحظة دي)"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ12 = [
  {type:"mc",section:"الإجازة",q:"ما معنى 'die Sehenswürdigkeit'؟",opts:["الفندق","معلم سياحي","الشاطئ","الجبل"],a:"معلم سياحي"},
  {type:"mc",section:"الإجازة",q:"ما معنى 'der Stadturlaub'؟",opts:["إجازة بحر","إجازة في مدينة","إجازة كامبينج","إجازة جبل"],a:"إجازة في مدينة"},
  {type:"mc",section:"حزم الشنطة",q:"ما معنى 'der Schlafsack'؟",opts:["الخيمة","كيس النوم","الشنطة","البطانية"],a:"كيس النوم"},
  {type:"mc",section:"حزم الشنطة",q:"ما معنى 'einpacken'؟",opts:["يفتح الشنطة","يحزم الشنطة","يشيل الشنطة","يبيع الشنطة"],a:"يحزم الشنطة"},
  {type:"mc",section:"حزم الشنطة",q:"ما معنى 'der Reiseführer'؟",opts:["السائق","الدليل السياحي","الكابتن","المرشد"],a:"الدليل السياحي"},
  {type:"mc",section:"في الفندق",q:"ما معنى 'die Rezeption'؟",opts:["المطعم","الريسبشن","المصعد","الأوضة"],a:"الريسبشن"},
  {type:"mc",section:"في الفندق",q:"ما معنى 'die Jugendherberge'؟",opts:["الفندق الفخم","بيت الشباب","الشقة المفروشة","المخيم"],a:"بيت الشباب"},
  {type:"mc",section:"في الطريق",q:"ما معنى 'umsteigen'؟",opts:["يركب","ينزل","يغير وسيلة المواصلات","يتأخر"],a:"يغير وسيلة المواصلات"},
  {type:"mc",section:"في الطريق",q:"ما معنى 'verpassen'؟",opts:["يلحق","يفوّت","يركب","ينزل"],a:"يفوّت"},
  {type:"mc",section:"في الطريق",q:"ما معنى 'die Ankunft'؟",opts:["المغادرة","الوصول","التأخير","الرحلة"],a:"الوصول"},
  {type:"mc",section:"الطقس",q:"ما معنى 'bewölkt'؟",opts:["مشمس","غائم","ممطر","عاصف"],a:"غائم"},
  {type:"mc",section:"الطقس",q:"ما معنى 'die Hitze'؟",opts:["البرد","الحر","الرطوبة","الريح"],a:"الحر"},
  {type:"mc",section:"الطقس",q:"ما معنى 'windig'؟",opts:["مشمس","ممطر","فيه رياح (هوا)","مثلج"],a:"فيه رياح (هوا)"},
  {type:"mc",section:"الجهات",q:"ما معنى 'der Norden'؟",opts:["الشرق","الغرب","الشمال","الجنوب"],a:"الشمال"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'zum Schluss'؟",opts:["في الأول","في النص","في الآخر","أبداً"],a:"في الآخر"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'gehören'؟",opts:["يشتري","يبيع","ملك لـ","يستأجر"],a:"ملك لـ"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'der Vorschlag'؟",opts:["القرار","الاقتراح","الرفض","السؤال"],a:"الاقتراح"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'froh'؟",opts:["زعلان","تعبان","مبسوط","متضايق"],a:"مبسوط"},
  {type:"mc",section:"Pronomen man",q:"Was kann ___ in Basel machen?",opts:["man","er","du","ich"],a:"man"},
  {type:"mc",section:"denn",q:"Die Stadt ist toll, ___ man kann viel machen.",opts:["weil","denn","aber","und"],a:"denn"},
  {type:"mc",section:"Fragewörter",q:"___ hat dir geholfen? (مين؟)",opts:["Was","Wer","Wem","Wen"],a:"Wer"},
  {type:"mc",section:"Fragewörter",q:"___ gehören die Sachen? (ملك مين؟)",opts:["Wer","Wen","Wem","Was"],a:"Wem"},
  {type:"mc",section:"Präpositionen mit Dativ",q:"Seit ein___ Woche sind wir zu Hause.",opts:["e","er","en","em"],a:"er"},
  {type:"mc",section:"Präpositionen mit Dativ",q:"Nach d___ Frühstück sind wir losgegangen.",opts:["er","em","en","e"],a:"em"}
];
