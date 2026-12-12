// Lesson 10 — Studium und Beruf
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W10 = [
  // ── Arbeit ──
  {de:"arbeitslos",       ar:"عاطل عن العمل",             cat:"arbeit10",                                     ex:"Ich bin schon drei Monate arbeitslos.", exar:"أنا عاطل من 3 شهور."},
  {de:"der Arbeitsplatz", ar:"مكان العمل / الوظيفة",      cat:"arbeit10",  art:"der", pl:"die Arbeitsplätze", ex:"Ich habe einen neuen Arbeitsplatz.",   exar:"عندي مكان شغل جديد."},
  {de:"die Stelle",       ar:"الوظيفة",                   cat:"arbeit10",  art:"die", pl:"die Stellen",      ex:"Ist die Stelle als Koch noch frei?",   exar:"وظيفة الشيف لسه فاضية؟"},
  {de:"der Job",          ar:"الشغلانة",                  cat:"arbeit10",  art:"der", pl:"die Jobs",         ex:"Ich suche einen Job.",                 exar:"بدور على شغلانة."},
  {de:"der Saison-Job",   ar:"شغل موسمي",                 cat:"arbeit10",  art:"der", pl:"die Saison-Jobs",  ex:"Ich suche einen Saison-Job für den Sommer.", exar:"بدور على شغل موسمي للصيف."},
  {de:"die Karriere",     ar:"المسار الوظيفي",            cat:"arbeit10",  art:"die", pl:"die Karrieren",    ex:"Ich will Karriere machen.",            exar:"عايز أعمل مسار وظيفي كويس."},
  {de:"verdienen",        ar:"يكسب (فلوس)",               cat:"arbeit10",                                     ex:"Ich verdiene viel Geld.",              exar:"باكسب فلوس كتير."},
  {de:"das Projekt",      ar:"المشروع",                   cat:"arbeit10",  art:"das", pl:"die Projekte",     ex:"Wir haben ein neues Projekt.",        exar:"عندنا مشروع جديد."},
  {de:"die Aufgabe",      ar:"المهمة",                    cat:"arbeit10",  art:"die", pl:"die Aufgaben",     ex:"Das ist meine Aufgabe.",               exar:"دي مهمتي."},
  {de:"die Bewerbung",    ar:"طلب التوظيف",               cat:"arbeit10",  art:"die", pl:"die Bewerbungen",  ex:"Ich habe eine Bewerbung geschrieben.", exar:"كتبت طلب توظيف."},
  {de:"das Profil",       ar:"الملف الشخصي",              cat:"arbeit10",  art:"das", pl:"die Profile",      ex:"Der Hotelchef hat mein Profil gesehen.", exar:"مدير الفندق شاف ملفي الشخصي."},
  {de:"das Internet",     ar:"الإنترنت",                  cat:"arbeit10",  art:"das",                        ex:"Ich habe eine Anzeige im Internet gelesen.", exar:"قريت إعلان على الإنترنت."},
  {de:"durch",            ar:"عن طريق",                   cat:"arbeit10",                                     ex:"Ich habe die Stelle durch ein Job-Portal gefunden.", exar:"لقيت الوظيفة عن طريق موقع توظيف."},
  {de:"der Feierabend",   ar:"آخر اليوم / خلاص الشغل",     cat:"arbeit10",  art:"der",                         ex:"Jetzt habe ich Feierabend.",           exar:"دلوقتي خلصت شغل."},
  {de:"Urlaub nehmen",    ar:"ياخد إجازة",                 cat:"arbeit10",                                     ex:"Ich möchte Urlaub nehmen.",            exar:"عايز آخد إجازة."},
  // ── Berufe ──
  {de:"der Händler",      ar:"التاجر",                    cat:"berufe10",  art:"der", pl:"die Händler",      ex:"Die Händler verkaufen ihre Waren.",    exar:"التجار بيبيعوا بضاعتهم."},
  {de:"die Händlerin",    ar:"التاجرة",                   cat:"berufe10",  art:"die", pl:"die Händlerinnen", ex:"Sie ist eine bekannte Händlerin.",     exar:"هي تاجرة معروفة."},
  {de:"verkaufen",        ar:"يبيع",                      cat:"berufe10",                                     ex:"Die Händler verkaufen ihre Waren.",    exar:"التجار بيبيعوا بضاعتهم."},
  {de:"die Ware",         ar:"البضاعة",                   cat:"berufe10",  art:"die", pl:"die Waren",        ex:"Die Händler verkaufen ihre Waren.",    exar:"التجار بيبيعوا بضاعتهم."},
  {de:"der Künstler",     ar:"الفنان",                    cat:"berufe10",  art:"der", pl:"die Künstler",     ex:"Der Künstler malt ein Bild.",          exar:"الفنان بيرسم لوحة."},
  {de:"die Künstlerin",   ar:"الفنانة",                   cat:"berufe10",  art:"die", pl:"die Künstlerinnen",ex:"Die Künstlerin ist sehr bekannt.",     exar:"الفنانة مشهورة جداً."},
  {de:"malen",            ar:"يرسم",                      cat:"berufe10",                                     ex:"Der Künstler malt ein Bild.",          exar:"الفنان بيرسم لوحة."},
  {de:"der Professor",    ar:"الأستاذ الدكتور",           cat:"berufe10",  art:"der", pl:"die Professoren",  ex:"Der Professor hat immer nur geredet.", exar:"الدكتور كان بيتكلم بس طول الوقت."},
  {de:"die Professorin",  ar:"الدكتورة (أستاذة جامعة)",   cat:"berufe10",  art:"die", pl:"die Professorinnen", ex:"Die Professorin ist sehr nett.",     exar:"الدكتورة لطيفة جداً."},
  {de:"der Segellehrer",  ar:"مدرب الإبحار",              cat:"berufe10",  art:"der", pl:"die Segellehrer",  ex:"Der Segellehrer ist erfahren.",        exar:"مدرب الإبحار عنده خبرة."},
  {de:"die Segellehrerin",ar:"مدربة الإبحار",             cat:"berufe10",  art:"die", pl:"die Segellehrerinnen", ex:"Die Segellehrerin unterrichtet am Meer.", exar:"مدربة الإبحار بتعلم عند البحر."},
  {de:"segeln",           ar:"يبحر",                      cat:"berufe10",                                     ex:"Wir segeln am Wochenende.",            exar:"بنبحر في الويك إند."},
  {de:"der Sekretär",     ar:"السكرتير",                  cat:"berufe10",  art:"der", pl:"die Sekretäre",    ex:"Der Sekretär hat eine Bewerbung geschrieben.", exar:"السكرتير كتب طلب توظيف."},
  {de:"die Sekretärin",   ar:"السكرتيرة",                 cat:"berufe10",  art:"die", pl:"die Sekretärinnen",ex:"Die Firma hat eine Sekretärin gesucht.", exar:"الشركة كانت بتدور على سكرتيرة."},
  {de:"betreuen",         ar:"يرعى / يتابع",              cat:"berufe10",                                     ex:"Sie betreut die Kunden.",              exar:"بتتابع العملاء."},
  {de:"der Hotelchef",    ar:"مدير الفندق",               cat:"berufe10",  art:"der", pl:"die Hotelchefs",   ex:"Der Hotelchef hat mein Profil gesehen.", exar:"مدير الفندق شاف ملفي الشخصي."},
  {de:"die Hotelchefin",  ar:"مديرة الفندق",              cat:"berufe10",  art:"die", pl:"die Hotelchefinnen", ex:"Die Hotelchefin hat mich genommen.",  exar:"مديرة الفندق وظفتني."},
  // ── Arbeitsorte ──
  {de:"die Baustelle",    ar:"موقع البناء",               cat:"orte10",    art:"die", pl:"die Baustellen",   ex:"Er arbeitet auf der Baustelle.",       exar:"بيشتغل في موقع البناء."},
  {de:"die Computerfirma",ar:"شركة الكمبيوتر",            cat:"orte10",    art:"die", pl:"die Computerfirmen", ex:"Sie rufen bei der Computerfirma an.", exar:"بيتصلوا بشركة الكمبيوتر."},
  {de:"das Kaufhaus",     ar:"المول / المحل الكبير",      cat:"orte10",    art:"das", pl:"die Kaufhäuser",   ex:"Sie arbeitet im Kaufhaus.",            exar:"بتشتغل في المول."},
  {de:"die Werkstatt",    ar:"الورشة",                    cat:"orte10",    art:"die", pl:"die Werkstätten",  ex:"Der Mechaniker arbeitet in der Werkstatt.", exar:"الميكانيكي بيشتغل في الورشة."},
  // ── Studium ──
  {de:"das Studium",      ar:"الدراسة الجامعية",          cat:"studium10", art:"das", pl:"die Studien",      ex:"Ich mache mein Studium in Köln.",      exar:"باعمل دراستي في كولن."},
  {de:"das Semester",     ar:"الفصل الدراسي",             cat:"studium10", art:"das", pl:"die Semester",     ex:"Ich habe das Seminar im letzten Semester gemacht.", exar:"عملت السيمينار الترم اللي فات."},
  {de:"der Unterricht",   ar:"الحصة / المحاضرة",          cat:"studium10", art:"der",                        ex:"Der Unterricht war langweilig.",       exar:"المحاضرة كانت مملة."},
  {de:"die Prüfung",      ar:"الامتحان",                  cat:"studium10", art:"die", pl:"die Prüfungen",    ex:"Ich habe eine Prüfung.",               exar:"عندي امتحان."},
  {de:"die Statistik",    ar:"الإحصاء",                   cat:"studium10", art:"die", pl:"die Statistiken",  ex:"Ich lerne Statistik.",                 exar:"باذاكر إحصاء."},
  {de:"die Liste",        ar:"القائمة",                   cat:"studium10", art:"die", pl:"die Listen",       ex:"Ich mache eine Liste.",                exar:"باعمل قائمة."},
  {de:"fleißig",          ar:"مجتهد",                     cat:"studium10",                                    ex:"Echt fleißig!",                        exar:"مجتهد فعلاً!"},
  {de:"vorbei sein",      ar:"يخلص / ينتهي",              cat:"studium10",                                    ex:"Wann ist das Seminar vorbei?",         exar:"إمتى هينتهي السيمينار؟"},
  // ── am Telefon ──
  {de:"der Anruf",        ar:"المكالمة",                  cat:"telefon10", art:"der", pl:"die Anrufe",       ex:"Ich habe einen Anruf bekommen.",       exar:"استلمت مكالمة."},
  {de:"der Anschluss",    ar:"الخط (تليفون)",             cat:"telefon10", art:"der", pl:"die Anschlüsse",   ex:"Der Anschluss von Frau Stadler ist besetzt.", exar:"خط مدام ستادلر مشغول."},
  {de:"besetzt",          ar:"مشغول (الخط)",              cat:"telefon10",                                    ex:"Der Anschluss ist besetzt.",           exar:"الخط مشغول."},
  {de:"melden",           ar:"يرد / يعرّف بنفسه",         cat:"telefon10",                                    ex:"Sie melden sich am Telefon: Mein Name ist …", exar:"بترد في التليفون: اسمي..."},
  {de:"nachfragen",       ar:"يستفسر / يسأل تاني",        cat:"telefon10",                                    ex:"Ich frage lieber noch einmal nach.", exar:"الأحسن أسأل تاني."},
  {de:"verbinden",        ar:"يحول المكالمة",             cat:"telefon10",                                    ex:"Können Sie mich mit Frau Weiss verbinden?", exar:"ممكن تحولني لمدام فايس؟"},
  {de:"die Durchwahl",    ar:"الرقم الداخلي",             cat:"telefon10", art:"die", pl:"die Durchwahlen",  ex:"Können Sie mir die Durchwahl geben?",  exar:"ممكن تدّيني الرقم الداخلي؟"},
  {de:"Wie bitte?",       ar:"معلش، تاني؟",               cat:"telefon10",                                    ex:"Entschuldigung, wie bitte?",           exar:"معلش، ممكن تقول تاني؟"},
  {de:"Auf Wiederhören.", ar:"مع السلامة (في التليفون).",  cat:"telefon10",                                    ex:"Vielen Dank. Auf Wiederhören.",        exar:"شكراً جزيلاً. مع السلامة."},
  // ── Veranstaltungen ──
  {de:"die Veranstaltung",ar:"الفعالية",                  cat:"veranst10", art:"die", pl:"die Veranstaltungen", ex:"Das ist eine große Veranstaltung.",  exar:"دي فعالية كبيرة."},
  {de:"das Karussell",    ar:"الدولاب / الألعاب",         cat:"veranst10", art:"das", pl:"die Karusselle",   ex:"Man kann Karussell fahren.",           exar:"تقدر تركب الألعاب."},
  {de:"der Weihnachtsmarkt", ar:"سوق الكريسماس",          cat:"veranst10", art:"der", pl:"die Weihnachtsmärkte", ex:"Seit 1434 gibt es den Weihnachtsmarkt.", exar:"سوق الكريسماس موجود من سنة 1434."},
  {de:"die Attraktion",   ar:"عنصر الجذب / أهم حاجة",     cat:"veranst10", art:"die", pl:"die Attraktionen", ex:"Die Attraktion ist die Bühne im See.", exar:"أهم حاجة فيه المسرح في البحيرة."},
  {de:"die Bühne",        ar:"المسرح",                    cat:"veranst10", art:"die", pl:"die Bühnen",       ex:"Die Bühne ist im See.",                exar:"المسرح في البحيرة."},
  {de:"der Statist",      ar:"الكومبارس",                 cat:"veranst10", art:"der", pl:"die Statisten",    ex:"Er ist Statist in der Oper.",          exar:"هو كومبارس في الأوبرا."},
  {de:"die Statistin",    ar:"الكومبارس (مؤنث)",          cat:"veranst10", art:"die", pl:"die Statistinnen", ex:"Sie ist Statistin.",                   exar:"هي كومبارس."},
  {de:"der Zuschauer",    ar:"المتفرج",                   cat:"veranst10", art:"der", pl:"die Zuschauer",    ex:"Es gibt Platz für 7.000 Zuschauer.",   exar:"فيه مكان لـ 7000 متفرج."},
  {de:"die Zuschauerin",  ar:"المتفرجة",                  cat:"veranst10", art:"die", pl:"die Zuschauerinnen", ex:"Die Zuschauerin klatscht.",          exar:"المتفرجة بتصفق."},
  {de:"die Oper",         ar:"الأوبرا",                   cat:"veranst10", art:"die", pl:"die Opern",        ex:"Sie sehen berühmte Opern.",            exar:"بيتفرجوا على أوبرات مشهورة."},
  {de:"stattfinden",      ar:"يحصل / يقام (حدث)",         cat:"veranst10",                                    ex:"Das Festival findet jedes Jahr statt.", exar:"المهرجان بيتقام كل سنة."},
  // ── andere wichtige Wörter und Wendungen ──
  {de:"der Anfang",       ar:"البداية",                   cat:"wendungen10", art:"der", pl:"die Anfänge",   ex:"Am Anfang war es schwer.",             exar:"في البداية كان صعب."},
  {de:"das Ende",         ar:"النهاية",                   cat:"wendungen10", art:"das", pl:"die Enden",     ex:"Das ist das Ende.",                    exar:"دي النهاية."},
  {de:"die Heimat",       ar:"الوطن / بلدي",              cat:"wendungen10", art:"die",                      ex:"Jetzt bin ich wieder in der Heimat.",  exar:"دلوقتي رجعت بلدي تاني."},
  {de:"das Ausland",      ar:"برا / الخارج",              cat:"wendungen10", art:"das",                      ex:"Viele Besucher kommen auch aus dem Ausland.", exar:"زوار كتير بيجوا من برا كمان."},
  {de:"beide",            ar:"الاتنين",                   cat:"wendungen10",                                 ex:"Beide haben eine Arbeit gefunden.",    exar:"الاتنين لقوا شغل."},
  {de:"berühmt",          ar:"مشهور",                     cat:"wendungen10",                                 ex:"Das ist ein berühmtes Festival.",      exar:"ده مهرجان مشهور."},
  {de:"eilig",            ar:"مستعجل",                    cat:"wendungen10",                                 ex:"Ich hatte es immer eilig.",            exar:"كنت دايماً مستعجل."},
  {de:"freundlich",       ar:"ودود",                      cat:"wendungen10",                                 ex:"Die Kollegen sind nett und freundlich.", exar:"الزملاء لطاف وودودين."},
  {de:"leer",             ar:"فاضي",                      cat:"wendungen10",                                 ex:"Der Kühlschrank war leer.",            exar:"التلاجة كانت فاضية."},
  {de:"normal",           ar:"عادي",                      cat:"wendungen10",                                 ex:"Das ist ganz normal.",                 exar:"ده عادي خالص."},
  {de:"fliegen",          ar:"يسافر بالطيارة",            cat:"wendungen10",                                 ex:"Lea ist nach Spanien geflogen.",       exar:"ليا سافرت إسبانيا بالطيارة."},
  {de:"früher",           ar:"زمان / قديماً",             cat:"wendungen10",                                 ex:"Früher bin ich jeden Tag gefahren.",   exar:"زمان كنت بسوق كل يوم."},
  {de:"insgesamt",        ar:"إجمالاً",                   cat:"wendungen10",                                 ex:"Das Fest dauert insgesamt 18 Tage.",   exar:"المهرجان بيستمر 18 يوم إجمالاً."},
  {de:"kaum",             ar:"بالكاد",                    cat:"wendungen10",                                 ex:"Ich habe kaum Zeit.",                  exar:"بالكاد عندي وقت."},
  {de:"laufen",           ar:"يمشي / يسير (أمور)",        cat:"wendungen10",                                 ex:"Das läuft gut.",                       exar:"الأمور ماشية كويس."},
  {de:"letzte",           ar:"الأخير / اللي فات",         cat:"wendungen10",                                 ex:"Im letzten Semester.",                 exar:"في الترم اللي فات."},
  {de:"wirklich",         ar:"فعلاً",                     cat:"wendungen10",                                 ex:"Es war wirklich ein schöner Tag!",     exar:"كان يوم حلو فعلاً!"},
  {de:"mal",              ar:"يلا / بس خليني",            cat:"wendungen10",                                 ex:"Okay, planen wir mal die Präsentation.", exar:"طيب، يلا نخطط للعرض."},
  {de:"die Nachrichten",  ar:"الأخبار",                   cat:"wendungen10", art:"die",                      ex:"Ich lese im Internet Nachrichten.",    exar:"باقرا أخبار على النت."},
  {de:"die Radiosendung", ar:"البرنامج الإذاعي",          cat:"wendungen10", art:"die", pl:"die Radiosendungen", ex:"Hören Sie die Radiosendung.",       exar:"اسمع البرنامج الإذاعي."},
  {de:"rund ums Jahr",    ar:"طول السنة",                 cat:"wendungen10",                                 ex:"Jobs rund ums Jahr.",                  exar:"شغلانات طول السنة."},
  {de:"der Spaziergang",  ar:"المشوار / التمشية",         cat:"wendungen10", art:"der", pl:"die Spaziergänge", ex:"Ich habe einen Spaziergang gemacht.", exar:"عملت تمشية."},
  {de:"der Tennisplatz",  ar:"ملعب التنس",                cat:"wendungen10", art:"der", pl:"die Tennisplätze", ex:"Ich bin zum Tennisplatz gefahren.",  exar:"رحت ملعب التنس."},
  {de:"trainieren",       ar:"يتمرن",                     cat:"wendungen10",                                 ex:"Ich trainiere im Fitness-Studio.",     exar:"باتمرن في الجيم."},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"lernen — gelernt", ar:"يتعلم / يذاكر — اتعلم", cat:"fragen10", conj:["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], ex:"Daniel hat sechs Stunden gelernt.", exar:"دانيال ذاكر ست ساعات."},
];

// Vocabulary categories
const CATS10 = [
  { key:"arbeit10",    name:"الشغل",                  icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"berufe10",    name:"المهن",                  icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"orte10",      name:"أماكن العمل",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"studium10",   name:"الدراسة الجامعية",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"telefon10",   name:"في التليفون",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"veranst10",   name:"الفعاليات والمهرجانات",  icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"wendungen10", name:"تعبيرات مهمة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#06b6d4", bg:"#ecfeff" },
  { key:"fragen10", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#f97316", bg:"#ffedd5" },
];

// Reading dialogues
var _RD_L10=[
  {scene:"A",title:"Der Weg zum Job 💼",lines:[
    {spk:"Felix M., 25",de:"Ich habe eine Anzeige im Internet gelesen und gleich meine Bewerbung geschickt. Vier Wochen später bin ich nach Berlin gekommen und arbeite jetzt hier als Krankenpfleger.",ar:"قريت إعلان على الإنترنت وبعت طلب توظيفي على طول. بعد أربع أسابيع جيت برلين ودلوقتي باشتغل هنا ممرض.",
     tokens:[{t:"Ich habe eine Anzeige",ar:"قريت إعلان"},{t:"im Internet gelesen",ar:"على الإنترنت"},{t:"und gleich",ar:"وعلى طول"},{t:"meine Bewerbung",ar:"طلب توظيفي"},{t:"geschickt.",ar:"بعته"},{t:"Vier Wochen später",ar:"بعد أربع أسابيع"},{t:"bin ich",ar:"جيت"},{t:"nach Berlin gekommen",ar:"برلين"},{t:"und arbeite jetzt hier",ar:"ودلوقتي باشتغل هنا"},{t:"als Krankenpfleger.",ar:"ممرض"}]},
    {spk:"Felix M., 25",de:"Das Krankenhaus ist gut und die Kollegen sind nett und freundlich. Meine Ehefrau habe ich auch hier kennengelernt.",ar:"المستشفى كويسة والزملاء لطاف وودودين. مراتي كمان اتعرفت عليها هنا.",
     tokens:[{t:"Das Krankenhaus ist gut",ar:"المستشفى كويسة"},{t:"und die Kollegen",ar:"والزملاء"},{t:"sind nett und freundlich.",ar:"لطاف وودودين"},{t:"Meine Ehefrau",ar:"مراتي"},{t:"habe ich auch hier",ar:"كمان هنا"},{t:"kennengelernt.",ar:"اتعرفت عليها"}]},
    {spk:"Lea S., 24",de:"Vor drei Jahren bin ich nach Spanien geflogen und ich bin dort geblieben. Ich habe in einem Hotel gearbeitet.",ar:"من تلات سنين سافرت إسبانيا بالطيارة وقعدت هناك. اشتغلت في فندق.",
     tokens:[{t:"Vor drei Jahren",ar:"من تلات سنين"},{t:"bin ich",ar:"سافرت"},{t:"nach Spanien geflogen",ar:"إسبانيا بالطيارة"},{t:"und ich bin",ar:"وقعدت"},{t:"dort geblieben.",ar:"هناك"},{t:"Ich habe",ar:"اشتغلت"},{t:"in einem Hotel",ar:"في فندق"},{t:"gearbeitet.",ar:"اشتغلت (arbeiten)"}]},
    {spk:"Lea S., 24",de:"Jetzt bin ich wieder in der Heimat und arbeite in einem Hotel im Zentrum. Die Stelle habe ich durch ein Job-Portal gefunden.",ar:"دلوقتي رجعت بلدي تاني وباشتغل في فندق في الوسط. لقيت الوظيفة عن طريق موقع توظيف.",
     tokens:[{t:"Jetzt bin ich wieder",ar:"دلوقتي رجعت تاني"},{t:"in der Heimat",ar:"بلدي"},{t:"und arbeite",ar:"وباشتغل"},{t:"in einem Hotel",ar:"في فندق"},{t:"im Zentrum.",ar:"في الوسط"},{t:"Die Stelle",ar:"الوظيفة"},{t:"habe ich",ar:"لقيتها"},{t:"durch ein Job-Portal",ar:"عن طريق موقع توظيف"},{t:"gefunden.",ar:"لقيت (finden)"}]},
    {spk:"Lea S., 24",de:"Der Hotelchef hat mein Profil gesehen und eine Nachricht geschrieben. Wir haben gesprochen und jetzt habe ich den Job.",ar:"مدير الفندق شاف ملفي الشخصي وبعتلي رسالة. اتكلمنا ودلوقتي عندي الشغلانة.",
     tokens:[{t:"Der Hotelchef",ar:"مدير الفندق"},{t:"hat mein Profil",ar:"شاف ملفي الشخصي"},{t:"gesehen",ar:"شاف (sehen)"},{t:"und eine Nachricht",ar:"وبعت رسالة"},{t:"geschrieben.",ar:"كتب (schreiben)"},{t:"Wir haben gesprochen",ar:"اتكلمنا"},{t:"und jetzt habe ich",ar:"ودلوقتي عندي"},{t:"den Job.",ar:"الشغلانة"}]},
    {spk:"Claudia L., 41",de:"Früher bin ich jeden Tag zwei Stunden zum Büro gefahren. Und abends dann wieder zwei Stunden zurück. Das war zu viel und ich hatte es immer eilig.",ar:"زمان كنت بسوق ساعتين للمكتب كل يوم. وبالليل برضو ساعتين رجوع. ده كان كتير قوي وكنت دايماً مستعجلة.",
     tokens:[{t:"Früher bin ich",ar:"زمان كنت"},{t:"jeden Tag",ar:"كل يوم"},{t:"zwei Stunden",ar:"ساعتين"},{t:"zum Büro gefahren.",ar:"بسوق للمكتب"},{t:"Und abends dann",ar:"وبالليل برضو"},{t:"wieder zwei Stunden",ar:"ساعتين"},{t:"zurück.",ar:"رجوع"},{t:"Das war zu viel",ar:"ده كان كتير قوي"},{t:"und ich hatte es",ar:"وكنت"},{t:"immer eilig.",ar:"دايماً مستعجلة"}]},
    {spk:"Claudia L., 41",de:"Dann habe ich in der Zeitung eine Anzeige gesehen und ich habe eine Bewerbung geschrieben.",ar:"وبعدين شفت إعلان في الجورنال وكتبت طلب توظيف.",
     tokens:[{t:"Dann habe ich",ar:"وبعدين"},{t:"in der Zeitung",ar:"في الجورنال"},{t:"eine Anzeige gesehen",ar:"شفت إعلان"},{t:"und ich habe",ar:"وكتبت"},{t:"eine Bewerbung",ar:"طلب توظيف"},{t:"geschrieben.",ar:"كتب (schreiben)"}]},
    {spk:"Claudia L., 41",de:"Die Firma hat eine Sekretärin gesucht und sie haben mich genommen. Jetzt brauche ich nur noch 15 Minuten zur Arbeit.",ar:"الشركة كانت بتدور على سكرتيرة ووظفوني. دلوقتي محتاجة بس 15 دقيقة لحد الشغل.",
     tokens:[{t:"Die Firma",ar:"الشركة"},{t:"hat eine Sekretärin",ar:"كانت بتدور على سكرتيرة"},{t:"gesucht",ar:"كانت بتدور على (suchen)"},{t:"und sie haben",ar:"ووظفوني"},{t:"mich genommen.",ar:"خدوني / وظفوني (nehmen)"},{t:"Jetzt brauche ich",ar:"دلوقتي محتاجة"},{t:"nur noch 15 Minuten",ar:"بس 15 دقيقة"},{t:"zur Arbeit.",ar:"لحد الشغل"}]},
    {spk:"Freddy K., 52",de:"Ich bin Koch und war zwei Jahre lang arbeitslos. Ich bin jede Woche zur Agentur für Arbeit gegangen, aber nichts ist passiert.",ar:"أنا شيف وكنت عاطل سنتين. كنت بروح وكالة العمل كل أسبوع، بس مفيش حاجة كانت بتحصل.",
     tokens:[{t:"Ich bin Koch",ar:"أنا شيف"},{t:"und war",ar:"وكنت"},{t:"zwei Jahre lang",ar:"سنتين"},{t:"arbeitslos.",ar:"عاطل"},{t:"Ich bin jede Woche",ar:"كنت كل أسبوع"},{t:"zur Agentur für Arbeit",ar:"وكالة العمل"},{t:"gegangen,",ar:"بروح"},{t:"aber nichts",ar:"بس مفيش حاجة"},{t:"ist passiert.",ar:"كانت بتحصل"}]},
    {spk:"Freddy K., 52",de:"Dann hat das Restaurant hier in der Straße einen Koch gesucht. Ich kenne die Chefin und habe sie gleich gefragt: 'Kann ich hier arbeiten?' Sie hat sofort 'Ja' gesagt.",ar:"وبعدين المطعم هنا في الشارع كان بيدور على شيف. باعرف الشيفة وسألتها على طول: 'أقدر أشتغل هنا؟' قالت 'أيوه' على طول.",
     tokens:[{t:"Dann hat das Restaurant",ar:"وبعدين المطعم"},{t:"hier in der Straße",ar:"هنا في الشارع"},{t:"einen Koch gesucht.",ar:"كان بيدور على شيف"},{t:"Ich kenne die Chefin",ar:"باعرف الشيفة"},{t:"und habe sie gleich",ar:"وسألتها على طول"},{t:"gefragt:",ar:"سألت (fragen):"},{t:"'Kann ich hier arbeiten?'",ar:"'أقدر أشتغل هنا؟'"},{t:"Sie hat sofort",ar:"قالت على طول"},{t:"'Ja' gesagt.",ar:"'أيوه'"}]}
  ]},
  {scene:"B",title:"Mein Tag — Lukas erzählt 📅",lines:[
    {spk:"Lukas",de:"Gestern habe ich zuerst geduscht und dann habe ich gefrühstückt – Kaffee und Müsli. Das Frühstück hat gut geschmeckt.",ar:"إمبارح استحميت الأول وبعدين فطرت — قهوة وموزلي. الفطار كان طعمه حلو.",
     tokens:[{t:"Gestern habe ich",ar:"إمبارح"},{t:"zuerst geduscht",ar:"استحميت الأول"},{t:"und dann",ar:"وبعدين"},{t:"habe ich gefrühstückt –",ar:"فطرت —"},{t:"Kaffee und Müsli.",ar:"قهوة وموزلي"},{t:"Das Frühstück",ar:"الفطار"},{t:"hat gut geschmeckt.",ar:"كان طعمه حلو"}]},
    {spk:"Lukas",de:"Dann war ich in der Uni-Bibliothek und habe den ganzen Tag gelernt. Am Abend war ich bei Nico und wir haben seinen Geburtstag gefeiert.",ar:"وبعدين كنت في مكتبة الجامعة وذاكرت طول اليوم. بالليل كنت عند نيكو واحتفلنا بعيد ميلاده.",
     tokens:[{t:"Dann war ich",ar:"وبعدين كنت"},{t:"in der Uni-Bibliothek",ar:"في مكتبة الجامعة"},{t:"und habe",ar:"وذاكرت"},{t:"den ganzen Tag",ar:"طول اليوم"},{t:"gelernt.",ar:"ذاكرت (lernen)"},{t:"Am Abend war ich",ar:"بالليل كنت"},{t:"bei Nico",ar:"عند نيكو"},{t:"und wir haben",ar:"واحتفلنا"},{t:"seinen Geburtstag",ar:"بعيد ميلاده"},{t:"gefeiert.",ar:"احتفلنا (feiern)"}]},
    {spk:"Lukas",de:"Hallo Florian, wie war deine Woche? Ich habe die ganze Woche nicht gearbeitet, das war toll. Und das Wetter war auch super!",ar:"أهلاً فلوريان، إزاي كان أسبوعك؟ أنا مشتغلتش طول الأسبوع، ده كان رهيب. والجو كمان كان رائع!",
     tokens:[{t:"Hallo Florian,",ar:"أهلاً فلوريان،"},{t:"wie war deine Woche?",ar:"إزاي كان أسبوعك؟"},{t:"Ich habe die ganze Woche",ar:"أنا طول الأسبوع"},{t:"nicht gearbeitet,",ar:"مشتغلتش"},{t:"das war toll.",ar:"ده كان رهيب"},{t:"Und das Wetter war auch",ar:"والجو كمان كان"},{t:"super!",ar:"رائع!"}]},
    {spk:"Lukas",de:"Ich bin jeden Tag ins Schwimmbad gegangen und ich habe drei Bücher gelesen! Am Dienstag habe ich mit Daniel Fußball gespielt.",ar:"كل يوم كنت بروح المسبح وقريت تلات كتب! يوم التلات لعبت كورة مع دانيال.",
     tokens:[{t:"Ich bin jeden Tag",ar:"كل يوم"},{t:"ins Schwimmbad gegangen",ar:"كنت بروح المسبح"},{t:"und ich habe",ar:"وقريت"},{t:"drei Bücher",ar:"تلات كتب"},{t:"gelesen!",ar:"قريت (lesen)!"},{t:"Am Dienstag",ar:"يوم التلات"},{t:"habe ich mit Daniel",ar:"لعبت مع دانيال"},{t:"Fußball gespielt.",ar:"كورة"}]},
    {spk:"Lukas",de:"Am Donnerstag habe ich Tina und Max getroffen. Wir waren im Café Stella. Warum bist du nicht auch gekommen? Hast du nicht mit Tina telefoniert?",ar:"يوم الخميس قابلت تينا وماكس. كنا في كافيه ستيلا. ليه إنت مجتش برضو؟ ماكلمتش تينا؟",
     tokens:[{t:"Am Donnerstag",ar:"يوم الخميس"},{t:"habe ich Tina und Max",ar:"قابلت تينا وماكس"},{t:"getroffen.",ar:"قابلت (treffen)"},{t:"Wir waren",ar:"كنا"},{t:"im Café Stella.",ar:"في كافيه ستيلا"},{t:"Warum bist du nicht",ar:"ليه إنت مجتش"},{t:"auch gekommen?",ar:"برضو؟"},{t:"Hast du nicht",ar:"ماكلمتش"},{t:"mit Tina telefoniert?",ar:"تينا؟"}]},
    {spk:"Lukas",de:"Am Samstag bin ich dann zu meinen Eltern gefahren. Das war auch schön. Jetzt bin ich wieder zu Hause und habe noch drei Tage frei.",ar:"يوم السبت بعدين رحت أهلي. ده كان حلو كمان. دلوقتي رجعت البيت تاني وعندي لسه تلات أيام فاضية.",
     tokens:[{t:"Am Samstag",ar:"يوم السبت"},{t:"bin ich dann",ar:"بعدين"},{t:"zu meinen Eltern",ar:"رحت أهلي"},{t:"gefahren.",ar:"رحت / رجعت (fahren)"},{t:"Das war auch schön.",ar:"ده كان حلو كمان"},{t:"Jetzt bin ich",ar:"دلوقتي"},{t:"wieder zu Hause",ar:"رجعت البيت تاني"},{t:"und habe noch",ar:"وعندي لسه"},{t:"drei Tage frei.",ar:"تلات أيام فاضية"}]}
  ]},
  {scene:"C",title:"Ich arbeite jeden Sommer … 🍦",lines:[
    {spk:"Text",de:"Ich arbeite jeden Sommer in einem Hotel an der Nordsee. Im Juli und August kommen besonders viele Leute.",ar:"باشتغل كل صيف في فندق على بحر الشمال. في يوليو وأغسطس بيجي ناس كتير قوي.",
     tokens:[{t:"Ich arbeite",ar:"باشتغل"},{t:"jeden Sommer",ar:"كل صيف"},{t:"in einem Hotel",ar:"في فندق"},{t:"an der Nordsee.",ar:"على بحر الشمال"},{t:"Im Juli und August",ar:"في يوليو وأغسطس"},{t:"kommen besonders",ar:"بيجي خصوصاً"},{t:"viele Leute.",ar:"ناس كتير"}]},
    {spk:"Text",de:"Ich muss in der Küche helfen und manchmal auch im Restaurant arbeiten. Die Arbeit ist anstrengend, aber sie macht Spaß.",ar:"لازم أساعد في المطبخ وأحياناً كمان أشتغل في المطعم. الشغل متعب، بس بيمتعني.",
     tokens:[{t:"Ich muss",ar:"لازم"},{t:"in der Küche",ar:"في المطبخ"},{t:"helfen",ar:"أساعد"},{t:"und manchmal auch",ar:"وأحياناً كمان"},{t:"im Restaurant arbeiten.",ar:"أشتغل في المطعم"},{t:"Die Arbeit ist",ar:"الشغل"},{t:"anstrengend,",ar:"متعب،"},{t:"aber sie macht",ar:"بس بيمتعني"},{t:"Spaß.",ar:"متعة — macht Spaß = ممتع"}]},
    {spk:"Text",de:"Ich mache um 6:00 Uhr das Frühstück und mache die Zimmer sauber. Mittags habe ich drei Stunden Pause und dann arbeite ich weiter.",ar:"باعمل الفطار الساعة 6 الصبح وبانضف الأوض. الضهر عندي 3 ساعات استراحة وبعدين بكمل شغل.",
     tokens:[{t:"Ich mache",ar:"باعمل"},{t:"um 6:00 Uhr",ar:"الساعة 6 الصبح"},{t:"das Frühstück",ar:"الفطار"},{t:"und mache die Zimmer",ar:"وبانضف الأوض"},{t:"sauber.",ar:"نضيف — sauber machen = ينضف"},{t:"Mittags habe ich",ar:"الضهر عندي"},{t:"drei Stunden Pause",ar:"3 ساعات استراحة"},{t:"und dann arbeite ich",ar:"وبعدين بكمل"},{t:"weiter.",ar:"شغل"}]},
    {spk:"Text",de:"Ich treffe viele Leute und ich verdiene auch gut.",ar:"باقابل ناس كتير وباكسب فلوس كويسة كمان.",
     tokens:[{t:"Ich treffe",ar:"باقابل"},{t:"viele Leute",ar:"ناس كتير"},{t:"und ich verdiene",ar:"وباكسب"},{t:"auch gut.",ar:"فلوس كويسة كمان"}]}
  ]},
  {scene:"D",title:"Am Telefon ☎️",lines:[
    {spk:"Petra Kottke",de:"Hotel am See, guten Tag. Sie sprechen mit Petra Kottke.",ar:"فندق البحيرة، نهارك سعيد. معاك بترا كوتكه.",
     tokens:[{t:"Hotel am See,",ar:"فندق البحيرة،"},{t:"guten Tag.",ar:"نهارك سعيد"},{t:"Sie sprechen",ar:"معاك"},{t:"mit Petra Kottke.",ar:"بترا كوتكه"}]},
    {spk:"Frederik Meier",de:"Guten Tag. Mein Name ist Frederik Meier. Kann ich bitte mit Frau Weiss sprechen?",ar:"نهارك سعيد. اسمي فريدريك ماير. ممكن أتكلم مع مدام فايس لو سمحتي؟",
     tokens:[{t:"Guten Tag.",ar:"نهارك سعيد"},{t:"Mein Name ist",ar:"اسمي"},{t:"Frederik Meier.",ar:"فريدريك ماير"},{t:"Kann ich bitte",ar:"ممكن"},{t:"mit Frau Weiss",ar:"مع مدام فايس"},{t:"sprechen?",ar:"أتكلم لو سمحتي؟"}]},
    {spk:"Petra Kottke",de:"Frau Weiss ist heute leider nicht da.",ar:"مدام فايس للأسف مش موجودة النهارده.",
     tokens:[{t:"Frau Weiss ist heute",ar:"مدام فايس النهارده"},{t:"leider nicht da.",ar:"للأسف مش موجودة"}]},
    {spk:"Frederik Meier",de:"Ah, okay. Können Sie mir die Durchwahl von Frau Weiss geben?",ar:"آه، طيب. ممكن تدّيني الرقم الداخلي بتاع مدام فايس؟",
     tokens:[{t:"Ah, okay.",ar:"آه، طيب"},{t:"Können Sie mir",ar:"ممكن تدّيني"},{t:"die Durchwahl",ar:"الرقم الداخلي"},{t:"von Frau Weiss geben?",ar:"بتاع مدام فايس؟"}]},
    {spk:"Petra Kottke",de:"Ja, natürlich. Das ist die 791.",ar:"أيوه، طبعاً. الرقم 791.",
     tokens:[{t:"Ja, natürlich.",ar:"أيوه، طبعاً"},{t:"Das ist die 791.",ar:"الرقم 791"}]},
    {spk:"Frederik Meier",de:"Vielen Dank.",ar:"شكراً جزيلاً.",
     tokens:[{t:"Vielen Dank.",ar:"شكراً جزيلاً"}]},
    {spk:"Petra Kottke",de:"Gerne. Auf Wiederhören.",ar:"العفو. مع السلامة.",
     tokens:[{t:"Gerne.",ar:"العفو"},{t:"Auf Wiederhören.",ar:"مع السلامة"}]},
    {spk:"Lukas Huber",de:"Firma Gollmann, Lukas Huber, guten Tag.",ar:"شركة جولمان، لوكاس هوبر، نهارك سعيد.",
     tokens:[{t:"Firma Gollmann,",ar:"شركة جولمان،"},{t:"Lukas Huber,",ar:"لوكاس هوبر،"},{t:"guten Tag.",ar:"نهارك سعيد"}]},
    {spk:"Laura Esposito",de:"Guten Tag. Mein Name ist Laura Esposito. Können Sie mich bitte mit Herrn Kowalczyk verbinden?",ar:"نهارك سعيد. اسمي لاورا إسبوزيتو. ممكن تحوّلني لأستاذ كوفالتشيك؟",
     tokens:[{t:"Guten Tag.",ar:"نهارك سعيد"},{t:"Mein Name ist",ar:"اسمي"},{t:"Laura Esposito.",ar:"لاورا إسبوزيتو"},{t:"Können Sie mich bitte",ar:"ممكن تحوّلني"},{t:"mit Herrn Kowalczyk",ar:"لأستاذ كوفالتشيك"},{t:"verbinden?",ar:"توصّلني بـ"}]},
    {spk:"Lukas Huber",de:"Entschuldigung, können Sie das bitte buchstabieren?",ar:"آسف، ممكن تتهجّي الاسم لو سمحتي؟",
     tokens:[{t:"Entschuldigung,",ar:"آسف،"},{t:"können Sie das bitte",ar:"ممكن لو سمحتي"},{t:"buchstabieren?",ar:"تتهجّيه؟"}]},
    {spk:"Laura Esposito",de:"Kowalczyk. K O W A L C Z Y K.",ar:"كوفالتشيك. K O W A L C Z Y K.",
     tokens:[{t:"Kowalczyk.",ar:"كوفالتشيك"},{t:"K O W A L C Z Y K.",ar:"الحروف"}]},
    {spk:"Lukas Huber",de:"Ah, danke.",ar:"آه، شكراً.",
     tokens:[{t:"Ah, danke.",ar:"آه، شكراً"}]},
    {spk:"Laura Esposito",de:"Ja, verbinden Sie mich bitte mit Herrn Kowalczyk.",ar:"أيوه، حوّلني لأستاذ كوفالتشيك لو سمحت.",
     tokens:[{t:"Ja, verbinden Sie mich",ar:"أيوه، حوّلني"},{t:"bitte mit Herrn Kowalczyk.",ar:"لأستاذ كوفالتشيك لو سمحت"}]},
    {spk:"Lukas Huber",de:"Gerne. Einen Moment.",ar:"حاضر. لحظة واحدة.",
     tokens:[{t:"Gerne.",ar:"حاضر"},{t:"Einen Moment.",ar:"لحظة واحدة"}]}
  ]}
];

// Grammar topics
var GR_DATA10 = [
  {
    id:0,
    title:"Partizip II — تكوين الماضي التام",
    sections:[
      {tag:"القاعدة",title:"الأفعال المنتظمة (regelmäßige Verben)",
       table:{headers:["الفعل","Partizip II"],rows:[
         ["machen","gemacht"],
         ["planen","geplant"],
         ["holen","geholt"],
         ["schmecken","geschmeckt"],
         ["reden","geredet"],
         ["arbeiten","gearbeitet"],
         ["warten","gewartet"]
       ]},
       note:"الفعل المنتظم عنده وصفة ثابتة في الماضي، بتمشي على كل الأفعال المنتظمة. ge في الأول، وبعدها الجذر زي ما هو، و t في الآخر. gelernt، و gemacht. تلات حاجات بس، مش أكتر، فمفيش حاجة تخوفك اصلاً. جرب اعملها مع فعل انت عارفه."},
      {tag:"القاعدة",title:"الأفعال اللي بتنتهي بـ -ieren",
       table:{headers:["الفعل","Partizip II"],rows:[
         ["recherchieren","recherchiert"],
         ["telefonieren","telefoniert"],
         ["studieren","studiert"],
         ["trainieren","trainiert"]
       ]},
       note:"الأفعال اللي بتنتهي بـ ieren عندها استثناء صغير. ما بتاخدش ge في الأول خالص، بس بتاخد t في الآخر. recherchieren بتبقى recherchiert، و studieren بتبقى studiert. فشيل ge من حسابك مع الأفعال دي، وحط t بس. جرب قولها مع فعل تاني بنفس النهاية."},
      {tag:"القاعدة",title:"الأفعال الشاذة (unregelmäßige Verben)",
       table:{headers:["الفعل","Partizip II"],rows:[
         ["finden","gefunden"],
         ["treffen","getroffen"],
         ["geben","gegeben"],
         ["nehmen","genommen"],
         ["schlafen","geschlafen"],
         ["essen","gegessen"],
         ["sehen","gesehen"],
         ["sprechen","gesprochen"],
         ["trinken","getrunken"],
         ["schreiben","geschrieben"],
         ["denken","gedacht"],
         ["wissen","gewusst"]
       ]},
       note:"الفعل الشاذ مش بيمشي على الوصفة. ge في الأول زي العادي، لكن الجذر نفسه بيتغير، والنهاية en. gesehen، و getrunken. مفيش قاعدة ثابتة تقولك الجذر هيبقى إيه، فالأشكال دي بتتحفظ واحدة واحدة. جرب تحفظ اتنين منهم النهارده."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"إيه Partizip II لـ 'machen'؟",opts:["gemacht","machte","gemachen","machst"],ans:0,explain:"فعل منتظم: ge + machen + t → gemacht"},
      {type:"mc",cat:"اختيار من متعدد",q:"إيه Partizip II لـ 'telefonieren'؟",opts:["getelefoniert","telefoniert","getelefonierte","telefonierte"],ans:1,explain:"أفعال -ieren من غير ge-: telefoniert"},
      {type:"mc",cat:"اختيار من متعدد",q:"إيه Partizip II لـ 'finden'؟",opts:["gefindet","gefunden","gefindt","findet"],ans:1,explain:"فعل شاذ: finden → gefunden"},
      {type:"mc",cat:"اختيار من متعدد",q:"إيه Partizip II لـ 'treffen'؟",opts:["getroffen","getreffen","getreffte","treffen"],ans:0,explain:"فعل شاذ: treffen → getroffen"},
      {type:"mc",cat:"اختيار من متعدد",q:"إيه Partizip II لـ 'denken'؟ (شاذ)",opts:["gedenkt","gedacht","gedankt","gedenken"],ans:1,explain:"denken شاذة خالص: denken → gedacht"},
      {type:"mc",cat:"صح أم خطأ",q:"الأفعال اللي بتنتهي بـ -ieren بتاخد ge- في الأول؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! أفعال -ieren من غير ge-: studiert مش gestudiert"}
    ]
  },
  {
    id:1,
    title:"Perfekt mit haben — الزمن التام بـ haben",
    sections:[
      {tag:"القاعدة",title:"تصريف haben + Partizip II",
       table:{headers:["المثال","haben","Partizip II"],rows:[
         ["Daniel","hat","sechs Stunden gelernt."],
         ["Tina","hat","für ein Seminar recherchiert."],
         ["Was","hast du heute","gemacht?"]
       ]},
       note:"في Perfekt، أغلب الأفعال بتاخد haben، وده الأصل. زي Ich habe gelernt. ولو انت شاكك ومش عارف تختار إيه، اختار haben، هتكون صح في أغلب الحالات. والاستثناءات قليلة، وهتلاقيها لوحدها. جرب انت تعمل جملة في الماضي بـ haben."},
      {tag:"ترتيب الجملة",title:"Satzklammer — القوس الفعلي",
       content:"في Perfekt الجملة بتبقى زي القوس. الفعل المساعد، haben أو sein، في المكان التاني. و Partizip II بيروح آخر الجملة خالص. Ich habe gestern Deutsch gelernt. حاجتين بينهم باقي الكلام، كأنهم بيمسكوا الجملة. جرب تحكي حاجة عملتها النهارده.",
       rules:[
         {de:"Der Professor hat immer nur geredet.",ar:"الدكتور كان بيتكلم بس طول الوقت."},
         {de:"Daniel hat sechs Stunden gelernt.",ar:"دانيال ذاكر 6 ساعات."}
       ]}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Daniel ___ sechs Stunden gelernt.",opts:["ist","hat","war","wird"],ans:1,explain:"lernen بياخد haben: hat gelernt"},
      {type:"mc",cat:"اختيار من متعدد",q:"Tina ___ für ein Seminar recherchiert.",opts:["ist","hat","war","sein"],ans:1,explain:"recherchieren بياخد haben"},
      {type:"fill",cat:"أكمل الجملة",q:"Was ___ du heute gemacht?",opts:["bist","hast","war","ist"],ans:1,explain:"machen بياخد haben: hast gemacht"},
      {type:"mc",cat:"صح أم خطأ",q:"في الـ Perfekt، الـ Partizip II بييجي في آخر الجملة؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! دي قاعدة الـ Satzklammer"}
    ]
  },
  {
    id:2,
    title:"Perfekt mit sein — أفعال الحركة والتغيير",
    sections:[
      {tag:"القاعدة",title:"Verben der Ortsveränderung — أفعال الانتقال من مكان لمكان",
       table:{headers:["الفعل","Partizip II","مثال"],rows:[
         ["fahren","ist gefahren","Claudia ist zwei Stunden zur Arbeit gefahren."],
         ["gehen","ist gegangen","Freddy ist zur Agentur gegangen."],
         ["kommen","ist gekommen","Felix ist nach Berlin gekommen."],
         ["fliegen","ist geflogen","Lea ist nach Spanien geflogen."]
       ]},
       note:"فيه فعلين شاذين بياخدوا sein في الماضي، رغم إنهم مش حركة خالص. bleiben، وصيغتها ist geblieben. و passieren، وصيغتها ist passiert. دول استثناءات، احفظهم زي ما هم، وما تطبقش عليهم قاعدة الحركة. جرب تقولهم في جملة صغيرة."},
      {tag:"القاعدة",title:"متى نستخدم sein؟",
       content:"sein بتيجي بدل haben مع تلات مجموعات. الأولى أفعال الحركة من مكان لمكان، زي fahren و gehen و kommen و fliegen و laufen. والتانية أفعال تغيير الحالة، زي aufstehen و einschlafen. والتالتة استثناءات بتتحفظ، bleiben و passieren و sein و werden. زي Ich bin nach Berlin gefahren، و Ich bin um sieben Uhr aufgestanden. لو فيه انتقال أو تغيير، فكر في sein الأول. جرب تحكي رحلة عملتها."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Claudia ___ zwei Stunden zur Arbeit gefahren.",opts:["hat","ist","war","hatte"],ans:1,explain:"fahren = حركة → ist gefahren"},
      {type:"mc",cat:"اختيار من متعدد",q:"Freddy ___ zur Agentur für Arbeit gegangen.",opts:["hat","ist","war","hatte"],ans:1,explain:"gehen = حركة → ist gegangen"},
      {type:"mc",cat:"اختيار من متعدد",q:"Lea ___ nach Spanien geflogen.",opts:["hat","ist","war","hatte"],ans:1,explain:"fliegen = حركة → ist geflogen"},
      {type:"mc",cat:"اختيار من متعدد",q:"Sie ___ zwei Jahre in Spanien geblieben. (bleiben — استثناء)",opts:["hat","ist","war","hatte"],ans:1,explain:"bleiben استثناء بياخد sein رغم إنه مش حركة: ist geblieben"},
      {type:"mc",cat:"اختيار من متعدد",q:"Es ___ nichts passiert. (passieren — استثناء)",opts:["hat","ist","war","hatte"],ans:1,explain:"passieren استثناء بياخد sein: ist passiert"},
      {type:"mc",cat:"صح أم خطأ",q:"كل أفعال الحركة بتاخد sein في الـ Perfekt؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! fahren, gehen, kommen, fliegen كلها بتاخد sein"},
      {type:"trans",cat:"ترجمة",q:"هو جه برلين.",opts:["Er ist nach Berlin gekommen.","Er hat nach Berlin gekommen.","Er ist nach Berlin gegangen.","Er hat nach Berlin gegangen."],ans:0,explain:"kommen = حركة → ist gekommen"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ10 = [
  {type:"mc",section:"الشغل",q:"ما معنى 'arbeitslos'؟",opts:["مشغول","عاطل عن العمل","متقاعد","موظف"],a:"عاطل عن العمل"},
  {type:"mc",section:"الشغل",q:"ما معنى 'die Bewerbung'؟",opts:["الراتب","طلب التوظيف","الإجازة","الترقية"],a:"طلب التوظيف"},
  {type:"mc",section:"الشغل",q:"ما معنى 'der Feierabend'؟",opts:["بداية الشغل","آخر اليوم / خلاص الشغل","يوم إجازة","موعد اجتماع"],a:"آخر اليوم / خلاص الشغل"},
  {type:"mc",section:"المهن",q:"ما معنى 'der Händler'؟",opts:["الفنان","التاجر","السكرتير","المدير"],a:"التاجر"},
  {type:"mc",section:"المهن",q:"ما معنى 'betreuen'؟",opts:["يبيع","يرعى / يتابع","يدرس","يسافر"],a:"يرعى / يتابع"},
  {type:"mc",section:"أماكن العمل",q:"ما معنى 'die Baustelle'؟",opts:["المكتب","موقع البناء","المصنع","المستودع"],a:"موقع البناء"},
  {type:"mc",section:"أماكن العمل",q:"ما معنى 'die Werkstatt'؟",opts:["الورشة","المتجر","المعرض","المخزن"],a:"الورشة"},
  {type:"mc",section:"الدراسة الجامعية",q:"ما معنى 'das Semester'؟",opts:["السنة الدراسية","الفصل الدراسي","المحاضرة","الامتحان"],a:"الفصل الدراسي"},
  {type:"mc",section:"الدراسة الجامعية",q:"ما معنى 'vorbei sein'؟",opts:["يبدأ","يخلص / ينتهي","يتأجل","يستمر"],a:"يخلص / ينتهي"},
  {type:"mc",section:"في التليفون",q:"ما معنى 'besetzt'؟",opts:["فاضي","مشغول (الخط)","مقفول","معطل"],a:"مشغول (الخط)"},
  {type:"mc",section:"في التليفون",q:"ما معنى 'verbinden'؟",opts:["يقفل الخط","يحول المكالمة","يتصل","يرد"],a:"يحول المكالمة"},
  {type:"mc",section:"في التليفون",q:"ما معنى 'die Durchwahl'؟",opts:["رقم الفاكس","الرقم الداخلي","رقم الطوارئ","كود الدولة"],a:"الرقم الداخلي"},
  {type:"mc",section:"الفعاليات والمهرجانات",q:"ما معنى 'die Attraktion'؟",opts:["التذكرة","عنصر الجذب / أهم حاجة","الدخول","الخروج"],a:"عنصر الجذب / أهم حاجة"},
  {type:"mc",section:"الفعاليات والمهرجانات",q:"ما معنى 'stattfinden'؟",opts:["يتأجل","يحصل / يقام (حدث)","ينتهي","يُلغى"],a:"يحصل / يقام (حدث)"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'früher'؟",opts:["بكرة","زمان / قديماً","دلوقتي","بعدين"],a:"زمان / قديماً"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'kaum'؟",opts:["كتير","بالكاد","دايماً","أبداً"],a:"بالكاد"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'insgesamt'؟",opts:["جزئياً","إجمالاً","تقريباً","نادراً"],a:"إجمالاً"},
  {type:"mc",section:"Partizip II",q:"إيه Partizip II لـ 'machen'؟",opts:["gemacht","machte","gemachen","macht"],a:"gemacht"},
  {type:"mc",section:"Partizip II",q:"إيه Partizip II لـ 'telefonieren'؟ (فعل -ieren)",opts:["getelefoniert","telefoniert","telefonierte","getelefonierte"],a:"telefoniert"},
  {type:"mc",section:"Partizip II",q:"إيه Partizip II لـ 'finden'؟ (فعل شاذ)",opts:["gefindet","gefunden","findet","gefindete"],a:"gefunden"},
  {type:"mc",section:"Perfekt mit haben",q:"Daniel ___ sechs Stunden gelernt.",opts:["ist","hat","war","wird"],a:"hat"},
  {type:"mc",section:"Perfekt mit sein",q:"Claudia ___ zwei Stunden zur Arbeit gefahren. (حركة)",opts:["hat","ist","war","hatte"],a:"ist"},
  {type:"mc",section:"Perfekt mit sein",q:"Sie ___ zwei Jahre in Spanien geblieben. (bleiben — استثناء)",opts:["hat","ist","war","hatte"],a:"ist"},
  {type:"mc",section:"Perfekt mit sein",q:"Es ___ nichts passiert. (passieren — استثناء)",opts:["hat","ist","war","hatte"],a:"ist"},
];
