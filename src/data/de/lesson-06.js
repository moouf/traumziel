// Lesson 6 — Freizeit, Feste, Restaurant, Veranstaltungen
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W6 = [
  // ── Freizeit ──
  {de:"ins Fitness-Studio gehen", ar:"يروح الجيم",       cat:"freizeit",                                    ex:"Ich gehe ins Fitness-Studio.",      exar:"أنا بروح الجيم."},
  {de:"klettern",         ar:"يتسلق",                  cat:"freizeit",                                    ex:"Wir klettern am Wochenende.",       exar:"إحنا بنتسلق في الويك إند."},
  {de:"Ski fahren",       ar:"يتزلج",                  cat:"freizeit",                                    ex:"Ich fahre gern Ski.",               exar:"أنا بحب أتزلج."},
  {de:"wandern",          ar:"يمشي (رحلة مشي)",        cat:"freizeit",                                    ex:"Wir wandern in den Bergen.",        exar:"إحنا بنمشي في الجبال."},
  {de:"der Ausflug",      ar:"الرحلة",                 cat:"freizeit",  art:"der", pl:"die Ausflüge",       ex:"Wir machen einen Ausflug.",         exar:"إحنا هنعمل رحلة."},
  {de:"einen Ausflug machen", ar:"يعمل رحلة",          cat:"freizeit",                                    ex:"Wir machen einen Ausflug am Freitag.", exar:"هنعمل رحلة يوم الجمعة."},
  {de:"die Fahrradtour",  ar:"جولة بالدراجة",           cat:"freizeit",  art:"die", pl:"die Fahrradtouren", ex:"Die Fahrradtour war toll.",          exar:"جولة الدراجة كانت رهيبة."},
  {de:"das Picknick",     ar:"البيكنيك",               cat:"freizeit",  art:"das", pl:"die Picknicks",      ex:"Wir machen ein Picknick im Park.",   exar:"هنعمل بيكنيك في الحديقة."},

  // ── Feste/Feiern ──
  {de:"das Fest",         ar:"الاحتفال / المهرجان",     cat:"feste",     art:"das", pl:"die Feste",         ex:"Das Fest war super.",               exar:"الاحتفال كان رهيب."},
  {de:"feiern",           ar:"يحتفل",                  cat:"feste",                                       ex:"Wir feiern am Samstag.",             exar:"هنحتفل يوم السبت."},
  {de:"der Geburtstag",   ar:"عيد الميلاد",             cat:"feste",     art:"der", pl:"die Geburtstage",   ex:"Ich habe am Montag Geburtstag.",     exar:"عيد ميلادي يوم الاتنين."},
  {de:"werden",           ar:"يبقى / يصبح",             cat:"feste",                                       ex:"Sie wird 30 Jahre alt.",              exar:"هي هتبقى عندها 30 سنة."},
  {de:"schenken",         ar:"يهدي",                    cat:"feste",                                       ex:"Was schenkst du ihr?",               exar:"هتهديها إيه؟"},
  {de:"das Geschenk",     ar:"الهدية",                  cat:"feste",     art:"das", pl:"die Geschenke",     ex:"Das Geschenk ist schön.",            exar:"الهدية جميلة."},
  {de:"einladen",         ar:"يدعو",                    cat:"feste",                                       ex:"Wir laden dich herzlich ein.",       exar:"بندعوك بحرارة."},
  {de:"das Datum",        ar:"التاريخ",                 cat:"feste",     art:"das",                         ex:"Welches Datum ist heute?",           exar:"إيه التاريخ النهارده؟"},
  {de:"die Überraschung", ar:"المفاجأة",                cat:"feste",     art:"die", pl:"die Überraschungen",ex:"Das ist eine Überraschung!",         exar:"دي مفاجأة!"},
  {de:"Achtung!",         ar:"انتبه!",                  cat:"feste",                                       ex:"Achtung, sie weiß nichts!",          exar:"انتبه، هي مش عارفة حاجة!"},
  {de:"wissen",           ar:"يعرف",                    cat:"feste",                                       ex:"Ich weiß nichts.",                   exar:"أنا مش عارف حاجة."},
  {de:"mitbringen",       ar:"يجيب معاه",               cat:"feste",                                       ex:"Kannst du Getränke mitbringen?",     exar:"تقدر تجيب مشروبات معاك؟"},
  {de:"Spaß haben",       ar:"يستمتع",                  cat:"feste",                                       ex:"Wir hatten viel Spaß.",              exar:"استمتعنا جداً."},
  {de:"hoffentlich",      ar:"يا رب / أتمنى",           cat:"feste",                                       ex:"Hoffentlich kommt ihr!",             exar:"أتمنى تيجوا!"},

  // ── Im Restaurant ──
  {de:"der Durst",        ar:"العطش",                  cat:"restaurant",art:"der",                         ex:"Ich habe Durst.",                    exar:"أنا عطشان."},
  {de:"der Hunger",       ar:"الجوع",                  cat:"restaurant",art:"der",                         ex:"Ich habe Hunger.",                   exar:"أنا جعان."},
  {de:"die Speisekarte",  ar:"المنيو",                 cat:"restaurant",art:"die", pl:"die Speisekarten",  ex:"Die Speisekarte, bitte.",             exar:"المنيو من فضلك."},
  {de:"die Bestellung",   ar:"الطلب (أوردر)",          cat:"restaurant",art:"die", pl:"die Bestellungen",  ex:"Ist die Bestellung fertig?",         exar:"الأوردر جاهز؟"},
  {de:"bestellen",        ar:"يطلب (أوردر)",           cat:"restaurant",                                  ex:"Ich möchte bestellen.",              exar:"عايز أطلب."},
  {de:"bringen",          ar:"يجيب / يحضر",            cat:"restaurant",                                  ex:"Können Sie das Wasser bringen?",     exar:"ممكن تجيب المياه؟"},
  {de:"Für wen ist ...?", ar:"ده لمين؟",               cat:"restaurant",                                  ex:"Für wen ist der Salat?",             exar:"السلطة دي لمين؟"},
  {de:"bezahlen",         ar:"يدفع",                    cat:"restaurant",                                  ex:"Kann ich bitte bezahlen?",           exar:"ممكن أدفع من فضلك؟"},
  {de:"zahlen",           ar:"يدفع (الحساب)",           cat:"restaurant",                                  ex:"Zahlen, bitte!",                     exar:"الحساب من فضلك!"},
  {de:"die Rechnung",     ar:"الفاتورة",                cat:"restaurant",art:"die", pl:"die Rechnungen",    ex:"Die Rechnung, bitte.",                exar:"الفاتورة من فضلك."},
  {de:"Zusammen oder getrennt?", ar:"مع بعض ولا لوحده؟", cat:"restaurant",                                 ex:"Zusammen oder getrennt?",            exar:"الحساب مع بعض ولا لوحده؟"},
  {de:"das Trinkgeld",    ar:"البقشيش",                 cat:"restaurant",art:"das",                         ex:"Das Trinkgeld ist für dich.",        exar:"البقشيش ده ليك."},
  {de:"geben",            ar:"يدي / يعطي",              cat:"restaurant",                                  ex:"Er gibt mir die Rechnung.",           exar:"بيدّيني الفاتورة."},
  {de:"Stimmt so.",       ar:"خليها كده (بالباقي).",    cat:"restaurant",                                  ex:"Stimmt so, danke.",                   exar:"خليها كده، شكراً."},
  {de:"die Gabel",        ar:"الشوكة",                  cat:"restaurant",art:"die", pl:"die Gabeln",        ex:"Die Gabel ist schmutzig.",            exar:"الشوكة وسخة."},
  {de:"das Messer",       ar:"السكينة",                 cat:"restaurant",art:"das", pl:"die Messer",        ex:"Das Messer ist scharf.",              exar:"السكينة حادة."},
  {de:"der Löffel",       ar:"الملعقة",                 cat:"restaurant",art:"der", pl:"die Löffel",        ex:"Ich brauche einen Löffel.",           exar:"أنا محتاج ملعقة."},
  {de:"das Glas",         ar:"الكوباية",                cat:"restaurant",art:"das", pl:"die Gläser",        ex:"Das Glas ist leer.",                  exar:"الكوباية فاضية."},
  {de:"die Tasse",        ar:"الفنجان",                 cat:"restaurant",art:"die", pl:"die Tassen",        ex:"Eine Tasse Kaffee, bitte.",           exar:"فنجان قهوة من فضلك."},
  {de:"der Teller",       ar:"الطبق",                   cat:"restaurant",art:"der", pl:"die Teller",        ex:"Der Teller ist voll.",                exar:"الطبق ملآن."},
  {de:"die Serviette",    ar:"المحرمة / الفوطة",        cat:"restaurant",art:"die", pl:"die Servietten",   ex:"Kann ich eine Serviette haben?",     exar:"ممكن أخد فوطة؟"},
  {de:"die Schorle",      ar:"مشروب فيه مياه غازية وعصير", cat:"restaurant",art:"die", pl:"die Schorlen",  ex:"Ich nehme eine Apfelschorle.",       exar:"هاخد شورله تفاح."},
  {de:"das Schnitzel",    ar:"الشنيتزل",               cat:"restaurant",art:"das", pl:"die Schnitzel",     ex:"Das Schnitzel schmeckt gut.",        exar:"الشنيتزل لذيذ."},
  {de:"die Tomatensuppe", ar:"شوربة الطماطم",           cat:"restaurant",art:"die",                         ex:"Ich möchte die Tomatensuppe.",       exar:"عايز شوربة الطماطم."},
  {de:"das Sandwich",     ar:"الساندوتش",               cat:"restaurant",art:"das", pl:"die Sandwiches",   ex:"Ich nehme ein Sandwich.",           exar:"هاخد ساندوتش."},

  // ── Lokale ──
  {de:"die Kneipe",       ar:"الحانة / البار الشعبي",   cat:"lokale",    art:"die", pl:"die Kneipen",       ex:"Wir treffen uns in der Kneipe.",     exar:"هنقابل بعض في الحانة."},
  {de:"das Kaffeehaus",   ar:"المقهى (فيينا)",          cat:"lokale",    art:"das", pl:"die Kaffeehäuser", ex:"Das Kaffeehaus ist gemütlich.",      exar:"المقهى مريح."},
  {de:"das Lokal",        ar:"المحل / المكان",          cat:"lokale",    art:"das", pl:"die Lokale",        ex:"Das Lokal ist neu.",                 exar:"المحل جديد."},
  {de:"der Biergarten",   ar:"حديقة البيرة",            cat:"lokale",    art:"der", pl:"die Biergärten",   ex:"Wir sitzen im Biergarten.",           exar:"إحنا قاعدين في حديقة البيرة."},
  {de:"die Bank",         ar:"البنك / المصرف",          cat:"lokale",    art:"die", pl:"die Banken",        ex:"Die Bank ist geschlossen.",          exar:"البنك مقفول."},
  {de:"die Selbstbedienung", ar:"خدمة ذاتية",           cat:"lokale",    art:"die",                         ex:"Hier ist Selbstbedienung.",          exar:"هنا خدمة ذاتية."},
  {de:"geöffnet",         ar:"مفتوح",                   cat:"lokale",                                      ex:"Das Café ist geöffnet.",             exar:"الكافيه مفتوح."},
  {de:"draußen",          ar:"برا / في الخارج",          cat:"lokale",                                      ex:"Man kann draußen sitzen.",           exar:"ممكن تقعد برا."},

  // ── Veranstaltungen ──
  {de:"das Programm",     ar:"البرنامج",                cat:"veranstaltungen", art:"das", pl:"die Programme", ex:"Was ist im Programm?",             exar:"إيه في البرنامج؟"},
  {de:"los sein",         ar:"يحصل / في حاجة",           cat:"veranstaltungen",                              ex:"Was ist los?",                       exar:"إيه اللي بيحصل؟"},
  {de:"Lust haben",       ar:"عنده نفس / رغبة",          cat:"veranstaltungen",                              ex:"Ich habe keine Lust.",               exar:"ماليش نفس."},
  {de:"mitkommen",        ar:"ييجي معاه",                cat:"veranstaltungen",                              ex:"Kommst du mit?",                     exar:"هتيجي معايا؟"},
  {de:"der Treffpunkt",   ar:"مكان اللقاء",              cat:"veranstaltungen", art:"der", pl:"die Treffpunkte", ex:"Der Treffpunkt ist am Bahnhof.",  exar:"مكان اللقاء عند المحطة."},
  {de:"der Eintritt",     ar:"رسم الدخول",               cat:"veranstaltungen", art:"der",                     ex:"Der Eintritt kostet 10 Euro.",       exar:"الدخول بـ 10 يورو."},
  {de:"die Anmeldung",    ar:"التسجيل",                  cat:"veranstaltungen", art:"die", pl:"die Anmeldungen", ex:"Die Anmeldung ist wichtig.",     exar:"التسجيل مهم."},
  {de:"beginnen",         ar:"يبدأ",                     cat:"veranstaltungen",                              ex:"Das Konzert beginnt um 20 Uhr.",     exar:"الحفلة بتبدأ 8 بالليل."},
  {de:"enden",            ar:"ينتهي",                    cat:"veranstaltungen",                              ex:"Die Party endet um Mitternacht.",    exar:"الحفلة بتخلص نص الليل."},
  {de:"die Karte",        ar:"التذكرة / الكارت",         cat:"veranstaltungen", art:"die", pl:"die Karten",   ex:"Ich habe zwei Karten.",              exar:"عندي تذكرتين."},

  // ── Trennbare Verben ──
  {de:"abholen",          ar:"يعدّي على حد / يستلم",      cat:"trennbare",                                    ex:"Ich hole dich um acht ab.",          exar:"هعدّي عليك الساعة 8."},
  {de:"anfangen",         ar:"يبدأ",                     cat:"trennbare",                                    ex:"Wann fängt der Film an?",            exar:"الفيلم بيبدأ إمتى؟"},
  {de:"anrufen",          ar:"يتصل",                     cat:"trennbare",                                    ex:"Ich rufe dich morgen an.",           exar:"هكلمك بكرة."},
  {de:"aufhören",         ar:"يوقف / يخلص",              cat:"trennbare",                                    ex:"Wann hört die Party auf?",           exar:"الحفلة بتخلص إمتى؟"},
  {de:"mitmachen",        ar:"يشارك",                    cat:"trennbare",                                    ex:"Machst du mit?",                     exar:"هتشارك؟"},
  {de:"einsammeln",       ar:"يجمع",                     cat:"trennbare",                                    ex:"Wir sammeln das Geld ein.",          exar:"هنجمع الفلوس."},
  {de:"aufstehen",        ar:"يقوم / يستيقظ",            cat:"trennbare",                                    ex:"Ich stehe um sieben auf.",           exar:"بقوم الساعة 7."},
  {de:"vorstellen",       ar:"يقدّم (شخص)",              cat:"trennbare",                                    ex:"Ich stelle dir meine Freundin vor.", exar:"هقدملك صاحبتي."},

  // ── Wendungen 6 ──
  {de:"glauben",          ar:"يعتقد",                    cat:"wendungen6",                                   ex:"Ich glaube, das stimmt.",             exar:"أنا معتقد إن ده صح."},
  {de:"laufen",           ar:"يجري / يمشي",              cat:"wendungen6",                                   ex:"Er läuft sehr schnell.",              exar:"هو بيجري بسرعة."},
  {de:"genießen",         ar:"يستمتع بـ",                cat:"wendungen6",                                   ex:"Wir genießen den Urlaub.",            exar:"بنستمتع بالإجازة."},
  {de:"passieren",        ar:"يحصل",                     cat:"wendungen6",                                   ex:"Was ist passiert?",                   exar:"إيه اللي حصل؟"},
  {de:"zu Hause",         ar:"في البيت",                 cat:"wendungen6",                                   ex:"Ich bin zu Hause.",                   exar:"أنا في البيت."},
  {de:"kalt",             ar:"بارد",                     cat:"wendungen6",                                   ex:"Es ist kalt heute.",                  exar:"النهارده الجو بارد."},
  {de:"warm",             ar:"دافي / سخن",               cat:"wendungen6",                                   ex:"Das Essen ist warm.",                 exar:"الأكل سخن."},
  {de:"wieder",           ar:"تاني",                     cat:"wendungen6",                                   ex:"Bis bald wieder!",                    exar:"لحد ما أشوفك تاني!"},
  {de:"typisch",          ar:"نموذجي / معتاد",           cat:"wendungen6",                                   ex:"Das ist typisch für Bayern.",         exar:"ده معتاد في بافاريا."},
  {de:"verboten",         ar:"ممنوع",                     cat:"wendungen6",                                   ex:"Rauchen ist verboten.",               exar:"التدخين ممنوع."},
  {de:"überall",          ar:"في كل مكان",               cat:"wendungen6",                                   ex:"Es gibt überall Cafés.",              exar:"فيه كافيهات في كل مكان."},
  {de:"besonders",        ar:"خصوصاً / بالذات",           cat:"wendungen6",                                   ex:"Was ist hier besonders?",             exar:"إيه اللي مميز هنا؟"},
  {de:"der Spielplatz",   ar:"ملعب الأطفال",              cat:"wendungen6", art:"der", pl:"die Spielplätze", ex:"Die Kinder spielen auf dem Spielplatz.", exar:"الأطفال بيلعبوا في ملعب الأطفال."},
  {de:"früh",             ar:"بدري",                     cat:"wendungen6",                                   ex:"Ich stehe früh auf.",                 exar:"بقوم بدري."},
  {de:"Warum nicht?",     ar:"ليه لأ؟",                  cat:"wendungen6",                                   ex:"Warum nicht? Gute Idee!",             exar:"ليه لأ؟ فكرة حلوة!"},
  {de:"Alles klar?",      ar:"تمام؟ / كله تمام؟",         cat:"wendungen6",                                   ex:"Alles klar bei dir?",                 exar:"كله تمام عندك؟"},
  {de:"Wann denn?",       ar:"إمتى بالظبط؟",             cat:"wendungen6",                                   ex:"Wann denn genau?",                    exar:"إمتى بالظبط؟"},
  {de:"Klingt gut.",      ar:"يبان حلو / كويس.",          cat:"wendungen6",                                   ex:"Klingt gut, machen wir das!",         exar:"يبان كويس، يلا نعمل كده!"},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"werden", ar:"يبقى / يصير", cat:"fragen6", note:"du wirst, er wird (شاذ)", conj:["werde", "wirst", "wird", "werden", "werdet", "werden"], ex:"Sie wird 30 Jahre alt.", exar:"هتبقى عندها 30 سنة."},
  {de:"gestern", ar:"امبارح", cat:"fragen6", ex:"Ich hatte gestern keine Zeit.", exar:"امبارح ماكانش عندي وقت."},
  {de:"kein / keine / keinen", ar:"مفيش / مش (قبل الاسم)", cat:"fragen6", ex:"Ich habe keine Zeit.", exar:"معنديش وقت."},
];

