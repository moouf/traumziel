// Lesson 5 — Alltag, Uhrzeit, Familie, Termine
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W5 = [
  // ── Alltag ──
  {de:"schlafen",         ar:"ينام",                   cat:"alltag",                                      ex:"Ich schlafe acht Stunden.",         exar:"أنا بنام 8 ساعات."},
  {de:"duschen",          ar:"ياخد دش",                cat:"alltag",                                      ex:"Ich dusche jeden Morgen.",          exar:"أنا باخد دش كل صبح."},
  {de:"besuchen",         ar:"يزور",                   cat:"alltag",                                      ex:"Ich besuche meine Oma.",            exar:"أنا بزور جدتي."},
  {de:"treffen",          ar:"يقابل",                  cat:"alltag",                                      ex:"Ich treffe meine Freunde.",         exar:"أنا بقابل أصحابي."},
  {de:"die Nachricht",    ar:"الرسالة",                cat:"alltag",   art:"die", pl:"die Nachrichten",    ex:"Ich schreibe eine Nachricht.",      exar:"أنا بكتب رسالة."},
  {de:"die Uni",          ar:"الجامعة",                cat:"alltag",   art:"die", pl:"die Unis",           ex:"Ich fahre in die Uni.",              exar:"أنا بروح الجامعة."},
  {de:"in die Uni fahren",ar:"يروح الجامعة",           cat:"alltag",                                       ex:"Ich fahre in die Uni.",              exar:"أنا بروح الجامعة."},
  {de:"die Mensa",        ar:"مطعم الجامعة",           cat:"alltag",   art:"die", pl:"die Mensen",         ex:"Ich esse in der Mensa.",             exar:"أنا باكل في مطعم الجامعة."},
  {de:"die Bibliothek",   ar:"المكتبة",                cat:"alltag",   art:"die", pl:"die Bibliotheken",   ex:"Ich lerne in der Bibliothek.",       exar:"أنا بذاكر في المكتبة."},
  {de:"die Musikschule",  ar:"مدرسة الموسيقى",         cat:"alltag",   art:"die", pl:"die Musikschulen",   ex:"Sie geht in die Musikschule.",       exar:"هي بتروح مدرسة الموسيقى."},
  {de:"die Hausaufgabe",  ar:"الواجب المدرسي",         cat:"alltag",   art:"die", pl:"die Hausaufgaben",   ex:"Ich mache die Hausaufgabe.",         exar:"أنا بعمل الواجب."},
  {de:"die Zeitung",      ar:"الجريدة",                cat:"alltag",   art:"die", pl:"die Zeitungen",      ex:"Ich lese die Zeitung.",              exar:"أنا بقرأ الجريدة."},
  {de:"am Computer arbeiten", ar:"يشتغل على الكمبيوتر", cat:"alltag",                                       ex:"Ich arbeite am Computer.",           exar:"أنا بشتغل على الكمبيوتر."},
  {de:"die Homepage",     ar:"الصفحة الرئيسية",        cat:"alltag",   art:"die", pl:"die Homepages",      ex:"Die Homepage ist schön.",            exar:"الصفحة الرئيسية جميلة."},
  {de:"der Stress",       ar:"الضغط / التوتر",         cat:"alltag",   art:"der",                          ex:"Ich habe viel Stress.",              exar:"عندي ضغط كتير."},

  // ── Uhrzeit ──
  {de:"die Uhr",          ar:"الساعة",                 cat:"uhrzeit",  art:"die", pl:"die Uhren",          ex:"Die Uhr ist kaputt.",                exar:"الساعة عطلانة."},
  {de:"Wie viel Uhr ist es?", ar:"الساعة كام؟",         cat:"uhrzeit",                                      ex:"Wie viel Uhr ist es?",               exar:"الساعة كام؟"},
  {de:"Wie spät ist es?", ar:"الساعة كام؟",            cat:"uhrzeit",                                      ex:"Wie spät ist es?",                   exar:"الساعة كام؟"},
  {de:"Es ist vier Uhr.", ar:"الساعة أربعة.",          cat:"uhrzeit",                                      ex:"Es ist vier Uhr.",                   exar:"الساعة أربعة."},
  {de:"Es ist Viertel vor vier.", ar:"الساعة أربعة إلا ربع.", cat:"uhrzeit",                                ex:"Es ist Viertel vor vier.",           exar:"الساعة أربعة إلا ربع."},
  {de:"Es ist Viertel nach vier.", ar:"الساعة أربعة وربع.", cat:"uhrzeit",                                  ex:"Es ist Viertel nach vier.",          exar:"الساعة أربعة وربع."},
  {de:"Es ist halb fünf.", ar:"الساعة أربعة ونص.",     cat:"uhrzeit",                                      ex:"Es ist halb fünf.",                  exar:"الساعة أربعة ونص."},
  {de:"Es ist kurz vor vier.", ar:"الساعة قربت أربعة.", cat:"uhrzeit",                                      ex:"Es ist kurz vor vier.",              exar:"الساعة قربت أربعة."},
  {de:"Es ist zehn nach vier.", ar:"الساعة أربعة وعشرة.", cat:"uhrzeit",                                    ex:"Es ist zehn nach vier.",             exar:"الساعة أربعة وعشرة."},
  {de:"um",               ar:"في الساعة",              cat:"uhrzeit",                                      ex:"Um drei Uhr.",                       exar:"في الساعة ثلاثة."},
  {de:"die Sekunde",      ar:"الثانية",                cat:"uhrzeit",  art:"die", pl:"die Sekunden",       ex:"60 Sekunden sind eine Minute.",      exar:"60 ثانية دقيقة واحدة."},
  {de:"die Minute",       ar:"الدقيقة",                cat:"uhrzeit",  art:"die", pl:"die Minuten",        ex:"Ich habe fünf Minuten Zeit.",        exar:"عندي 5 دقايق."},
  {de:"die Stunde",       ar:"الساعة (مدة زمنية)",     cat:"uhrzeit",  art:"die", pl:"die Stunden",        ex:"Ich arbeite acht Stunden.",           exar:"أنا بشتغل 8 ساعات."},
  {de:"eine halbe Stunde",ar:"نص ساعة",                cat:"uhrzeit",                                      ex:"Ich warte eine halbe Stunde.",       exar:"أنا بستنى نص ساعة."},
  {de:"die Verspätung",   ar:"التأخير",                cat:"uhrzeit",  art:"die", pl:"die Verspätungen",   ex:"Der Zug hat Verspätung.",            exar:"القطر متأخر."},
  {de:"pünktlich",        ar:"في الموعد / بالظبط",     cat:"uhrzeit",                                      ex:"Bitte pünktlich kommen.",             exar:"من فضلك تعال في الموعد."},
  {de:"zu spät kommen",   ar:"ييجي متأخر",             cat:"uhrzeit",                                      ex:"Ich komme zu spät.",                 exar:"أنا هاجي متأخر."},

  // ── Familie ──
  {de:"die Familie",      ar:"العيلة",                 cat:"familie",  art:"die", pl:"die Familien",       ex:"Meine Familie ist groß.",            exar:"عيلتي كبيرة."},
  {de:"der/die Verwandte",ar:"القريب / القريبة",       cat:"familie",  art:"der", pl:"die Verwandten",     ex:"Ich habe viele Verwandte.",          exar:"عندي أقارب كتير."},
  {de:"das Baby",         ar:"البيبي",                 cat:"familie",  art:"das", pl:"die Babys",          ex:"Das Baby schläft.",                  exar:"البيبي نايم."},
  {de:"das Kind",         ar:"الطفل",                  cat:"familie",  art:"das", pl:"die Kinder",         ex:"Das Kind spielt.",                   exar:"الطفل بيلعب."},
  {de:"der Junge",        ar:"الولد",                  cat:"familie",  art:"der", pl:"die Jungen",         ex:"Der Junge ist fünf Jahre alt.",      exar:"الولد عمره 5 سنين."},
  {de:"das Mädchen",      ar:"البنت",                  cat:"familie",  art:"das", pl:"die Mädchen",        ex:"Das Mädchen ist süß.",               exar:"البنت لطيفة."},
  {de:"der Sohn",         ar:"الابن",                  cat:"familie",  art:"der", pl:"die Söhne",          ex:"Mein Sohn heißt Leon.",              exar:"ابني اسمه ليون."},
  {de:"die Tochter",      ar:"البنت (الابنة)",         cat:"familie",  art:"die", pl:"die Töchter",        ex:"Meine Tochter ist fünf.",            exar:"بنتي عمرها 5 سنين."},
  {de:"die Mutter",       ar:"الأم",                   cat:"familie",  art:"die", pl:"die Mütter",         ex:"Meine Mutter ist Lehrerin.",         exar:"أمي مدرسة."},
  {de:"der Vater",        ar:"الأب",                   cat:"familie",  art:"der", pl:"die Väter",          ex:"Mein Vater ist 48 Jahre alt.",       exar:"أبويا عمره 48 سنة."},
  {de:"die Eltern",       ar:"الوالدين",                cat:"familie",  art:"die",                         ex:"Meine Eltern wohnen in Berlin.",     exar:"والديا ساكنين في برلين."},
  {de:"der Bruder",       ar:"الأخ",                   cat:"familie",  art:"der", pl:"die Brüder",         ex:"Mein Bruder heißt Tom.",             exar:"أخويا اسمه توم."},
  {de:"die Schwester",    ar:"الأخت",                  cat:"familie",  art:"die", pl:"die Schwestern",     ex:"Meine Schwester ist nett.",          exar:"أختي طيبة."},
  {de:"die Geschwister",  ar:"الإخوة (أخوات وإخوة)",   cat:"familie",  art:"die",                          ex:"Ich habe drei Geschwister.",         exar:"عندي 3 إخوة."},
  {de:"die Großmutter",   ar:"الجدة",                  cat:"familie",  art:"die", pl:"die Großmütter",     ex:"Meine Großmutter ist alt.",          exar:"جدتي كبيرة في السن."},
  {de:"die Oma",          ar:"الجدة (تحبب)",           cat:"familie",  art:"die", pl:"die Omas",           ex:"Ich besuche meine Oma.",             exar:"أنا بزور جدتي."},
  {de:"der Großvater",    ar:"الجد",                   cat:"familie",  art:"der", pl:"die Großväter",      ex:"Mein Großvater ist nett.",           exar:"جدي طيب."},
  {de:"der Opa",          ar:"الجد (تحبب)",            cat:"familie",  art:"der", pl:"die Opas",           ex:"Mein Opa erzählt Geschichten.",      exar:"جدي بيحكي حواديت."},
  {de:"die Großeltern",   ar:"الأجداد",                cat:"familie",  art:"die",                          ex:"Meine Großeltern sind alt.",         exar:"أجدادي كبار في السن."},
  {de:"der Mann",         ar:"الزوج / الرجل",          cat:"familie",  art:"der", pl:"die Männer",         ex:"Mein Mann arbeitet viel.",           exar:"جوزي بيشتغل كتير."},
  {de:"die Frau",         ar:"الزوجة / المرأة",        cat:"familie",  art:"die", pl:"die Frauen",         ex:"Meine Frau ist Ärztin.",             exar:"مراتي دكتورة."},
  {de:"ledig",            ar:"أعزب / عزباء",           cat:"familie",                                      ex:"Ich bin ledig.",                     exar:"أنا أعزب."},
  {de:"verheiratet",      ar:"متجوز",                  cat:"familie",                                      ex:"Ich bin verheiratet.",               exar:"أنا متجوز."},

  // ── Termine und Verabredungen ──
  {de:"die Zeit",         ar:"الوقت",                  cat:"termine",  art:"die", pl:"die Zeiten",         ex:"Hast du morgen Zeit?",                exar:"عندك وقت بكرة؟"},
  {de:"telefonieren",     ar:"يتصل تليفونياً",          cat:"termine",                                      ex:"Ich telefoniere mit meiner Mutter.", exar:"أنا بكلم أمي تليفون."},
  {de:"Auf Wiederhören.", ar:"مع السلامة (تليفون)",     cat:"termine",                                      ex:"Auf Wiederhören!",                   exar:"مع السلامة!"},
  {de:"am",               ar:"في يوم",                 cat:"termine",                                      ex:"Am Montag.",                         exar:"يوم الاتنين."},
  {de:"von ... bis",      ar:"من ... لـ",              cat:"termine",                                      ex:"Von Montag bis Freitag.",            exar:"من الاتنين للجمعة."},
  {de:"können",           ar:"يقدر",                   cat:"termine",                                      ex:"Ich kann heute kommen.",             exar:"أنا أقدر آجي النهارده."},
  {de:"müssen",           ar:"لازم / يجب",             cat:"termine",                                      ex:"Ich muss arbeiten.",                 exar:"لازم أشتغل."},
  {de:"wollen",           ar:"عايز / يريد",            cat:"termine",                                      ex:"Ich will ins Kino gehen.",           exar:"أنا عايز أروح السينما."},
  {de:"die Party",        ar:"الحفلة",                 cat:"termine",  art:"die", pl:"die Partys",         ex:"Ich mache eine Party.",              exar:"أنا هعمل حفلة."},
  {de:"eine Party machen",ar:"يعمل حفلة",              cat:"termine",                                      ex:"Wir machen eine Party.",             exar:"إحنا هنعمل حفلة."},
  {de:"die Bar",          ar:"البار",                  cat:"termine",  art:"die", pl:"die Bars",           ex:"Wir treffen uns in der Bar.",        exar:"هنقابل بعض في البار."},
  {de:"sitzen",           ar:"يقعد",                   cat:"termine",                                      ex:"Wir sitzen im Café.",                exar:"إحنا قاعدين في الكافيه."},
  {de:"der Kalender",     ar:"الأجندة / التقويم",       cat:"termine",  art:"der", pl:"die Kalender",       ex:"Ich habe einen Kalender.",            exar:"عندي أجندة."},
  {de:"die Besprechung",  ar:"الاجتماع",               cat:"termine",  art:"die", pl:"die Besprechungen",  ex:"Ich habe eine Besprechung.",         exar:"عندي اجتماع."},
  {de:"Was kann ich für Sie tun?", ar:"أقدر أساعدك بإيه؟", cat:"termine",                                   ex:"Was kann ich für Sie tun?",          exar:"أقدر أساعدك بإيه؟"},
  {de:"Ich hätte gern einen Termin.", ar:"عايز ميعاد لو سمحت.", cat:"termine",                              ex:"Ich hätte gern einen Termin.",       exar:"عايز ميعاد لو سمحت."},
  {de:"Haben Sie einen Termin frei?", ar:"عندك ميعاد فاضي؟", cat:"termine",                                 ex:"Haben Sie am Montag einen Termin frei?",exar:"عندك ميعاد فاضي يوم الاتنين؟"},
  {de:"Geht es am ... um ...?", ar:"ينفع يوم ... الساعة ...؟", cat:"termine",                               ex:"Geht es am Montag um drei?",         exar:"ينفع يوم الاتنين الساعة 3؟"},
  {de:"Nein, das geht leider nicht.", ar:"لأ، للأسف مش هينفع.", cat:"termine",                              ex:"Nein, das geht leider nicht.",       exar:"لأ، للأسف مش هينفع."},

  // ── Wendungen 5 ──
  {de:"krank",            ar:"مريض",                   cat:"wendungen5",                                  ex:"Ich bin krank.",                     exar:"أنا تعبان."},
  {de:"der Sport",        ar:"الرياضة",                cat:"wendungen5", art:"der",                        ex:"Ich mache Sport.",                   exar:"أنا بمارس رياضة."},
  {de:"der Ball",         ar:"الكورة",                 cat:"wendungen5", art:"der", pl:"die Bälle",        ex:"Der Ball ist rund.",                 exar:"الكورة مدورة."},
  {de:"das Motorrad",     ar:"الموتوسيكل",             cat:"wendungen5", art:"das", pl:"die Motorräder",   ex:"Das Motorrad ist schnell.",          exar:"الموتوسيكل سريع."},
  {de:"die Geige",        ar:"الكمان",                 cat:"wendungen5", art:"die", pl:"die Geigen",       ex:"Ich spiele Geige.",                  exar:"أنا بعزف كمان."},
  {de:"Geige spielen",    ar:"يعزف كمان",              cat:"wendungen5",                                  ex:"Sie spielt Geige.",                  exar:"هي بتعزف كمان."},
  {de:"das Saxofon",      ar:"الساكسفون",              cat:"wendungen5", art:"das", pl:"die Saxofone",     ex:"Er spielt Saxofon.",                 exar:"هو بيعزف ساكسفون."},
  {de:"die Trompete",     ar:"الترومبيت",              cat:"wendungen5", art:"die", pl:"die Trompeten",    ex:"Sie spielt Trompete.",               exar:"هي بتعزف ترومبيت."},
  {de:"der Hund",         ar:"الكلب",                  cat:"wendungen5", art:"der", pl:"die Hunde",        ex:"Der Hund ist süß.",                  exar:"الكلب لطيف."},
  {de:"süß",              ar:"لطيف / حلو",             cat:"wendungen5",                                  ex:"Euer Hund ist so süß.",              exar:"كلبكم لطيف قوي."},
  {de:"die Idee",         ar:"الفكرة",                 cat:"wendungen5", art:"die", pl:"die Ideen",        ex:"Gute Idee!",                         exar:"فكرة حلوة!"},
  {de:"Gute Idee!",       ar:"فكرة حلوة!",             cat:"wendungen5",                                  ex:"Gute Idee!",                         exar:"فكرة حلوة!"},
  {de:"liebe Grüße",      ar:"تحياتي",                 cat:"wendungen5",                                  ex:"Liebe Grüße, Mara.",                 exar:"تحياتي، مارا."},
  {de:"willkommen",       ar:"أهلاً وسهلاً",           cat:"wendungen5",                                  ex:"Willkommen bei uns!",                exar:"أهلاً بيك عندنا!"},
  {de:"cool",             ar:"جامد / رهيب",            cat:"wendungen5",                                  ex:"Dein Motorrad ist cool!",            exar:"موتوسيكلك جامد!"},
  {de:"falsch",           ar:"غلط",                    cat:"wendungen5",                                  ex:"Das ist falsch.",                    exar:"ده غلط."},
  {de:"das Problem",      ar:"المشكلة",                cat:"wendungen5", art:"das", pl:"die Probleme",     ex:"Ich habe ein Problem.",              exar:"عندي مشكلة."},
  {de:"die Praxis",       ar:"العيادة",                cat:"wendungen5", art:"die", pl:"die Praxen",       ex:"Ich gehe zur Praxis.",                exar:"أنا رايح العيادة."},
  {de:"schade",           ar:"للأسف / يا خسارة",       cat:"wendungen5",                                  ex:"Schade, ich kann nicht kommen.",     exar:"للأسف، مش هقدر آجي."},
  {de:"Tut mir leid.",    ar:"آسف.",                   cat:"wendungen5",                                  ex:"Tut mir leid, ich komme zu spät.",   exar:"آسف، أنا متأخر."},
  {de:"Bitte entschuldigen Sie.", ar:"من فضلك اعذرني.", cat:"wendungen5",                                  ex:"Bitte entschuldigen Sie die Verspätung.", exar:"من فضلك اعذرني على التأخير."},
  {de:"Macht nichts.",    ar:"معلش / مش مشكلة.",       cat:"wendungen5",                                  ex:"Macht nichts, kein Problem.",         exar:"معلش، مفيش مشكلة."},
];

