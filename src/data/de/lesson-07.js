// Lesson 7 — Arbeit, Beruf, Bank, Medien, Small Talk
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W7 = [
  // ── Arbeit und Beruf ──
  {de:"der Arbeitsalltag", ar:"يوم العمل / الروتين اليومي في الشغل", cat:"arbeit", art:"der",              ex:"Mein Arbeitsalltag beginnt um 9 Uhr.",  exar:"يومي في الشغل بيبدأ الساعة 9."},
  {de:"der Bäcker",       ar:"الخباز / صاحب المخبز",     cat:"arbeit",    art:"der", pl:"die Bäcker",       ex:"Der Bäcker macht frisches Brot.",     exar:"الخباز بيعمل خبز طازة."},
  {de:"die Zahnärztin",   ar:"دكتورة الأسنان",           cat:"arbeit",    art:"die", pl:"die Zahnärztinnen",ex:"Die Zahnärztin ist sehr nett.",       exar:"دكتورة الأسنان لطيفة جداً."},
  {de:"der Hausmeister",  ar:"عامل الصيانة / البواب",    cat:"arbeit",    art:"der", pl:"die Hausmeister",  ex:"Der Hausmeister repariert alles.",     exar:"عامل الصيانة بيصلح كل حاجة."},
  {de:"der Mitarbeiter",  ar:"الزميل / الموظف",          cat:"arbeit",    art:"der", pl:"die Mitarbeiter",  ex:"Der Mitarbeiter ist neu hier.",        exar:"الموظف ده جديد هنا."},
  {de:"die Mitarbeiterin",ar:"الزميلة / الموظفة",        cat:"arbeit",    art:"die", pl:"die Mitarbeiterinnen", ex:"Die Mitarbeiterin arbeitet im Büro.", exar:"الموظفة بتشتغل في المكتب."},
  {de:"das Praktikum",    ar:"التدريب / الإنترنشيب",     cat:"arbeit",    art:"das", pl:"die Praktika",     ex:"Ich mache ein Praktikum in Köln.",     exar:"أنا بعمل تدريب في كولن."},
  {de:"der Bericht",      ar:"التقرير",                  cat:"arbeit",    art:"der", pl:"die Berichte",     ex:"Ich schreibe einen Bericht.",          exar:"أنا بكتب تقرير."},
  {de:"die Präsentation", ar:"العرض التقديمي",           cat:"arbeit",    art:"die", pl:"die Präsentationen", ex:"Die Präsentation war gut.",          exar:"العرض التقديمي كان كويس."},
  {de:"erklären",         ar:"يشرح",                     cat:"arbeit",                                     ex:"Können Sie das erklären?",             exar:"ممكن تشرحلي ده؟"},
  {de:"der Fehler",       ar:"الغلط / الخطأ",            cat:"arbeit",    art:"der", pl:"die Fehler",       ex:"Das ist ein Fehler.",                  exar:"ده غلط."},
  {de:"korrigieren",      ar:"يصحح",                     cat:"arbeit",                                     ex:"Kannst du das korrigieren?",           exar:"تقدر تصحح ده؟"},
  {de:"interessieren",    ar:"يهم / يثير اهتمام",         cat:"arbeit",                                     ex:"Das interessiert mich.",               exar:"ده بيهمني."},
  {de:"diskutieren",      ar:"يناقش",                    cat:"arbeit",                                     ex:"Wir diskutieren über die Idee.",       exar:"إحنا بنناقش الفكرة."},
  {de:"die Pause",        ar:"الاستراحة",                 cat:"arbeit",    art:"die", pl:"die Pausen",       ex:"Ich mache eine Pause.",                exar:"أنا هاخد استراحة."},
  {de:"der Urlaub",       ar:"الإجازة",                  cat:"arbeit",    art:"der", pl:"die Urlaube",      ex:"Ich habe drei Wochen Urlaub.",         exar:"عندي 3 أسابيع إجازة."},

  // ── in der Bank ──
  {de:"die Bank",         ar:"البنك",                    cat:"bank",      art:"die", pl:"die Banken",       ex:"Ich gehe zur Bank.",                   exar:"أنا رايح البنك."},
  {de:"der Automat",      ar:"الماكينة (صراف آلي)",       cat:"bank",      art:"der", pl:"die Automaten",    ex:"Ich hole Geld am Automaten.",            exar:"باخد فلوس من الماكينة."},
  {de:"holen",            ar:"يجيب / يحضر",               cat:"bank",                                       ex:"Ich muss noch Geld holen.",            exar:"لازم أجيب فلوس."},
  {de:"das Konto",        ar:"الحساب البنكي",             cat:"bank",      art:"das", pl:"die Konten",       ex:"Ich habe ein Konto bei der Bank.",     exar:"عندي حساب في البنك."},
  {de:"überweisen",       ar:"يحوّل فلوس",                cat:"bank",                                        ex:"Ich überweise das Geld.",              exar:"بحوّل الفلوس."},
  {de:"die Kontonummer",  ar:"رقم الحساب",                cat:"bank",      art:"die", pl:"die Kontonummern", ex:"Wie ist Ihre Kontonummer?",            exar:"إيه رقم حسابك؟"},
  {de:"die Kreditkarte",  ar:"الفيزا / كارت الائتمان",    cat:"bank",      art:"die", pl:"die Kreditkarten", ex:"Ich zahle mit Kreditkarte.",           exar:"بدفع بالفيزا."},
  {de:"bar",              ar:"كاش / نقدي",                cat:"bank",                                        ex:"Zahlen Sie bar oder mit Karte?",       exar:"هتدفع كاش ولا بالكارت؟"},

  // ── Briefe schreiben ──
  {de:"der Brief",        ar:"الخطاب / الرسالة",          cat:"briefe",    art:"der", pl:"die Briefe",       ex:"Ich schreibe einen Brief.",            exar:"أنا بكتب خطاب."},
  {de:"die Post",         ar:"البريد / مكتب البريد",      cat:"briefe",    art:"die",                         ex:"Ich gehe zur Post.",                   exar:"أنا رايح البريد."},
  {de:"der Absender",     ar:"المرسل",                    cat:"briefe",    art:"der", pl:"die Absender",     ex:"Wer ist der Absender?",                exar:"مين المرسل؟"},
  {de:"der Empfänger",    ar:"المستلم",                   cat:"briefe",    art:"der", pl:"die Empfänger",    ex:"Der Empfänger bekommt den Brief.",     exar:"المستلم بياخد الخطاب."},
  {de:"an",               ar:"إلى (شخص)",                 cat:"briefe",                                      ex:"Ich schreibe einen Brief an Frau Müller.", exar:"بكتب خطاب لمدام مولر."},
  {de:"Sehr geehrte Damen und Herren,", ar:"السادة المحترمين،", cat:"briefe",                                ex:"Sehr geehrte Damen und Herren,",       exar:"السادة المحترمين،"},
  {de:"Mit freundlichen Grüßen", ar:"مع تحياتي الخالصة",  cat:"briefe",                                      ex:"Mit freundlichen Grüßen – Anna Weber",  exar:"مع خالص التحيات – آنا ويبر"},
  {de:"die Unterschrift", ar:"التوقيع",                   cat:"briefe",    art:"die", pl:"die Unterschriften",ex:"Die Unterschrift fehlt.",              exar:"التوقيع ناقص."},

  // ── Medien ──
  {de:"die Medien",       ar:"وسائل الإعلام",             cat:"medien",    art:"die",                         ex:"Die Medien berichten viel.",           exar:"وسائل الإعلام بتغطي كتير."},
  {de:"hochfahren",       ar:"يشغّل (كمبيوتر)",           cat:"medien",                                      ex:"Ich fahre den Computer hoch.",         exar:"بشغل الكمبيوتر."},
  {de:"anmachen",         ar:"يشغّل (جهاز)",              cat:"medien",                                      ex:"Ich mache den Drucker an.",            exar:"بشغل البرنتر."},
  {de:"ausmachen",        ar:"يقفل (جهاز)",               cat:"medien",                                      ex:"Ich mache den Computer aus.",          exar:"بقفل الكمبيوتر."},
  {de:"die Datei",        ar:"الملف",                    cat:"medien",    art:"die", pl:"die Dateien",       ex:"Ich speichere die Datei.",             exar:"بحفظ الملف."},
  {de:"öffnen",           ar:"يفتح",                      cat:"medien",                                      ex:"Ich öffne die Datei.",                 exar:"بفتح الملف."},
  {de:"speichern",        ar:"يحفظ",                      cat:"medien",                                      ex:"Speichern Sie den Text.",              exar:"احفظ النص."},
  {de:"drucken",          ar:"يطبع",                      cat:"medien",                                      ex:"Ich drucke den Text.",                 exar:"بطبع النص."},
  {de:"der Drucker",      ar:"البرنتر",                   cat:"medien",    art:"der", pl:"die Drucker",       ex:"Der Drucker funktioniert nicht.",      exar:"البرنتر مش شغال."},
  {de:"das Passwort",     ar:"الباسورد",                  cat:"medien",    art:"das", pl:"die Passwörter",    ex:"Ich vergesse oft mein Passwort.",      exar:"بنسى الباسورد بتاعي كتير."},
  {de:"eingeben",         ar:"يدخل / يكتب (بيانات)",      cat:"medien",                                      ex:"Geben Sie das Passwort ein.",          exar:"دخّل الباسورد."},
  {de:"der Blog",         ar:"المدونة",                   cat:"medien",    art:"der", pl:"die Blogs",         ex:"Ich lese einen Blog.",                 exar:"بقرأ مدونة."},
  {de:"der Akku",         ar:"البطارية",                  cat:"medien",    art:"der", pl:"die Akkus",         ex:"Mein Akku ist gleich leer.",           exar:"بطاريتي هتخلص."},
  {de:"leer",             ar:"فاضي",                      cat:"medien",                                      ex:"Der Akku ist leer.",                   exar:"البطارية فاضية."},
  {de:"das WLAN",         ar:"الواي فاي",                 cat:"medien",    art:"das",                         ex:"Das WLAN ist langsam.",                exar:"الواي فاي بطيء."},
  {de:"das Netz",         ar:"الشبكة / النت",             cat:"medien",    art:"das", pl:"die Netze",         ex:"Ich habe kein Netz.",                  exar:"معنديش شبكة."},
  {de:"offline",          ar:"أوفلاين / مش متصل",         cat:"medien",                                      ex:"Ich bin seit Tagen offline.",          exar:"أنا أوفلاين من كذا يوم."},

  // ── im Club / Small Talk ──
  {de:"das Mitglied",     ar:"العضو",                     cat:"club",      art:"das", pl:"die Mitglieder",   ex:"Ich bin Mitglied im Club.",             exar:"أنا عضو في النادي."},
  {de:"kennenlernen",     ar:"يتعرف على",                 cat:"club",                                       ex:"Ich möchte dich kennenlernen.",        exar:"عايز أتعرف عليك."},
  {de:"der Kontakt",      ar:"التواصل / الصلة",           cat:"club",      art:"der", pl:"die Kontakte",     ex:"Wir haben Kontakt.",                    exar:"إحنا على تواصل."},
  {de:"das Lied",         ar:"الأغنية",                   cat:"club",      art:"das", pl:"die Lieder",       ex:"Wir singen ein Lied.",                 exar:"بنغني أغنية."},
  {de:"die Musikgruppe",  ar:"الفرقة الموسيقية",          cat:"club",      art:"die", pl:"die Musikgruppen", ex:"Die Musikgruppe spielt heute.",        exar:"الفرقة بتعزف النهارده."},
  {de:"die Spezialität",  ar:"الطبق المميز / التخصص",     cat:"club",      art:"die", pl:"die Spezialitäten",ex:"Das ist unsere Spezialität.",          exar:"ده طبقنا المميز."},
  {de:"der Small Talk",   ar:"الحديث العابر / الدردشة",   cat:"club",      art:"der",                         ex:"Wir machen Small Talk.",               exar:"بنتكلم كلام عادي."},
  {de:"reden",            ar:"يتكلم",                     cat:"club",                                       ex:"Wir reden über das Wetter.",           exar:"بنتكلم عن الجو."},
  {de:"das Leben",        ar:"الحياة",                    cat:"club",      art:"das", pl:"die Leben",        ex:"Das Leben in Köln ist schön.",         exar:"الحياة في كولن جميلة."},
  {de:"aktuell",          ar:"حالي / جاري",               cat:"club",                                       ex:"Das ist ein aktuelles Thema.",         exar:"ده موضوع حالي."},
  {de:"neutral",          ar:"محايد",                     cat:"club",                                       ex:"Das Thema ist neutral.",               exar:"الموضوع محايد."},
  {de:"der Aufzug",       ar:"الأسانسير",                 cat:"club",      art:"der", pl:"die Aufzüge",      ex:"Wir treffen uns im Aufzug.",           exar:"بنقابل بعض في الأسانسير."},
  {de:"die Politik",      ar:"السياسة",                   cat:"club",      art:"die",                         ex:"Ich rede nicht über Politik.",         exar:"مش بتكلم في السياسة."},
  {de:"die Serie",        ar:"المسلسل",                   cat:"club",      art:"die", pl:"die Serien",       ex:"Ich sehe gern Serien.",                 exar:"بحب أتفرج مسلسلات."},
  {de:"die Religion",     ar:"الدين",                     cat:"club",      art:"die", pl:"die Religionen",   ex:"Wir sprechen nicht über Religion.",    exar:"مش بنتكلم في الدين."},
  {de:"die meisten",      ar:"معظم / أغلب",               cat:"club",                                       ex:"Das mögen die meisten Leute nicht.",   exar:"معظم الناس مش بتحب ده."},
  {de:"langweilig",       ar:"ممل",                       cat:"club",                                       ex:"Das Thema ist langweilig.",            exar:"الموضوع ممل."},
  {de:"das Sprachinstitut", ar:"معهد اللغة",              cat:"club",      art:"das", pl:"die Sprachinstitute", ex:"Ich lerne im Sprachinstitut.",      exar:"بتعلم في معهد اللغة."},
  {de:"bedeuten",         ar:"يعني",                      cat:"club",                                       ex:"Was bedeutet das?",                    exar:"ده يعني إيه؟"},
  {de:"dauern",           ar:"يستغرق / يدوم",             cat:"club",                                       ex:"Wie lange dauert das?",                exar:"ده هياخد قد إيه؟"},
  {de:"bleiben",          ar:"يفضل / يبقى",               cat:"club",                                       ex:"Ich möchte hier bleiben.",             exar:"عايز أفضل هنا."},
  {de:"denken",           ar:"يفكر",                      cat:"club",                                       ex:"Was denkst du?",                       exar:"بتفكر في إيه؟ / رأيك إيه؟"},
  {de:"mitnehmen",        ar:"ياخد معاه",                 cat:"club",                                       ex:"Sie nimmt mich zu Kunden mit.",        exar:"بتاخدني معاها للعملاء."},
  {de:"verwenden",        ar:"يستخدم",                    cat:"club",                                       ex:"Ich verwende einen Computer.",         exar:"بستخدم كمبيوتر."},
  {de:"anders",           ar:"مختلف",                     cat:"club",                                       ex:"Das Leben hier ist anders.",           exar:"الحياة هنا مختلفة."},
  {de:"beliebt",          ar:"محبوب / مشهور",             cat:"club",                                       ex:"Das Thema ist sehr beliebt.",          exar:"الموضوع ده محبوب جداً."},
  {de:"leicht",           ar:"سهل",                       cat:"club",                                       ex:"Das ist leicht.",                      exar:"ده سهل."},
  {de:"schwer",           ar:"صعب",                       cat:"club",                                       ex:"Deutsch ist nicht schwer.",            exar:"الألماني مش صعب."},

  // ── Wendungen 7 ──
  {de:"doch",             ar:"بلى (نفي النفي)",           cat:"wendungen7",                                  ex:"Hast du keinen Termin? – Doch!",       exar:"ملكش ميعاد؟ — بلى عندي!"},
  {de:"der/die Erwachsene", ar:"الشخص البالغ",            cat:"wendungen7",art:"der", pl:"die Erwachsenen",  ex:"Für Erwachsene und Kinder.",            exar:"للبالغين والأطفال."},
  {de:"nach Hause",       ar:"للبيت",                     cat:"wendungen7",                                  ex:"Ich gehe nach Hause.",                  exar:"أنا رايح البيت."},
  {de:"der Nachbar",      ar:"الجار",                     cat:"wendungen7",art:"der", pl:"die Nachbarn",     ex:"Mein Nachbar ist nett.",                exar:"جاري لطيف."},
  {de:"die Nachbarin",    ar:"الجارة",                    cat:"wendungen7",art:"die", pl:"die Nachbarinnen", ex:"Meine Nachbarin hilft mir.",            exar:"جارتي بتساعدني."},
  {de:"das Paket",        ar:"الطرد",                     cat:"wendungen7",art:"das", pl:"die Pakete",       ex:"Ich bekomme ein Paket.",                exar:"هاستلم طرد."},
  {de:"annehmen",         ar:"يستلم",                     cat:"wendungen7",                                  ex:"Können Sie das Paket annehmen?",       exar:"ممكن تستلم الطرد؟"},
  {de:"heiß",             ar:"حار",                       cat:"wendungen7",                                  ex:"Heute ist es wieder heiß.",             exar:"النهارده الجو حار تاني."},
  {de:"gar",              ar:"خالص / أبداً",              cat:"wendungen7",                                  ex:"Das ist gar nicht schwer.",             exar:"ده مش صعب خالص."},
  {de:"schrecklich",      ar:"فظيع",                      cat:"wendungen7",                                  ex:"Das ist schrecklich!",                  exar:"ده فظيع!"},
  {de:"oder",             ar:"صح؟ (بنهاية الجملة)",        cat:"wendungen7",                                  ex:"Das ist schrecklich, oder?",            exar:"ده فظيع، صح؟"},
  {de:"Alles klar.",      ar:"تمام / واضح.",              cat:"wendungen7",                                  ex:"Alles klar, danke.",                    exar:"تمام، شكراً."},
  {de:"So ein Zufall!",   ar:"يا للصدفة!",                cat:"wendungen7",                                  ex:"So ein Zufall, dich zu treffen!",       exar:"يا للصدفة إني أقابلك!"},
  {de:"Bis dann!",        ar:"لحد ما نشوف بعض!",          cat:"wendungen7",                                  ex:"Bis dann! Tschüss!",                    exar:"لحد ما نشوف بعض! باي!"},
  {de:"eigentlich",       ar:"في الحقيقة / أصلاً",         cat:"wendungen7",                                  ex:"Ich bin eigentlich müde.",              exar:"أنا في الحقيقة تعبان."},
  {de:"endlich",          ar:"أخيراً",                     cat:"wendungen7",                                  ex:"Endlich Freitag!",                      exar:"أخيراً الجمعة!"},
  {de:"gestern",          ar:"إمبارح",                     cat:"wendungen7",                                  ex:"Gestern war ich zu Hause.",             exar:"إمبارح كنت في البيت."},
  {de:"später",           ar:"بعدين",                     cat:"wendungen7",                                  ex:"Ich rufe dich später an.",              exar:"هكلمك بعدين."},
  {de:"wohin",            ar:"رايح فين",                  cat:"wendungen7",                                  ex:"Wohin gehst du?",                       exar:"رايح فين؟"},
  {de:"zu",               ar:"إلى (شخص)",                 cat:"wendungen7",                                  ex:"Meine Chefin nimmt mich zu Kunden mit.", exar:"شيفتي بتاخدني للعملاء."},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"langsam", ar:"بطيء", cat:"fragen7", ex:"Das WLAN ist langsam.", exar:"الواي فاي بطيء."},
  {de:"der Chef / die Chefin", ar:"المدير / المديرة", cat:"fragen7", ex:"Sie spricht mit der Chefin.", exar:"هي بتكلم المديرة."},
  {de:"zur (= zu der)", ar:"لـ / عند (مؤنث)", cat:"fragen7", ex:"Ich gehe zur Bank.", exar:"أنا رايح البنك."},
  {de:"viele", ar:"كتير (للعدد)", cat:"fragen7", ex:"Sie hat viele Kunden.", exar:"عندها عملاء كتير."},
  {de:"der Kunde / die Kunden", ar:"العميل / العملاء", cat:"fragen7", ex:"Die Firma hat viele Kunden.", exar:"الشركة عندها عملاء كتير."},
];

