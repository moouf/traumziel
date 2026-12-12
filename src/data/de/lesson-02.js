// Lesson 2
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W2 = [
  // ── HOBBYS ──────────────────────────────────
  {de:"das Hobby",    ar:"هواية",           cat:"hobbys",  art:"das", pl:"die Hobbys",   ex:"Was ist dein Hobby?",       exar:"إيه هوايتك؟"},
  {de:"das Buch",     ar:"كتاب",            cat:"hobbys",  art:"das", pl:"die Bücher",   ex:"Ich lese ein Buch.",         exar:"أنا بقرأ كتاب."},
  {de:"das Café",     ar:"كافيه / مقهى",    cat:"hobbys",  art:"das", pl:"die Cafés",    ex:"Gehen wir ins Café?",        exar:"نروح الكافيه؟"},
  {de:"der Computer", ar:"كمبيوتر",          cat:"hobbys",  art:"der", pl:"die Computer", ex:"Er arbeitet am Computer.",   exar:"هو بيشتغل على الكمبيوتر."},
  {de:"die Verabredung", ar:"موعد", cat:"hobbys",  art:"die", pl:"die Verabredungen", ex:"Wir haben eine Verabredung.", exar:"عندنا موعد."},
  {de:"der Freund",   ar:"صاحب / صديق",     cat:"hobbys",  art:"der", pl:"die Freunde",  ex:"Er ist mein Freund.",        exar:"ده صاحبي."},
  {de:"die Freundin", ar:"صاحبة / صديقة",   cat:"hobbys",  art:"die", pl:"die Freundinnen", ex:"Sie ist meine Freundin.", exar:"دي صاحبتي."},
  {de:"die Leute",    ar:"الناس",            cat:"hobbys",  note:"دايماً جمع (Pl.)", ex:"Die Leute tanzen gern.", exar:"الناس بتحب الرقص."},
  {de:"der Fußball",  ar:"كرة القدم",        cat:"hobbys",  art:"der",               ex:"Er spielt Fußball.",          exar:"هو بيلعب كورة."},
  {de:"Tennis spielen", ar:"يلعب تنس",      cat:"hobbys",                             ex:"Spielst du Tennis?",         exar:"بتلعب تنس؟"},
  {de:"joggen",       ar:"يجري / يتمرن",    cat:"hobbys",                             ex:"Ich jogge am Morgen.",       exar:"أنا بجري الصبح."},
  {de:"das Kino",     ar:"سينما",            cat:"hobbys",  art:"das", pl:"die Kinos",   ex:"Gehen wir ins Kino?",        exar:"نروح السينما؟"},
  {de:"das Theater",  ar:"مسرح",             cat:"hobbys",  art:"das", pl:"die Theater", ex:"Sie geht gern ins Theater.", exar:"هي بتحب تروح المسرح."},
  {de:"das Museum",   ar:"متحف",             cat:"hobbys",  art:"das", pl:"die Museen",  ex:"Das Museum ist interessant.", exar:"المتحف مثير للاهتمام."},
  {de:"die Musik",    ar:"موسيقى",           cat:"hobbys",  art:"die", note:"Singular فقط", ex:"Hören Sie gern Musik?", exar:"بتحب تسمع موسيقى؟"},
  {de:"das Schwimmbad", ar:"حمام سباحة",    cat:"hobbys",  art:"das", pl:"die Schwimmbäder", ex:"Wir gehen ins Schwimmbad.", exar:"إحنا رايحين حمام السباحة."},
  {de:"schwimmen",    ar:"يسبح",             cat:"hobbys",                             ex:"Ich schwimme gern.",         exar:"أنا بحب أسبح."},
  {de:"fotografieren", ar:"يصوّر",          cat:"hobbys",                             ex:"Er fotografiert gern.",      exar:"هو بيحب يصوّر."},
  {de:"das Foto",     ar:"صورة / فوتو",      cat:"hobbys",  art:"das", pl:"die Fotos",   ex:"Das Foto ist schön.",        exar:"الصورة حلوة."},
  {de:"kochen",       ar:"يطبخ",             cat:"hobbys",                             ex:"Sie kocht sehr gern.",       exar:"هي بتحب تطبخ أوي."},
  {de:"reisen",       ar:"يسافر",            cat:"hobbys",                             ex:"Ich reise gern.",            exar:"أنا بحب أسافر."},
  {de:"singen",       ar:"يغني",             cat:"hobbys",                             ex:"Singst du gern?",             exar:"بتحب تغني؟"},
  {de:"tanzen",       ar:"يرقص",             cat:"hobbys",                             ex:"Wir tanzen am Wochenende.",  exar:"إحنا بنرقص في الويك إند."},
  {de:"freihaben",   ar:"عنده إجازة / وقت فراغ", cat:"hobbys", note:"er hat frei",  ex:"Er hat am Freitag frei.",    exar:"هو عنده إجازة الجمعة."},

  // ── BERUFE UND ARBEIT ───────────────────────
  {de:"arbeiten",     ar:"يشتغل / يعمل",    cat:"berufe",  conj:["arbeite","arbeitest","arbeitet","arbeiten","arbeitet","arbeiten"], ex:"Sie arbeitet im Krankenhaus.", exar:"هي بتشتغل في المستشفى."},
  {de:"bei",          ar:"عند / في (للعمل)",  cat:"berufe",  note:"Ich arbeite bei Siemens.",  ex:"Er arbeitet bei BMW.",       exar:"هو بيشتغل في BMW."},
  {de:"der Beruf",    ar:"مهنة",             cat:"berufe",  art:"der", pl:"die Berufe",  ex:"Was ist Ihr Beruf?",         exar:"إيه مهنتك؟"},
  {de:"Was sind Sie von Beruf?", ar:"إيه مهنتك؟ (رسمي)", cat:"berufe",              ex:"Was sind Sie von Beruf? — Ich bin Arzt.", exar:"إيه مهنتك؟ — أنا دكتور."},
  {de:"der Arzt",     ar:"دكتور (ذكر)",      cat:"berufe",  art:"der", pl:"die Ärzte",   ex:"Der Arzt arbeitet viel.",    exar:"الدكتور بيشتغل كتير."},
  {de:"die Ärztin",   ar:"دكتورة",           cat:"berufe",  art:"die", pl:"die Ärztinnen", ex:"Sie ist Ärztin.",          exar:"هي دكتورة."},
  {de:"das Krankenhaus", ar:"مستشفى",        cat:"berufe",  art:"das", pl:"die Krankenhäuser", ex:"Er arbeitet im Krankenhaus.", exar:"هو بيشتغل في المستشفى."},
  {de:"der Friseur",  ar:"كوافير / حلاق",    cat:"berufe",  art:"der", pl:"die Friseure", ex:"Der Friseur ist gut.",      exar:"الكوافير كويس."},
  {de:"die Handwerkerin", ar:"حرفية",        cat:"berufe",  art:"die", pl:"die Handwerkerinnen", ex:"Sie ist Handwerkerin.", exar:"هي حرفية."},
  {de:"der Journalist", ar:"صحفي (ذكر)",    cat:"berufe",  art:"der", pl:"die Journalisten", ex:"Er ist Journalist.",     exar:"هو صحفي."},
  {de:"die Kellnerin", ar:"نادلة",           cat:"berufe",  art:"die", pl:"die Kellnerinnen", ex:"Die Kellnerin ist nett.", exar:"النادلة لطيفة."},
  {de:"der Koch",     ar:"طباخ (ذكر)",       cat:"berufe",  art:"der", pl:"die Köche",    ex:"Der Koch kocht sehr gut.",  exar:"الطباخ بيطبخ كويس أوي."},
  {de:"die Köchin",   ar:"طباخة",            cat:"berufe",  art:"die", pl:"die Köchinnen", ex:"Sie ist Köchin.",          exar:"هي طباخة."},
  {de:"der Krankenpfleger", ar:"ممرض",       cat:"berufe",  art:"der", pl:"die Krankenpfleger", ex:"Er ist Krankenpfleger.", exar:"هو ممرض."},
  {de:"das Restaurant", ar:"مطعم",           cat:"berufe",  art:"das", pl:"die Restaurants", ex:"Das Restaurant ist gut.", exar:"المطعم كويس."},
  {de:"der Kollege",  ar:"زميل (ذكر)",       cat:"berufe",  art:"der", pl:"die Kollegen",  ex:"Er ist mein Kollege.",     exar:"هو زميلي."},
  {de:"die Kollegin", ar:"زميلة",            cat:"berufe",  art:"die", pl:"die Kolleginnen", ex:"Sie ist meine Kollegin.", exar:"هي زميلتي."},
  {de:"die Firma",    ar:"شركة",             cat:"berufe",  art:"die", pl:"die Firmen",   ex:"Die Firma ist groß.",       exar:"الشركة كبيرة."},
  {de:"der Lehrer",   ar:"مدرّس (ذكر)",      cat:"berufe",  art:"der", pl:"die Lehrer",   ex:"Der Lehrer erklärt gut.",  exar:"المدرس بيشرح كويس."},
  {de:"die Schule",   ar:"مدرسة",            cat:"berufe",  art:"die", pl:"die Schulen",  ex:"Er arbeitet an der Schule.", exar:"هو بيشتغل في المدرسة."},
  {de:"der Kurs",     ar:"كورس / دورة",      cat:"berufe",  art:"der", pl:"die Kurse",    ex:"Der Kurs ist interessant.", exar:"الكورس مثير للاهتمام."},
  {de:"die Mechanikerin", ar:"ميكانيكية",    cat:"berufe",  art:"die", pl:"die Mechanikerinnen", ex:"Sie ist Mechanikerin.", exar:"هي ميكانيكية."},
  {de:"der Polizist", ar:"شرطي / عسكري بوليس", cat:"berufe",  art:"der", pl:"die Polizisten", ex:"Er ist Polizist.",        exar:"هو شرطي."},
  {de:"die Studentin", ar:"طالبة",           cat:"berufe",  art:"die", pl:"die Studentinnen", ex:"Sie ist Studentin.",    exar:"هي طالبة."},
  {de:"studieren",    ar:"يدرس في الجامعة",  cat:"berufe",                             ex:"Er studiert Medizin.",      exar:"هو بيدرس طب."},
  {de:"die Universität", ar:"جامعة",         cat:"berufe",  art:"die", pl:"die Universitäten", ex:"Sie geht an die Universität.", exar:"هي رايحة الجامعة."},
  {de:"das Seminar",  ar:"سيمينار / ندوة",   cat:"berufe",  art:"das", pl:"die Seminare", ex:"Das Seminar ist am Donnerstag.", exar:"الندوة يوم الخميس."},
  {de:"der Taxifahrer", ar:"سواق تاكسي",    cat:"berufe",  art:"der", pl:"die Taxifahrer", ex:"Er ist Taxifahrer.",      exar:"هو سواق تاكسي."},
  {de:"das Taxi",     ar:"تاكسي",            cat:"berufe",  art:"das", pl:"die Taxis",    ex:"Ich nehme ein Taxi.",       exar:"أنا هاخد تاكسي."},
  {de:"das Auto",     ar:"عربية / سيارة",    cat:"berufe",  art:"das", pl:"die Autos",    ex:"Er fährt ein Auto.",        exar:"هو بيقود عربية."},
  {de:"fahren",       ar:"يقود / يسافر",     cat:"berufe",  note:"er fährt (شاذ)", conj:["fahre","fährst","fährt","fahren","fahrt","fahren"], ex:"Er fährt jeden Tag.", exar:"هو بيقود كل يوم."},
  {de:"die Verkäuferin", ar:"بائعة",         cat:"berufe",  art:"die", pl:"die Verkäuferinnen", ex:"Sie ist Verkäuferin.", exar:"هي بائعة."},

  // ── ZAHLEN AB 20 ────────────────────────────
  {de:"einundzwanzig",  ar:"٢١ — واحد وعشرون",    cat:"zahlen2", ex:"Er ist einundzwanzig Jahre alt.", exar:"عنده واحد وعشرين سنة."},
  {de:"zweiundzwanzig", ar:"٢٢ — اثنان وعشرون",    cat:"zahlen2", ex:"Der Kurs hat zweiundzwanzig Teilnehmer.", exar:"الكورس فيه اتنين وعشرين مشارك."},
  {de:"dreißig",        ar:"٣٠ — ثلاثون",           cat:"zahlen2", ex:"Er hat dreißig Kollegen.",       exar:"عنده تلاتين زميل."},
  {de:"vierzig",        ar:"٤٠ — أربعون",            cat:"zahlen2", ex:"Das Seminar hat vierzig Stunden.", exar:"الندوة فيها أربعين ساعة."},
  {de:"fünfzig",        ar:"٥٠ — خمسون",             cat:"zahlen2", ex:"Sie arbeitet fünfzig Stunden.",  exar:"هي بتشتغل خمسين ساعة."},
  {de:"sechzig",        ar:"٦٠ — ستون",              cat:"zahlen2", ex:"Sechzig Minuten sind eine Stunde.", exar:"ستين دقيقة هي ساعة."},
  {de:"siebzig",        ar:"٧٠ — سبعون",             cat:"zahlen2", ex:"Das Restaurant hat siebzig Plätze.", exar:"المطعم فيه سبعين مقعد."},
  {de:"achtzig",        ar:"٨٠ — ثمانون",            cat:"zahlen2", ex:"Das Krankenhaus hat achtzig Ärzte.", exar:"المستشفى فيه تمانين دكتور."},
  {de:"neunzig",        ar:"٩٠ — تسعون",             cat:"zahlen2", ex:"Neunzig Prozent sind richtig.",   exar:"تسعين بالمية صح."},
  {de:"(ein)hundert",   ar:"١٠٠ — مائة",             cat:"zahlen2", ex:"Das kostet hundert Euro.",        exar:"ده بيكلف مية يورو."},
  {de:"(ein)tausend",   ar:"١٠٠٠ — ألف",             cat:"zahlen2", ex:"Das Auto kostet tausend Euro.",   exar:"العربية بتكلف ألف يورو."},
  {de:"eine Million",   ar:"١٠٠٠٠٠٠ — مليون",        cat:"zahlen2", ex:"Die Stadt hat eine Million Einwohner.", exar:"المدينة فيها مليون ساكن."},

  // ── WOCHENTAGE ──────────────────────────────
  {de:"Montag",      ar:"الاثنين",    cat:"wochentage", ex:"Am Montag arbeite ich.",      exar:"أنا بشتغل يوم الاثنين."},
  {de:"Dienstag",    ar:"الثلاثاء",   cat:"wochentage", ex:"Am Dienstag hat er Kurs.",    exar:"عنده كورس يوم الثلاثاء."},
  {de:"Mittwoch",    ar:"الأربعاء",   cat:"wochentage", ex:"Am Mittwoch gehen wir ins Kino.", exar:"يوم الأربعاء إحنا رايحين السينما."},
  {de:"Donnerstag",  ar:"الخميس",    cat:"wochentage", ex:"Das Seminar ist am Donnerstag.", exar:"الندوة يوم الخميس."},
  {de:"Freitag",     ar:"الجمعة",    cat:"wochentage", ex:"Am Freitag hat er frei.",     exar:"هو عنده إجازة يوم الجمعة."},
  {de:"Samstag",     ar:"السبت",     cat:"wochentage", ex:"Am Samstag gehen wir ins Café.", exar:"يوم السبت إحنا رايحين الكافيه."},
  {de:"Sonntag",     ar:"الأحد",     cat:"wochentage", ex:"Am Sonntag schläft er lang.", exar:"يوم الأحد هو بينام لحد متأخر."},

  // ── ZEIT ────────────────────────────────────
  {de:"der Abend",      ar:"المساء",                cat:"zeit2", art:"der", pl:"die Abende",  ex:"Am Abend lese ich.",         exar:"أنا بقرأ بالمساء."},
  {de:"der Nachmittag", ar:"بعد الظهر",              cat:"zeit2", art:"der", pl:"die Nachmittage", ex:"Am Nachmittag arbeitet er.", exar:"هو بيشتغل بعد الظهر."},
  {de:"der Moment",     ar:"اللحظة / الوقت الحالي", cat:"zeit2", art:"der", pl:"die Momente", ex:"Im Moment bin ich beschäftigt.", exar:"دلوقتي أنا مشغول."},
  {de:"im Moment",      ar:"دلوقتي / في الوقت الحالي", cat:"zeit2",                      ex:"Im Moment lerne ich Deutsch.", exar:"دلوقتي أنا بتعلم ألماني."},
  {de:"die Stunde",     ar:"ساعة",                  cat:"zeit2", art:"die", pl:"die Stunden", ex:"Der Kurs dauert zwei Stunden.", exar:"الكورس مدته ساعتين."},
  {de:"der Tag",        ar:"يوم",                    cat:"zeit2", art:"der", pl:"die Tage",   ex:"Er arbeitet fünf Tage.",     exar:"هو بيشتغل خمس أيام."},
  {de:"die Woche",      ar:"أسبوع",                  cat:"zeit2", art:"die", pl:"die Wochen", ex:"Ich lerne dreimal pro Woche.", exar:"أنا بتعلم تلات مرات في الأسبوع."},
  {de:"pro Woche",      ar:"في الأسبوع",              cat:"zeit2",                         ex:"Er hat vier Seminare pro Woche.", exar:"عنده أربع ندوات في الأسبوع."},
  {de:"das Wochenende", ar:"الإجازة الأسبوعية / الويك إند",       cat:"zeit2", art:"das", pl:"die Wochenenden", ex:"Am Wochenende hat sie frei.", exar:"هي عندها إجازة الويك إند."},
  {de:"der Wochentag",  ar:"يوم من أيام الأسبوع",    cat:"zeit2", art:"der", pl:"die Wochentage", ex:"Welcher Wochentag ist heute?", exar:"أنهي يوم النهارده؟"},
  {de:"das Jahr",       ar:"سنة",                    cat:"zeit2", art:"das", pl:"die Jahre",  ex:"Sie arbeitet seit drei Jahren hier.", exar:"هي بتشتغل هنا من تلات سنين."},
  {de:"alt",            ar:"كبير / عجوز (عمر)",       cat:"zeit2",                         ex:"Wie alt sind Sie?",          exar:"كم عمرك؟"},
  {de:"Ich bin ... Jahre alt.", ar:"عندي ... سنة.", cat:"zeit2",                           ex:"Ich bin zwanzig Jahre alt.", exar:"عندي عشرين سنة."},
  {de:"morgen",         ar:"بكرة / غداً",             cat:"zeit2",                         ex:"Morgen gehe ich ins Kino.",  exar:"بكرة أنا رايح السينما."},
  {de:"nachts",         ar:"بالليل",                  cat:"zeit2",                         ex:"Er arbeitet auch nachts.",   exar:"هو كمان بيشتغل بالليل."},
  {de:"meistens",       ar:"معظم الوقت / عادةً",      cat:"zeit2",                         ex:"Ich arbeite meistens am Morgen.", exar:"أنا عادةً بشتغل الصبح."},
  {de:"noch",           ar:"لسه / بعد",               cat:"zeit2",                         ex:"Ich bin noch in der Schule.", exar:"أنا لسه في المدرسة."},
  {de:"der Termin",     ar:"موعد رسمي",               cat:"zeit2", art:"der", pl:"die Termine", ex:"Ich habe einen Termin.",   exar:"عندي موعد."},

  // ── INFORMATIONEN ZUR PERSON ─────────────────
  {de:"die Information",  ar:"معلومة",            cat:"persinfo", art:"die", pl:"die Informationen", ex:"Das ist eine Information.", exar:"دي معلومة."},
  {de:"der Familienname", ar:"اسم العيلة",         cat:"persinfo", art:"der", pl:"die Familiennamen", ex:"Wie ist Ihr Familienname?", exar:"إيه اسم عيلتك؟"},
  {de:"die Adresse",      ar:"عنوان",              cat:"persinfo", art:"die", pl:"die Adressen",   ex:"Wie ist Ihre Adresse?",     exar:"إيه عنوانك؟"},
  {de:"die Straße",       ar:"شارع",               cat:"persinfo", art:"die", pl:"die Straßen",    ex:"Er wohnt in der Hauptstraße.", exar:"هو ساكن في الشارع الرئيسي."},
  {de:"die Hausnummer",   ar:"رقم البيت",           cat:"persinfo", art:"die", pl:"die Hausnummern", ex:"Hausnummer 17.",            exar:"رقم ١٧."},
  {de:"der Wohnort",      ar:"محل الإقامة",          cat:"persinfo", art:"der", pl:"die Wohnorte",  ex:"Mein Wohnort ist Berlin.",  exar:"محل إقامتي برلين."},
  {de:"das Geburtsdatum", ar:"تاريخ الميلاد",        cat:"persinfo", art:"das", pl:"die Geburtsdaten", ex:"Mein Geburtsdatum ist der 5. März.", exar:"تاريخ ميلادي ٥ مارس."},
  {de:"der Geburtsort",   ar:"محل الميلاد",          cat:"persinfo", art:"der", pl:"die Geburtsorte", ex:"Mein Geburtsort ist Kairo.", exar:"محل ميلادي القاهرة."},
  {de:"männlich",         ar:"ذكر",                 cat:"persinfo",                           ex:"Er ist männlich.",           exar:"هو ذكر."},
  {de:"weiblich",         ar:"أنثى",                cat:"persinfo",                           ex:"Sie ist weiblich.",          exar:"هي أنثى."},
  {de:"das Formular",     ar:"استمارة / نموذج",      cat:"persinfo", art:"das", pl:"die Formulare", ex:"Füllen Sie das Formular aus.", exar:"املأ الاستمارة."},

  // ── VERBEN 2 ────────────────────────────────
  {de:"spielen",  ar:"يلعب",         cat:"verben2", conj:["spiele","spielst","spielt","spielen","spielt","spielen"],   ex:"Er spielt Fußball.",       exar:"هو بيلعب كورة."},
  {de:"lesen",    ar:"يقرأ",          cat:"verben2", conj:["lese","liest","liest","lesen","lest","lesen"],             ex:"Sie liest ein Buch.",      exar:"هي بتقرأ كتاب."},
  {de:"sprechen", ar:"يتكلم",         cat:"verben2", conj:["spreche","sprichst","spricht","sprechen","sprecht","sprechen"], ex:"Er spricht Deutsch.", exar:"هو بيتكلم ألماني."},
  {de:"haben",    ar:"عنده / يملك",   cat:"verben2", conj:["habe","hast","hat","haben","habt","haben"],                ex:"Ich habe frei.",           exar:"أنا عندي إجازة."},
  {de:"gehen",    ar:"يروح / يمشي",   cat:"verben2", conj:["gehe","gehst","geht","gehen","geht","gehen"],              ex:"Gehen wir ins Kino?",      exar:"نروح السينما؟"},
  {de:"hören",    ar:"يسمع",          cat:"verben2", conj:["höre","hörst","hört","hören","hört","hören"],              ex:"Hören Sie gern Musik?",    exar:"بتحب تسمع موسيقى؟"},
  {de:"kochen",   ar:"يطبخ",          cat:"verben2", conj:["koche","kochst","kocht","kochen","kocht","kochen"],            ex:"Sie kocht sehr gern.",      exar:"هي بتحب تطبخ أوي."},
  {de:"arbeiten", ar:"يشتغل / يعمل",  cat:"verben2", conj:["arbeite","arbeitest","arbeitet","arbeiten","arbeitet","arbeiten"], ex:"Er arbeitet im Krankenhaus.", exar:"هو بيشتغل في المستشفى."},
  {de:"sein",     ar:"يكون — أكون",   cat:"verben2", conj:["bin","bist","ist","sind","seid","sind"],                      ex:"Ich bin Studentin.",        exar:"أنا طالبة."},

  // ── WENDUNGEN 2 ─────────────────────────────
  {de:"ja",              ar:"أيوه / نعم",          cat:"wendungen2", ex:"Ja, das stimmt.",          exar:"أيوه، ده صح."},
  {de:"nein",            ar:"لا",                   cat:"wendungen2", ex:"Nein, das geht nicht.",    exar:"لا، ده مش ممكن."},
  {de:"die Notiz",       ar:"ملاحظة",               cat:"wendungen2", art:"die", pl:"die Notizen", note:"Machen Sie Notizen.", ex:"Machen Sie bitte Notizen.", exar:"اعمل ملاحظات من فضلك."},
  {de:"das Beispiel",    ar:"مثال",                 cat:"wendungen2", art:"das", pl:"die Beispiele", ex:"Ein Beispiel bitte!",  exar:"مثال من فضلك!"},
  {de:"der Schlüssel",   ar:"مفتاح",                cat:"wendungen2", art:"der", pl:"die Schlüssel", ex:"Wo ist der Schlüssel?", exar:"فين المفتاح؟"},
  {de:"das Wörterbuch",  ar:"قاموس",                cat:"wendungen2", art:"das", pl:"die Wörterbücher", ex:"Ich brauche ein Wörterbuch.", exar:"أنا محتاج قاموس."},
  {de:"das Zimmer",      ar:"أوضة / غرفة",          cat:"wendungen2", art:"das", pl:"die Zimmer", ex:"Das Zimmer ist groß.",  exar:"الأوضة كبيرة."},
  {de:"passen",          ar:"يناسب / يليق",         cat:"wendungen2", ex:"Das passt gut.",           exar:"ده مناسب كويس."},
  {de:"suchen",          ar:"يدور على / يبحث",      cat:"wendungen2", ex:"Ich suche ein Restaurant.", exar:"أنا بدور على مطعم."},
  {de:"warten",          ar:"يستنى / ينتظر",        cat:"wendungen2", ex:"Warten Sie bitte!",        exar:"استنى من فضلك!"},
  {de:"alle",            ar:"كل الناس / الجميع",    cat:"wendungen2", ex:"Alle arbeiten heute.",     exar:"الكل بيشتغل النهارده."},
  {de:"hier",            ar:"هنا",                  cat:"wendungen2", ex:"Ich bin hier.",             exar:"أنا هنا."},
  {de:"gern",            ar:"بكل سرور / بيحب (+فعل)", cat:"wendungen2", ex:"Ich schwimme gern.",    exar:"أنا بحب أسبح."},
  {de:"Es geht so.",     ar:"ماشي / معقول",         cat:"wendungen2", ex:"Wie geht es Ihnen? — Es geht so.", exar:"كيف حالك؟ — ماشي."},
  {de:"leider",          ar:"للأسف",                 cat:"wendungen2", ex:"Das geht leider nicht.",  exar:"للأسف ده مش ممكن."},
  {de:"Das geht leider nicht.", ar:"للأسف ده مش ممكن.", cat:"wendungen2", ex:"Am Freitag? Das geht leider nicht.", exar:"يوم الجمعة؟ للأسف ده مش ممكن."},
  {de:"groß",            ar:"كبير",                  cat:"wendungen2", ex:"Die Stadt ist groß.",      exar:"المدينة كبيرة."},
  {de:"lustig",          ar:"مضحك / ظريف",           cat:"wendungen2", ex:"Er ist sehr lustig.",      exar:"هو ظريف أوي."},
  {de:"neu",             ar:"جديد",                  cat:"wendungen2", ex:"Das Café ist neu.",        exar:"الكافيه ده جديد."},
  {de:"super",           ar:"ممتاز",                 cat:"wendungen2", ex:"Das ist super!",           exar:"ده ممتاز!"},
  {de:"toll",            ar:"رائع",                  cat:"wendungen2", ex:"Das Konzert war toll.",    exar:"الحفلة كانت رائعة."},
  {de:"viel",            ar:"كتير",                  cat:"wendungen2", ex:"Er arbeitet viel.",        exar:"هو بيشتغل كتير."},
  {de:"wirklich",        ar:"فعلاً / حقيقي",         cat:"wendungen2", ex:"Das ist wirklich toll!",  exar:"ده فعلاً رائع!"},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"schwimmen", ar:"يعوم", cat:"fragen2", conj:["schwimme", "schwimmst", "schwimmt", "schwimmen", "schwimmt", "schwimmen"], ex:"Ich schwimme gern.", exar:"بحب أعوم."},
  {de:"fotografieren", ar:"يصوّر", cat:"fragen2", conj:["fotografiere", "fotografierst", "fotografiert", "fotografieren", "fotografiert", "fotografieren"], ex:"Er fotografiert gern.", exar:"هو بيحب يصوّر."},
  {de:"am (= an dem)", ar:"في / يوم (مع الأيام)", cat:"fragen2", ex:"Am Freitag gehen wir ins Kino.", exar:"يوم الجمعة هنروح السينما."},
  {de:"ins (= in das)", ar:"لـ / إلى", cat:"fragen2", ex:"Gehen wir ins Kino?", exar:"نروح السينما؟"},
  {de:"Wann?", ar:"إمتى؟", cat:"fragen2", ex:"Wann gehen wir?", exar:"هنروح إمتى؟"},
  {de:"vierzigtausend", ar:"أربعين ألف (40.000)", cat:"fragen2", note:"vierzig + tausend", ex:"Das Auto kostet vierzigtausend Euro.", exar:"العربية بأربعين ألف يورو."},
];