// Vocabulary categories
const CATS5 = [
  { key:"alltag",     name:"الحياة اليومية",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"uhrzeit",    name:"الوقت والساعة",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"familie",    name:"العيلة",                   icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"termine",    name:"المواعيد والاتفاقات",      icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"wendungen5", name:"تعبيرات مهمة",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
];

// Reading dialogues
var _RD_L5=[
  {scene:"A",title:"Mara schreibt an Johanna 📧",lines:[
    {spk:"Mara",de:"Hallo Johanna,",ar:"أهلاً جوانا،",
     tokens:[{t:"Hallo",ar:"أهلاً"},{t:"Johanna,",ar:"جوانا"}]},
    {spk:"Mara",de:"ich habe ein Problem: Wir können leider nicht ins Kino gehen.",ar:"عندي مشكلة: للأسف مش نقدر نروح السينما.",
     tokens:[{t:"ich habe",ar:"عندي"},{t:"ein Problem:",ar:"مشكلة:"},{t:"Wir können",ar:"إحنا نقدر"},{t:"leider nicht",ar:"للأسف مش"},{t:"ins Kino gehen.",ar:"نروح السينما"}]},
    {spk:"Mara",de:"Stress, Stress, Stress: Hannes ist bis Dienstag in Hamburg und ich muss jeden Tag arbeiten, auch am Wochenende!",ar:"ضغط، ضغط، ضغط: هانيس في هامبورغ لحد الثلاثاء وأنا لازم أشتغل كل يوم حتى الويك إند!",
     tokens:[{t:"Stress, Stress, Stress:",ar:"ضغط، ضغط، ضغط:"},{t:"Hannes ist",ar:"هانيس"},{t:"bis Dienstag",ar:"لحد الثلاثاء"},{t:"in Hamburg",ar:"في هامبورغ"},{t:"und ich muss",ar:"وأنا لازم"},{t:"jeden Tag",ar:"كل يوم"},{t:"arbeiten,",ar:"أشتغل"},{t:"auch am Wochenende!",ar:"حتى الويك إند!"}]},
    {spk:"Mara",de:"Am Abend muss ich noch einkaufen und kochen.",ar:"بالليل لازم أشتري وأطبخ كمان.",
     tokens:[{t:"Am Abend",ar:"بالليل"},{t:"muss ich noch",ar:"لازم كمان"},{t:"einkaufen",ar:"أشتري"},{t:"und kochen.",ar:"وأطبخ"}]},
    {spk:"Mara",de:"Und die Kinder müssen Hausaufgaben machen und viel für die Schule lernen.",ar:"والأولاد لازم يعملوا واجباتهم ويذاكروا كتير للمدرسة.",
     tokens:[{t:"Und die Kinder",ar:"والأولاد"},{t:"müssen",ar:"لازم"},{t:"Hausaufgaben machen",ar:"يعملوا واجباتهم"},{t:"und viel",ar:"وكتير"},{t:"für die Schule lernen.",ar:"يذاكروا للمدرسة"}]},
    {spk:"Mara",de:"Zum Arzt muss ich auch noch gehen ... Am Sonntagnachmittag wollen die Kinder und ich meinen Bruder besuchen.",ar:"لازم كمان أروح الدكتور... بعد ضهر الأحد عايزين أنا والأولاد نزور أخويا.",
     tokens:[{t:"Zum Arzt",ar:"الدكتور"},{t:"muss ich auch",ar:"لازم كمان"},{t:"noch gehen ...",ar:"أروح..."},{t:"Am Sonntagnachmittag",ar:"بعد ضهر الأحد"},{t:"wollen die Kinder",ar:"عايزين الأولاد"},{t:"und ich",ar:"وأنا"},{t:"meinen Bruder besuchen.",ar:"نزور أخويا"}]},
    {spk:"Mara",de:"Wollen wir nächste Woche am Mittwoch zum Yoga gehen? Oder musst du arbeiten?",ar:"عايزين نروح اليوجا الأسبوع الجاي يوم الأربع؟ ولا لازم تشتغلي؟",
     tokens:[{t:"Wollen wir",ar:"عايزين إحنا"},{t:"nächste Woche",ar:"الأسبوع الجاي"},{t:"am Mittwoch",ar:"يوم الأربع"},{t:"zum Yoga gehen?",ar:"نروح اليوجا؟"},{t:"Oder musst du",ar:"ولا لازم"},{t:"arbeiten?",ar:"تشتغلي؟"}]},
    {spk:"Mara",de:"Liebe Grüße, Mara",ar:"تحياتي، مارا",
     tokens:[{t:"Liebe Grüße,",ar:"تحياتي،"},{t:"Mara",ar:"مارا"}]}
  ]},
  {scene:"B",title:"Kommentare zur Familie 💬",lines:[
    {spk:"Pfote",de:"Hey Lena, euer Hund Otto ist süß!",ar:"هاي لينا، كلبكم أوتو لطيف قوي!",
     tokens:[{t:"Hey Lena,",ar:"هاي لينا،"},{t:"euer Hund",ar:"كلبكم"},{t:"Otto",ar:"أوتو"},{t:"ist süß!",ar:"لطيف!"}]},
    {spk:"Pfote",de:"Ich habe zwei Mäuse, Mimi und Momo, und mein Bruder hat einen Hamster, Charlie.",ar:"عندي فأرين، ميمي وممو، وأخويا عنده هامستر اسمه تشارلي.",
     tokens:[{t:"Ich habe",ar:"عندي"},{t:"zwei Mäuse,",ar:"فأرين،"},{t:"Mimi und Momo,",ar:"ميمي وممو،"},{t:"und mein Bruder",ar:"وأخويا"},{t:"hat einen Hamster,",ar:"عنده هامستر،"},{t:"Charlie.",ar:"تشارلي"}]},
    {spk:"User76",de:"Hallo Hannes, ich mag dein Motorrad, echt cool!",ar:"أهلاً هانيس، بحب موتوسيكلك، جامد فعلاً!",
     tokens:[{t:"Hallo Hannes,",ar:"أهلاً هانيس،"},{t:"ich mag",ar:"بحب"},{t:"dein Motorrad,",ar:"موتوسيكلك،"},{t:"echt cool!",ar:"جامد فعلاً!"}]},
    {spk:"User76",de:"Wann machen wir eine Tour zusammen? Auch euer Familienfoto ist sehr schön.",ar:"إمتى نعمل جولة مع بعض؟ وصورة عيلتكم جميلة قوي.",
     tokens:[{t:"Wann machen wir",ar:"إمتى نعمل"},{t:"eine Tour zusammen?",ar:"جولة مع بعض؟"},{t:"Auch euer Familienfoto",ar:"وصورة عيلتكم"},{t:"ist sehr schön.",ar:"جميلة قوي"}]},
    {spk:"Anna",de:"Hallo Mara, hallo Hannes, toll: Lena und ihre Geige!",ar:"أهلاً مارا، أهلاً هانيس، رهيب: لينا وكمانها!",
     tokens:[{t:"Hallo Mara,",ar:"أهلاً مارا،"},{t:"hallo Hannes,",ar:"أهلاً هانيس،"},{t:"toll:",ar:"رهيب:"},{t:"Lena",ar:"لينا"},{t:"und ihre Geige!",ar:"وكمانها!"}]},
    {spk:"Anna",de:"Wie lange spielt sie schon? Unsere Tochter Nadine spielt jetzt Saxofon, seit 4 Wochen.",ar:"من إمتى وهي بتعزف؟ بنتنا نادين بقالها 4 أسابيع بتعزف ساكسفون.",
     tokens:[{t:"Wie lange",ar:"من إمتى"},{t:"spielt sie schon?",ar:"وهي بتعزف؟"},{t:"Unsere Tochter",ar:"بنتنا"},{t:"Nadine spielt jetzt",ar:"نادين دلوقتي بتعزف"},{t:"Saxofon,",ar:"ساكسفون،"},{t:"seit 4 Wochen.",ar:"بقالها 4 أسابيع"}]}
  ]},
  {scene:"C",title:"Höflichkeit — الأدب في الكلام 🙏",lines:[
    {spk:"Text",de:"unhöflich: Ich will einen Termin!",ar:"غير مؤدب: عايز ميعاد!",
     tokens:[{t:"unhöflich:",ar:"غير مؤدب:"},{t:"Ich will",ar:"عايز"},{t:"einen Termin!",ar:"ميعاد!"}]},
    {spk:"Text",de:"höflich: Kann ich bitte einen Termin haben? Ich möchte bitte einen Termin.",ar:"مؤدب: ممكن ميعاد لو سمحت؟ عايز ميعاد لو سمحت.",
     tokens:[{t:"höflich:",ar:"مؤدب:"},{t:"Kann ich bitte",ar:"ممكن لو سمحت"},{t:"einen Termin haben?",ar:"ميعاد؟"},{t:"Ich möchte bitte",ar:"عايز لو سمحت"},{t:"einen Termin.",ar:"ميعاد"}]},
    {spk:"Text",de:"sehr höflich: Ich hätte gern einen Termin.",ar:"مؤدب جداً: عايز ميعاد لو سمحت.",
     tokens:[{t:"sehr höflich:",ar:"مؤدب جداً:"},{t:"Ich hätte gern",ar:"عايز"},{t:"einen Termin.",ar:"ميعاد"}]},
    {spk:"Text",de:"Ein Telefongespräch vorbereiten: Überlegen Sie vorher, was Sie brauchen.",ar:"جهّز نفسك للمكالمة: فكّر قبل كده في إيه اللي محتاجه.",
     tokens:[{t:"Ein Telefongespräch",ar:"مكالمة تليفونية"},{t:"vorbereiten:",ar:"تجهيز:"},{t:"Überlegen Sie vorher,",ar:"فكّر قبل كده،"},{t:"was Sie brauchen.",ar:"إيه اللي محتاجه"}]},
    {spk:"Text",de:"Notieren Sie vor dem Gespräch Wörter und Fragen.",ar:"اكتب كلمات وأسئلة قبل المكالمة.",
     tokens:[{t:"Notieren Sie",ar:"اكتب"},{t:"vor dem Gespräch",ar:"قبل المكالمة"},{t:"Wörter und Fragen.",ar:"كلمات وأسئلة"}]}
  ]}
];

// Grammar topics
var GR_DATA5 = [
  {
    id:0,
    title:"Uhrzeit — الوقت والساعة",
    sections:[
      {tag:"القاعدة",title:"طريقتين لقول الوقت",
       content:"الوقت في الألماني بيتقال بطريقتين. inoffiziell، يعني غير رسمية، للحياة اليومية مع الناس، زي halb acht. و offiziell، رسمية، للمواعيد والجداول، زي sieben Uhr dreißig. المعنى واحد، اللي بيحدد هو انت واقف فين ومع مين. جرب تقول الساعة دلوقتي بالطريقتين.",
       table:{headers:["الوقت","inoffiziell","offiziell"],rows:[
         ["14:45","Es ist Viertel vor drei.","Es ist vierzehn Uhr fünfundvierzig."],
         ["13:30","Es ist halb zwei.","Es ist dreizehn Uhr dreißig."],
         ["9:10","Es ist zehn nach neun.","Es ist neun Uhr zehn."],
         ["12:58","Es ist kurz vor eins.","Es ist zwölf Uhr achtundfünfzig."]
       ]}},
      {tag:"تفاصيل غير رسمي",title:"طريقة inoffiziell",
       rules:[
         {de:"Viertel vor + الساعة التالية",ar:"ربع إلا — Viertel vor vier = 3:45"},
         {de:"Viertel nach + الساعة الحالية",ar:"وربع — Viertel nach vier = 4:15"},
         {de:"halb + الساعة التالية",ar:"ونص (بيتحسب للساعة الجاية) — halb fünf = 4:30"},
         {de:"kurz vor / kurz nach",ar:"قبل / بعد بشوية"}
       ]},
      {tag:"مهم",title:"الوحدات الزمنية",
       rules:[
         {de:"60 Sekunden = 1 Minute",ar:"60 ثانية = دقيقة"},
         {de:"30 Minuten = eine halbe Stunde",ar:"30 دقيقة = نص ساعة"},
         {de:"60 Minuten = 1 Stunde",ar:"60 دقيقة = ساعة"}
       ]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"14:45 — إزاي تقولها غير رسمي؟",opts:["Es ist Viertel vor drei.","Es ist Viertel nach drei.","Es ist halb drei.","Es ist drei Uhr."],ans:0,explain:"14:45 = 3 إلا ربع → Es ist Viertel vor drei."},
      {type:"mc",cat:"اختيار من متعدد",q:"13:30 — إزاي تقولها غير رسمي؟",opts:["Es ist ein Uhr dreißig.","Es ist halb zwei.","Es ist halb eins.","Es ist Viertel vor zwei."],ans:1,explain:"13:30 = 1:30 = نص لاتنين → Es ist halb zwei."},
      {type:"mc",cat:"اختيار من متعدد",q:"ما معنى 'kurz vor vier'؟",opts:["الساعة أربعة بالظبط","الساعة قربت أربعة","الساعة أربعة وربع","الساعة أربعة ونص"],ans:1,explain:"kurz vor = قبل بشوية → قربت الساعة أربعة"},
      {type:"fill",cat:"أكمل الجملة",q:"Es ist ___ nach neun. (عشرة دقايق)",opts:["zehn","zwanzig","halb","Viertel"],ans:0,explain:"zehn nach neun = 9 وعشرة"},
      {type:"mc",cat:"صح أم خطأ",q:"halb fünf = 5:30؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! halb fünf = 4:30 (نص الساعة اللي جاية)"},
      {type:"trans",cat:"ترجمة",q:"60 ثانية = دقيقة واحدة",opts:["60 Sekunden sind eine Minute.","60 Minuten sind eine Stunde.","60 Sekunden sind eine Stunde.","30 Sekunden sind eine Minute."],ans:0,explain:"60 Sekunden = 1 Minute"},
      {type:"mc",cat:"اختيار من متعدد",q:"9:10 بالرسمي؟",opts:["Neun Uhr zehn.","Zehn nach neun.","Neun Uhr eins.","Zehn Uhr neun."],ans:0,explain:"الرسمي: الساعة ثم الدقايق مباشرة → Neun Uhr zehn."}
    ]
  },
  {
    id:1,
    title:"Termine — المواعيد والاتفاقات",
    sections:[
      {tag:"القاعدة",title:"طلب موعد بأدب",
       content:"درجة الأدب بتفرق جامد وانت بتطلب موعد. Ich will einen Termin بتتسمع كأنها أمر، وناس كتير بتاخد منها موقف. الأحسن Kann ich bitte einen Termin haben؟ ولو عايز أدب زيادة، في الشغل أو عند الدكتور، قول Ich hätte gern einen Termin. كل ما الكلام يبقى ألطف، الانطباع يبقى أحسن. جرب تطلب موعد بأدب دلوقتي.",
       rules:[
         {de:"Ich hätte gern einen Termin.",ar:"عايز ميعاد لو سمحت. (مؤدب جداً)"},
         {de:"Haben Sie am Montag einen Termin frei?",ar:"عندك ميعاد فاضي يوم الاتنين؟"},
         {de:"Geht es am Montag um drei?",ar:"ينفع يوم الاتنين الساعة 3؟"},
         {de:"Ja, das geht.",ar:"أيوه، ينفع."},
         {de:"Nein, das geht leider nicht.",ar:"لأ، للأسف مش هينفع."}
       ]},
      {tag:"Zeitangaben",title:"am / um / von...bis",
       table:{headers:["السؤال","المثال"],rows:[
         ["Wann? (إمتى؟)","am Montag, am Vormittag, um drei Uhr"],
         ["Wie lange? (لحد إمتى؟)","von Sonntag bis Dienstag, von 9 bis 17 Uhr"]
       ]}}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"أنهي جملة أكتر أدب؟",opts:["Ich will einen Termin!","Kann ich bitte einen Termin haben?","Ich hätte gern einen Termin.","Termin, bitte!"],ans:2,explain:"Ich hätte gern... = أكتر جملة مؤدبة"},
      {type:"fill",cat:"أكمل الجملة",q:"___ Montag habe ich einen Termin.",opts:["Am","Um","Von","In"],ans:0,explain:"am + يوم الأسبوع → am Montag"},
      {type:"fill",cat:"أكمل الجملة",q:"Ich arbeite ___ 9 ___ 17 Uhr.",opts:["von / bis","am / um","um / bis","von / um"],ans:0,explain:"von...bis = من...لـ → von 9 bis 17 Uhr"},
      {type:"mc",cat:"اختيار من متعدد",q:"'Geht es am Montag um drei?' معناها؟",opts:["فين الموعد؟","ينفع يوم الاتنين الساعة 3؟","إمتى الموعد؟","مين هيحضر؟"],ans:1,explain:"Geht es = ينفع / يصح — بيسأل عن موافقة على موعد"},
      {type:"mc",cat:"صح أم خطأ",q:"'Nein, das geht leider nicht.' = موافقة على الموعد؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! دي رفض للموعد — 'للأسف مش هينفع'"}
    ]
  },
  {
    id:2,
    title:"Possessivartikel — ضمائر الملكية",
    sections:[
      {tag:"القاعدة",title:"mein/meine — بتاعي",
       content:"ضمير الملكية زي mein بيتحرك على حسب تلات حاجات. الضمير نفسه، ich ولا du ولا er، وجنس الاسم اللي جاي بعده، والحالة، Nominativ ولا Akkusativ. عشان كده mein Vater، و meine Mutter، لأن الأب مذكر والأم مؤنث. جرب تقول حد من عيلتك بضمير الملكية الصح.",
       table:{headers:["الضمير","der (مذكر)","das (محايد)","die (مؤنث/جمع)"],rows:[
         ["ich","mein","mein","meine"],
         ["du","dein","dein","deine"],
         ["er/es","sein","sein","seine"],
         ["sie","ihr","ihr","ihre"],
         ["wir","unser","unser","unsere"],
         ["ihr","euer","euer","eure"],
         ["sie/Sie","ihr/Ihr","ihr/Ihr","ihre/Ihre"]
       ]}},
      {tag:"Nominativ / Akkusativ",title:"التغيير في Akkusativ (مذكر فقط)",
       table:{headers:["الحالة","der (مذكر)","das (محايد)","die (مؤنث)"],rows:[
         ["Nominativ","mein Sohn","mein Kind","meine Tochter"],
         ["Akkusativ","meinen Sohn","mein Kind","meine Tochter"]
       ]},
       note:"في Akkusativ، برضه المذكر بس هو اللي بيتغير. mein بتبقى meinen، زي Ich sehe meinen Vater. ودي مش قاعدة جديدة خالص، هي نفس حكاية ein و kein اللي خدناها قبل كده. نفس الفكرة بتتكرر مع كل ضمير ملكية. جرب انت تعمل جملة فيها مفعول به مذكر."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Das ist ___ Bruder. (بتاعي، مذكر، Nominativ)",opts:["mein","meine","meinen","meiner"],ans:0,explain:"مذكر Nominativ → mein: Das ist mein Bruder."},
      {type:"mc",cat:"اختيار من متعدد",q:"Ich sehe ___ Bruder. (بتاعي، مذكر، Akkusativ)",opts:["mein","meine","meinen","meiner"],ans:2,explain:"مذكر Akkusativ → meinen: Ich sehe meinen Bruder."},
      {type:"mc",cat:"اختيار من متعدد",q:"Das ist ___ Auto. (بتاعها، محايد)",opts:["ihr","ihre","ihren","ihrer"],ans:0,explain:"محايد → ihr (لا تتغير): Das ist ihr Auto."},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Schwester wohnt in Berlin. (بتاعك)",opts:["Dein","Deine","Deinen","Deiner"],ans:1,explain:"مؤنث → deine: Deine Schwester wohnt in Berlin."},
      {type:"mc",cat:"اختيار من متعدد",q:"Wir besuchen ___ Großeltern. (بتاعنا، جمع)",opts:["unser","unsere","unseren","unserer"],ans:1,explain:"جمع → unsere: Wir besuchen unsere Großeltern."},
      {type:"fill",cat:"أكمل الجملة",q:"Ist das ___ Handy? (بتاعك)",opts:["dein","deine","deinen","deiner"],ans:0,explain:"Handy محايد → dein: Ist das dein Handy?"},
      {type:"mc",cat:"صح أم خطأ",q:"'Ich sehe mein Bruder.' — هل ده صح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! Bruder مذكر Akkusativ → meinen: Ich sehe meinen Bruder."},
      {type:"trans",cat:"ترجمة",q:"دي عيلتهم.",opts:["Das ist ihre Familie.","Das ist ihr Familie.","Das ist ihren Familie.","Das ist seine Familie."],ans:0,explain:"Familie مؤنث → ihre: Das ist ihre Familie."}
    ]
  },
  {
    id:3,
    title:"Modalverben — الأفعال المساعدة",
    sections:[
      {tag:"القاعدة",title:"können / müssen / wollen",
       table:{headers:["الضمير","können (يقدر)","müssen (لازم)","wollen (عايز)"],rows:[
         ["ich","kann","muss","will"],
         ["du","kannst","musst","willst"],
         ["er/sie/es","kann","muss","will"],
         ["wir","können","müssen","wollen"],
         ["ihr","könnt","müsst","wollt"],
         ["sie/Sie","können","müssen","wollen"]
       ]}},
      {tag:"ترتيب الجملة",title:"Modalverben في Satzklammer",
       content:"مع الأفعال المساعدة زي Modalverb، الفعل المساعد بيقف في الموضع التاني. والفعل الأساسي بيروح آخر الجملة، وبيفضل على حالته الأصلية Infinitiv، من غير أي تصريف. Ich kann gut Deutsch sprechen. الفعلين كأنهم قوس حوالين الجملة، بيمسكوا الكلام من الطرفين. جرب تقول جملة فيها kann وفعل في الآخر.",
       rules:[
         {de:"Wir können nicht ins Kino gehen.",ar:"إحنا مش نقدر نروح السينما."},
         {de:"Wollen wir zum Yoga gehen?",ar:"عايزين نروح اليوجا؟"},
         {de:"Ich muss jeden Tag arbeiten.",ar:"لازم أشتغل كل يوم."},
         {de:"Kannst du morgen kommen?",ar:"تقدر تيجي بكرة؟"}
       ]},
      {tag:"جملة سؤال",title:"Ja/Nein-Frage مع Modalverb",
       table:{headers:["النوع","الموضع 1","الموضع 2","آخر الجملة"],rows:[
         ["جملة عادية","Wir","können","nicht ins Kino gehen."],
         ["سؤال Ja/Nein","Wollen","wir","zum Yoga gehen?"]
       ]}}
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Ich ___ heute nicht kommen. (لازم — ich)",opts:["muss","musst","müssen","müsst"],ans:0,explain:"müssen مع ich → muss: Ich muss heute nicht kommen."},
      {type:"fill",cat:"أكمل الجملة",q:"___ du morgen kommen? (تقدر — du)",opts:["Kann","Kannst","Können","Könnt"],ans:1,explain:"können مع du → kannst: Kannst du morgen kommen?"},
      {type:"fill",cat:"أكمل الجملة",q:"Wir ___ ins Kino gehen. (عايزين — wir)",opts:["will","willst","wollen","wollt"],ans:2,explain:"wollen مع wir → wollen: Wir wollen ins Kino gehen."},
      {type:"order",cat:"رتّب الكلمات",q:"رتّب: können / wir / gehen / nicht / ins Kino",opts:["Wir können nicht ins Kino gehen.","Können wir nicht ins Kino gehen.","Wir nicht können ins Kino gehen.","Ins Kino wir können nicht gehen."],ans:0,explain:"Modalverb في الموضع 2 والفعل الأساسي آخر الجملة → Wir können nicht ins Kino gehen."},
      {type:"order",cat:"رتّب الكلمات",q:"رتّب: wollen / wir / gehen / zum Yoga",opts:["Wollen wir zum Yoga gehen?","Wir wollen zum Yoga gehen.","Zum Yoga wollen wir gehen.","Gehen wollen wir zum Yoga?"],ans:0,explain:"سؤال Ja/Nein: Modalverb في الموضع 1 → Wollen wir zum Yoga gehen?"},
      {type:"mc",cat:"اختيار من متعدد",q:"أين الفعل الأساسي (Infinitiv) في الجملة؟",opts:["الموضع الأول","الموضع الثاني","آخر الجملة","بعد الفاعل مباشرة"],ans:2,explain:"الفعل الأساسي دايماً في آخر الجملة مع Modalverben"},
      {type:"trans",cat:"ترجمة",q:"لازم أشتغل كل يوم.",opts:["Ich muss jeden Tag arbeiten.","Ich kann jeden Tag arbeiten.","Ich will jeden Tag arbeiten.","Ich arbeite muss jeden Tag."],ans:0,explain:"müssen = لازم → Ich muss jeden Tag arbeiten."},
      {type:"mc",cat:"صح أم خطأ",q:"'Sie können Deutsch sprechen gut.' — صح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! الفعل الأساسي آخر الجملة → Sie können gut Deutsch sprechen."}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ5 = [
  {type:"mc",section:"الوقت — Uhrzeit",q:"14:45 غير رسمي؟",opts:["Viertel vor drei","Viertel nach drei","halb drei","drei Uhr"],a:"Viertel vor drei"},
  {type:"mc",section:"الوقت — Uhrzeit",q:"13:30 غير رسمي؟",opts:["ein Uhr dreißig","halb zwei","halb eins","Viertel vor zwei"],a:"halb zwei"},
  {type:"mc",section:"الوقت — Uhrzeit",q:"ما معنى 'pünktlich'؟",opts:["متأخر","في الموعد بالظبط","بدري جداً","غداً"],a:"في الموعد بالظبط"},
  {type:"mc",section:"الوقت — Uhrzeit",q:"60 Sekunden = ؟",opts:["Stunde","Minute","Tag","Woche"],a:"Minute"},
  {type:"mc",section:"العيلة — Familie",q:"ما معنى die Geschwister؟",opts:["الأبناء","الإخوة والأخوات","الأجداد","الأصدقاء"],a:"الإخوة والأخوات"},
  {type:"mc",section:"العيلة — Familie",q:"ما معنى ledig؟",opts:["متجوز","مطلق","أعزب","أرمل"],a:"أعزب"},
  {type:"mc",section:"العيلة — Familie",q:"ما معنى die Großeltern؟",opts:["الوالدين","الأجداد","الأحفاد","الأقارب"],a:"الأجداد"},
  {type:"mc",section:"المواعيد — Termine",q:"ما أكتر جملة أدب لطلب موعد؟",opts:["Ich will einen Termin!","Termin, bitte!","Ich hätte gern einen Termin.","Gib mir einen Termin!"],a:"Ich hätte gern einen Termin."},
  {type:"mc",section:"المواعيد — Termine",q:"ما معنى 'Auf Wiederhören'؟",opts:["أهلاً","مع السلامة (تليفون)","شكراً","آسف"],a:"مع السلامة (تليفون)"},
  {type:"mc",section:"ضمائر الملكية",q:"Das ist ___ Bruder. (بتاعي، Nominativ)",opts:["mein","meine","meinen","meiner"],a:"mein"},
  {type:"mc",section:"ضمائر الملكية",q:"Ich sehe ___ Bruder. (بتاعي، Akkusativ)",opts:["mein","meine","meinen","meiner"],a:"meinen"},
  {type:"mc",section:"ضمائر الملكية",q:"Das ist ___ Auto. (بتاعها)",opts:["ihr","ihre","ihren","ihrer"],a:"ihr"},
  {type:"mc",section:"ضمائر الملكية",q:"Wir besuchen ___ Großeltern. (بتاعنا)",opts:["unser","unsere","unseren","unserer"],a:"unsere"},
  {type:"mc",section:"Modalverben",q:"Ich ___ heute arbeiten. (لازم)",opts:["muss","musst","müssen","müsst"],a:"muss"},
  {type:"mc",section:"Modalverben",q:"___ du morgen kommen? (تقدر)",opts:["Kann","Kannst","Können","Könnt"],a:"Kannst"},
  {type:"mc",section:"Modalverben",q:"Wir ___ ins Kino gehen. (عايزين)",opts:["will","willst","wollen","wollt"],a:"wollen"},
  {type:"mc",section:"Modalverben",q:"أين الفعل الأساسي في جملة Modalverb؟",opts:["الأول","الثاني","آخر الجملة","مش موجود"],a:"آخر الجملة"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'schade'؟",opts:["فرحان","للأسف / يا خسارة","تمام","صح"],a:"للأسف / يا خسارة"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'Macht nichts.'؟",opts:["مش مهم / معلش","مهم جداً","أكيد لأ","للأسف"],a:"مش مهم / معلش"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'Tut mir leid.'؟",opts:["مبروك","آسف","شكراً","أهلاً"],a:"آسف"},
  {type:"mc",section:"الهوايات",q:"ما معنى 'Geige spielen'؟",opts:["يعزف بيانو","يعزف كمان","يعزف جيتار","يغني"],a:"يعزف كمان"},
  {type:"mc",section:"الحياة اليومية",q:"ما معنى 'die Mensa'؟",opts:["المكتبة","مطعم الجامعة","الفصل","المختبر"],a:"مطعم الجامعة"},
  {type:"mc",section:"الحياة اليومية",q:"ما معنى 'der Stress'؟",opts:["الراحة","الضغط / التوتر","الفرح","النوم"],a:"الضغط / التوتر"},
];