// Vocabulary categories
const CATS7 = [
  { key:"arbeit",     name:"العمل والوظيفة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"bank",       name:"في البنك",                icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="18" height="10" rx="1"/><path d="M12 3 3 8h18z"/><line x1="12" y1="10" x2="12" y2="16"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"briefe",     name:"كتابة الرسائل",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"medien",     name:"الكمبيوتر والإعلام",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"club",       name:"النادي والحديث العام",     icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"wendungen7", name:"تعبيرات مهمة",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"fragen7", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#14b8a6", bg:"#ccfbf1" },
];

// Reading dialogues
var _RD_L7=[
  {scene:"A",title:"Mein Praktikum in Köln 📝",lines:[
    {spk:"Text",de:"Endlich bin ich in Köln und mache hier ein Praktikum!",ar:"أخيراً أنا في كولن وبعمل هنا تدريب!",
     tokens:[{t:"Endlich",ar:"أخيراً"},{t:"bin ich",ar:"أنا"},{t:"in Köln",ar:"في كولن"},{t:"und mache hier",ar:"وبعمل هنا"},{t:"ein Praktikum!",ar:"تدريب!"}]},
    {spk:"Text",de:"Das Leben ist ganz anders als in Sevilla – das Wetter auch!",ar:"الحياة مختلفة تماماً عن إشبيلية — والجو كمان!",
     tokens:[{t:"Das Leben ist",ar:"الحياة"},{t:"ganz anders",ar:"مختلفة تماماً"},{t:"als in Sevilla –",ar:"عن إشبيلية —"},{t:"das Wetter auch!",ar:"والجو كمان!"}]},
    {spk:"Text",de:"Die Firma ist klein, aber es ist immer viel los.",ar:"الشركة صغيرة، بس دايماً فيه حركة كتير.",
     tokens:[{t:"Die Firma ist klein,",ar:"الشركة صغيرة،"},{t:"aber es ist",ar:"بس فيه"},{t:"immer viel los.",ar:"دايماً حركة كتير"}]},
    {spk:"Text",de:"Ich muss schon um halb acht da sein – das ist nicht leicht für mich!",ar:"لازم أكون هناك الساعة 7:30 — ده مش سهل عليا!",
     tokens:[{t:"Ich muss schon",ar:"لازم"},{t:"um halb acht",ar:"الساعة 7:30"},{t:"da sein –",ar:"أكون هناك —"},{t:"das ist nicht leicht",ar:"ده مش سهل"},{t:"für mich!",ar:"عليا!"}]},
    {spk:"Text",de:"Um zehn trinken meine Kollegen und ich zusammen Kaffee oder machen alle eine kleine Pause.",ar:"الساعة 10 أنا وزمايلي بنشرب قهوة مع بعض أو ناخد استراحة صغيرة.",
     tokens:[{t:"Um zehn",ar:"الساعة عشرة"},{t:"trinken meine Kollegen",ar:"زمايلي بيشربوا"},{t:"und ich zusammen",ar:"وأنا مع بعض"},{t:"Kaffee",ar:"قهوة"},{t:"oder machen alle",ar:"أو كلنا ناخد"},{t:"eine kleine Pause.",ar:"استراحة صغيرة"}]},
    {spk:"Text",de:"Das ist auch schön! Am Vormittag haben wir oft Besprechungen.",ar:"وده حلو كمان! الصبح عندنا اجتماعات كتير.",
     tokens:[{t:"Das ist auch",ar:"وده كمان"},{t:"schön!",ar:"حلو!"},{t:"Am Vormittag",ar:"الصبح"},{t:"haben wir oft",ar:"عندنا كتير"},{t:"Besprechungen.",ar:"اجتماعات"}]},
    {spk:"Text",de:"Die Besprechungen sind interessant und meistens auch lustig.",ar:"الاجتماعات مثيرة للاهتمام وفي الأغلب مضحكة كمان.",
     tokens:[{t:"Die Besprechungen",ar:"الاجتماعات"},{t:"sind interessant",ar:"مثيرة للاهتمام"},{t:"und meistens auch",ar:"وفي الأغلب كمان"},{t:"lustig.",ar:"مضحكة"}]},
    {spk:"Text",de:"Meine Chefin und meine Kollegen sind sehr nett und erklären viel, aber manchmal haben sie keine Zeit für meine Fragen.",ar:"شيفتي وزمايلي لطاف جداً وبيشرحوا كتير، بس أحياناً مالهمش وقت لأسئلتي.",
     tokens:[{t:"Meine Chefin",ar:"شيفتي"},{t:"und meine Kollegen",ar:"وزمايلي"},{t:"sind sehr nett",ar:"لطاف جداً"},{t:"und erklären viel,",ar:"وبيشرحوا كتير،"},{t:"aber manchmal",ar:"بس أحياناً"},{t:"haben sie keine Zeit",ar:"مالهمش وقت"},{t:"für meine Fragen.",ar:"لأسئلتي"}]},
    {spk:"Text",de:"Ich kann schon viel allein machen, aber leider noch nicht alles und ich mache auch Fehler.",ar:"أقدر أعمل حاجات كتير لوحدي، بس للأسف لسه مش كل حاجة وبعمل أخطاء برضو.",
     tokens:[{t:"Ich kann schon",ar:"أقدر خلاص"},{t:"viel allein machen,",ar:"أعمل كتير لوحدي،"},{t:"aber leider",ar:"بس للأسف"},{t:"noch nicht alles",ar:"لسه مش كل حاجة"},{t:"und ich mache auch",ar:"وبعمل برضو"},{t:"Fehler.",ar:"أخطاء"}]},
    {spk:"Text",de:"Ich telefoniere mit Kunden und arbeite viel am Computer.",ar:"بكلم عملاء وبشتغل كتير على الكمبيوتر.",
     tokens:[{t:"Ich telefoniere",ar:"بكلم"},{t:"mit Kunden",ar:"عملاء"},{t:"und arbeite viel",ar:"وبشتغل كتير"},{t:"am Computer.",ar:"على الكمبيوتر"}]},
    {spk:"Text",de:"Die Computerarbeit finde ich nicht so toll, aber ich telefoniere gern.",ar:"شغل الكمبيوتر مش عاجبني قوي، بس بحب أكلم.",
     tokens:[{t:"Die Computerarbeit",ar:"شغل الكمبيوتر"},{t:"finde ich",ar:"باعتبره"},{t:"nicht so toll,",ar:"مش رهيب قوي،"},{t:"aber ich telefoniere",ar:"بس بكلم"},{t:"gern.",ar:"بحب"}]},
    {spk:"Text",de:"Meine Chefin nimmt mich auch zu Kunden mit. Das finde ich super und da lerne ich viel.",ar:"شيفتي بتاخدني للعملاء كمان. ده حلو جداً بالنسبالي وباتعلم كتير من ده.",
     tokens:[{t:"Meine Chefin",ar:"شيفتي"},{t:"nimmt mich auch",ar:"بتاخدني كمان"},{t:"zu Kunden mit.",ar:"للعملاء"},{t:"Das finde ich",ar:"ده باعتبره"},{t:"super und da",ar:"رهيب وهناك"},{t:"lerne ich viel.",ar:"باتعلم كتير"}]},
    {spk:"Text",de:"Am Wochenende gehe ich zum Club Español. Dort sprechen wir Deutsch und Spanisch.",ar:"في الويك إند بروح نادي إسبانيول. هناك بنتكلم ألماني وإسباني.",
     tokens:[{t:"Am Wochenende",ar:"في الويك إند"},{t:"gehe ich",ar:"بروح"},{t:"zum Club Español.",ar:"نادي إسبانيول"},{t:"Dort sprechen wir",ar:"هناك بنتكلم"},{t:"Deutsch und Spanisch.",ar:"ألماني وإسباني"}]},
    {spk:"Text",de:"Die Leute sind supernett. Wir sehen zusammen Filme, singen Lieder oder kochen zusammen.",ar:"الناس لطاف جداً. بنتفرج مع بعض على أفلام وبنغني أغاني أو بنطبخ مع بعض.",
     tokens:[{t:"Die Leute",ar:"الناس"},{t:"sind supernett.",ar:"لطاف جداً"},{t:"Wir sehen zusammen",ar:"بنتفرج مع بعض"},{t:"Filme,",ar:"أفلام،"},{t:"singen Lieder",ar:"بنغني أغاني"},{t:"oder kochen zusammen.",ar:"أو بنطبخ مع بعض"}]},
    {spk:"Text",de:"Ich möchte noch ganz lang hier in Köln bleiben!",ar:"عايز أفضل هنا في كولن لمدة طويلة!",
     tokens:[{t:"Ich möchte",ar:"عايز"},{t:"noch ganz lang",ar:"لمدة طويلة"},{t:"hier in Köln",ar:"هنا في كولن"},{t:"bleiben!",ar:"أفضل!"}]}
  ]},
  {scene:"B",title:"Ein ganz normaler Arbeitstag 👥",lines:[
    {spk:"Felix",de:"Mein Arbeitstag beginnt um 9 Uhr. Ich fahre immer mit dem Fahrrad zur Arbeit.",ar:"يومي في الشغل بيبدأ الساعة 9. بروح الشغل بالدراجة دايماً.",
     tokens:[{t:"Mein Arbeitstag",ar:"يومي في الشغل"},{t:"beginnt um 9 Uhr.",ar:"بيبدأ الساعة 9"},{t:"Ich fahre immer",ar:"بروح دايماً"},{t:"mit dem Fahrrad",ar:"بالدراجة"},{t:"zur Arbeit.",ar:"للشغل"}]},
    {spk:"Felix",de:"Mit dem Bus brauche ich mehr Zeit. Ich arbeite in einem Geschäft.",ar:"بالأتوبيس باخد وقت أكتر. بشتغل في محل.",
     tokens:[{t:"Mit dem Bus",ar:"بالأتوبيس"},{t:"brauche ich",ar:"باخد"},{t:"mehr Zeit.",ar:"وقت أكتر"},{t:"Ich arbeite",ar:"بشتغل"},{t:"in einem Geschäft.",ar:"في محل"}]},
    {spk:"Felix",de:"Ich berate die Kunden und manchmal sitze ich auch an der Kasse.",ar:"بنصح العملاء وأحياناً بقعد على الكاشير.",
     tokens:[{t:"Ich berate",ar:"بنصح"},{t:"die Kunden",ar:"العملاء"},{t:"und manchmal",ar:"وأحياناً"},{t:"sitze ich auch",ar:"بقعد كمان"},{t:"an der Kasse.",ar:"على الكاشير"}]},
    {spk:"Felix",de:"Meine Arbeit macht Spaß und ich habe nette Kollegen.",ar:"شغلي بيمتعني وعندي زملاء لطاف.",
     tokens:[{t:"Meine Arbeit",ar:"شغلي"},{t:"macht Spaß",ar:"بيمتعني"},{t:"und ich habe",ar:"وعندي"},{t:"nette Kollegen.",ar:"زملاء لطاف"}]},
    {spk:"Nadim",de:"Ich arbeite bei der Post im Paketdienst. Ich beginne um 6 Uhr morgens.",ar:"بشتغل في البريد في قسم الطرود. بابدأ الساعة 6 الصبح.",
     tokens:[{t:"Ich arbeite",ar:"بشتغل"},{t:"bei der Post",ar:"في البريد"},{t:"im Paketdienst.",ar:"في قسم الطرود"},{t:"Ich beginne",ar:"بابدأ"},{t:"um 6 Uhr morgens.",ar:"الساعة 6 الصبح"}]},
    {spk:"Nadim",de:"Ich fahre mit dem Auto durch die Stadt und bringe den Leuten ihre Pakete, pro Tag ca. 140 Pakete.",ar:"بسوق العربية في المدينة وباجيب للناس طرودهم، تقريباً 140 طرد في اليوم.",
     tokens:[{t:"Ich fahre",ar:"بسوق"},{t:"mit dem Auto",ar:"العربية"},{t:"durch die Stadt",ar:"في المدينة"},{t:"und bringe",ar:"وباجيب"},{t:"den Leuten",ar:"للناس"},{t:"ihre Pakete,",ar:"طرودهم،"},{t:"pro Tag",ar:"في اليوم"},{t:"ca. 140 Pakete.",ar:"تقريباً 140 طرد"}]},
    {spk:"Nadim",de:"Am Abend bin ich immer sehr müde. Aber ich mag meine Arbeit.",ar:"بالليل بكون تعبان جداً دايماً. بس بحب شغلي.",
     tokens:[{t:"Am Abend",ar:"بالليل"},{t:"bin ich immer",ar:"بكون دايماً"},{t:"sehr müde.",ar:"تعبان جداً"},{t:"Aber ich mag",ar:"بس بحب"},{t:"meine Arbeit.",ar:"شغلي"}]},
    {spk:"Nadim",de:"Ich fahre gern Auto und treffe viele Leute.",ar:"بحب أسوق العربية وباقابل ناس كتير.",
     tokens:[{t:"Ich fahre gern",ar:"بحب أسوق"},{t:"Auto",ar:"العربية"},{t:"und treffe",ar:"وباقابل"},{t:"viele Leute.",ar:"ناس كتير"}]},
    {spk:"Dalia",de:"Ich bin um 8 Uhr im Büro und gehe um 18 Uhr nach Hause.",ar:"بكون في المكتب الساعة 8 وباروح البيت الساعة 6 بالليل.",
     tokens:[{t:"Ich bin",ar:"بكون"},{t:"um 8 Uhr",ar:"الساعة 8"},{t:"im Büro",ar:"في المكتب"},{t:"und gehe",ar:"وباروح"},{t:"um 18 Uhr",ar:"الساعة 6 بالليل"},{t:"nach Hause.",ar:"البيت"}]},
    {spk:"Dalia",de:"Mittags mache ich eine Stunde Pause.",ar:"الضهر باخد ساعة استراحة.",
     tokens:[{t:"Mittags",ar:"الضهر"},{t:"mache ich",ar:"باخد"},{t:"eine Stunde",ar:"ساعة"},{t:"Pause.",ar:"استراحة"}]},
    {spk:"Dalia",de:"Ich arbeite viel am Computer und schreibe Berichte und andere Texte.",ar:"بشتغل كتير على الكمبيوتر وباكتب تقارير ونصوص تانية.",
     tokens:[{t:"Ich arbeite viel",ar:"بشتغل كتير"},{t:"am Computer",ar:"على الكمبيوتر"},{t:"und schreibe",ar:"وباكتب"},{t:"Berichte",ar:"تقارير"},{t:"und andere Texte.",ar:"ونصوص تانية"}]},
    {spk:"Dalia",de:"Ich muss auch oft telefonieren oder Kunden treffen.",ar:"لازم كمان كتير أكلم تليفون أو أقابل عملاء.",
     tokens:[{t:"Ich muss auch oft",ar:"لازم كمان كتير"},{t:"telefonieren",ar:"أكلم تليفون"},{t:"oder Kunden treffen.",ar:"أو أقابل عملاء"}]},
    {spk:"Dalia",de:"Am Samstag und Sonntag habe ich immer frei.",ar:"السبت والأحد بكون فاضية دايماً.",
     tokens:[{t:"Am Samstag",ar:"السبت"},{t:"und Sonntag",ar:"والأحد"},{t:"habe ich immer",ar:"بكون دايماً"},{t:"frei.",ar:"فاضية"}]},
    {spk:"Lea",de:"Ich arbeite in einer Bank. Um 8 Uhr muss ich dort sein.",ar:"بشتغل في بنك. لازم أكون هناك الساعة 8.",
     tokens:[{t:"Ich arbeite",ar:"بشتغل"},{t:"in einer Bank.",ar:"في بنك"},{t:"Um 8 Uhr",ar:"الساعة 8"},{t:"muss ich dort",ar:"لازم أكون هناك"},{t:"sein.",ar:"أكون / يكون"}]},
    {spk:"Lea",de:"Um 17 Uhr gehe ich nach Hause. Ich spreche viel mit Kunden, das mag ich.",ar:"الساعة 5 العصر باروح البيت. بتكلم كتير مع العملاء، ده بحبه.",
     tokens:[{t:"Um 17 Uhr",ar:"الساعة 5 العصر"},{t:"gehe ich",ar:"باروح"},{t:"nach Hause.",ar:"البيت"},{t:"Ich spreche viel",ar:"بتكلم كتير"},{t:"mit Kunden,",ar:"مع العملاء،"},{t:"das mag ich.",ar:"ده بحبه"}]},
    {spk:"Lea",de:"Aber natürlich spreche ich auch mit Kollegen und der Chefin.",ar:"بس طبعاً بتكلم مع الزملاء والشيفة كمان.",
     tokens:[{t:"Aber natürlich",ar:"بس طبعاً"},{t:"spreche ich auch",ar:"بتكلم كمان"},{t:"mit Kollegen",ar:"مع الزملاء"},{t:"und der Chefin.",ar:"والشيفة"}]},
    {spk:"Lea",de:"Wir müssen viel planen. Manchmal haben wir Stress und ich muss bis 20 Uhr in der Bank bleiben.",ar:"لازم نخطط كتير. أحياناً بيكون فيه ضغط ولازم أفضل في البنك لحد الساعة 8 بالليل.",
     tokens:[{t:"Wir müssen viel",ar:"لازم كتير"},{t:"planen.",ar:"نخطط"},{t:"Manchmal haben wir",ar:"أحياناً عندنا"},{t:"Stress",ar:"ضغط"},{t:"und ich muss bis",ar:"ولازم لحد"},{t:"20 Uhr",ar:"الساعة 8 بالليل"},{t:"in der Bank bleiben.",ar:"أفضل في البنك"}]}
  ]},
  {scene:"C",title:"Club Español — Jahrestreffen 🎉",lines:[
    {spk:"Christiane",de:"Liebe Frau Pérez García,",ar:"عزيزتي مدام بيريز جارثيا،",
     tokens:[{t:"Liebe",ar:"عزيزتي"},{t:"Frau Pérez García,",ar:"مدام بيريز جارثيا،"}]},
    {spk:"Christiane",de:"herzlich willkommen im Club Español! Sie möchten Deutsch und Spanisch sprechen und Leute aus der ganzen Welt kennenlernen?",ar:"أهلاً بيكي في نادي إسبانيول! عايزة تتكلمي ألماني وإسباني وتتعرفي على ناس من كل العالم؟",
     tokens:[{t:"herzlich willkommen",ar:"أهلاً بيكي"},{t:"im Club Español!",ar:"في نادي إسبانيول!"},{t:"Sie möchten",ar:"عايزة"},{t:"Deutsch und Spanisch",ar:"ألماني وإسباني"},{t:"sprechen",ar:"تتكلمي"},{t:"und Leute",ar:"وناس"},{t:"aus der ganzen Welt",ar:"من كل العالم"},{t:"kennenlernen?",ar:"تتعرفي عليهم؟"}]},
    {spk:"Christiane",de:"Dann sind Sie bei uns richtig! Unsere Treffen sind immer samstags im Kulturcafé in der Severinstraße.",ar:"يبقى إحنا المكان الصح ليكي! لقاءاتنا دايماً السبت في كافيه الثقافة في شارع سيفيرين.",
     tokens:[{t:"Dann sind Sie",ar:"يبقى إنتي"},{t:"bei uns richtig!",ar:"في المكان الصح!"},{t:"Unsere Treffen",ar:"لقاءاتنا"},{t:"sind immer",ar:"دايماً"},{t:"samstags",ar:"يوم السبت"},{t:"im Kulturcafé",ar:"في كافيه الثقافة"},{t:"in der Severinstraße.",ar:"في شارع سيفيرين"}]},
    {spk:"Christiane",de:"Wir diskutieren auf Deutsch oder Spanisch über aktuelle Themen. Gern können auch Sie eine kurze Präsentation zu einem Thema machen.",ar:"بنناقش بالألماني أو الإسباني مواضيع حالية. وممكن تعملي عرض تقديمي قصير عن موضوع لو حابة.",
     tokens:[{t:"Wir diskutieren",ar:"بنناقش"},{t:"auf Deutsch",ar:"بالألماني"},{t:"oder Spanisch",ar:"أو الإسباني"},{t:"über aktuelle Themen.",ar:"مواضيع حالية"},{t:"Gern können auch Sie",ar:"ممكن كمان إنتي"},{t:"eine kurze Präsentation",ar:"عرض تقديمي قصير"},{t:"zu einem Thema machen.",ar:"عن موضوع"}]},
    {spk:"Christiane",de:"Am Abend zeigen wir einen Film aus Spanien oder Südamerika oder wir kochen etwas zusammen.",ar:"بالليل بنعرض فيلم من إسبانيا أو أمريكا الجنوبية أو بنطبخ حاجة مع بعض.",
     tokens:[{t:"Am Abend",ar:"بالليل"},{t:"zeigen wir",ar:"بنعرض"},{t:"einen Film",ar:"فيلم"},{t:"aus Spanien",ar:"من إسبانيا"},{t:"oder Südamerika",ar:"أو أمريكا الجنوبية"},{t:"oder wir kochen",ar:"أو بنطبخ"},{t:"etwas zusammen.",ar:"حاجة مع بعض"}]},
    {spk:"Christiane",de:"Hier noch eine Information: Unser Jahrestreffen ist am 25. Juni im Stadtpark Köln.",ar:"معلومة كمان: لقاءنا السنوي يوم 25 يونيو في حديقة كولن.",
     tokens:[{t:"Hier noch",ar:"وكمان"},{t:"eine Information:",ar:"معلومة:"},{t:"Unser Jahrestreffen",ar:"لقاءنا السنوي"},{t:"ist am 25. Juni",ar:"يوم 25 يونيو"},{t:"im Stadtpark Köln.",ar:"في حديقة كولن"}]},
    {spk:"Christiane",de:"Es gibt internationale Spezialitäten, Spiele für Kinder und Erwachsene und ab 21 Uhr spielt eine deutsch-argentinische Musikgruppe.",ar:"هيكون فيه أكلات مميزة دولية وألعاب للأطفال والكبار ومن الساعة 9 بالليل هتعزف فرقة ألمانية-أرجنتينية.",
     tokens:[{t:"Es gibt",ar:"هيكون فيه"},{t:"internationale Spezialitäten,",ar:"أكلات مميزة دولية،"},{t:"Spiele",ar:"ألعاب"},{t:"für Kinder",ar:"للأطفال"},{t:"und Erwachsene",ar:"والكبار"},{t:"und ab 21 Uhr",ar:"ومن الساعة 9 بالليل"},{t:"spielt eine",ar:"هتعزف"},{t:"deutsch-argentinische",ar:"ألمانية-أرجنتينية"},{t:"Musikgruppe.",ar:"فرقة"}]},
    {spk:"Christiane",de:"Viele Grüße und bis bald, Christiane Arends",ar:"تحياتي ولحد ما نشوف بعض، كريستيانه أريندس",
     tokens:[{t:"Viele Grüße",ar:"تحياتي"},{t:"und bis bald,",ar:"ولحد ما نشوف بعض،"},{t:"Christiane Arends",ar:"كريستيانه أريندس"}]}
  ]},
  {scene:"D",title:"Small Talk im Büro 💬",lines:[
    {spk:"Text",de:"Jeder kennt die Situation: Man trifft Kolleginnen oder Kollegen im Bus oder im Aufzug und muss schnell ein Gesprächsthema finden.",ar:"كل واحد عارف الموقف ده: بتقابل زميلة أو زميل في الأتوبيس أو الأسانسير ولازم تلاقي موضوع كلام بسرعة.",
     tokens:[{t:"Jeder kennt",ar:"كل واحد عارف"},{t:"die Situation:",ar:"الموقف:"},{t:"Man trifft",ar:"بتقابل"},{t:"Kolleginnen oder Kollegen",ar:"زميلة أو زميل"},{t:"im Bus",ar:"في الأتوبيس"},{t:"oder im Aufzug",ar:"أو الأسانسير"},{t:"und muss schnell",ar:"ولازم بسرعة"},{t:"ein Gesprächsthema",ar:"موضوع كلام"},{t:"finden.",ar:"تلاقي"}]},
    {spk:"Text",de:"Das ist gar nicht so schwer. Ein Thema ist immer beliebt: das Wetter.",ar:"ده مش صعب خالص. فيه موضوع دايماً محبوب: الجو.",
     tokens:[{t:"Das ist gar nicht",ar:"ده مش خالص"},{t:"so schwer.",ar:"صعب كده"},{t:"Ein Thema ist immer",ar:"فيه موضوع دايماً"},{t:"beliebt:",ar:"محبوب:"},{t:"das Wetter.",ar:"الجو"}]},
    {spk:"Text",de:"Finden Sie das langweilig? Ja, vielleicht, aber über das Wetter kann man immer reden.",ar:"شايفينه ممل؟ أيوه، يمكن، بس عن الجو ممكن تتكلم دايماً.",
     tokens:[{t:"Finden Sie das",ar:"شايفينه"},{t:"langweilig?",ar:"ممل؟"},{t:"Ja, vielleicht,",ar:"أيوه، يمكن،"},{t:"aber über das Wetter",ar:"بس عن الجو"},{t:"kann man immer",ar:"ممكن دايماً"},{t:"reden.",ar:"تتكلم"}]},
    {spk:"Text",de:"Sie können über Ihre Pläne für das Wochenende oder über Ihren Urlaub sprechen.",ar:"ممكن تتكلم عن خططك للويك إند أو عن إجازتك.",
     tokens:[{t:"Sie können",ar:"ممكن"},{t:"über Ihre Pläne",ar:"عن خططك"},{t:"für das Wochenende",ar:"للويك إند"},{t:"oder über Ihren Urlaub",ar:"أو عن إجازتك"},{t:"sprechen.",ar:"تتكلم"}]},
    {spk:"Text",de:"War gestern ein Fußballspiel im Fernsehen interessant? Vielleicht interessiert das auch die anderen. Fragen Sie!",ar:"كان فيه ماتش كورة مثير للاهتمام إمبارح في التلفزيون؟ يمكن ده يهم الناس التانية كمان. اسأل!",
     tokens:[{t:"War gestern",ar:"كان إمبارح"},{t:"ein Fußballspiel",ar:"ماتش كورة"},{t:"im Fernsehen",ar:"في التلفزيون"},{t:"interessant?",ar:"مثير للاهتمام؟"},{t:"Vielleicht interessiert",ar:"يمكن يهم"},{t:"das auch die anderen.",ar:"ده الناس التانية كمان"},{t:"Fragen Sie!",ar:"اسأل!"}]},
    {spk:"Text",de:"Waren Sie gestern im Kino? Erzählen Sie vom Film. Das ist neutral und alle können etwas dazu sagen.",ar:"رحت السينما إمبارح؟ احكي عن الفيلم. ده موضوع محايد وكل واحد يقدر يقول حاجة عنه.",
     tokens:[{t:"Waren Sie gestern",ar:"رحت إمبارح"},{t:"im Kino?",ar:"السينما؟"},{t:"Erzählen Sie",ar:"احكي"},{t:"vom Film.",ar:"عن الفيلم"},{t:"Das ist neutral",ar:"ده محايد"},{t:"und alle können",ar:"وكل واحد يقدر"},{t:"etwas dazu sagen.",ar:"يقول حاجة عنه"}]},
    {spk:"Text",de:"Auch Kinder können ein gutes Thema sein. Fragen Sie 'Wie geht es den Kindern?' oder 'Ist Ihre Tochter/Ihr Sohn schon in der Schule?'.",ar:"الأطفال كمان ممكن يبقوا موضوع كويس. اسأل 'عاملين إيه الأولاد؟' أو 'بنتك/ابنك دخل المدرسة؟'.",
     tokens:[{t:"Auch Kinder können",ar:"الأطفال كمان ممكن"},{t:"ein gutes Thema sein.",ar:"يبقوا موضوع كويس"},{t:"Fragen Sie",ar:"اسأل"},{t:"'Wie geht es",ar:"'عاملين إيه"},{t:"den Kindern?'",ar:"الأولاد؟'"},{t:"oder 'Ist Ihre Tochter/Ihr Sohn",ar:"أو 'بنتك/ابنك"},{t:"schon in der Schule?'.",ar:"دخل المدرسة؟'"}]},
    {spk:"Text",de:"Aber formulieren Sie die Fragen zur Familie nicht zu persönlich.",ar:"بس متسألش أسئلة شخصية جداً عن العيلة.",
     tokens:[{t:"Aber formulieren Sie",ar:"بس متسألش"},{t:"die Fragen",ar:"الأسئلة"},{t:"zur Familie",ar:"عن العيلة"},{t:"nicht zu persönlich.",ar:"شخصية جداً"}]},
    {spk:"Text",de:"Politik, Religion, Geld und Krankheiten sind keine Themen für Small Talk.",ar:"السياسة والدين والفلوس والأمراض مش مواضيع للحديث العادي.",
     tokens:[{t:"Politik, Religion,",ar:"السياسة، الدين،"},{t:"Geld und Krankheiten",ar:"الفلوس والأمراض"},{t:"sind keine Themen",ar:"مش مواضيع"},{t:"für Small Talk.",ar:"للحديث العادي"}]},
    {spk:"Text",de:"Sprechen Sie auch nicht über andere Kollegen. Das mögen die meisten Leute nicht.",ar:"متتكلمش برضو عن الزملاء التانيين. ده معظم الناس مش بتحبه.",
     tokens:[{t:"Sprechen Sie auch nicht",ar:"متتكلمش برضو"},{t:"über andere Kollegen.",ar:"عن الزملاء التانيين"},{t:"Das mögen",ar:"ده بيحبوه"},{t:"die meisten Leute",ar:"معظم الناس"},{t:"nicht.",ar:"مش"}]}
  ]}
];

