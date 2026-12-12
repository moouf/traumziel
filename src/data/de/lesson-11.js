// Lesson 11
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W11 = [
  {de:"die Kleidung",      ar:"الملابس",                   cat:"kleidung11",  ex:"Ich brauche neue Kleidung.",          exar:"أنا محتاج ملابس جديدة."},
  {de:"die Klamotten",     ar:"هدوم",                       cat:"kleidung11",  artikel:"die (Pl.)", ex:"Meine Klamotten sind alt.",           exar:"هدومي قديمة."},
  {de:"die Hose",          ar:"بنطلون",      plural:"die Hosen",   cat:"kleidung11",  ex:"Die Hose ist viel zu weit.",           exar:"البنطلون واسع قوي."},
  {de:"die Jeans",         ar:"جينز",        plural:"die Jeans",   cat:"kleidung11",  ex:"Sie trägt gern Jeans.",               exar:"بتحب تلبس جينز."},
  {de:"das T-Shirt",       ar:"تيشيرت",      plural:"die T-Shirts",cat:"kleidung11",  ex:"Das T-Shirt steht Ihnen sehr gut.",   exar:"التيشيرت حلو عليك قوي."},
  {de:"das Hemd",          ar:"قميص",        plural:"die Hemden",  cat:"kleidung11",  ex:"Das Hemd ist doof.",                  exar:"القميص ده وحش."},
  {de:"der Pullover",      ar:"بلوفر",       plural:"die Pullover",cat:"kleidung11",  ex:"Der Pullover gefällt mir nicht.",     exar:"البلوفر مش عاجبني."},
  {de:"das Sweatshirt",    ar:"سويت شيرت",   plural:"die Sweatshirts", cat:"kleidung11", ex:"Das Sweatshirt ist bequem.",       exar:"السويت شيرت مريح."},
  {de:"der Rock",          ar:"جونلة",       plural:"die Röcke",   cat:"kleidung11",  ex:"Der Rock ist zu kurz.",               exar:"الجونلة قصيرة قوي."},
  {de:"die Bluse",         ar:"بلوزة",       plural:"die Blusen",  cat:"kleidung11",  ex:"Die Bluse ist sehr schön.",           exar:"البلوزة حلوة قوي."},
  {de:"das Kleid",         ar:"فستان",       plural:"die Kleider", cat:"kleidung11",  ex:"Das Kleid passt mir nicht.",          exar:"الفستان مش مظبط عليا."},
  {de:"der Anzug",         ar:"بدلة",        plural:"die Anzüge",  cat:"kleidung11",  ex:"Der Anzug kostet 129 Euro.",          exar:"البدلة تمنها 129 يورو."},
  {de:"die Krawatte",      ar:"كرافتة",      plural:"die Krawatten", cat:"kleidung11", ex:"Die Krawatte ist zu bunt.",          exar:"الكرافتة ألوانها كتير قوي."},
  {de:"der Mantel",        ar:"معطف",        plural:"die Mäntel",  cat:"kleidung11",  ex:"Der Mantel ist doch toll, oder?",     exar:"المعطف حلو، صح؟"},
  {de:"die Jacke",         ar:"چاكيت",       plural:"die Jacken",  cat:"kleidung11",  ex:"Die Jacke gefällt mir sehr.",         exar:"الچاكيت عاجبني قوي."},
  {de:"der Schuh",         ar:"حذاء",        plural:"die Schuhe",  cat:"kleidung11",  ex:"Die Schuhe sind schrecklich.",        exar:"الجزم دي فظيعة."},
  {de:"der Stiefel",       ar:"بوت",         plural:"die Stiefel", cat:"kleidung11",  ex:"Die Stiefel passen super.",           exar:"البوت مظبط جامد."},
  {de:"die Mütze",         ar:"طاقية",       plural:"die Mützen",  cat:"kleidung11",  ex:"Die Mütze ist warm.",                 exar:"الطاقية دافية."},
  {de:"der Hut",           ar:"قبعة",        plural:"die Hüte",    cat:"kleidung11",  ex:"Wo hast du den Hut entdeckt?",        exar:"منين لقيت القبعة دي؟"},
  {de:"der Schal",         ar:"شال",         plural:"die Schals",  cat:"kleidung11",  ex:"Der Schal passt gut zur Jacke.",      exar:"الشال مظبط مع الچاكيت."},
  {de:"das Tuch",          ar:"إيشارب",      plural:"die Tücher",  cat:"kleidung11",  ex:"Das Tuch ist aus Seide.",             exar:"الإيشارب ده حرير."},
  {de:"die Tasche",        ar:"شنطة",        plural:"die Taschen", cat:"kleidung11",  ex:"Die Tasche ist praktisch.",           exar:"الشنطة عملية."},
  {de:"die Uhr",           ar:"ساعة",        plural:"die Uhren",   cat:"kleidung11",  ex:"Die Uhr ist ein schönes Geschenk.",   exar:"الساعة هدية حلوة."},
  {de:"der Schmuck",       ar:"مجوهرات",                     cat:"kleidung11",  ex:"Sie trägt gern Schmuck.",             exar:"بتحب تلبس مجوهرات."},

  {de:"das Kleidergeschäft", ar:"محل ملابس", plural:"die Kleidergeschäfte", cat:"geschaefte11", ex:"Ich kaufe im Kleidergeschäft ein.", exar:"باشتري من محل الملابس."},
  {de:"das Kaufhaus",      ar:"مول",         plural:"die Kaufhäuser", cat:"geschaefte11", ex:"Im Kaufhaus gibt es alles.",       exar:"في المول في كل حاجة."},
  {de:"der Laden",         ar:"محل",         plural:"die Läden",   cat:"geschaefte11", ex:"Der Laden ist um sieben zu.",         exar:"المحل بيقفل الساعة سبعة."},
  {de:"der Buchladen",     ar:"مكتبة",       plural:"die Buchläden", cat:"geschaefte11", ex:"Der Buchladen ist im Zentrum.",     exar:"المكتبة في الوسط."},
  {de:"der Secondhand-Laden", ar:"محل ملابس مستعملة", plural:"die Secondhand-Läden", cat:"geschaefte11", ex:"Ich kaufe gern im Secondhand-Laden.", exar:"باحب أشتري من محل الملابس المستعملة."},
  {de:"der Shop",          ar:"شوب",         plural:"die Shops",   cat:"geschaefte11", ex:"Der Shop ist neu eröffnet.",          exar:"الشوب فاتح جديد."},
  {de:"shoppen",           ar:"يتسوق",                       cat:"geschaefte11", ex:"Wir gehen heute shoppen.",            exar:"هنروح نتسوق النهارده."},
  {de:"die Kasse",         ar:"الكاشير",     plural:"die Kassen",  cat:"geschaefte11", ex:"Die Kasse ist im Erdgeschoss.",       exar:"الكاشير في الدور الأرضي."},

  {de:"die Mode",          ar:"الموضة",                      cat:"beschreiben11", ex:"Mode für Kinder und Jugendliche ist im 3. Stock.", exar:"موضة الأطفال والمراهقين في الدور التالت."},
  {de:"bequem",            ar:"مريح",                        cat:"beschreiben11", ex:"Der Pulli ist sehr bequem.",          exar:"البلوفر مريح قوي."},
  {de:"eng",               ar:"ضيق",                         cat:"beschreiben11", ex:"Die Hose ist eng.",                   exar:"البنطلون ضيق."},
  {de:"weit",              ar:"واسع",                        cat:"beschreiben11", ex:"Die Hose ist viel zu weit.",          exar:"البنطلون واسع قوي."},
  {de:"kurz",              ar:"قصير",                        cat:"beschreiben11", ex:"Der Rock ist zu kurz.",               exar:"الجونلة قصيرة قوي."},
  {de:"lang",              ar:"طويل",                        cat:"beschreiben11", ex:"Das T-Shirt ist zu weit und zu lang.", exar:"التيشيرت واسع وطويل قوي."},
  {de:"viel zu",           ar:"زيادة عن اللزوم",             cat:"beschreiben11", ex:"Die Hose ist viel zu weit.",          exar:"البنطلون واسع زيادة عن اللزوم."},
  {de:"besser",            ar:"أحسن",                        cat:"beschreiben11", ex:"Ich finde diese Jacke besser.",       exar:"أنا شايف الچاكيت دي أحسن."},
  {de:"kaputt",            ar:"خربان",                       cat:"beschreiben11", ex:"Der Reißverschluss ist kaputt.",      exar:"السوستة خربانة."},
  {de:"doof",              ar:"وحش / سخيف",                 cat:"beschreiben11", ex:"Ich finde den Anzug doof.",           exar:"أنا شايف البدلة وحشة."},
  {de:"also",              ar:"يعني",                        cat:"beschreiben11", ex:"Also, ich finde das T-Shirt cool.",   exar:"يعني، أنا شايف التيشيرت كول."},
  {de:"tragen",            ar:"يلبس",                        cat:"beschreiben11", artikel:"er trägt, hat getragen", ex:"Sie trägt gern Jeans und T-Shirts.", exar:"بتحب تلبس جينز وتيشيرتات."},
  {de:"stehen",            ar:"يظهر حلو على حد",             cat:"beschreiben11", artikel:"er steht, hat gestanden", ex:"Der Pulli steht ihr gut.",         exar:"البلوفر شكله حلو عليها."},
  {de:"gefallen",          ar:"يعجب",                        cat:"beschreiben11", artikel:"er gefällt, hat gefallen", ex:"Die Jacke gefällt ihm nicht.",     exar:"الچاكيت مش عاجبه."},
  {de:"passen",            ar:"يظبط/يناسب",                  cat:"beschreiben11", ex:"Die Hose passt mir nicht.",           exar:"البنطلون مش مظبط عليا."},
  {de:"meinen",            ar:"يقصد/رأيه",                   cat:"beschreiben11", ex:"Was meinst du?",                      exar:"رأيك إيه؟"},
  {de:"anziehen",          ar:"يلبس",                        cat:"beschreiben11", artikel:"er zieht an, hat angezogen", ex:"Was ziehe ich heute an?",          exar:"هلبس إيه النهارده؟"},
  {de:"ausziehen",         ar:"يخلع",                        cat:"beschreiben11", artikel:"er zieht aus, hat ausgezogen", ex:"Ich ziehe die Jacke aus.",         exar:"هخلع الچاكيت."},
  {de:"anprobieren",       ar:"يجرب لبسه",                   cat:"beschreiben11", ex:"Probieren Sie sie mal an.",           exar:"جرب لبسها."},
  {de:"empfehlen",         ar:"ينصح بـ",                     cat:"beschreiben11", artikel:"er empfiehlt, hat empfohlen", ex:"Hast du den Pullover Tim empfohlen?", exar:"نصحت تيم بالبلوفر؟"},

  {de:"online",            ar:"أونلاين",                     cat:"online11", ex:"Kleidung online kaufen ist praktisch.", exar:"شراء الملابس أونلاين عملي."},
  {de:"entdecken",         ar:"يكتشف/يلاقي",                 cat:"online11", ex:"Wo hast du die Jacke entdeckt?",      exar:"منين لقيت الچاكيت دي؟"},
  {de:"im Internet bestellen", ar:"يطلب أونلاين",             cat:"online11", ex:"Ich habe das T-Shirt im Internet bestellt.", exar:"طلبت التيشيرت أونلاين."},
  {de:"kriegen",           ar:"يستلم",                       cat:"online11", ex:"Ich habe das Paket schon gekriegt.", exar:"استلمت الطرد خلاص."},
  {de:"ankommen",          ar:"يوصل",                        cat:"online11", artikel:"er kommt an, ist angekommen", ex:"Heute ist das Paket angekommen.",  exar:"النهارده وصل الطرد."},
  {de:"umtauschen",        ar:"يستبدل",                      cat:"online11", ex:"Ich habe die Jacke umgetauscht.",     exar:"استبدلت الچاكيت."},
  {de:"zurückschicken",    ar:"يرجّع",                       cat:"online11", ex:"Veronika hat die Jacke zurückgeschickt.", exar:"فيرونيكا رجّعت الچاكيت."},
  {de:"nerven",            ar:"يضايق/يعصّب",                 cat:"online11", ex:"Das nervt!",                          exar:"ده بيعصّب!"},

  {de:"das Produkt",       ar:"منتج",        plural:"die Produkte", cat:"kaufhaus11", ex:"Das Produkt ist sehr gut.",         exar:"المنتج ده كويس قوي."},
  {de:"das Papier",        ar:"ورق",         plural:"die Papiere", cat:"kaufhaus11", ex:"Ich brauche Papier.",                 exar:"محتاج ورق."},
  {de:"der Kugelschreiber", ar:"قلم جاف",    plural:"die Kugelschreiber", cat:"kaufhaus11", ex:"Der Kugelschreiber ist billig.", exar:"القلم الجاف رخيص."},
  {de:"der Bleistift",     ar:"قلم رصاص",    plural:"die Bleistifte", cat:"kaufhaus11", ex:"Hast du einen Bleistift?",         exar:"معاك قلم رصاص؟"},
  {de:"die Zeitschrift",   ar:"مجلة",        plural:"die Zeitschriften", cat:"kaufhaus11", ex:"Die Zeitschrift kostet drei Euro.", exar:"المجلة تمنها تلات يورو."},
  {de:"die Kosmetik",      ar:"مستحضرات تجميل", cat:"kaufhaus11", ex:"Die Kosmetik ist im Erdgeschoss.",        exar:"مستحضرات التجميل في الدور الأرضي."},
  {de:"das Parfüm",        ar:"برفان",       plural:"die Parfüme", cat:"kaufhaus11", ex:"Das Parfüm riecht gut.",              exar:"البرفان ريحته حلوة."},
  {de:"das Duschgel",      ar:"شاور چل",     plural:"die Duschgels", cat:"kaufhaus11", ex:"Ich kaufe ein Duschgel.",            exar:"هشتري شاور چل."},
  {de:"die Kamera",        ar:"كاميرا",      plural:"die Kameras", cat:"kaufhaus11", ex:"Die Kamera ist im 4. Stock.",         exar:"الكاميرا في الدور الرابع."},
  {de:"der USB-Stick",     ar:"فلاشة",       plural:"die USB-Sticks", cat:"kaufhaus11", ex:"Ich brauche einen USB-Stick.",      exar:"محتاج فلاشة."},
  {de:"der Haushalt",      ar:"أدوات منزلية", plural:"die Haushalte", cat:"kaufhaus11", ex:"Alles für den Haushalt ist im Untergeschoss.", exar:"كل حاجة للبيت في الدور تحت الأرضي."},
  {de:"praktisch",         ar:"عملي",                        cat:"kaufhaus11", ex:"Diese Tasche ist sehr praktisch.",    exar:"الشنطة دي عملية قوي."},
  {de:"das Untergeschoss", ar:"الدور تحت الأرضي", plural:"die Untergeschosse", cat:"kaufhaus11", ex:"Lebensmittel gibt es im Untergeschoss.", exar:"الأكل موجود في الدور تحت الأرضي."},

  {de:"die Öffnungszeiten", ar:"مواعيد الفتح", cat:"oeffnungszeiten11", ex:"Wie sind die Öffnungszeiten?",       exar:"مواعيد الفتح إيه؟"},
  {de:"öffnen",            ar:"يفتح",                        cat:"oeffnungszeiten11", ex:"Wir öffnen um neun Uhr.",             exar:"بنفتح الساعة تسعة."},
  {de:"schließen",         ar:"يقفل",                        cat:"oeffnungszeiten11", artikel:"er schließt, hat geschlossen", ex:"Wir schließen diese Woche täglich um 12:00 Uhr.", exar:"هنقفل الأسبوع ده الساعة 12 كل يوم."},
  {de:"täglich geöffnet",  ar:"مفتوح يوميًا",                cat:"oeffnungszeiten11", ex:"Täglich geöffnet von 7:00 bis 18:00 Uhr.", exar:"مفتوح يوميًا من 7 لحد 6 بالليل."},
  {de:"geschlossen",       ar:"مقفول",                       cat:"oeffnungszeiten11", ex:"Am Sonntag ist das Geschäft geschlossen.", exar:"يوم الحد المحل بيكون مقفول."},
  {de:"auf sein",          ar:"يكون مفتوح",                  cat:"oeffnungszeiten11", ex:"Das Geschäft ist auf.",               exar:"المحل فاتح."},
  {de:"zu sein",           ar:"يكون مقفول",                  cat:"oeffnungszeiten11", ex:"Der Laden ist zu.",                   exar:"المحل مقفول."},
  {de:"zuhaben",           ar:"يكون مقفول",                  cat:"oeffnungszeiten11", artikel:"er hat zu, hat zugehabt", ex:"Am Sonntag haben wir zu.",         exar:"يوم الحد بنكون مقفولين."},
  {de:"das Schild",        ar:"لافتة",       plural:"die Schilder", cat:"oeffnungszeiten11", ex:"Was steht auf dem Schild?",     exar:"اللافتة مكتوب عليها إيه؟"},

  {de:"die Hauptstadt",    ar:"العاصمة",     plural:"die Hauptstädte", cat:"berlin11", ex:"Berlin ist die Hauptstadt von Deutschland.", exar:"برلين عاصمة ألمانيا."},
  {de:"das Design",        ar:"التصميم",     plural:"die Designs", cat:"berlin11", ex:"Das Design ist topaktuell.",          exar:"التصميم ده عصري قوي."},
  {de:"aktuell",           ar:"عصري/حديث",                   cat:"berlin11", ex:"Die Mode in Berlin ist topaktuell.",  exar:"الموضة في برلين عصرية قوي."},
  {de:"kreativ",           ar:"مبدع",                        cat:"berlin11", ex:"Die Stadt ist sehr kreativ.",         exar:"المدينة دي مبدعة قوي."},
  {de:"originell",         ar:"مميز/أصيل",                   cat:"berlin11", ex:"Das Souvenir ist originell.",         exar:"الهدية التذكارية مميزة."},
  {de:"attraktiv",         ar:"جذاب",                        cat:"berlin11", ex:"Berlin ist eine attraktive Stadt.",   exar:"برلين مدينة جذابة."},
  {de:"die Architektur",   ar:"العمارة",                     cat:"berlin11", ex:"Die Architektur in Berlin ist interessant.", exar:"العمارة في برلين مميزة."},
  {de:"das Souvenir",      ar:"هدية تذكارية", plural:"die Souvenirs", cat:"berlin11", ex:"Ich kaufe ein Souvenir.",          exar:"هشتري هدية تذكارية."},
  {de:"die Erfindung",     ar:"اختراع",      plural:"die Erfindungen", cat:"berlin11", ex:"Das ist eine tolle Erfindung.",    exar:"ده اختراع جامد."},

  {de:"die Sache",         ar:"الحاجة/الموضوع", plural:"die Sachen", cat:"wendungen11", ex:"Die Sachen stehen mir super.",     exar:"الهدوم دي حلوة عليا قوي."},
  {de:"der Hof",           ar:"فناء",        plural:"die Höfe",    cat:"wendungen11", ex:"Die Kinder spielen im Hof.",          exar:"الأطفال بيلعبوا في الفناء."},
  {de:"der Jugendliche",   ar:"المراهق",     plural:"die Jugendlichen", cat:"wendungen11", ex:"Mode für Jugendliche ist im 3. Stock.", exar:"موضة المراهقين في الدور التالت."},
  {de:"ausgehen",          ar:"يخرج/يتفسح",                  cat:"wendungen11", artikel:"er geht aus, ist ausgegangen", ex:"Wir gehen heute Abend aus.",       exar:"هنخرج بالليل النهارده."},
  {de:"fernsehen",         ar:"يتفرج تليفزيون",               cat:"wendungen11", artikel:"er sieht fern, hat ferngesehen", ex:"Ich sehe abends gern fern.",       exar:"باحب أتفرج تليفزيون بالليل."},
  {de:"einfach",           ar:"بكل بساطة",                   cat:"wendungen11", ex:"Mir gefällt einfach alles.",          exar:"كل حاجة عاجباني بصراحة."},
  {de:"Ich danke Ihnen.",  ar:"أشكرك",                       cat:"wendungen11", ex:"Ich danke Ihnen für Ihre Hilfe.",     exar:"أشكرك على مساعدتك."},
  {de:"auf jeden Fall",    ar:"أكيد / بالتأكيد",             cat:"wendungen11", ex:"Das kaufe ich auf jeden Fall.",       exar:"أكيد هشتريها."},
  {de:"Quatsch!",          ar:"هري! كلام فاضي!",             cat:"wendungen11", ex:"Quatsch! Das stimmt nicht.",          exar:"هري! ده مش صحيح."},
  {de:"böse",              ar:"غضبان",                       cat:"wendungen11", ex:"Sei nicht böse!",                     exar:"متزعلش!"},
  {de:"gleich",            ar:"نفس الحاجة",                  cat:"wendungen11", ex:"Was ist ähnlich oder gleich?",        exar:"إيه الشبه أو اللي زي بعضه؟"},
  {de:"vorgestern",        ar:"أول امبارح",                  cat:"wendungen11", ex:"Ich habe die Sachen vorgestern bestellt.", exar:"طلبت الهدوم أول امبارح."},
  {de:"ohne",              ar:"من غير",                      cat:"wendungen11", ex:"Ohne Hut gefällt er mir besser.",     exar:"من غير القبعة بيبقى أحلى عندي."},
];