// Vocabulary categories
const CATS2 = [
  { key:"hobbys",     name:"الهوايات وأوقات الفراغ",  icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"berufe",     name:"المهن والعمل",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="12.01"/><path d="M2 12h20"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"zahlen2",    name:"الأرقام ٢٠ وأكتر",          icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 7h1l-1 10"/><path d="M14 7h2a2 2 0 0 1 0 4h-2v1a2 2 0 0 0 2 2h1"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"wochentage", name:"أيام الأسبوع",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"zeit2",      name:"الوقت والتوقيت",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"persinfo",   name:"معلومات شخصية",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"verben2",    name:"أفعال الدرس الثاني",        icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"wendungen2", name:"تعبيرات مهمة",              icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#22c55e", bg:"#d1fae5" },
  { key:"fragen2", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#f97316", bg:"#ffedd5" },
];

// Textbook exercises quiz
const BOOK_QUIZ2 = [
  // ── Questions on hobbies ───────────────────────
  { type:"mc", section:"الهوايات — was machen Sie gern?",
    q:"ما معنى جملة 'Ich schwimme gern.'؟",
    opts:["أنا بشتغل كتير","أنا بحب أسبح","أنا بروح السينما","أنا بتعلم ألماني"],
    a:"أنا بحب أسبح" },
  { type:"mc", section:"الهوايات — was machen Sie gern?",
    q:"إزاي تسأل حد بشكل غير رسمي عن هوايته؟",
    opts:["Was sind Sie von Beruf?","Was machst du gern?","Woher kommst du?","Wie alt bist du?"],
    a:"Was machst du gern?" },
  { type:"mc", section:"الهوايات — was machen Sie gern?",
    q:"'Er fotografiert gern.' — إيه اللي بيعمله؟",
    opts:["بيلعب كورة","بيسبح","بيصوّر","بيطبخ"],
    a:"بيصوّر" },
  { type:"mc", section:"الهوايات — was machen Sie gern?",
    q:"أكمل: 'Nein, ich _____ nicht so gern.'",
    opts:["koche","kochen","kochst","kocht"],
    a:"koche" },

  // ── Questions on the new verbs ────────────────
  { type:"mc", section:"تصريف الأفعال — spielen / lesen / sprechen",
    q:"صرّف الفعل 'lesen' مع du — الصحيح هو؟",
    opts:["lese","lest","liest","lesen"],
    a:"liest" },
  { type:"mc", section:"تصريف الأفعال — spielen / lesen / sprechen",
    q:"صرّف الفعل 'sprechen' مع er/sie — الصحيح هو؟",
    opts:["spreche","sprichst","spricht","sprechen"],
    a:"spricht" },
  { type:"mc", section:"تصريف الأفعال — spielen / lesen / sprechen",
    q:"صرّف الفعل 'haben' مع du — الصحيح هو؟",
    opts:["habe","hat","habt","hast"],
    a:"hast" },
  { type:"mc", section:"تصريف الأفعال — spielen / lesen / sprechen",
    q:"صرّف الفعل 'arbeiten' مع er/sie — الصحيح هو؟",
    opts:["arbeite","arbeitest","arbeitet","arbeiten"],
    a:"arbeitet" },
  { type:"mc", section:"تصريف الأفعال — spielen / lesen / sprechen",
    q:"أكمل: 'Anna _____ (spielen) Tennis.' — الصحيح هو؟",
    opts:["spiele","spielst","spielt","spielen"],
    a:"spielt" },

  // ── Questions on the days of the week ───────────────────
  { type:"mc", section:"Wochentage — أيام الأسبوع",
    q:"أنهي أيام في ألمانيا هي أيام العمل (Arbeitstage)؟",
    opts:["Samstag und Sonntag","Montag bis Freitag","Montag bis Samstag","Donnerstag و Freitag"],
    a:"Montag bis Freitag" },
  { type:"mc", section:"Wochentage — أيام الأسبوع",
    q:"'Am _____ gehen wir ins Kino.' — اليوم المناسب لنص خروج ويك إند؟",
    opts:["Montag","Dienstag","Samstag","Donnerstag"],
    a:"Samstag" },
  { type:"mc", section:"Wochentage — أيام الأسبوع",
    q:"إيه هو يوم الأربعاء بالألماني؟",
    opts:["Dienstag","Mittwoch","Donnerstag","Freitag"],
    a:"Mittwoch" },
  { type:"mc", section:"Wochentage — أيام الأسبوع",
    q:"أكمل: 'Wann gehen wir? — _____ Freitag.'",
    opts:["Im","Auf","Am","In"],
    a:"Am" },

  // ── Questions on professions ───────────────────────────
  { type:"mc", section:"Berufe — المهن",
    q:"ما هو المؤنث من 'der Arzt'؟",
    opts:["die Arztin","die Ärztin","das Ärztin","die Arzt"],
    a:"die Ärztin" },
  { type:"mc", section:"Berufe — المهن",
    q:"ما هو مؤنث 'der Koch'؟",
    opts:["die Koche","die Köchin","das Köchin","die Köche"],
    a:"die Köchin" },
  { type:"mc", section:"Berufe — المهن",
    q:"أكمل: 'Was _____ Sie von Beruf?'",
    opts:["bist","bin","sind","ist"],
    a:"sind" },
  { type:"mc", section:"Berufe — المهن",
    q:"'Er arbeitet bei Siemens.' — ما معنى 'bei' هنا؟",
    opts:["من","في / عند (مكان العمل)","إلى","مع"],
    a:"في / عند (مكان العمل)" },
  { type:"mc", section:"Berufe — المهن",
    q:"'studieren' — ما معنى هذا الفعل؟",
    opts:["يشتغل","يدرس في الجامعة","يسافر","يتعلم"],
    a:"يدرس في الجامعة" },

  // ── Questions on numbers from 20 ──────────────────
  { type:"mc", section:"Zahlen ab 20 — الأرقام",
    q:"ما هو الرقم 30 بالألماني؟",
    opts:["zwanzig","dreißig","vierzig","fünfzig"],
    a:"dreißig" },
  { type:"mc", section:"Zahlen ab 20 — الأرقام",
    q:"ما هو الرقم 70 بالألماني؟",
    opts:["sechzig","siebzig","achtzig","neunzig"],
    a:"siebzig" },
  { type:"mc", section:"Zahlen ab 20 — الأرقام",
    q:"ما هو الرقم 100 بالألماني؟",
    opts:["tausend","zwanzig","hundert","Million"],
    a:"hundert" },
  { type:"mc", section:"Zahlen ab 20 — الأرقام",
    q:"'vierzigtausend' — ما هو هذا الرقم؟",
    opts:["4000","400","40000","4000000"],
    a:"40000" },

  // ── Questions on plurals and articles ─────────────────
  { type:"mc", section:"Plural und Artikel — الجمع والأداة",
    q:"ما هو جمع 'das Auto'؟",
    opts:["die Autos","die Auto","der Autos","das Autos"],
    a:"die Autos" },
  { type:"mc", section:"Plural und Artikel — الجمع والأداة",
    q:"ما هو جمع 'der Arzt'؟",
    opts:["die Arzte","die Ärzten","die Ärzte","die Arztens"],
    a:"die Ärzte" },
  { type:"mc", section:"Plural und Artikel — الجمع والأداة",
    q:"ما هي أداة 'Krankenhaus'؟",
    opts:["der","die","das","—"],
    a:"das" },
  { type:"mc", section:"Plural und Artikel — الجمع والأداة",
    q:"ما هي أداة 'Universität'؟",
    opts:["der","die","das","—"],
    a:"die" },

  // ── Questions on expressions ───────────────────────
  { type:"mc", section:"Wendungen — تعبيرات مهمة",
    q:"'Das geht leider nicht.' — متى نستخدم هذه الجملة؟",
    opts:["لما نعبر عن الموافقة","لما نعبر عن الرفض بأدب","لما نسأل عن المهنة","لما نتعرف على حد"],
    a:"لما نعبر عن الرفض بأدب" },
  { type:"mc", section:"Wendungen — تعبيرات مهمة",
    q:"'Gehen wir ins Kino?' — ما هو الرد بالموافقة؟",
    opts:["Nein, das geht nicht.","Ja, gern!","Das geht leider nicht.","Ich weiß nicht."],
    a:"Ja, gern!" },
  { type:"mc", section:"Wendungen — تعبيرات مهمة",
    q:"'Wie geht es Ihnen?' — ما معنى 'Es geht so.'؟",
    opts:["بخير جداً","ممتاز","ماشي / معقول","مش كويس"],
    a:"ماشي / معقول" },

  // ── Questions on personal information ──────────────────
  { type:"mc", section:"Informationen zur Person — معلومات شخصية",
    q:"ما هو 'das Formular'؟",
    opts:["عنوان","قاموس","استمارة / نموذج","رقم البيت"],
    a:"استمارة / نموذج" },
  { type:"mc", section:"Informationen zur Person — معلومات شخصية",
    q:"'Mein Familienname ist Weber.' — ما هو 'Familienname'؟",
    opts:["الاسم الأول","اسم العيلة","رقم الهاتف","العنوان"],
    a:"اسم العيلة" },
  { type:"mc", section:"Informationen zur Person — معلومات شخصية",
    q:"ما هو اختصار 'männlich' و 'weiblich' في الاستمارات؟",
    opts:["M و F","m و w","H و D","A و B"],
    a:"m و w" },

  // ── Spelling: Lesson 2 ─────────────────────────────────────────────────────
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يسبح", de:"schwimmen" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يطبخ", de:"kochen" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يسافر", de:"reisen" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يوم الأربعاء", de:"Mittwoch" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يوم الخميس", de:"Donnerstag" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يدرس في الجامعة", de:"studieren" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: أيوه", de:"ja" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: للأسف", de:"leider" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: رائع", de:"toll" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: الأسبوع", de:"Woche" },

  // ── Speaking: say the word ────────────────────────
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"يوم الاثنين", de:"Montag" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"يوم الخميس", de:"Donnerstag" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الجملة بالألماني:", ar:"أنا طالب", de:"Ich bin Student" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"مستشفى", de:"Krankenhaus" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الجملة بالألماني:", ar:"حضرتك بتشتغل إيه؟", de:"Was sind Sie von Beruf" },
];