// Vocabulary categories
const CATS6 = [
  { key:"freizeit",       name:"وقت الفراغ",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16"/><path d="M10 22V8a2 2 0 0 1 2-2 2 2 0 0 1 2 2v14"/><path d="M12 2v4"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"feste",          name:"الحفلات والأعياد",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"restaurant",     name:"في المطعم",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"lokale",         name:"الأماكن والمحلات",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"veranstaltungen",name:"الفعاليات",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"trennbare",      name:"الأفعال المنفصلة",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"wendungen6",     name:"تعبيرات مهمة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"fragen6", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#f97316", bg:"#ffedd5" },
];

// Reading dialogues
var _RD_L6=[
  {scene:"A",title:"Zeit mit Freunden 🚲",lines:[
    {spk:"Anne",de:"Hi Marc! Alles klar?",ar:"هاي مارك! تمام؟",
     tokens:[{t:"Hi Marc!",ar:"هاي مارك!"},{t:"Alles klar?",ar:"تمام؟"}]},
    {spk:"Marc",de:"Ja, Anne! Bei dir auch?",ar:"أيوه، آن! وانتي؟",
     tokens:[{t:"Ja, Anne!",ar:"أيوه، آن!"},{t:"Bei dir auch?",ar:"وانتي؟"}]},
    {spk:"Anne",de:"Ja. Sofia hat nächste Woche Geburtstag – sie wird 30!",ar:"أيوه. عيد ميلاد صوفيا الأسبوع الجاي — هتبقى 30 سنة!",
     tokens:[{t:"Ja.",ar:"أيوه"},{t:"Sofia hat",ar:"صوفيا عندها"},{t:"nächste Woche",ar:"الأسبوع الجاي"},{t:"Geburtstag –",ar:"عيد ميلاد —"},{t:"sie wird",ar:"هتبقى"},{t:"30!",ar:"30!"}]},
    {spk:"Marc",de:"Echt? Wann denn?",ar:"جد؟ إمتى بالظبط؟",
     tokens:[{t:"Echt?",ar:"جد؟"},{t:"Wann denn?",ar:"إمتى بالظبط؟"}]},
    {spk:"Anne",de:"Am 16.7. Das ist ein Donnerstag.",ar:"يوم 16/7. ده يوم خميس.",
     tokens:[{t:"Am 16.7.",ar:"يوم 16/7"},{t:"Das ist",ar:"ده"},{t:"ein Donnerstag.",ar:"يوم خميس"}]},
    {spk:"Marc",de:"Klar. Super Idee. Wann wollen wir feiern? Am Sonntag?",ar:"تمام. فكرة حلوة. هنحتفل إمتى؟ يوم الأحد؟",
     tokens:[{t:"Klar.",ar:"تمام"},{t:"Super Idee.",ar:"فكرة حلوة"},{t:"Wann wollen wir",ar:"هنحتفل إمتى"},{t:"feiern?",ar:"؟"},{t:"Am Sonntag?",ar:"يوم الأحد؟"}]},
    {spk:"Anne",de:"Am 19.7.? Nein, das geht nicht. Sofia besucht ihre Eltern.",ar:"يوم 19/7؟ لأ، مش هينفع. صوفيا هتزور والديها.",
     tokens:[{t:"Am 19.7.?",ar:"يوم 19/7؟"},{t:"Nein,",ar:"لأ"},{t:"das geht nicht.",ar:"مش هينفع"},{t:"Sofia besucht",ar:"صوفيا هتزور"},{t:"ihre Eltern.",ar:"والديها"}]},
    {spk:"Anne",de:"Und am Freitag arbeitet sie. Dann feiern wir am Samstag.",ar:"ويوم الجمعة هتشتغل. يبقى نحتفل يوم السبت.",
     tokens:[{t:"Und am Freitag",ar:"ويوم الجمعة"},{t:"arbeitet sie.",ar:"هتشتغل"},{t:"Dann feiern wir",ar:"يبقى نحتفل"},{t:"am Samstag.",ar:"يوم السبت"}]},
    {spk:"Marc",de:"Okay, am Samstag. Also am 18.7. Und was machen wir?",ar:"أوكي، يوم السبت. يعني 18/7. وهنعمل إيه؟",
     tokens:[{t:"Okay,",ar:"أوكي"},{t:"am Samstag.",ar:"يوم السبت"},{t:"Also am 18.7.",ar:"يعني 18/7"},{t:"Und was machen wir?",ar:"وهنعمل إيه؟"}]},
    {spk:"Anne",de:"Eine Fahrradtour und ein Picknick.",ar:"جولة بالدراجة وبيكنيك.",
     tokens:[{t:"Eine Fahrradtour",ar:"جولة بالدراجة"},{t:"und ein Picknick.",ar:"وبيكنيك"}]},
    {spk:"Marc",de:"Klingt gut. Wen wollen wir einladen?",ar:"يبان كويس. هندعي مين؟",
     tokens:[{t:"Klingt gut.",ar:"يبان كويس"},{t:"Wen wollen wir",ar:"هندعي مين"},{t:"einladen?",ar:"؟"}]},
    {spk:"Anne",de:"Und was möchtest du ihr schenken?",ar:"وهتهديها إيه؟",
     tokens:[{t:"Und was möchtest du",ar:"وعايز"},{t:"ihr schenken?",ar:"تهديها إيه؟"}]},
    {spk:"Marc",de:"Einen Tag mit ihren Freunden. Kannst du helfen?",ar:"يوم مع أصحابها. تقدري تساعدي؟",
     tokens:[{t:"Einen Tag",ar:"يوم"},{t:"mit ihren Freunden.",ar:"مع أصحابها"},{t:"Kannst du helfen?",ar:"تقدري تساعدي؟"}]}
  ]},
  {scene:"B",title:"Eine Überraschung für Sofia 📱",lines:[
    {spk:"Anne",de:"Hallo Sofia, alles klar? Hast du am Samstag Zeit?",ar:"أهلاً صوفيا، تمام؟ عندك وقت يوم السبت؟",
     tokens:[{t:"Hallo Sofia,",ar:"أهلاً صوفيا،"},{t:"alles klar?",ar:"تمام؟"},{t:"Hast du",ar:"عندك"},{t:"am Samstag Zeit?",ar:"وقت يوم السبت؟"}]},
    {spk:"Sofia",de:"Hi Anne! Ja, es geht mir gut! Was willst du machen?",ar:"هاي آن! أيوه، أنا كويسة! عايزة تعملي إيه؟",
     tokens:[{t:"Hi Anne!",ar:"هاي آن!"},{t:"Ja, es geht mir gut!",ar:"أيوه، أنا كويسة!"},{t:"Was willst du",ar:"عايزة"},{t:"machen?",ar:"تعملي إيه؟"}]},
    {spk:"Anne",de:"Gehen wir am Vormittag ins Schwimmbad?",ar:"نروح حمام السباحة الصبح؟",
     tokens:[{t:"Gehen wir",ar:"نروح"},{t:"am Vormittag",ar:"الصبح"},{t:"ins Schwimmbad?",ar:"حمام السباحة؟"}]},
    {spk:"Sofia",de:"Okay. Am Morgen muss ich noch einkaufen.",ar:"أوكي. الصبح لازم أشتري حاجات.",
     tokens:[{t:"Okay.",ar:"أوكي"},{t:"Am Morgen",ar:"الصبح"},{t:"muss ich noch",ar:"لازم"},{t:"einkaufen.",ar:"أشتري حاجات"}]},
    {spk:"Anne",de:"Dann komme ich um 10:30 Uhr, okay? Dann können wir schwimmen.",ar:"يبقى هاجي الساعة 10:30، أوكي؟ وبعدين نسبح.",
     tokens:[{t:"Dann komme ich",ar:"هاجي"},{t:"um 10:30 Uhr,",ar:"الساعة 10:30"},{t:"okay?",ar:"أوكي؟"},{t:"Dann können wir",ar:"وبعدين نقدر"},{t:"schwimmen.",ar:"نسبح"}]},
    {spk:"Sofia",de:"Gut. Das machen wir. Bis Samstag um 10:30 Uhr.",ar:"تمام. نعمل كده. لحد السبت الساعة 10:30.",
     tokens:[{t:"Gut.",ar:"تمام"},{t:"Das machen wir.",ar:"نعمل كده"},{t:"Bis Samstag",ar:"لحد السبت"},{t:"um 10:30 Uhr.",ar:"الساعة 10:30"}]}
  ]},
  {scene:"C",title:"Kneipen & Co. in D-A-CH ✉️",lines:[
    {spk:"Emilia",de:"Lieber Sven, wie geht's dir?",ar:"عزيزي سفن، عامل إيه؟",
     tokens:[{t:"Lieber Sven,",ar:"عزيزي سفن،"},{t:"wie geht's dir?",ar:"عامل إيه؟"}]},
    {spk:"Emilia",de:"Wir müssen uns mal wieder sehen! Warst du schon in der neuen Strandbar am Rhein?",ar:"لازم نشوف بعض تاني! رحت البار الجديد على نهر الراين؟",
     tokens:[{t:"Wir müssen uns",ar:"لازم نـ"},{t:"mal wieder sehen!",ar:"نشوف بعض تاني!"},{t:"Warst du schon",ar:"رحت خلاص"},{t:"in der neuen Strandbar",ar:"البار الجديد"},{t:"am Rhein?",ar:"على نهر الراين؟"}]},
    {spk:"Emilia",de:"Sie ist wirklich toll. Vielleicht hast du am Donnerstag Zeit und wir treffen uns dort.",ar:"هو رهيب فعلاً. يمكن يبقى عندك وقت يوم الخميس ونقابل بعض هناك.",
     tokens:[{t:"Sie ist wirklich",ar:"هو فعلاً"},{t:"toll.",ar:"رهيب"},{t:"Vielleicht hast du",ar:"يمكن يبقى عندك"},{t:"am Donnerstag Zeit",ar:"وقت يوم الخميس"},{t:"und wir treffen uns",ar:"ونقابل بعض"},{t:"dort.",ar:"هناك"}]},
    {spk:"Emilia",de:"Bei Regen können wir in die Kneipe gehen. Oder hast du eine andere Idee?",ar:"لو الجو ماطر نقدر نروح الحانة. ولا عندك فكرة تانية؟",
     tokens:[{t:"Bei Regen",ar:"لو ماطر"},{t:"können wir",ar:"نقدر"},{t:"in die Kneipe gehen.",ar:"نروح الحانة"},{t:"Oder hast du",ar:"ولا عندك"},{t:"eine andere Idee?",ar:"فكرة تانية؟"}]},
    {spk:"Emilia",de:"Viele Grüße, Emilia",ar:"تحياتي، إيميليا",
     tokens:[{t:"Viele Grüße,",ar:"تحياتي،"},{t:"Emilia",ar:"إيميليا"}]}
  ]},
  {scene:"D",title:"Im Restaurant 🍽️",lines:[
    {spk:"Kellner",de:"Guten Abend! Was möchten Sie essen?",ar:"مساء الخير! عايز تاكل إيه؟",
     tokens:[{t:"Guten Abend!",ar:"مساء الخير!"},{t:"Was möchten Sie",ar:"عايز"},{t:"essen?",ar:"تاكل إيه؟"}]},
    {spk:"Gast",de:"Ich hätte gern eine Nudelsuppe und einen Salat.",ar:"عايز شوربة مكرونة وسلطة لو سمحت.",
     tokens:[{t:"Ich hätte gern",ar:"عايز"},{t:"eine Nudelsuppe",ar:"شوربة مكرونة"},{t:"und einen Salat.",ar:"وسلطة"}]},
    {spk:"Kellner",de:"Und was möchten Sie trinken, bitte?",ar:"وعايز تشرب إيه، من فضلك؟",
     tokens:[{t:"Und was möchten Sie",ar:"وعايز"},{t:"trinken, bitte?",ar:"تشرب إيه، من فضلك؟"}]},
    {spk:"Gast",de:"Ich nehme einen Apfelsaft, bitte.",ar:"هاخد عصير تفاح، من فضلك.",
     tokens:[{t:"Ich nehme",ar:"هاخد"},{t:"einen Apfelsaft,",ar:"عصير تفاح،"},{t:"bitte.",ar:"من فضلك"}]},
    {spk:"Gast",de:"Entschuldigung, kann ich bitte zahlen?",ar:"معلش، ممكن أدفع من فضلك؟",
     tokens:[{t:"Entschuldigung,",ar:"معلش،"},{t:"kann ich bitte",ar:"ممكن"},{t:"zahlen?",ar:"أدفع من فضلك؟"}]},
    {spk:"Kellner",de:"Zusammen oder getrennt?",ar:"مع بعض ولا لوحده؟",
     tokens:[{t:"Zusammen",ar:"مع بعض"},{t:"oder getrennt?",ar:"ولا لوحده؟"}]},
    {spk:"Gast",de:"Zusammen, bitte! Das macht zusammen wie viel?",ar:"مع بعض، من فضلك! الإجمالي كام؟",
     tokens:[{t:"Zusammen, bitte!",ar:"مع بعض، من فضلك!"},{t:"Das macht zusammen",ar:"الإجمالي"},{t:"wie viel?",ar:"كام؟"}]},
    {spk:"Kellner",de:"Das macht zusammen 24,50 Euro.",ar:"الإجمالي 24.50 يورو.",
     tokens:[{t:"Das macht zusammen",ar:"الإجمالي"},{t:"24,50 Euro.",ar:"24.50 يورو"}]},
    {spk:"Gast",de:"Stimmt so, danke!",ar:"خليها كده، شكراً!",
     tokens:[{t:"Stimmt so,",ar:"خليها كده،"},{t:"danke!",ar:"شكراً!"}]}
  ]},
  {scene:"E",title:"Was ist los in ...? 🎫",lines:[
    {spk:"Text",de:"Musik-Hansa im Zentrum: Von Rock bis Klassik, von Pop bis House, wir haben alles!",ar:"موسيقى-هانزا في وسط البلد: من الروك للكلاسيك، من البوب للهاوس، عندنا كل حاجة!",
     tokens:[{t:"Musik-Hansa",ar:"موسيقى-هانزا"},{t:"im Zentrum:",ar:"في وسط البلد:"},{t:"Von Rock",ar:"من الروك"},{t:"bis Klassik,",ar:"للكلاسيك،"},{t:"von Pop",ar:"من البوب"},{t:"bis House,",ar:"للهاوس،"},{t:"wir haben alles!",ar:"عندنا كل حاجة!"}]},
    {spk:"Text",de:"Alle CDs reduziert! Schon ab 2 Euro!",ar:"كل الأسطوانات بخصم! يبدأ من يورو اتنين!",
     tokens:[{t:"Alle CDs",ar:"كل الأسطوانات"},{t:"reduziert!",ar:"بخصم!"},{t:"Schon ab",ar:"يبدأ من"},{t:"2 Euro!",ar:"يورو اتنين!"}]},
    {spk:"Text",de:"Der Konzert-Sommer kann kommen! Alle Informationen zu Bands, Terminen, Ticketpreisen unter...",ar:"صيف الحفلات جاي! كل المعلومات عن الفرق والمواعيد وأسعار التذاكر على...",
     tokens:[{t:"Der Konzert-Sommer",ar:"صيف الحفلات"},{t:"kann kommen!",ar:"جاي!"},{t:"Alle Informationen",ar:"كل المعلومات"},{t:"zu Bands,",ar:"عن الفرق،"},{t:"Terminen,",ar:"المواعيد،"},{t:"Ticketpreisen",ar:"أسعار التذاكر"},{t:"unter...",ar:"على..."}]},
    {spk:"Text",de:"Theater, Kino, Museum: Alle kulturellen Events in Berlin finden Sie in der Perle – online oder print!",ar:"مسرح، سينما، متحف: كل الفعاليات الثقافية في برلين هتلاقيها في 'دير بيرله' — أونلاين أو مطبوعة!",
     tokens:[{t:"Theater, Kino, Museum:",ar:"مسرح، سينما، متحف:"},{t:"Alle kulturellen Events",ar:"كل الفعاليات الثقافية"},{t:"in Berlin",ar:"في برلين"},{t:"finden Sie",ar:"هتلاقيها"},{t:"in der Perle –",ar:"في 'دير بيرله' —"},{t:"online oder print!",ar:"أونلاين أو مطبوعة!"}]},
    {spk:"Text",de:"Kultur pur: Das große Fest der Kulturen. Musik, Essen, Menschen aus der ganzen Welt.",ar:"ثقافة خالصة: احتفال الثقافات الكبير. موسيقى، أكل، ناس من كل العالم.",
     tokens:[{t:"Kultur pur:",ar:"ثقافة خالصة:"},{t:"Das große Fest",ar:"الاحتفال الكبير"},{t:"der Kulturen.",ar:"بالثقافات."},{t:"Musik, Essen,",ar:"موسيقى، أكل،"},{t:"Menschen",ar:"ناس"},{t:"aus der ganzen Welt.",ar:"من كل العالم"}]}
  ]}
];

// Grammar topics
var GR_DATA6 = [
  {
    id:0,
    title:"Ordinalzahlen & Datum — الأرقام الترتيبية والتاريخ",
    sections:[
      {tag:"القاعدة",title:"إزاي نقول التاريخ",
       content:"الأرقام الترتيبية زي الأول والتاني والتالت بتظهر كتير في التواريخ. من واحد لتسعتاشر بنزود ten في الآخر، زي vierten. ومن عشرين وطالع بنزود sten، زي zwanzigsten. فبص على الرقم الأول، صغير ولا كبير، واختار النهاية على كده. جرب تقول تاريخ النهارده بالطريقة دي.",
       table:{headers:["الرقم","الترتيبي","الرقم","الترتيبي"],rows:[
         ["1.","ersten","9.","neunten"],
         ["2.","zweiten","10.","zehnten"],
         ["3.","dritten","11.","elften"],
         ["4.","vierten","12.","zwölften"],
         ["5.","fünften","13.","dreizehnten"],
         ["6.","sechsten","20.","zwanzigsten"],
         ["7.","siebten","21.","einundzwanzigsten"],
         ["8.","achten","30.","dreißigsten"]
       ]},
       note:"فيه تلات أرقام بيعملوا مشكلة، وكلهم بيقصروا شوية. التالت dritten، مش drei وبعدها ten. والسابع siebten، مش sieben وبعدها ten. والتامن achten، مش acht وبعدها ten. دي أشكال مختصرة، مفيش فيها قاعدة، احفظها زي ما هي. جرب تقول التلاتة ورا بعض من غير ما تبص."},
      {tag:"استخدام التاريخ",title:"Wann? Am ...",
       rules:[
         {de:"Ich habe am 15.11. Geburtstag.",ar:"عيد ميلادي يوم 15/11."},
         {de:"= Ich habe am fünfzehnten November Geburtstag.",ar:"= عيد ميلادي في 15 نوفمبر."},
         {de:"= Ich habe am fünfzehnten Elften Geburtstag.",ar:"= عيد ميلادي في اليوم 15 من الشهر 11."}
       ]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"3. — إزاي نقولها بالترتيبي؟",opts:["dreiten","dritten","dreisten","driten"],ans:1,explain:"3 استثناء → dritten (مش drei+ten)"},
      {type:"mc",cat:"اختيار من متعدد",q:"7. — إزاي نقولها بالترتيبي؟",opts:["siebenten","siebten","siebsten","sibten"],ans:1,explain:"7 استثناء → siebten (مش sieben+ten)"},
      {type:"mc",cat:"اختيار من متعدد",q:"8. — إزاي نقولها بالترتيبي؟",opts:["achtten","achten","achtsten","achtenten"],ans:1,explain:"8 استثناء → achten (مش acht+ten)"},
      {type:"mc",cat:"اختيار من متعدد",q:"من أنهي رقم بنستخدم -sten بدل -ten؟",opts:["من 10","من 15","من 20","من 25"],ans:2,explain:"من 20 فأكتر → -sten (zwanzigsten، dreißigsten...)"},
      {type:"fill",cat:"أكمل الجملة",q:"Ich habe am _____ November Geburtstag. (15)",opts:["fünfzehnte","fünfzehnten","fünfzehnsten","fünfzehnter"],ans:1,explain:"مع am + التاريخ → -en في الآخر: am fünfzehnten November"},
      {type:"trans",cat:"ترجمة",q:"عيد ميلادها يوم 21 يناير.",opts:["Sie hat am einundzwanzigsten Januar Geburtstag.","Sie hat am einundzwanzigten Januar Geburtstag.","Sie hat am einundzwanzig Januar Geburtstag.","Sie hat am zwanzigsten Januar Geburtstag."],ans:0,explain:"21 = einundzwanzig + sten → einundzwanzigsten"}
    ]
  },
  {
    id:1,
    title:"Präteritum: haben & sein — الماضي البسيط",
    sections:[
      {tag:"القاعدة",title:"استخدام الماضي البسيط للحكي عن حدث فات",
       content:"وانت بتتكلم عن الماضي، أغلب الأفعال بتاخد Perfekt. لكن فيه فعلين مش بيمشوا على الكلام ده، haben و sein. دول بنستخدم معاهم Präteritum، الماضي البسيط. Ich war gestern krank، و Ich hatte keine Zeit. هتسمعهم كتير، فاحفظ شكلهم من دلوقتي. جرب تحكي حاجة حصلت امبارح.",
       table:{headers:["الضمير","haben (كان عنده)","sein (كان)"],rows:[
         ["ich","hatte","war"],
         ["du","hattest","warst"],
         ["er/sie/es","hatte","war"],
         ["wir","hatten","waren"],
         ["ihr","hattet","wart"],
         ["sie/Sie","hatten","waren"]
       ]}},
      {tag:"أمثلة",title:"استخدامات شائعة",
       rules:[
         {de:"Wir hatten viel Spaß.",ar:"استمتعنا جداً."},
         {de:"Das Essen war lecker.",ar:"الأكل كان لذيذ."},
         {de:"Ich hatte keine Zeit.",ar:"ما كانش عندي وقت."},
         {de:"Wo warst du gestern?",ar:"كنت فين إمبارح؟"},
         {de:"Der Kellner war sehr nett.",ar:"الجرسون كان لطيف جداً."}
       ]}
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Ich _____ gestern keine Zeit.",opts:["habe","hatte","war","bin"],ans:1,explain:"haben في الماضي مع ich → hatte"},
      {type:"fill",cat:"أكمل الجملة",q:"Wo _____ du denn?",opts:["bist","warst","hattest","hast"],ans:1,explain:"sein في الماضي مع du → warst"},
      {type:"fill",cat:"أكمل الجملة",q:"Das Essen _____ sehr gut.",opts:["hatte","war","ist","hat"],ans:1,explain:"sein في الماضي مع es → war"},
      {type:"fill",cat:"أكمل الجملة",q:"Wir _____ viel Spaß.",opts:["waren","hatten","sind","haben"],ans:1,explain:"haben في الماضي مع wir → hatten"},
      {type:"mc",cat:"اختيار من متعدد",q:"ما تصريف sein مع ihr في الماضي؟",opts:["wart","waren","war","warst"],ans:0,explain:"sein مع ihr → wart"},
      {type:"trans",cat:"ترجمة",q:"الجرسون كان لطيف جداً.",opts:["Der Kellner war sehr nett.","Der Kellner hatte sehr nett.","Der Kellner ist sehr nett.","Der Kellner hat sehr nett."],ans:0,explain:"وصف حالة في الماضي → war: Der Kellner war sehr nett."},
      {type:"mc",cat:"صح أم خطأ",q:"'Ich war Hunger.' هل الجملة صح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! Hunger بتاخد haben مش sein → Ich hatte Hunger."}
    ]
  },
  {
    id:2,
    title:"Personalpronomen im Akkusativ & für + Akkusativ",
    sections:[
      {tag:"القاعدة",title:"ضمائر المفعول به",
       table:{headers:["Nominativ","Akkusativ"],rows:[
         ["ich","mich"],
         ["du","dich"],
         ["er","ihn"],
         ["es","es"],
         ["sie","sie"],
         ["wir","uns"],
         ["ihr","euch"],
         ["sie/Sie","sie/Sie"]
       ]},
       note:"ضمائر المفعول به شكلها مختلف عن اللي انت متعود عليه. es و sie ما بيتغيروش خالص. لكن ich بتبقى mich، و du بتبقى dich، و er بتبقى ihn، و wir بتبقى uns، و ihr بتبقى euch. زي Ich sehe dich، يعني أنا شايفك. جرب انت تحول جملة من الفاعل للمفعول."},
      {tag:"für + Akkusativ",title:"حرف الجر für بياخد Akkusativ دايماً",
       rules:[
         {de:"Für wen ist das Wasser?",ar:"المياه دي لمين؟"},
         {de:"Das Wasser ist für mich.",ar:"المياه دي ليا."},
         {de:"Das Wasser ist für den Hund.",ar:"المياه دي للكلب."},
         {de:"Das Wasser ist für ihn.",ar:"المياه دي له."},
         {de:"Ich lade dich ein.",ar:"أنا بدعوك."},
         {de:"Holst du mich ab?",ar:"هتستلمني؟"}
       ]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Ich lade ___ ein. (أنت)",opts:["du","dich","dir","dein"],ans:1,explain:"du في Akkusativ → dich: Ich lade dich ein."},
      {type:"mc",cat:"اختيار من متعدد",q:"Holst du ___ ab? (أنا)",opts:["ich","mich","mir","mein"],ans:1,explain:"ich في Akkusativ → mich: Holst du mich ab?"},
      {type:"mc",cat:"اختيار من متعدد",q:"Für ___ ist der Salat? (مين)",opts:["wer","wen","wem","was"],ans:1,explain:"für بياخد Akkusativ → wen: Für wen ist der Salat?"},
      {type:"mc",cat:"اختيار من متعدد",q:"Das Wasser ist für ___ Hund. (الـ)",opts:["der","die","das","den"],ans:3,explain:"مذكر Akkusativ بعد für → den: für den Hund"},
      {type:"fill",cat:"أكمل الجملة",q:"Kommst du mit ___? (إحنا)",opts:["wir","uns","unser","euch"],ans:1,explain:"mit بياخد Dativ — wir في Dativ → uns (ونفس الشكل في Akkusativ)"},
      {type:"trans",cat:"ترجمة",q:"هي بتحبه.",opts:["Sie mag ihn.","Sie mag er.","Sie mag ihm.","Sie mag es."],ans:0,explain:"er في Akkusativ → ihn: Sie mag ihn."},
      {type:"mc",cat:"صح أم خطأ",q:"'Ich sehe er.' — هل صح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! er لازم يتغير لـ ihn في Akkusativ: Ich sehe ihn."}
    ]
  },
  {
    id:3,
    title:"Trennbare Verben — الأفعال المنفصلة",
    sections:[
      {tag:"القاعدة",title:"البادئة بتنفصل وتروح آخر الجملة",
       content:"فيه أفعال عندها بادئة Präfix بتنفصل وبتسيب الفعل لوحده. في الجملة العادية البادئة بتروح آخر الجملة خالص. aufstehen: Ich stehe um sieben Uhr auf، كلمة auf طارت للآخر. الفعل اتقسم حتتين، والجملة بقت بينهم. جرب تقول انت بتصحى الساعة كام.",
       rules:[
         {de:"einladen → Sie laden die Freunde ein.",ar:"يدعو → بتدعي الأصحاب."},
         {de:"abholen → Sie wollen Sofia abholen.",ar:"يستلم → عايزين يستلموا صوفيا."},
         {de:"mitmachen → Macht ihr mit?",ar:"يشارك → هتشاركوا؟"}
       ]},
      {tag:"أفعال شائعة",title:"أفعال منفصلة كتير الاستخدام",
       table:{headers:["الفعل","المعنى"],rows:[
         ["ab|holen","يستلم"],
         ["an|fangen","يبدأ"],
         ["an|rufen","يتصل"],
         ["ein|laden","يدعو"],
         ["ein|sammeln","يجمع"],
         ["mit|bringen","يجيب معاه"],
         ["mit|kommen","ييجي معاه"],
         ["mit|machen","يشارك"]
       ]}},
      {tag:"مع Modalverb",title:"لو فيه فعل شرطي، البادئة ما بتنفصلش",
       rules:[
         {de:"Sie wollen Sofia abholen.",ar:"عايزين يستلموا صوفيا. (abholen كله سوا)"},
         {de:"Ich muss dich anrufen.",ar:"لازم أكلمك. (anrufen كله سوا)"}
       ]}
    ],
    quiz:[
      {type:"order",cat:"رتّب الكلمات",q:"رتّب: Sie / die Freunde / laden / ein",opts:["Sie laden die Freunde ein.","Sie einladen die Freunde.","Sie laden ein die Freunde.","Die Freunde laden Sie ein."],ans:0,explain:"البادئة 'ein' بتروح آخر الجملة → Sie laden die Freunde ein."},
      {type:"fill",cat:"أكمل الجملة",q:"Ich rufe dich morgen ___.",opts:["an","ein","ab","mit"],ans:0,explain:"anrufen → البادئة an بتروح آخر الجملة: Ich rufe dich an."},
      {type:"mc",cat:"اختيار من متعدد",q:"'Sie wollen Sofia abholen.' — ليه abholen كله سوا هنا؟",opts:["غلط لازم تنفصل","لأن فيه Modalverb (wollen)","لأنها كلمة قصيرة","مفيش سبب"],ans:1,explain:"لو فيه Modalverb، الفعل المنفصل ييجي كامل آخر الجملة كـ Infinitiv"},
      {type:"mc",cat:"اختيار من متعدد",q:"ما معنى 'einsammeln'؟",opts:["يوزع","يجمع","يشتري","يبيع"],ans:1,explain:"einsammeln = يجمع"},
      {type:"trans",cat:"ترجمة",q:"هتيجي معايا؟",opts:["Kommst du mit?","Kommst mit du?","Mitkommst du?","Du kommst mit?"],ans:0,explain:"mitkommen → البادئة mit آخر السؤال: Kommst du mit?"},
      {type:"mc",cat:"صح أم خطأ",q:"'Ich mache mit.' — الفعل الأساسي هو machen؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! mitmachen = mit + machen، والفعل الأساسي machen"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ6 = [
  {type:"mc",section:"وقت الفراغ",q:"ما معنى 'wandern'؟",opts:["يجري","يمشي رحلة","يسبح","يتسلق"],a:"يمشي رحلة"},
  {type:"mc",section:"وقت الفراغ",q:"ما معنى 'das Picknick'؟",opts:["الرحلة","البيكنيك","المهرجان","الحفلة"],a:"البيكنيك"},
  {type:"mc",section:"الحفلات والأعياد",q:"ما معنى 'die Überraschung'؟",opts:["الهدية","المفاجأة","الاحتفال","الدعوة"],a:"المفاجأة"},
  {type:"mc",section:"الحفلات والأعياد",q:"ما معنى 'werden' في 'Sie wird 30 Jahre alt'؟",opts:["كانت","هتبقى / تصبح","كان عندها","هتيجي"],a:"هتبقى / تصبح"},
  {type:"mc",section:"في المطعم",q:"ما معنى 'die Rechnung'؟",opts:["القائمة","الفاتورة","الطلب","البقشيش"],a:"الفاتورة"},
  {type:"mc",section:"في المطعم",q:"'Zusammen oder getrennt?' — ما معناها؟",opts:["حار ولا بارد؟","مع بعض ولا لوحده؟","كتير ولا قليل؟","حلو ولا مالح؟"],a:"مع بعض ولا لوحده؟"},
  {type:"mc",section:"في المطعم",q:"ما الأداة الصحيحة لكلمة 'Löffel'؟",opts:["der","die","das","den"],a:"der"},
  {type:"mc",section:"في المطعم",q:"ما الأداة الصحيحة لكلمة 'Serviette'؟",opts:["der","die","das","den"],a:"die"},
  {type:"mc",section:"الأماكن والمحلات",q:"ما معنى 'die Selbstbedienung'؟",opts:["خدمة عملاء","خدمة ذاتية","توصيل","حجز مسبق"],a:"خدمة ذاتية"},
  {type:"mc",section:"الأماكن والمحلات",q:"ما معنى 'der Biergarten'؟",opts:["مصنع البيرة","حديقة البيرة","محل البيرة","متجر البيرة"],a:"حديقة البيرة"},
  {type:"mc",section:"الفعاليات",q:"ما معنى 'der Eintritt'؟",opts:["الخروج","رسم الدخول","الموعد","البرنامج"],a:"رسم الدخول"},
  {type:"mc",section:"الفعاليات",q:"ما معنى 'der Treffpunkt'؟",opts:["الميعاد","مكان اللقاء","التذكرة","النشاط"],a:"مكان اللقاء"},
  {type:"mc",section:"Ordinalzahlen",q:"3. بالترتيبي؟",opts:["dreiten","dritten","dreisten","driten"],a:"dritten"},
  {type:"mc",section:"Ordinalzahlen",q:"من أنهي رقم -sten بدل -ten؟",opts:["10","15","20","25"],a:"20"},
  {type:"mc",section:"Präteritum",q:"Ich ___ gestern keine Zeit.",opts:["habe","hatte","war","bin"],a:"hatte"},
  {type:"mc",section:"Präteritum",q:"Wo ___ du denn?",opts:["bist","warst","hattest","hast"],a:"warst"},
  {type:"mc",section:"Präteritum",q:"Wir ___ viel Spaß.",opts:["waren","hatten","sind","haben"],a:"hatten"},
  {type:"mc",section:"Akkusativ pronouns",q:"Ich lade ___ ein. (أنت)",opts:["du","dich","dir","dein"],a:"dich"},
  {type:"mc",section:"Akkusativ pronouns",q:"Für ___ ist der Salat?",opts:["wer","wen","wem","was"],a:"wen"},
  {type:"mc",section:"Akkusativ pronouns",q:"Das Wasser ist für ___ Hund.",opts:["der","die","das","den"],a:"den"},
  {type:"mc",section:"الأفعال المنفصلة",q:"ما معنى 'einsammeln'؟",opts:["يوزع","يجمع","يشتري","يبيع"],a:"يجمع"},
  {type:"mc",section:"الأفعال المنفصلة",q:"'Sie wollen Sofia abholen.' — ليه abholen كله سوا؟",opts:["غلط","لأن فيه Modalverb","كلمة قصيرة","مفيش سبب"],a:"لأن فيه Modalverb"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'Klingt gut.'؟",opts:["يبان تعبان","يبان كويس","صوت عالي","صوت واطي"],a:"يبان كويس"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'Alles klar?'؟",opts:["كله واضح؟ / تمام؟","كله غلط؟","فين الكل؟","مين ده؟"],a:"كله واضح؟ / تمام؟"},
];