// Vocabulary categories
const CATS11 = [
  { key:"kleidung11",        name:"الملابس",                icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"geschaefte11",      name:"المحلات",                icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1-5h16l1 5"/><path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"beschreiben11",     name:"وصف الملابس",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"online11",          name:"الشراء أونلاين",         icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"kaufhaus11",        name:"في المول",               icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"oeffnungszeiten11", name:"مواعيد العمل",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"berlin11",          name:"مدينة برلين",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M6 21V9l6-6 6 6v12"/><path d="M10 21v-6h4v6"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"wendungen11",       name:"تعبيرات مهمة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#06b6d4", bg:"#ecfeff" },
];

// Reading dialogues
var _RD_L11=[
  {scene:"A",title:"Die Jacke gefällt mir! 🧥",lines:[
    {spk:"Andreas",de:"Sieh mal, der Mantel ist doch toll, oder?",ar:"بص، المعطف ده حلو، صح؟",
     tokens:[{t:"Sieh mal,",ar:"بص،"},{t:"der Mantel",ar:"المعطف"},{t:"ist doch toll,",ar:"حلو،"},{t:"oder?",ar:"صح؟"}]},
    {spk:"Partner",de:"Welcher Mantel?",ar:"أنهي معطف؟",
     tokens:[{t:"Welcher Mantel?",ar:"أنهي معطف؟"}]},
    {spk:"Andreas",de:"Na, dieser hier.",ar:"المعطف ده قصادك.",
     tokens:[{t:"Na,",ar:"يعني،"},{t:"dieser hier.",ar:"ده قصادك"}]},
    {spk:"Partner",de:"Findest du? Also, ich finde diese Jacke hier daneben viel besser.",ar:"إنت شايف كده؟ يعني، أنا شايف الچاكيت دي جنبه أحسن بكتير.",
     tokens:[{t:"Findest du?",ar:"إنت شايف كده؟"},{t:"Also, ich finde",ar:"يعني، أنا شايف"},{t:"diese Jacke hier daneben",ar:"الچاكيت دي جنبه"},{t:"viel besser.",ar:"أحسن بكتير"}]},
    {spk:"Andreas",de:"Welche Jacke meinst du? Diese??? Nein, die ist nicht schön.",ar:"أنهي چاكيت قصدك؟ دي؟؟؟ لأ، دي مش حلوة.",
     tokens:[{t:"Welche Jacke",ar:"أنهي چاكيت"},{t:"meinst du?",ar:"قصدك؟"},{t:"Diese???",ar:"دي؟؟؟"},{t:"Nein, die ist",ar:"لأ، دي"},{t:"nicht schön.",ar:"مش حلوة"}]},
    {spk:"Partner",de:"Ach, Andreas! Du findest echt gar nichts schön!",ar:"يا أندرياس! إنت فعلاً مش شايف حاجة حلوة خالص!",
     tokens:[{t:"Ach, Andreas!",ar:"يا أندرياس!"},{t:"Du findest echt",ar:"إنت فعلاً"},{t:"gar nichts schön!",ar:"مش شايف حاجة حلوة خالص"}]},
    {spk:"Andreas",de:"Quatsch! Schau mal: Wie findest du diesen Hut hier? Der ist super!",ar:"هري! بص كده: شايف إيه في القبعة دي؟ دي رهيبة!",
     tokens:[{t:"Quatsch!",ar:"هري!"},{t:"Schau mal:",ar:"بص كده:"},{t:"Wie findest du",ar:"شايف إيه في"},{t:"diesen Hut hier?",ar:"القبعة دي؟"},{t:"Der ist super!",ar:"دي رهيبة!"}]},
    {spk:"Andreas",de:"Und dann brauche ich noch ein T-Shirt in Schwarz.",ar:"وبعدين محتاج كمان تيشيرت أسود.",
     tokens:[{t:"Und dann",ar:"وبعدين"},{t:"brauche ich noch",ar:"محتاج كمان"},{t:"ein T-Shirt",ar:"تيشيرت"},{t:"in Schwarz.",ar:"أسود"}]}
  ]},
  {scene:"B",title:"Wem gefällt das T-Shirt, wem der Hut? 💬",lines:[
    {spk:"Susi",de:"Hey cool!",ar:"هاي، حلو!",
     tokens:[{t:"Hey cool!",ar:"هاي، حلو!"}]},
    {spk:"Andreas",de:"Ja, die Sachen habe ich vorgestern bestellt. Der Hut ist heute angekommen.",ar:"أيوه، الهدوم دي طلبتها أول امبارح. القبعة وصلت النهارده.",
     tokens:[{t:"Ja, die Sachen",ar:"أيوه، الهدوم"},{t:"habe ich vorgestern",ar:"طلبتها أول امبارح"},{t:"bestellt.",ar:"طلبت (bestellen)"},{t:"Der Hut",ar:"القبعة"},{t:"ist heute",ar:"وصلت النهارده"},{t:"angekommen.",ar:"وصل (ankommen)"}]},
    {spk:"Jana",de:"Das T-Shirt habe ich gefunden und Andreas empfohlen. Er hat es sofort gekauft, es ist schwarz.",ar:"أنا لقيت التيشيرت ونصحت أندرياس بيه. هو اشتراه على طول، وهو أسود.",
     tokens:[{t:"Das T-Shirt",ar:"التيشيرت"},{t:"habe ich gefunden",ar:"أنا لقيته"},{t:"und Andreas",ar:"ونصحت أندرياس"},{t:"empfohlen.",ar:"بيه"},{t:"Er hat es",ar:"هو"},{t:"sofort gekauft,",ar:"اشتراه على طول،"},{t:"es ist schwarz.",ar:"وهو أسود"}]},
    {spk:"Susi",de:"@Jana Ja, das hast du schon erzählt.",ar:"@جانا أيوه، ده إنتي قلتيه قبل كده.",
     tokens:[{t:"@Jana",ar:"@جانا"},{t:"Ja, das hast du",ar:"أيوه، ده إنتي"},{t:"schon erzählt.",ar:"قلتيه قبل كده"}]},
    {spk:"Susi",de:"@Andreas Ich finde das T-Shirt cool, aber den Hut...! Sei nicht böse, aber du siehst ohne Hut viel besser aus!",ar:"@أندرياس أنا شايفة التيشيرت كول، بس القبعة...! متزعلش، بس شكلك من غير القبعة أحسن بكتير!",
     tokens:[{t:"@Andreas",ar:"@أندرياس"},{t:"Ich finde",ar:"أنا شايفة"},{t:"das T-Shirt cool,",ar:"التيشيرت كول،"},{t:"aber den Hut...!",ar:"بس القبعة...!"},{t:"Sei nicht böse,",ar:"متزعلش،"},{t:"aber du siehst",ar:"بس شكلك"},{t:"ohne Hut",ar:"من غير القبعة"},{t:"viel besser aus!",ar:"أحسن بكتير"}]},
    {spk:"Susi",de:"Ich habe auch schon viele Klamotten gekauft, aber dann haben sie nicht gepasst und ich habe alles zurückgeschickt und umgetauscht. Das nervt!",ar:"أنا كمان اشتريت هدوم كتير، بس بعدين ما كانتش مظبطة وأنا رجّعت كل حاجة واستبدلتها. ده بيعصّب!",
     tokens:[{t:"Ich habe auch",ar:"أنا كمان"},{t:"schon viele Klamotten",ar:"اشتريت هدوم كتير"},{t:"gekauft,",ar:"اشتريت (kaufen)"},{t:"aber dann haben sie",ar:"بس بعدين ما كانتش"},{t:"nicht gepasst",ar:"مظبطة"},{t:"und ich habe alles",ar:"وأنا رجّعت كل حاجة"},{t:"zurückgeschickt",ar:"رجّعت (zurückschicken)"},{t:"und umgetauscht.",ar:"واستبدلتها"},{t:"Das nervt!",ar:"ده بيعصّب!"}]},
    {spk:"Timo",de:"@Andreas Das hast du super gemacht! Wo hast du den Hut entdeckt? Hast du viel bezahlt?",ar:"@أندرياس ده كان شغل حلو منك! منين لقيت القبعة دي؟ دفعت فلوس كتير؟",
     tokens:[{t:"@Andreas",ar:"@أندرياس"},{t:"Das hast du",ar:"ده"},{t:"super gemacht!",ar:"كان شغل حلو منك!"},{t:"Wo hast du",ar:"منين"},{t:"den Hut entdeckt?",ar:"لقيت القبعة دي؟"},{t:"Hast du viel",ar:"دفعت"},{t:"bezahlt?",ar:"فلوس كتير؟"}]},
    {spk:"Andreas",de:"@Susi Okay, ich habe verstanden, du findest den Hut doof.",ar:"@سوزي طيب، فهمت، إنتي شايفة القبعة وحشة.",
     tokens:[{t:"@Susi",ar:"@سوزي"},{t:"Okay, ich habe",ar:"طيب، أنا"},{t:"verstanden,",ar:"فهمت،"},{t:"du findest",ar:"إنتي شايفة"},{t:"den Hut doof.",ar:"القبعة وحشة"}]},
    {spk:"Andreas",de:"@Timo 29,- €.",ar:"@تيمو 29 يورو.",
     tokens:[{t:"@Timo",ar:"@تيمو"},{t:"29,- €.",ar:"29 يورو"}]}
  ]},
  {scene:"C",title:"Kann ich Ihnen helfen? 🛍️",lines:[
    {spk:"Verkäufer",de:"Kann ich Ihnen helfen?",ar:"أقدر أساعدك؟",
     tokens:[{t:"Kann ich Ihnen",ar:"أقدر"},{t:"helfen?",ar:"أساعدك؟"}]},
    {spk:"Kunde",de:"Ja, bitte. Ich suche eine Jacke.",ar:"أيوه، لو سمحت. بدور على چاكيت.",
     tokens:[{t:"Ja, bitte.",ar:"أيوه، لو سمحت."},{t:"Ich suche",ar:"بدور على"},{t:"eine Jacke.",ar:"چاكيت"}]},
    {spk:"Verkäufer",de:"Welche Größe haben Sie?",ar:"مقاسك كام؟",
     tokens:[{t:"Welche Größe",ar:"مقاسك"},{t:"haben Sie?",ar:"كام؟"}]},
    {spk:"Kunde",de:"Meistens L, manchmal auch XL.",ar:"غالباً L، وأحياناً XL.",
     tokens:[{t:"Meistens L,",ar:"غالباً L،"},{t:"manchmal auch XL.",ar:"وأحياناً XL"}]},
    {spk:"Verkäufer",de:"Kommen Sie bitte mit. Wie gefällt Ihnen diese Jacke in Grün?",ar:"اتفضل معايا. شايف إيه في الچاكيت دي باللون الأخضر؟",
     tokens:[{t:"Kommen Sie",ar:"اتفضل"},{t:"bitte mit.",ar:"معايا"},{t:"Wie gefällt Ihnen",ar:"شايف إيه في"},{t:"diese Jacke",ar:"الچاكيت دي"},{t:"in Grün?",ar:"باللون الأخضر؟"}]},
    {spk:"Kunde",de:"Nein, die gefällt mir auch nicht so gut.",ar:"لأ، دي كمان مش عاجباني أوي.",
     tokens:[{t:"Nein, die gefällt mir",ar:"لأ، دي مش عاجباني"},{t:"auch nicht so gut.",ar:"أوي كمان"}]},
    {spk:"Verkäufer",de:"Welche Farbe gefällt Ihnen denn?",ar:"طيب أنهي لون عاجبك؟",
     tokens:[{t:"Welche Farbe",ar:"أنهي لون"},{t:"gefällt Ihnen denn?",ar:"عاجبك؟"}]},
    {spk:"Kunde",de:"Schwarz finde ich immer gut. Oder Grau.",ar:"الأسود دايماً عاجبني. أو الرمادي.",
     tokens:[{t:"Schwarz finde ich",ar:"الأسود"},{t:"immer gut.",ar:"دايماً عاجبني"},{t:"Oder Grau.",ar:"أو الرمادي"}]},
    {spk:"Verkäufer",de:"Wie gefällt Ihnen diese Jacke hier?",ar:"شايف إيه في الچاكيت دي؟",
     tokens:[{t:"Wie gefällt Ihnen",ar:"شايف إيه في"},{t:"diese Jacke hier?",ar:"الچاكيت دي؟"}]},
    {spk:"Kunde",de:"Die Jacke ist okay, aber die Farbe gefällt mir nicht.",ar:"الچاكيت كويسة، بس اللون مش عاجبني.",
     tokens:[{t:"Die Jacke ist okay,",ar:"الچاكيت كويسة،"},{t:"aber die Farbe",ar:"بس اللون"},{t:"gefällt mir nicht.",ar:"مش عاجبني"}]},
    {spk:"Verkäufer",de:"Oder diese in Schwarz? Probieren Sie sie mal an.",ar:"أو دي بالأسود؟ جربها.",
     tokens:[{t:"Oder diese",ar:"أو دي"},{t:"in Schwarz?",ar:"بالأسود؟"},{t:"Probieren Sie sie",ar:"جربها"},{t:"mal an.",ar:"كده (anprobieren = يجرب لبس)"}]},
    {spk:"Kunde",de:"Hm, die ist ein bisschen eng.",ar:"همم، دي ضيقة شوية.",
     tokens:[{t:"Hm,",ar:"همم،"},{t:"die ist ein bisschen",ar:"دي شوية"},{t:"eng.",ar:"ضيقة"}]},
    {spk:"Verkäufer",de:"Ich bringe Ihnen die Jacke in XL. Und?",ar:"هجيبلك الچاكيت مقاس XL. ها؟",
     tokens:[{t:"Ich bringe Ihnen",ar:"هجيبلك"},{t:"die Jacke in XL.",ar:"الچاكيت مقاس XL"},{t:"Und?",ar:"ها؟"}]},
    {spk:"Kunde",de:"Ja, diese passt genau.",ar:"أيوه، دي مظبوطة بالظبط.",
     tokens:[{t:"Ja, diese",ar:"أيوه، دي"},{t:"passt genau.",ar:"مظبوطة بالظبط"}]},
    {spk:"Verkäufer",de:"Das macht 119 Euro, bitte.",ar:"الحساب 119 يورو لو سمحت.",
     tokens:[{t:"Das macht",ar:"الحساب"},{t:"119 Euro, bitte.",ar:"119 يورو لو سمحت"}]}
  ]},
  {scene:"D",title:"Rätsel im Kaufhaus 🧩",lines:[
    {spk:"Text",de:"Finn, Lia, Elisa und Noah sind im Kaufhaus. Sie suchen Schuhe, ein Kleid, ein Parfüm und Papier.",ar:"فين وليا وإليزا ونواه في المول. بيدوروا على جزمة، فستان، برفان، وورق.",
     tokens:[{t:"Finn, Lia, Elisa",ar:"فين وليا وإليزا"},{t:"und Noah",ar:"ونواه"},{t:"sind im Kaufhaus.",ar:"في المول"},{t:"Sie suchen",ar:"بيدوروا على"},{t:"Schuhe,",ar:"جزمة،"},{t:"ein Kleid,",ar:"فستان،"},{t:"ein Parfüm",ar:"برفان"},{t:"und Papier.",ar:"وورق"}]},
    {spk:"Text",de:"Sie kaufen einen USB-Stick, Duschgel, Tassen und einen Schal.",ar:"بيشتروا فلاشة، شاور چل، كبايات، وشال.",
     tokens:[{t:"Sie kaufen",ar:"بيشتروا"},{t:"einen USB-Stick,",ar:"فلاشة،"},{t:"Duschgel,",ar:"شاور چل،"},{t:"Tassen",ar:"كبايات"},{t:"und einen Schal.",ar:"وشال"}]},
    {spk:"Text",de:"Finn sucht Schuhe, aber er kauft einen USB-Stick. Lia kauft ein Duschgel.",ar:"فين بيدور على جزمة، بس بيشتري فلاشة. ليا بتشتري شاور چل.",
     tokens:[{t:"Finn sucht Schuhe,",ar:"فين بيدور على جزمة،"},{t:"aber er kauft",ar:"بس بيشتري"},{t:"einen USB-Stick.",ar:"فلاشة"},{t:"Lia kauft",ar:"ليا بتشتري"},{t:"ein Duschgel.",ar:"شاور چل"}]},
    {spk:"Text",de:"Elisa sucht ein Kleid, aber kauft Tassen. Der Käufer vom Schal hat Papier gesucht.",ar:"إليزا بتدور على فستان، بس بتشتري كبايات. اللي اشترى الشال كان بيدور على ورق.",
     tokens:[{t:"Elisa sucht",ar:"إليزا بتدور على"},{t:"ein Kleid,",ar:"فستان،"},{t:"aber kauft Tassen.",ar:"بس بتشتري كبايات"},{t:"Der Käufer vom Schal",ar:"اللي اشترى الشال"},{t:"hat Papier gesucht.",ar:"كان بيدور على ورق"}]}
  ]}
];