// Reading dialogues
var _RD_L2=[
  {scene:"A",title:"Studentin 🎓",lines:[
    {spk:"Studentin",de:"Ich bin Studentin und ich bin 22 Jahre alt.",ar:"أنا طالبة جامعية وعمري 22 سنة.",
     tokens:[{t:"Ich",ar:"أنا"},{t:"bin",ar:"أكون / أنا"},{t:"Studentin",ar:"طالبة جامعية"},{t:"und",ar:"و"},{t:"ich",ar:"أنا"},{t:"bin",ar:"أكون"},{t:"22",ar:"اثنان وعشرون"},{t:"Jahre",ar:"سنة"},{t:"alt.",ar:"عمري"}]},
    {spk:"Studentin",de:"Ich habe pro Woche 24 Stunden Seminare und Kurse, von Montag bis Freitag.",ar:"عندي 24 ساعة محاضرات وكورسات في الأسبوع، من الاثنين للجمعة.",
     tokens:[{t:"Ich",ar:"أنا"},{t:"habe",ar:"عندي"},{t:"pro",ar:"في كل"},{t:"Woche",ar:"أسبوع"},{t:"24",ar:"أربعة وعشرون"},{t:"Stunden",ar:"ساعات"},{t:"Seminare",ar:"محاضرات / سيمينار"},{t:"und",ar:"و"},{t:"Kurse,",ar:"كورسات"},{t:"von",ar:"من"},{t:"Montag",ar:"الاثنين"},{t:"bis",ar:"حتى / إلى"},{t:"Freitag.",ar:"الجمعة"}]},
    {spk:"Studentin",de:"Die Universität ist sehr groß: 25.000 Studenten und Studentinnen!",ar:"الجامعة كبيرة جداً: 25,000 طالب وطالبة!",
     tokens:[{t:"Die",ar:"الـ (مؤنث)"},{t:"Universität",ar:"الجامعة"},{t:"ist",ar:"هي / يكون"},{t:"sehr",ar:"جداً"},{t:"groß:",ar:"كبير/ة"},{t:"25.000",ar:"خمسة وعشرون ألف"},{t:"Studenten",ar:"طلاب (ذكور)"},{t:"und",ar:"و"},{t:"Studentinnen!",ar:"طالبات"}]},
    {spk:"Studentin",de:"Am Nachmittag lerne ich und am Samstag arbeite ich im Kino.",ar:"بالعصر بذاكر، وبالسبت بشتغل في السينما.",
     tokens:[{t:"Am",ar:"في"},{t:"Nachmittag",ar:"العصر / بعد الظهر"},{t:"lerne",ar:"أتعلم / أذاكر"},{t:"ich",ar:"أنا"},{t:"und",ar:"و"},{t:"am",ar:"في"},{t:"Samstag",ar:"السبت"},{t:"arbeite",ar:"أشتغل"},{t:"ich",ar:"أنا"},{t:"im",ar:"في الـ"},{t:"Kino.",ar:"السينما"}]}
  ]},
  {scene:"B",title:"Kellner 🍽️",lines:[
    {spk:"Kellner",de:"Ich bin Kellner und arbeite in zwei Restaurants.",ar:"أنا نادل وبشتغل في مطعمين.",
     tokens:[{t:"Ich",ar:"أنا"},{t:"bin",ar:"أكون / أنا"},{t:"Kellner",ar:"نادل"},{t:"und",ar:"و"},{t:"arbeite",ar:"أشتغل"},{t:"in",ar:"في"},{t:"zwei",ar:"اثنان"},{t:"Restaurants.",ar:"مطاعم"}]},
    {spk:"Kellner",de:"Ich arbeite pro Woche 46 Stunden, meistens am Abend und am Wochenende.",ar:"بشتغل 46 ساعة في الأسبوع، معظم الوقت بالليل وفي الويك إند.",
     tokens:[{t:"Ich",ar:"أنا"},{t:"arbeite",ar:"أشتغل"},{t:"pro",ar:"في كل"},{t:"Woche",ar:"أسبوع"},{t:"46",ar:"ستة وأربعون"},{t:"Stunden,",ar:"ساعات"},{t:"meistens",ar:"معظم الوقت / في الغالب"},{t:"am",ar:"في"},{t:"Abend",ar:"المساء / الليل"},{t:"und",ar:"و"},{t:"am",ar:"في"},{t:"Wochenende.",ar:"الويك إند / نهاية الأسبوع"}]},
    {spk:"Kellner",de:"Aber ich habe zwei Tage frei: Montag und Dienstag.",ar:"بس عندي يومين إجازة: الاثنين والثلاثاء.",
     tokens:[{t:"Aber",ar:"لكن"},{t:"ich",ar:"أنا"},{t:"habe",ar:"عندي"},{t:"zwei",ar:"اثنان"},{t:"Tage",ar:"أيام"},{t:"frei:",ar:"إجازة / حر"},{t:"Montag",ar:"الاثنين"},{t:"und",ar:"و"},{t:"Dienstag.",ar:"الثلاثاء"}]}
  ]},
  {scene:"C",title:"Taxifahrer 🚕",lines:[
    {spk:"Taxifahrer",de:"Ich bin Taxifahrer bei 'Taxi-Zentral'.",ar:"أنا سواق تاكسي في شركة 'تاكسي-زنترال'.",
     tokens:[{t:"Ich",ar:"أنا"},{t:"bin",ar:"أكون / أنا"},{t:"Taxifahrer",ar:"سواق تاكسي"},{t:"bei",ar:"في / عند"},{t:"'Taxi-Zentral'.",ar:"تاكسي-زنترال (اسم شركة)"}]},
    {spk:"Taxifahrer",de:"Ich fahre 68.000 Kilometer pro Jahr – und lese 100 Bücher.",ar:"بسوق 68,000 كيلومتر في السنة — وبقرأ 100 كتاب!",
     tokens:[{t:"Ich",ar:"أنا"},{t:"fahre",ar:"أسوق / أقود"},{t:"68.000",ar:"ثمانية وستون ألف"},{t:"Kilometer",ar:"كيلومتر"},{t:"pro",ar:"في كل"},{t:"Jahr",ar:"سنة"},{t:"–",ar:"—"},{t:"und",ar:"و"},{t:"lese",ar:"أقرأ"},{t:"100",ar:"مئة"},{t:"Bücher.",ar:"كتب"}]},
    {spk:"Taxifahrer",de:"Ich warte viel und lese!",ar:"بستنى كتير فبقرأ!",
     tokens:[{t:"Ich",ar:"أنا"},{t:"warte",ar:"أستنى / أنتظر"},{t:"viel",ar:"كتير"},{t:"und",ar:"و"},{t:"lese!",ar:"أقرأ"}]},
    {spk:"Taxifahrer",de:"Am Freitag habe ich frei.",ar:"يوم الجمعة عندي إجازة.",
     tokens:[{t:"Am",ar:"في"},{t:"Freitag",ar:"الجمعة"},{t:"habe",ar:"عندي"},{t:"ich",ar:"أنا"},{t:"frei.",ar:"إجازة / حر"}]}
  ]},
  {scene:"D",title:"Ärztin 🏥",lines:[
    {spk:"Ärztin",de:"Ich bin Ärztin und arbeite in einem Krankenhaus.",ar:"أنا دكتورة وبشتغل في مستشفى.",
     tokens:[{t:"Ich",ar:"أنا"},{t:"bin",ar:"أكون / أنا"},{t:"Ärztin",ar:"دكتورة (أنثى)"},{t:"und",ar:"و"},{t:"arbeite",ar:"أشتغل"},{t:"in",ar:"في"},{t:"einem",ar:"واحد (مذكر/محايد)"},{t:"Krankenhaus.",ar:"مستشفى"}]},
    {spk:"Ärztin",de:"Das Krankenhaus hat 480 Zimmer, hier arbeiten 920 Ärzte und Krankenpfleger.",ar:"المستشفى فيه 480 أوضة، وفيه 920 دكتور وممرض بيشتغلوا.",
     tokens:[{t:"Das",ar:"الـ (محايد)"},{t:"Krankenhaus",ar:"المستشفى"},{t:"hat",ar:"عنده / يملك"},{t:"480",ar:"أربعمئة وثمانون"},{t:"Zimmer,",ar:"أوضة / غرفة"},{t:"hier",ar:"هنا"},{t:"arbeiten",ar:"يشتغلوا"},{t:"920",ar:"تسعمئة وعشرون"},{t:"Ärzte",ar:"أطباء"},{t:"und",ar:"و"},{t:"Krankenpfleger.",ar:"ممرضون"}]},
    {spk:"Ärztin",de:"Und wir haben Platz für 1.250 Patienten.",ar:"وعندنا مكان لـ 1,250 مريض.",
     tokens:[{t:"Und",ar:"و"},{t:"wir",ar:"إحنا / نحن"},{t:"haben",ar:"عندنا"},{t:"Platz",ar:"مكان / طاقة استيعابية"},{t:"für",ar:"لـ"},{t:"1.250",ar:"ألف ومئتان وخمسون"},{t:"Patienten.",ar:"مرضى"}]},
    {spk:"Ärztin",de:"Wir arbeiten auch nachts und am Wochenende.",ar:"بنشتغل برضو بالليل وفي الويك إند.",
     tokens:[{t:"Wir",ar:"إحنا / نحن"},{t:"arbeiten",ar:"نشتغل"},{t:"auch",ar:"برضو / أيضاً"},{t:"nachts",ar:"ليلاً / بالليل"},{t:"und",ar:"و"},{t:"am",ar:"في"},{t:"Wochenende.",ar:"الويك إند"}]}
  ]}
];