// Grammar topics
var GR_DATA7 = [
  {
    id:0,
    title:"Dativ — Artikel والصفات",
    sections:[
      {tag:"القاعدة",title:"الـ Artikel في حالة Dativ",
       content:"حالة Dativ أدواتها ماشية بطريقة تانية خالص، مش زي Nominativ ولا Akkusativ. dem للمذكر والمحايد، و der للمؤنث، و den للجمع. وخد بالك من حاجة بتلخبط كتير، der هنا للمؤنث، مش للمذكر زي ما انت متعود. جرب تحط أداة Dativ على اسم مؤنث، وشوف هتقول إيه.",
       table:{headers:["الجنس","Nominativ","Dativ"],rows:[
         ["مذكر","der/ein Freund","dem/einem Freund"],
         ["محايد","das/ein Taxi","dem/einem Taxi"],
         ["مؤنث","die/eine Freundin","der/einer Freundin"],
         ["جمع","die/– Mitarbeiter","den/– Mitarbeitern"]
       ]},
       note:"في الجمع مع Dativ، مش الأداة بس هي اللي بتتغير. الاسم نفسه بياخد n في آخره، لو ما كانش بينتهي بيها أصلًا. Mitarbeiter بتبقى Mitarbeitern. يعني التغيير بيحصل في مكانين، فخد بالك وانت بتتكلم أو بتكتب. جرب تجمع كلمة وتستخدمها في Dativ."},
      {tag:"mit + Dativ",title:"حرف الجر mit بياخد Dativ دايماً",
       rules:[
         {de:"Mit wem fährt Laura?",ar:"لورا مسافرة مع مين؟"},
         {de:"Sie fährt mit einem Freund und einer Freundin.",ar:"هي مسافرة مع صاحب وصاحبة."},
         {de:"Ich fahre mit dem Bus.",ar:"أنا رايح بالأتوبيس."},
         {de:"Wir sprechen mit den Kollegen.",ar:"بنتكلم مع الزملاء."}
       ]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Ich fahre mit ___ Freund. (مذكر، مجهول)",opts:["ein","einen","einem","einer"],ans:2,explain:"مع mit بياخد Dativ، مذكر مجهول → einem: mit einem Freund"},
      {type:"mc",cat:"اختيار من متعدد",q:"Sie spricht mit ___ Chefin. (مؤنث، معروف)",opts:["die","der","dem","den"],ans:1,explain:"مؤنث معروف Dativ → der: mit der Chefin"},
      {type:"mc",cat:"اختيار من متعدد",q:"Wir arbeiten mit ___ Mitarbeitern. (جمع، معروف)",opts:["die","der","dem","den"],ans:3,explain:"جمع معروف Dativ → den: mit den Mitarbeitern"},
      {type:"fill",cat:"أكمل الجملة",q:"Mit ___ fährt Laura? (مين)",opts:["wer","wen","wem","was"],ans:2,explain:"mit بياخد Dativ → wem: Mit wem fährt Laura?"},
      {type:"mc",cat:"صح أم خطأ",q:"'mit dem Freund' — Dativ صح؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! مذكر معروف Dativ → dem"},
      {type:"trans",cat:"ترجمة",q:"هي مسافرة مع صديقة.",opts:["Sie fährt mit einer Freundin.","Sie fährt mit eine Freundin.","Sie fährt mit einem Freundin.","Sie fährt mit der Freundin."],ans:0,explain:"مؤنث مجهول Dativ → einer: mit einer Freundin"}
    ]
  },
  {
    id:1,
    title:"Ortsangaben — zu / bei / aus / von + Dativ",
    sections:[
      {tag:"القاعدة",title:"حروف جر المكان مع Dativ",
       table:{headers:["السؤال","الحرف","مثال"],rows:[
         ["Wohin? (رايح فين؟)","zu","Sie geht zum Chef / zur Bank."],
         ["Wo? (فين؟)","bei","Sie ist beim Chef / bei der Chefin."],
         ["Woher? (منين؟)","aus","Er kommt aus dem Haus / aus der Bank."],
         ["Woher? (منين؟)","von","Sie kommt vom Chef / von der Chefin."]
       ]}},
      {tag:"in + Dativ",title:"in لما تكون Wo? (مكان ثابت)",
       rules:[
         {de:"Wo? Er ist im Haus.",ar:"فين؟ هو في البيت."},
         {de:"Er ist in der Bank.",ar:"هو في البنك."}
       ]},
      {tag:"الأشكال المختصرة",title:"Kurzformen",
       table:{headers:["الأصل","المختصر"],rows:[
         ["zu + der","zur"],
         ["zu + dem","zum"],
         ["bei + dem","beim"],
         ["von + dem","vom"],
         ["in + dem","im"]
       ]}}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Wohin geht Julia? Sie geht ___ Post. (zu)",opts:["zum","zur","zu die","zu dem"],ans:1,explain:"zu + die Post → zur: Sie geht zur Post."},
      {type:"mc",cat:"اختيار من متعدد",q:"Wo ist Julia? Sie ist ___ Chef. (bei)",opts:["bei das","beim","bei der","bei den"],ans:1,explain:"bei + der Chef → beim: Sie ist beim Chef."},
      {type:"mc",cat:"اختيار من متعدد",q:"Woher kommt Julia? Sie kommt ___ Post. (von)",opts:["von der","vom","von dem","von die"],ans:0,explain:"von + die Post → von der (مؤنث ما بيتقصرش): von der Post."},
      {type:"fill",cat:"أكمل الجملة",q:"Er ist ___ Haus. (in)",opts:["ins","im","in der","in den"],ans:1,explain:"in + dem → im: Er ist im Haus."},
      {type:"mc",cat:"اختيار من متعدد",q:"Pia braucht Geld. Sie geht ___ Bank.",opts:["zum","zur","zu die","bei der"],ans:1,explain:"zu + die Bank (مؤنث) → zur: Sie geht zur Bank."},
      {type:"mc",cat:"اختيار من متعدد",q:"Dalia kommt ___ Büro. (من — aus)",opts:["aus dem","aus der","vom","beim"],ans:0,explain:"aus + das Büro (محايد) → aus dem: Dalia kommt aus dem Büro."},
      {type:"trans",cat:"ترجمة",q:"هو راح للطبيب.",opts:["Er geht zum Arzt.","Er geht zur Arzt.","Er ist beim Arzt.","Er kommt vom Arzt."],ans:0,explain:"zu + dem Arzt → zum: Er geht zum Arzt."},
      {type:"mc",cat:"صح أم خطأ",q:"'zur' هو اختصار لـ 'zu der'؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! zu + der = zur"}
    ]
  },
  {
    id:2,
    title:"Sätze verbinden — und / oder / aber",
    sections:[
      {tag:"القاعدة",title:"ربط جملتين ببعض",
       content:"عشان تربط جملتين، عندك تلات كلمات صغيرة. und معناها و، و oder معناها أو، و aber معناها لكن. aber ليها عادة، بتحب فاصلة قبلها. والحلو إن ترتيب الجملة بعدهم ما بيتلخبطش، الفعل بيفضل في الموضع التاني. جرب تربط جملتين بـ aber.",
       table:{headers:["الجملة الأولى","الرابط","الجملة الثانية"],rows:[
         ["Ich bin in Köln.","+","Ich mache ein Praktikum."],
         ["Ich bin in Köln","und","(ich) mache ein Praktikum."],
         ["Ich telefoniere","oder","(ich) arbeite am Computer."],
         ["Die Firma ist klein,","aber","sie hat viele Kunden."]
       ]},
       note:"قبل aber لازم فاصلة، دايمًا. والفاصلة بالألماني اسمها Komma، هتشوفها كده في الكتابة. أما und و oder، فغالبًا من غير فاصلة لما بنربط جملتين قصيرين. افتكر، aber بتحب الفاصلة قبلها، والباقي بيمشي ساده. جرب تكتب جملتين وتشوف الفاصلة مكانها."},
      {tag:"أمثلة",title:"جمل مركبة",
       rules:[
         {de:"Marco kommt oft spät in die Arbeit, aber heute kommt er schon um acht.",ar:"ماركو بييجي متأخر كتير، لكن النهارده هيجي الساعة 8."},
         {de:"Morgens arbeitet er am Computer und nachmittags besucht er Kunden.",ar:"الصبح بيشتغل على الكمبيوتر وبعد الضهر بيزور عملاء."},
         {de:"Sein Chef ist noch jung, aber er arbeitet schon lange für die Firma.",ar:"شيفه لسه صغير، بس بيشتغل في الشركة من زمان."}
       ]}
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Die Firma ist klein, _____ sie hat viele Kunden.",opts:["und","oder","aber","–"],ans:2,explain:"تناقض بين جملتين → aber (لازم فاصلة قبلها)"},
      {type:"fill",cat:"أكمل الجملة",q:"Ich telefoniere _____ arbeite am Computer.",opts:["und","oder","aber","–"],ans:0,explain:"إضافة نشاط تاني → und"},
      {type:"mc",cat:"اختيار من متعدد",q:"أنهي كلمة محتاجة فاصلة قبلها دايماً؟",opts:["und","oder","aber","alle"],ans:2,explain:"aber هي اللي لازم فاصلة قبلها دايماً"},
      {type:"mc",cat:"اختيار من متعدد",q:"'Ich bin in Köln, ich mache ein Praktikum.' أي رابط أنسب؟",opts:["aber","oder","und","–"],ans:2,explain:"الجملتين متكاملتين مش متناقضتين → und"},
      {type:"trans",cat:"ترجمة",q:"لازم أتصل بالشيف أو أناقش الفكرة.",opts:["Ich muss den Chef anrufen oder die Idee besprechen.","Ich muss den Chef anrufen und die Idee besprechen.","Ich muss den Chef anrufen, aber die Idee besprechen.","Ich muss den Chef anrufen die Idee besprechen."],ans:0,explain:"اختيار بين حاجتين → oder"},
      {type:"mc",cat:"صح أم خطأ",q:"'Ich bin klein aber ich mache ein Praktikum.' — الفاصلة مطلوبة هنا؟",opts:["صح ✔ لازم فاصلة","خطأ ✗ مش لازم"],ans:0,explain:"صح! لازم فاصلة قبل aber: 'Ich bin klein, aber ich mache ein Praktikum.'"}
    ]
  },
  {
    id:3,
    title:"Antworten auf Ja-/Nein-Fragen — ja / nein / doch",
    sections:[
      {tag:"القاعدة",title:"إزاي ترد على سؤال Ja/Nein",
       content:"لو السؤال عادي، بترد Ja أو Nein، خلاص. لكن لو السؤال فيه نفي، زي nicht أو kein، وعايز تقول إن العكس هو الصح، هنا Ja مش كفاية، بتقول Doch. Hast du keinen Hunger؟ والرد Doch، يعني لأ، أنا جعان فعلًا. جرب انت تسألني سؤال منفي وأنا أرد.",
       table:{headers:["السؤال","إجابة إيجابية 👍","إجابة سلبية 👎"],rows:[
         ["Hast du einen Termin?","Ja.","Nein."],
         ["Hast du keinen Termin?","Doch.","Nein."],
         ["Kommst du nicht mit?","Doch.","Nein."]
       ]},
       note:"Doch ليها شرط واحد، من غيره ما تنفعش. السؤال لازم يكون فيه نفي، nicht أو kein، وانت عايز تقول إن العكس هو الصحيح. يعني هي رد إيجابي على سؤال منفي، ودي وظيفتها الوحيدة. ما ترميهاش في أي رد وخلاص. جرب تلاحظها في حوار ألماني."},
      {tag:"أمثلة",title:"استخدامات شائعة",
       rules:[
         {de:"Hast du keinen Termin? – Doch!",ar:"معندكش ميعاد؟ — بلى عندي!"},
         {de:"Kommst du nicht mit? – Doch, ich komme mit.",ar:"مش هتيجي معايا؟ — بلى، هاجي معاك."},
         {de:"Geht es dir nicht gut? – Doch, alles super.",ar:"مش تمام؟ — بلى، كله تمام."}
       ]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"'Hast du keinen Termin?' وعندك ميعاد فعلاً — ترد بإيه؟",opts:["Ja","Nein","Doch","Vielleicht"],ans:2,explain:"السؤال فيه نفي (keinen) والإجابة إيجابية → Doch"},
      {type:"mc",cat:"اختيار من متعدد",q:"'Hast du einen Termin?' وعندك فعلاً — ترد بإيه؟",opts:["Ja","Doch","Nein","Schon"],ans:0,explain:"السؤال إيجابي عادي، الإجابة إيجابية → Ja (مش محتاج Doch)"},
      {type:"mc",cat:"اختيار من متعدد",q:"'Kommst du nicht mit?' وهتيجي فعلاً — ترد بإيه؟",opts:["Ja","Nein","Doch","Klar nicht"],ans:2,explain:"السؤال فيه نفي (nicht) والإجابة إيجابية (هتيجي) → Doch"},
      {type:"mc",cat:"صح أم خطأ",q:"Doch بتستخدم بس لما السؤال يكون فيه nicht أو kein؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! Doch بترد على سؤال منفي بإجابة إيجابية"},
      {type:"fill",cat:"أكمل الحوار",q:"Geht es dir nicht gut? – _____, alles super!",opts:["Ja","Nein","Doch","Vielleicht"],ans:2,explain:"السؤال منفي والرد إيجابي → Doch"},
      {type:"trans",cat:"ترجمة",q:"مش عندك وقت؟ — بلى، عندي وقت.",opts:["Hast du keine Zeit? – Doch, ich habe Zeit.","Hast du keine Zeit? – Ja, ich habe Zeit.","Hast du Zeit? – Doch, ich habe Zeit.","Hast du keine Zeit? – Nein, ich habe Zeit."],ans:0,explain:"سؤال منفي + رد إيجابي = Doch"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ7 = [
  {type:"mc",section:"العمل والوظيفة",q:"ما معنى 'das Praktikum'؟",opts:["الوظيفة الدائمة","التدريب / الإنترنشيب","الإجازة","الاجتماع"],a:"التدريب / الإنترنشيب"},
  {type:"mc",section:"العمل والوظيفة",q:"ما معنى 'der Fehler'؟",opts:["الحل","الغلط / الخطأ","النجاح","التقرير"],a:"الغلط / الخطأ"},
  {type:"mc",section:"في البنك",q:"ما معنى 'überweisen'؟",opts:["يسحب فلوس","يحوّل فلوس","يفتح حساب","يقفل حساب"],a:"يحوّل فلوس"},
  {type:"mc",section:"في البنك",q:"'Zahlen Sie bar oder mit Karte?' معناها؟",opts:["هتدفع كام؟","هتدفع كاش ولا بالكارت؟","فين الكارت؟","إمتى هتدفع؟"],a:"هتدفع كاش ولا بالكارت؟"},
  {type:"mc",section:"كتابة الرسائل",q:"ما معنى 'der Absender'؟",opts:["المستلم","المرسل","العنوان","التوقيع"],a:"المرسل"},
  {type:"mc",section:"كتابة الرسائل",q:"أي جملة نستخدمها في نهاية خطاب رسمي؟",opts:["Bis bald!","Mit freundlichen Grüßen","Tschüss!","Alles klar!"],a:"Mit freundlichen Grüßen"},
  {type:"mc",section:"الكمبيوتر والإعلام",q:"ما معنى 'hochfahren'؟",opts:["يقفل الجهاز","يشغّل الجهاز (كمبيوتر)","يحمّل ملف","يمسح ملف"],a:"يشغّل الجهاز (كمبيوتر)"},
  {type:"mc",section:"الكمبيوتر والإعلام",q:"ما معنى 'das WLAN ist langsam'؟",opts:["الواي فاي سريع","الواي فاي بطيء","مفيش واي فاي","الواي فاي اتقفل"],a:"الواي فاي بطيء"},
  {type:"mc",section:"الكمبيوتر والإعلام",q:"ما معنى 'offline'؟",opts:["متصل بالنت","مش متصل بالنت","بطارية فاضية","بطارية شغالة"],a:"مش متصل بالنت"},
  {type:"mc",section:"Small Talk",q:"ما مواضيع الـ Small Talk المفضلة؟",opts:["السياسة والدين","الجو والرياضة","الفلوس والمرض","لا شيء"],a:"الجو والرياضة"},
  {type:"mc",section:"Small Talk",q:"أي موضوع لازم نتجنبه في Small Talk؟",opts:["الجو","الرياضة","الدين والسياسة","الويك إند"],a:"الدين والسياسة"},
  {type:"mc",section:"Dativ",q:"Ich fahre mit ___ Freund. (مذكر، مجهول)",opts:["ein","einen","einem","einer"],a:"einem"},
  {type:"mc",section:"Dativ",q:"Sie spricht mit ___ Chefin.",opts:["die","der","dem","den"],a:"der"},
  {type:"mc",section:"Dativ",q:"Wir arbeiten mit ___ Mitarbeitern. (جمع)",opts:["die","der","dem","den"],a:"den"},
  {type:"mc",section:"Ortsangaben",q:"Sie geht ___ Post. (zu + die Post)",opts:["zum","zur","zu die","bei der"],a:"zur"},
  {type:"mc",section:"Ortsangaben",q:"Sie ist ___ Chef. (bei + der Chef)",opts:["bei das","beim","bei der","bei den"],a:"beim"},
  {type:"mc",section:"Ortsangaben",q:"Er ist ___ Haus. (in + das Haus)",opts:["ins","im","in der","in den"],a:"im"},
  {type:"mc",section:"Ortsangaben",q:"'zur' هو اختصار لـ؟",opts:["zu die","zu der","zu dem","zu den"],a:"zu der"},
  {type:"mc",section:"und/oder/aber",q:"Die Firma ist klein, ___ sie hat viele Kunden.",opts:["und","oder","aber","–"],a:"aber"},
  {type:"mc",section:"und/oder/aber",q:"أنهي كلمة لازم فاصلة قبلها دايماً؟",opts:["und","oder","aber","alle"],a:"aber"},
  {type:"mc",section:"ja/nein/doch",q:"'Hast du keinen Termin?' وعندك فعلاً — ترد؟",opts:["Ja","Nein","Doch","Vielleicht"],a:"Doch"},
  {type:"mc",section:"ja/nein/doch",q:"Doch بتستخدم مع أنهي نوع أسئلة؟",opts:["أسئلة إيجابية","أسئلة منفية (nicht/kein)","كل الأسئلة","لا شيء"],a:"أسئلة منفية (nicht/kein)"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'So ein Zufall!'؟",opts:["يا للصدفة!","يا للأسف!","تمام كده!","مستحيل!"],a:"يا للصدفة!"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'endlich'؟",opts:["أبداً","أخيراً","دايماً","أحياناً"],a:"أخيراً"},
];