// Grammar topics
const GR_DATA11 = [
  {
    id:0,
    title:"Welcher? / dieser — السؤال والإشارة",
    sections:[
      {tag:"القاعدة",title:"Interrogativartikel: Welcher? Welches? Welche?",
       content:"لو عايز تسأل أنهي واحد بالظبط من نوع انت عارفه، استخدم Welcher. والشكل بيتبع جنس الاسم، Welcher للمذكر، و Welches للمحايد، و Welche للمؤنث والجمع. يعني انت عارف النوع، بس عايز تحدد واحد بعينه. جرب تسألني أنهي واحد أنا عايزه.",
       table:{headers:["","Nominativ","Akkusativ","Dativ"],rows:[
         ["der Mantel","Welcher?","Welchen?","Welchem?"],
         ["das Kleid","Welches?","Welches?","Welchem?"],
         ["die Jacke","Welche?","Welche?","Welcher?"],
         ["die Schuhe (Pl.)","Welche?","Welche?","Welchen?"]
       ]},
       note:"بص على الأمثلة، وهتفهم من غير شرح. Welcher Mantel gefällt dir؟ لأن Mantel مذكر. و Welches T-Shirt kaufst du؟ لأن T-Shirt محايد. و Welche Jacke findest du gut؟ لأن Jacke مؤنث. الأداة بتتغير مع جنس الاسم اللي بعدها، مش أكتر. جرب تسأل سؤال زي دول عن حاجة عندك."},
      {tag:"القاعدة",title:"Demonstrativartikel: dieser / dieses / diese",
       content:"dieser و dieses و diese بنشاور بيهم على حاجة معينة، زي البنطلون ده بالظبط. والشكل برضه بيتبع جنس الاسم، dieser للمذكر، و dieses للمحايد، و diese للمؤنث والجمع. يعني انت حاطط ايدك على الحاجة. جرب انت تشاور على حاجة قريبة منك وتقولها.",
       table:{headers:["","Nominativ","Akkusativ","Dativ"],rows:[
         ["der",  "dieser","diesen","diesem"],
         ["das",  "dieses","dieses","diesem"],
         ["die",  "diese", "diese", "dieser"],
         ["die (Pl.)","diese","diese","diesen"]
       ]},
       note:"تعال نشوفهم في جمل كاملة. Dieser Mantel ist toll، يعني المعطف ده رائع. و Ich finde diese Jacke hier daneben viel besser، يعني الجاكيت اللي جمبه أحلى بكتير. و Mit diesem T-Shirt kannst du nichts falsch machen، ولاحظ diesem، جت في Dativ عشان قبلها mit. جرب انت تمدح حاجة عندك بالطريقة دي."}
    ],
    quiz:[
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ Mantel gefällt dir? (der Mantel)", "opts": ["Welcher", "Welches", "Welche", "Welchen"], "ans": 0, "explain": "der Mantel في Nominativ → Welcher Mantel?"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "___ T-Shirt kaufst du? (das T-Shirt)", "opts": ["Welcher", "Welches", "Welchen", "Welchem"], "ans": 1, "explain": "das T-Shirt → Welches (نفس الشكل في Nominativ وAkkusativ)"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Ich finde ___ Jacke hier viel besser. (die Jacke)", "opts": ["dieser", "dieses", "diese", "diesen"], "ans": 2, "explain": "die Jacke في Akkusativ → diese"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Wie findest du ___ Hut? (der Hut)", "opts": ["dieser", "diesen", "diesem", "dieses"], "ans": 1, "explain": "der Hut مفعول به (Akkusativ) → diesen Hut"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "Mit ___ T-Shirt kannst du nichts falsch machen.", "opts": ["dieses", "diesen", "diesem", "dieser"], "ans": 2, "explain": "mit + Dativ، محايد → diesem"}
    ]
  },
  {
    id:1,
    title:"Personalpronomen im Dativ — أفعال بتاخد Dativ",
    sections:[
      {tag:"القاعدة",title:"ضمائر الـ Dativ",
       table:{headers:["Nominativ","Dativ"],rows:[
         ["ich","mir"],["du","dir"],["er / es","ihm"],["sie","ihr"],
         ["wir","uns"],["ihr","euch"],["sie / Sie","ihnen / Ihnen"]
       ]},
       note:"دي نفس ضمائر Dativ اللي خدناها، زي mir و dir و ihm و ihr و uns و euch. بس هنا بنستخدمهم مع أفعال اللبس والتسوق. زي Die Jacke gefällt mir، يعني الجاكيت عاجبني. القاعدة قديمة، اللي جديد هو الموقف بس. جرب تقول حاجة عاجبتك بالشكل ده."},
      {tag:"أمثلة",title:"أفعال بتحتاج Dativ: gefallen، stehen، passen، helfen",
       rules:[
         {de:"Der Pullover gefällt mir nicht.",ar:"البلوفر مش عاجبني."},
         {de:"Gefällt dir die Jacke?",ar:"عاجبك الچاكيت؟"},
         {de:"Die Schuhe stehen ihm gut.",ar:"الجزمة شكلها حلو عليه."},
         {de:"Die Hose passt mir nicht.",ar:"البنطلون مش مظبط عليا."},
         {de:"Kann ich Ihnen helfen?",ar:"أقدر أساعدك؟"}
       ]}
    ],
    quiz:[
      {"type": "mc", "cat": "اختيار من متعدد", "q": "Der Pullover gefällt ___ nicht. (أنا)", "opts": ["mich", "mir", "ich", "mein"], "ans": 1, "explain": "gefallen بياخد Dativ → mir"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "Gefällt ___ die Jacke? (إنت)", "opts": ["du", "dich", "dir", "dein"], "ans": 2, "explain": "gefallen بياخد Dativ → dir"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Die Schuhe stehen ___ gut. (هو)", "opts": ["ihn", "er", "ihm", "sein"], "ans": 2, "explain": "er في Dativ → ihm"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Die Hose passt ___ nicht. (هي)", "opts": ["sie", "ihr", "ihm", "ihre"], "ans": 1, "explain": "sie في Dativ → ihr"},
      {"type": "trans", "cat": "ترجمة", "q": "أقدر أساعد حضرتك؟", "opts": ["Kann ich Ihnen helfen?", "Kann ich Sie helfen?", "Kann ich dich helfen?", "Kann ich Ihr helfen?"], "ans": 0, "explain": "helfen بياخد Dativ → Ihnen"}
    ]
  },
  {
    id:2,
    title:"Partizip II — Verben mit Präfix",
    sections:[
      {tag:"القاعدة",title:"الأفعال المنفصلة (trennbare Verben)",
       content:"الفعل المنفصل عنده مكان غريب للـ ge. ge بتيجي في النص، بين البادئة والجذر، مش في الأول خالص. einkaufen بتبقى eingekauft، و aufstehen بتبقى aufgestanden. البادئة قدام، و ge وراها، والجذر في الآخر. جرب تقولها مع فعل منفصل انت عارفه.",
       table:{headers:["الفعل","Partizip II"],rows:[
         ["ankommen","ist angekommen"],
         ["umtauschen","hat umgetauscht"],
         ["anziehen","hat angezogen"],
         ["ausziehen","hat ausgezogen"],
         ["anprobieren","hat anprobiert"]
       ]},
       note:"البادئات المنفصلة المشهورة، ab و an و auf و aus و ein و mit و zu و zurück. وبننطقها بالضغط عليها، عشان كده بتحب تنفصل. وفي الماضي ge بتيجي بين البادئة والجذر، زي eingekauft. وخد بالك من anprobieren، ما بتاخدش ge لأنها بتنتهي بـ ieren، فصيغتها anprobiert. قاعدة ieren بتكسب حتى مع الفعل المنفصل. جرب تقول anprobieren في الماضي."},
      {tag:"القاعدة",title:"الأفعال الغير منفصلة (nicht trennbare Verben)",
       content:"الفعل غير المنفصل ما بياخدش ge خالص في Partizip II. زي besucht، و erklärt. البادئة بتبقى ملزوقة في الفعل، ومفيش حاجة بتفصلها، عشان كده مفيش مكان لـ ge. فلو البادئة غير منفصلة، شيل ge من حسابك. جرب تقول فعلين من دول في جملة.",
       table:{headers:["الفعل","Partizip II"],rows:[
         ["bestellen","hat bestellt"],
         ["empfehlen","hat empfohlen"],
         ["erzählen","hat erzählt"],
         ["entdecken","hat entdeckt"],
         ["verstehen","hat verstanden"],
         ["bezahlen","hat bezahlt"]
       ]},
       note:"البادئات الغير منفصلة، be و empf و ent و er و ge و ver و zer. الأفعال اللي بتبدا بواحدة منهم ما بتاخدش ge زيادة في Partizip II. زي verstanden، و bezahlt. احفظ البادئات دي مرة واحدة، وهتريحك في أفعال كتير بعد كده. جرب تلاقي فعل في جملة وانت تعرف."}
    ],
    quiz:[
      {"type": "mc", "cat": "اختيار من متعدد", "q": "إيه Partizip II لـ 'ankommen'؟", "opts": ["geankommen", "angekommen", "ankommt", "angekommt"], "ans": 1, "explain": "فعل منفصل: an + ge + kommen → angekommen"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "إيه Partizip II لـ 'umtauschen'؟", "opts": ["umgetauscht", "geumtauscht", "umtauscht", "umgetauschen"], "ans": 0, "explain": "فعل منفصل: um + ge + tauscht → umgetauscht"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "إيه Partizip II لـ 'bestellen'؟", "opts": ["gebestellt", "bestellt", "bestellen", "bestellte"], "ans": 1, "explain": "be- بادئة مش منفصلة → من غير ge-: bestellt"},
      {"type": "mc", "cat": "اختيار من متعدد", "q": "إيه Partizip II لـ 'empfehlen'؟", "opts": ["geempfohlen", "empfehlt", "empfohlen", "empfiehlt"], "ans": 2, "explain": "emp- مش منفصلة + فعل شاذ → empfohlen"},
      {"type": "fill", "cat": "أكمل الجملة", "q": "Ich habe die Jacke ___. (anprobieren)", "opts": ["angeprobiert", "anprobiert", "geanprobiert", "anprobieren"], "ans": 1, "explain": "an|probieren منفصل بس بينتهي بـ -ieren → من غير ge-: anprobiert"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ11 = [
  {type:"mc",section:"الملابس",q:"ما معنى 'die Klamotten'؟",opts:["الهدوم","الحذاء","الشنطة","المجوهرات"],a:"الهدوم"},
  {type:"mc",section:"الملابس",q:"ما معنى 'der Stiefel'؟",opts:["الشبشب","البوت","الصندل","الكوتشي"],a:"البوت"},
  {type:"mc",section:"الملابس",q:"ما معنى 'der Schmuck'؟",opts:["الحذاء","المجوهرات","القبعة","الشنطة"],a:"المجوهرات"},
  {type:"mc",section:"المحلات",q:"ما معنى 'der Secondhand-Laden'؟",opts:["محل جديد","محل ملابس مستعملة","مكتبة","سوبر ماركت"],a:"محل ملابس مستعملة"},
  {type:"mc",section:"المحلات",q:"ما معنى 'die Kasse'؟",opts:["الرف","الكاشير","المدخل","المخزن"],a:"الكاشير"},
  {type:"mc",section:"وصف الملابس",q:"ما معنى 'eng'؟",opts:["واسع","ضيق","طويل","قصير"],a:"ضيق"},
  {type:"mc",section:"وصف الملابس",q:"ما معنى 'passen'؟",opts:["يلبس","يخلع","يظبط/يناسب المقاس","يشتري"],a:"يظبط/يناسب المقاس"},
  {type:"mc",section:"وصف الملابس",q:"ما معنى 'anprobieren'؟",opts:["يشتري","يجرب لبسه","يرجع","يستبدل"],a:"يجرب لبسه"},
  {type:"mc",section:"الشراء أونلاين",q:"ما معنى 'zurückschicken'؟",opts:["يطلب","يستلم","يرجّع","يدفع"],a:"يرجّع"},
  {type:"mc",section:"الشراء أونلاين",q:"ما معنى 'umtauschen'؟",opts:["يستبدل","يلغي","يؤجل","يكرر"],a:"يستبدل"},
  {type:"mc",section:"في المول",q:"ما معنى 'das Untergeschoss'؟",opts:["الدور الأول","الدور الأرضي","الدور تحت الأرضي","آخر دور"],a:"الدور تحت الأرضي"},
  {type:"mc",section:"في المول",q:"ما معنى 'der USB-Stick'؟",opts:["الفلاشة","الكاميرا","الشاحن","السماعة"],a:"الفلاشة"},
  {type:"mc",section:"مواعيد العمل",q:"ما معنى 'geöffnet'؟",opts:["مقفول","مفتوح","فاضي","مشغول"],a:"مفتوح"},
  {type:"mc",section:"مواعيد العمل",q:"ما معنى 'das Schild'؟",opts:["اللافتة","الباب","الشباك","السلم"],a:"اللافتة"},
  {type:"mc",section:"مدينة برلين",q:"ما معنى 'die Hauptstadt'؟",opts:["المدينة الكبيرة","العاصمة","القرية","الميناء"],a:"العاصمة"},
  {type:"mc",section:"مدينة برلين",q:"ما معنى 'originell'؟",opts:["عادي","مميز/أصيل","قديم","رخيص"],a:"مميز/أصيل"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'vorgestern'؟",opts:["بكرة","امبارح","أول امبارح","دلوقتي"],a:"أول امبارح"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'auf jeden Fall'؟",opts:["ممكن","أكيد / بالتأكيد","مستحيل","أبداً"],a:"أكيد / بالتأكيد"},
  {type:"mc",section:"Welcher/dieser",q:"Welch___ Anzug ist besser? (der Anzug)",opts:["er","es","e","en"],a:"er"},
  {type:"mc",section:"Welcher/dieser",q:"Welch___ Jacke findest du gut? (die Jacke)",opts:["er","es","e","en"],a:"e"},
  {type:"mc",section:"Dativpronomen",q:"Der Pullover passt ___ nicht. (أنا)",opts:["mich","mir","ich","mein"],a:"mir"},
  {type:"mc",section:"Dativpronomen",q:"Gefällt ___ die Jacke? (إنت)",opts:["du","dich","dir","dein"],a:"dir"},
  {type:"mc",section:"Partizip II",q:"إيه Partizip II لـ 'ankommen'؟ (فعل منفصل)",opts:["geankommen","angekommen","ankommt","angekommt"],a:"angekommen"},
  {type:"mc",section:"Partizip II",q:"إيه Partizip II لـ 'entdecken'؟ (فعل غير منفصل)",opts:["geentdeckt","entdeckt","entdeckte","geentdeckte"],a:"entdeckt"}
];