// Grammar topics
var GR_DATA2 = [
  {
    id:0,
    title:"Verben — تصريف الأفعال",
    sections:[
      {
        tag:"القاعدة الأساسية",
        title:"الفعل يتغير مع كل ضمير",
        content:"الفعل في الألماني نهايته بتتغير مع كل ضمير، والمعنى واحد. ich lerne، و du lernst، و er lernt. يعني اللي بيتغير حاجة صغيرة في الآخر بس، مش الفعل كله. عشان كده احفظ الفعل مع الضمير اللي بيمشي معاه من أول مرة. جرب تصرف lerne مع تلات ضمائر بصوتك.",
        rules:[
          {de:"ich koche",ar:"أنا أطبخ"},
          {de:"du kochst",ar:"أنت تطبخ"},
          {de:"er/sie/es kocht",ar:"هو / هي يطبخ"},
          {de:"wir kochen",ar:"نحن نطبخ"},
          {de:"ihr kocht",ar:"أنتم تطبخون"},
          {de:"sie/Sie kochen",ar:"هم / حضرتك يطبخون"}
        ]
      },
      {
        tag:"ملخص النهايات",
        title:"نهايات الأفعال العادية",
        table:{
          headers:["الضمير","النهاية","مثال"],
          rows:[
            ["ich","e","koche"],
            ["du","st","kochst"],
            ["er/sie/es","t","kocht"],
            ["wir","en","kochen"],
            ["ihr","t","kocht"],
            ["sie/Sie","en","kochen"]
          ]
        }
      },
      {
        tag:"lesen — يقرأ",
        title:"أفعال بتغيير صوتي e→ie",
        table:{
          headers:["الضمير","التصريف"],
          rows:[
            ["ich","lese"],["du","liest"],["er/sie/es","liest"],
            ["wir","lesen"],["ihr","lest"],["sie/Sie","lesen"]
          ]
        },
        note:"فعل lesen فيه حاجة صغيرة بتتغير. مع du و er الحرف e بيبقى ie. du liest، و er liest. ولو نسيت وقلت du lesst، الغلط ده مسموع على طول. ie مع du و er، خلاص. قولها بصوت عالي كذا مرة."
      },
      {
        tag:"sprechen — يتحدث",
        title:"أفعال بتغيير صوتي e→i",
        table:{
          headers:["الضمير","التصريف"],
          rows:[
            ["ich","spreche"],["du","sprichst"],["er/sie/es","spricht"],
            ["wir","sprechen"],["ihr","sprecht"],["sie/Sie","sprechen"]
          ]
        },
        note:"فعل sprechen فيه نفس الحكاية الصغيرة. مع du و er حرف e بيبقى i. du sprichst، و er spricht. لو قلت du sprechst، الغلط ده بيبان على طول في النطق، والناس هتلاحظه. خد بالك، e بتبقى i، مفيش حل تاني. كررها كذا مرة ورا بعض."
      },
      {
        tag:"arbeiten — يعمل",
        title:"أفعال تنتهي بـ t أو d",
        table:{
          headers:["الضمير","التصريف"],
          rows:[
            ["ich","arbeite"],["du","arbeitest"],["er/sie/es","arbeitet"],
            ["wir","arbeiten"],["ihr","arbeitet"],["sie/Sie","arbeiten"]
          ]
        },
        note:"فعل زي arbeiten جذره خالص بينتهي بـ t. عشان كده بنحشر e صغيرة قبل النهاية، عشان النطق ما يبقاش تقيل على اللسان. du arbeitest، و er arbeitet. الـ e دي مش بتغير المعنى، هي بس بتريح النطق. قولها انت بسرعة وشوف لسانك."
      }
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Ich _____ viel. (kochen)",opts:["koche","kochst","kocht","kochen"],ans:0,explain:"مع ich النهاية e → ich koche"},
      {type:"fill",cat:"أكمل الجملة",q:"Du _____ Deutsch. (sprechen)",opts:["spreche","sprichst","spricht","sprechen"],ans:1,explain:"مع du + تغيير e→i → du sprichst"},
      {type:"fill",cat:"أكمل الجملة",q:"Er _____ ein Buch. (lesen)",opts:["lese","liest","lest","lesen"],ans:1,explain:"مع er + تغيير e→ie → er liest"},
      {type:"fill",cat:"أكمل الجملة",q:"Wir _____ in Berlin. (arbeiten)",opts:["arbeite","arbeitest","arbeitet","arbeiten"],ans:3,explain:"مع wir يرجع الفعل كما هو → wir arbeiten"},
      {type:"mc",cat:"اختيار من متعدد",q:"ما النهاية الصحيحة مع du؟",opts:["e","st","t","en"],ans:1,explain:"مع du النهاية st (وبتبقى est بعد t/d زي du arbeitest، وt بس بعد s/ß/z زي du heißt)"},
      {type:"mc",cat:"اختيار من متعدد",q:"ما النهاية الصحيحة مع ich؟",opts:["st","t","e","en"],ans:2,explain:"مع ich النهاية e → koche, lese, spreche"},
      {type:"mc",cat:"صح أم خطأ",q:"du lesst — هل هذا صحيح؟",opts:["صح ✔","خطأ ✗"],ans:1,explain:"خطأ! lesen فيها تغيير صوتي → du liest وليس lesst"},
      {type:"trans",cat:"ترجمة",q:"أنتم تعملون",opts:["ihr arbeiten","ihr arbeite","ihr arbeitet","wir arbeitet"],ans:2,explain:"مع ihr النهاية t مع فعل arbeiten يصبح ihr arbeitet"},
      {type:"trans",cat:"ترجمة",q:"هي تتحدث",opts:["sie spricht","sie spreche","sie sprichst","sie sprechen"],ans:0,explain:"مع er/sie/es التغيير e→i → sie spricht"},
      {type:"order",cat:"رتّب الكلمات",q:"رتّب: du / liest / ein Buch",opts:["Liest du ein Buch.","Du ein Buch liest.","Du liest ein Buch.","Ein Buch du liest."],ans:2,explain:"ترتيب الجملة: ضمير + فعل + باقي الجملة → Du liest ein Buch."}
    ]
  },
  {
    id:1,
    title:"Ja-/Nein-Frage — سؤال نعم أو لا",
    sections:[
      {
        tag:"القاعدة",
        title:"الفعل يأتي أولًا في السؤال",
        content:"لو عايز تسأل سؤال جوابه نعم أو لا، ابدأ بالفعل. الفعل الأول، بعده الفاعل، وبعدين باقي الجملة: Kommst du aus Ägypten؟ وفي الجملة العادية الدنيا مقلوبة، الفاعل الأول وبعده الفعل: Du kommst aus Ägypten. نفس الكلمتين، الترتيب بس هو اللي بيقول سؤال ولا كلام. جرب انت تقلب جملة عادية سؤال، وابدأ بالفعل.",
        rules:[
          {de:"Wohnst du in Berlin?",ar:"هل تسكن في برلين؟"},
          {de:"Kommst du aus Ägypten?",ar:"هل أنت من مصر؟"},
          {de:"Arbeitest du hier?",ar:"هل تشتغل هنا؟"},
          {de:"Lernst du Deutsch?",ar:"هل تتعلم الألمانية؟"}
        ]
      },
      {
        tag:"الإجابة",
        title:"Ja أو Nein",
        rules:[
          {de:"Wohnst du in Berlin?",ar:"هل تسكن في برلين؟"},
          {de:"Ja, ich wohne in Berlin.",ar:"نعم، أنا أسكن في برلين."},
          {de:"Nein, ich wohne nicht in Berlin.",ar:"لا، أنا لا أسكن في برلين."}
        ]
      },
      {
        tag:"الفرق",
        title:"W-Frage مقابل Ja/Nein-Frage",
        table:{
          headers:["النوع","البداية","مثال"],
          rows:[
            ["W-Frage","أداة سؤال (W-)","Wo wohnst du?"],
            ["Ja/Nein","الفعل مباشرة","Wohnst du in Berlin?"]
          ]
        }
      }
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Wohnst du in Kairo?",opts:["Ich heiße Kairo.","Ja, ich wohne in Kairo.","Wo wohnst du?","Ich komme aus Kairo."],ans:1,explain:"سؤال نعم/لا → الإجابة بـ Ja/Nein ثم الجملة"},
      {type:"mc",cat:"اختيار من متعدد",q:"أي جملة هي Ja/Nein-Frage؟",opts:["Wo arbeitest du?","Wie heißt du?","Arbeitest du hier?","Woher kommst du?"],ans:2,explain:"Ja/Nein-Frage تبدأ بالفعل مباشرة → Arbeitest du hier?"},
      {type:"fill",cat:"رتّب السؤال",q:"هل تتعلم الألمانية؟ → _____ du Deutsch?",opts:["Lernst","Lerne","Lernt","Lernen"],ans:0,explain:"في Ja/Nein-Frage الفعل أولًا مع du → Lernst du Deutsch?"},
      {type:"fill",cat:"أكمل الجواب",q:"Kommst du aus Ägypten? — Ja, ich _____ aus Ägypten.",opts:["komme","kommst","kommt","kommen"],ans:0,explain:"في الإجابة مع ich → Ja, ich komme aus Ägypten."},
      {type:"mc",cat:"صح أم خطأ",q:"Du wohnst in Berlin? — هل هذا سؤال صحيح؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! يمكن استخدام ترتيب عادي مع علامة الاستفهام في اللغة المحكية"},
      {type:"trans",cat:"ترجمة",q:"هل أنت من ألمانيا؟",opts:["Wo kommst du?","Kommst du aus Deutschland?","Kommst aus du Deutschland?","Woher bist du?"],ans:1,explain:"Ja/Nein-Frage تبدأ بالفعل → Kommst du aus Deutschland?"},
      {type:"order",cat:"رتّب الكلمات",q:"رتّب سؤال Ja/Nein: du / arbeitest / hier",opts:["Du hier arbeitest?","Hier du arbeitest?","Arbeitest du hier?","Arbeitest hier du?"],ans:2,explain:"Ja/Nein-Frage: فعل + ضمير + باقي الجملة → Arbeitest du hier?"},
      {type:"trans",cat:"ترجمة",q:"لا، أنا لا أسكن في برلين.",opts:["Nein, ich wohne nicht in Berlin.","Nein, ich komme nicht Berlin.","Nein, wohne ich Berlin nicht.","Nein, ich nicht wohne Berlin."],ans:0,explain:"النفي بـ nicht → Nein, ich wohne nicht in Berlin."}
    ]
  },
  {
    id:2,
    title:"bestimmter Artikel — der/die/das",
    sections:[
      {
        tag:"القاعدة",
        title:"كل اسم في الألماني له جنس",
        content:"كل اسم في الألماني معاه أداة بتقول جنسه. المذكر der، زي der Mann. والمؤنث die، زي die Frau. والمحايد das، زي das Kind. والجمع دايمًا die، زي die Kinder، مهما كان الاسم مفرد. احفظ الاسم ومعاه أداته من الأول. قول معايا der Mann و die Frau.",
        rules:[
          {de:"der Stift",ar:"القلم — مذكر"},
          {de:"die Tablette",ar:"الحبة / القرص — مؤنث"},
          {de:"das Buch",ar:"الكتاب — محايد"},
          {de:"die Bücher",ar:"الكتب — جمع"}
        ]
      },
      {
        tag:"ملخص",
        title:"جدول الأدوات",
        table:{
          headers:["الجنس","الأداة","مثال"],
          rows:[
            ["مذكر","der","der Mann, der Stift"],
            ["مؤنث","die","die Frau, die Schule"],
            ["محايد","das","das Kind, das Buch"],
            ["جمع","die","die Bücher, die Männer"]
          ]
        }
      },
      {
        tag:"نصيحة مهمة",
        title:"احفظ الكلمة مع الـ Artikel",
        content:"ما تحفظش الاسم لوحده أبدًا. خد الأداة معاه، كأنهم كلمة واحدة. das Buch، مش Buch بس. و der Stift، مش Stift بس. ليه؟ لأن جنس الكلمة هو اللي بيحدد كل حاجة بعد كده في الجملة. جرب تكتب خمس كلمات جديدة ومعاهم أدواتهم."
      }
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"___ Buch (الكتاب)",opts:["der","die","das","den"],ans:2,explain:"das Buch — الكتاب محايد في الألماني"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Mann (الرجل)",opts:["das","die","der","den"],ans:2,explain:"der Mann — الرجل مذكر"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Frau (المرأة)",opts:["der","die","das","den"],ans:1,explain:"die Frau — المرأة مؤنث"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Kind (الطفل)",opts:["der","die","das","den"],ans:2,explain:"das Kind — الطفل محايد في الألماني"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Bücher (الكتب)",opts:["der","die","das","den"],ans:1,explain:"الجمع دائمًا die → die Bücher"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Schule (المدرسة)",opts:["der","die","das","den"],ans:1,explain:"die Schule — مؤنث"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Stift (القلم)",opts:["der","die","das","den"],ans:0,explain:"der Stift — مذكر"},
      {type:"mc",cat:"اختيار من متعدد",q:"___ Auto (السيارة)",opts:["der","die","das","den"],ans:2,explain:"das Auto — محايد"},
      {type:"trans",cat:"ترجمة",q:"الكتاب",opts:["der Buch","die Buch","das Buch","das Bücher"],ans:2,explain:"الكتاب = das Buch"},
      {type:"mc",cat:"صح أم خطأ",q:"جمع الأسماء دائمًا مع die",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! الجمع دائمًا die بغض النظر عن جنس المفرد"}
    ]
  },
  {
    id:3,
    title:"Zahlen ab 20 — الأرقام من 20",
    sections:[
      {
        tag:"القاعدة",
        title:"الوحدات تأتي قبل العشرات",
        content:"الأرقام المركبة في الألماني بتمشي بالعكس. بنقول الوحدة الأول، بعدها und، وبعدين العشرات. خمسة وأربعين: fünf، بعدها und، بعدها vierzig، وتبقى كلمة واحدة fünfundvierzig. يعني بتسمع الخمسة قبل الأربعين، وده اللي بيلخبط الناس. وخد بالك، واحد قبل und بتبقى ein، زي einundzwanzig. جرب تقول خمسة وعشرين بصوت عالي.",
        rules:[
          {de:"21 = einundzwanzig",ar:"واحد وعشرون"},
          {de:"32 = zweiunddreißig",ar:"اثنان وثلاثون"},
          {de:"47 = siebenundvierzig",ar:"سبعة وأربعون"},
          {de:"56 = sechsundfünfzig",ar:"ستة وخمسون"},
          {de:"68 = achtundsechzig",ar:"ثمانية وستون"},
          {de:"99 = neunundneunzig",ar:"تسعة وتسعون"}
        ]
      },
      {
        tag:"العشرات",
        title:"جدول العشرات",
        table:{
          headers:["الرقم","بالألماني"],
          rows:[
            ["20","zwanzig"],
            ["30","dreißig"],
            ["40","vierzig"],
            ["50","fünfzig"],
            ["60","sechzig"],
            ["70","siebzig"],
            ["80","achtzig"],
            ["90","neunzig"]
          ]
        }
      }
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"45 بالألماني؟",opts:["vierzigundfünf","fünfundvierzig","vierzigundfünfzig","fünfvierzig"],ans:1,explain:"الوحدات أولًا: fünf + und + vierzig = fünfundvierzig"},
      {type:"mc",cat:"اختيار من متعدد",q:"einundzwanzig = ؟",opts:["12","21","11","22"],ans:1,explain:"ein (1) + und + zwanzig (20) = 21"},
      {type:"mc",cat:"اختيار من متعدد",q:"32 بالألماني؟",opts:["dreißigzwei","zweiundvierzig","zweiunddreißig","dreizwanzig"],ans:2,explain:"zwei (2) + und + dreißig (30) = zweiunddreißig"},
      {type:"mc",cat:"اختيار من متعدد",q:"siebenundvierzig = ؟",opts:["74","47","77","44"],ans:1,explain:"sieben (7) + und + vierzig (40) = 47"},
      {type:"mc",cat:"اختيار من متعدد",q:"العشرات في الألماني — كيف تكتب 60؟",opts:["sechzig","sechszig","sechsig","sechtzig"],ans:0,explain:"60 = sechzig"},
      {type:"fill",cat:"أكمل الرقم",q:"56 = sechsund_____",opts:["vierzig","dreißig","fünfzig","sechzig"],ans:2,explain:"sechs (6) + und + fünfzig (50) = sechsundfünfzig"},
      {type:"fill",cat:"أكمل الرقم",q:"78 = achtund_____",opts:["siebzig","achtzig","sechzig","neunzig"],ans:0,explain:"acht (8) + und + siebzig (70) = achtundsiebzig"},
      {type:"trans",cat:"ترجمة",q:"ثمانية وستون",opts:["achtundsechzig","sechsundachtzig","achtzig","sechzigacht"],ans:0,explain:"acht (8) + und + sechzig (60) = achtundsechzig = 68"}
    ]
  },
  {
    id:4,
    title:"sein & haben — يكون / يملك",
    sections:[
      {
        tag:"sein = يكون",
        title:"تصريف sein — فعل شاذ",
        table:{
          headers:["الضمير","التصريف","المعنى"],
          rows:[
            ["ich","bin","أنا أكون"],
            ["du","bist","أنت تكون"],
            ["er/sie/es","ist","هو/هي يكون"],
            ["wir","sind","نحن نكون"],
            ["ihr","seid","أنتم تكونون"],
            ["sie/Sie","sind","هم / حضرتك"]
          ]
        }
      },
      {
        tag:"استخدام sein",
        title:"متى نستخدم sein؟",
        rules:[
          {de:"Ich bin Omar.",ar:"أنا عمر. — الاسم"},
          {de:"Ich bin Arzt.",ar:"أنا دكتور. — المهنة"},
          {de:"Ich bin müde.",ar:"أنا متعب. — الوصف"},
          {de:"Wir sind Studenten.",ar:"نحن طلاب. — الجمع"}
        ]
      },
      {
        tag:"haben = يملك",
        title:"تصريف haben — فعل شاذ",
        table:{
          headers:["الضمير","التصريف","المعنى"],
          rows:[
            ["ich","habe","عندي"],
            ["du","hast","عندك"],
            ["er/sie/es","hat","عنده/عندها"],
            ["wir","haben","عندنا"],
            ["ihr","habt","عندكم"],
            ["sie/Sie","haben","عندهم / عند حضرتك"]
          ]
        }
      },
      {
        tag:"استخدام haben",
        title:"متى نستخدم haben؟",
        rules:[
          {de:"Ich habe ein Auto.",ar:"عندي سيارة. — الملكية"},
          {de:"Du hast Hunger.",ar:"أنت جائع. — الإحساس"},
          {de:"Sie hat Zeit.",ar:"عندها وقت. — الوقت"},
          {de:"Er hat 480 Zimmer.",ar:"عنده 480 أوضة. — العدد"}
        ]
      },
      {
        tag:"تنبيه مهم",
        title:"sein و haben أفعال شاذة",
        content:"فعلين زي sein و haben ماشيين على مزاجهم، تصريفهم مش زي باقي الأفعال. عشان كده احفظهم من غير ما تفكر في قاعدة: ich bin و du bist، و ich habe و du hast. دول هتسمعهم وتقولهم كل يوم، في كل حاجة تقريبًا. جرب تعمل جملتين، واحدة بـ bin وواحدة بـ habe."
      }
    ],
    quiz:[
      {type:"fill",cat:"أكمل الجملة",q:"Ich _____ Arzt.",opts:["bin","bist","ist","sind"],ans:0,explain:"مع ich من sein → bin: Ich bin Arzt."},
      {type:"fill",cat:"أكمل الجملة",q:"Du _____ müde.",opts:["bin","bist","ist","sind"],ans:1,explain:"مع du من sein → bist: Du bist müde."},
      {type:"fill",cat:"أكمل الجملة",q:"Er _____ ein Auto.",opts:["habe","hast","hat","haben"],ans:2,explain:"مع er من haben → hat: Er hat ein Auto."},
      {type:"fill",cat:"أكمل الجملة",q:"Wir _____ Studenten.",opts:["bin","bist","ist","sind"],ans:3,explain:"مع wir من sein → sind: Wir sind Studenten."},
      {type:"fill",cat:"أكمل الجملة",q:"Ich _____ Hunger.",opts:["habe","hast","hat","haben"],ans:0,explain:"مع ich من haben → habe: Ich habe Hunger."},
      {type:"mc",cat:"اختيار من متعدد",q:"أي فعل نستخدم للمهنة؟",opts:["haben","sein","kommen","wohnen"],ans:1,explain:"للمهنة نستخدم sein: Ich bin Arzt / Kellner / Studentin"},
      {type:"mc",cat:"اختيار من متعدد",q:"أي فعل نستخدم للملكية؟",opts:["sein","kommen","haben","wohnen"],ans:2,explain:"للملكية نستخدم haben: Ich habe ein Auto"},
      {type:"trans",cat:"ترجمة",q:"عنده وقت.",opts:["Er ist Zeit.","Er hat Zeit.","Er haben Zeit.","Er habe Zeit."],ans:1,explain:"مع er من haben → hat: Er hat Zeit."},
      {type:"trans",cat:"ترجمة",q:"نحن طلاب.",opts:["Wir haben Studenten.","Wir ist Studenten.","Wir sind Studenten.","Wir seid Studenten."],ans:2,explain:"مع wir من sein → sind: Wir sind Studenten."},
      {type:"mc",cat:"صح أم خطأ",q:"ihr habt — هل هذا صحيح؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! مع ihr من haben → habt: ihr habt"}
    ]
  }
];
