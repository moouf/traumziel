// Lesson 1 — Erste Kontakte (textbook pages 6–17)
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W = [
  // ── grüßen und verabschieden ──
  {de:"Hallo",           ar:"مرحباً",            cat:"grüßen",  ex:"Hallo! Wie heißt du?",           exar:"مرحباً! اسمك إيه؟"},
  {de:"Guten Tag!",      ar:"مرحباً / أهلاً (رسمي)",cat:"grüßen",ex:"Guten Tag, Herr Hansen!",        exar:"أهلاً يا أستاذ هانسن!"},
  {de:"Guten Morgen!",   ar:"صباح الخير",         cat:"grüßen",  ex:"Guten Morgen! Wie geht's?",      exar:"صباح الخير! عامل إيه؟"},
  {de:"Guten Abend!",    ar:"مساء الخير",          cat:"grüßen",  ex:"Guten Abend! Wie war Ihr Tag?",  exar:"مساء الخير! كان يومك عامل إيه؟"},
  {de:"Tschüs!",         ar:"باي! (غير رسمي)",     cat:"grüßen",  ex:"Tschüs! Bis bald!",              exar:"باي! أشوفك قريب!"},
  {de:"Ciao!",           ar:"باي / أهلاً (غير رسمي)",cat:"grüßen",ex:"Ciao! Bis morgen!",             exar:"باي! أشوفك بكرة!"},
  {de:"Auf Wiedersehen!",ar:"مع السلامة (رسمي)",   cat:"grüßen",  ex:"Auf Wiedersehen, bis morgen!",   exar:"مع السلامة، لحد بكرة!"},
  {de:"Bis bald!",       ar:"أشوفك قريباً",        cat:"grüßen",  ex:"Bis bald, Nina!",                exar:"أشوفك قريباً يا نينا!"},
  {de:"Gute Nacht!",     ar:"تصبح على خير",        cat:"grüßen",  ex:"Gute Nacht! Schlaf gut!",        exar:"تصبح على خير! نام كويس!"},

  // ── sich vorstellen ──
  {de:"der Name",    ar:"الاسم",               cat:"vorstellen", art:"der", pl:"die Namen",  ex:"Wie ist Ihr Name?",              exar:"اسم حضرتك إيه؟"},
  {de:"der Vorname", ar:"الاسم الأول",          cat:"vorstellen", art:"der", pl:"die Vornamen",ex:"Mein Vorname ist Julia.",        exar:"اسمي الأول جوليا."},
  {de:"der Nachname",ar:"اسم العائلة",          cat:"vorstellen", art:"der", pl:"die Nachnamen",ex:"Mein Nachname ist Weber.",      exar:"اسم عيلتي ويبر."},
  {de:"die Stadt",  ar:"المدينة",              cat:"vorstellen", art:"die", pl:"die Städte",  ex:"Ich wohne in der Stadt Berlin.", exar:"أنا ساكن في مدينة برلين."},
  {de:"die Handynummer",ar:"رقم الموبايل",      cat:"vorstellen", art:"die", pl:"die Handynummern",ex:"Wie ist deine Handynummer?", exar:"رقم موبايلك إيه؟"},
  {de:"die E-Mail-Adresse",ar:"عنوان الإيميل", cat:"vorstellen", art:"die", pl:"die E-Mail-Adressen",ex:"Wie ist Ihre E-Mail-Adresse?",exar:"إيميلك إيه؟"},
  {de:"die Telefonnummer",ar:"رقم التليفون",   cat:"vorstellen", art:"die", pl:"die Telefonnummern",ex:"Meine Telefonnummer ist 0650-3.",exar:"رقم تليفوني 0650-3."},
  {de:"Das ist Herr/Frau …",ar:"هذا السيد / هذه السيدة …",cat:"vorstellen",ex:"Das ist Frau Lang.",exar:"دي المدام لانج."},
  {de:"buchstabieren",   ar:"يتهجى الحروف",         cat:"vorstellen", conj:["ich buchstabiere","du buchstabierst","er/sie buchstabiert","wir buchstabieren","ihr buchstabiert","sie/Sie buchstabieren"],
                                                    ex:"Können Sie das buchstabieren?",exar:"ممكن تتهجاها؟"},

  // ── Verben: heißen / sein / wohnen / kommen / sprechen ──
  {de:"heißen",          ar:"اسمه / يُسمى",        cat:"verben",  conj:["ich heiße","du heißt","er/sie heißt","wir heißen","ihr heißt","sie/Sie heißen"],
                                                    ex:"Wie heißt du?",          exar:"اسمك إيه؟"},
  {de:"sein",            ar:"يكون",            cat:"verben",  conj:["ich bin","du bist","er/sie ist","wir sind","ihr seid","sie/Sie sind"],
                                                    ex:"Ich bin Julia.",          exar:"أنا جوليا."},
  {de:"wohnen",          ar:"يسكن / يقطن",          cat:"verben",  conj:["ich wohne","du wohnst","er/sie wohnt","wir wohnen","ihr wohnt","sie/Sie wohnen"],
                                                    ex:"Wo wohnst du?",           exar:"ساكن فين؟"},
  {de:"kommen",          ar:"يأتي / ييجي",          cat:"verben",  conj:["ich komme","du kommst","er/sie kommt","wir kommen","ihr kommt","sie/Sie kommen"],
                                                    ex:"Woher kommst du?",        exar:"منين أنت؟"},
  {de:"sprechen",        ar:"يتكلم",                cat:"verben",  conj:["ich spreche","du sprichst","er/sie spricht","wir sprechen","ihr sprecht","sie/Sie sprechen"],
                                                    ex:"Welche Sprachen sprichst du?",exar:"بتتكلم أنهي لغات؟"},
  {de:"lernen",          ar:"يتعلم",                cat:"verben",  conj:["ich lerne","du lernst","er/sie lernt","wir lernen","ihr lernt","sie/Sie lernen"],
                                                    ex:"Ich lerne Deutsch.",      exar:"بتعلم ألماني."},

  // ── W-Fragen ──
  {de:"Wie?",            ar:"إزاي؟ / ما اسم؟",      cat:"wfragen",  note:"للحال والاسم",           ex:"Wie heißt du? — Wie geht's?",  exar:"اسمك إيه؟ — عامل إيه؟"},
  {de:"Wer?",            ar:"مين؟",                  cat:"wfragen",  note:"للشخص",                  ex:"Wer bist du?",                 exar:"أنت مين؟"},
  {de:"Wo?",             ar:"فين؟",                  cat:"wfragen",  note:"المكان",                  ex:"Wo wohnst du?",                exar:"ساكن فين؟"},
  {de:"Woher?",          ar:"منين؟",                 cat:"wfragen",  note:"أصل المكان",              ex:"Woher kommst du?",             exar:"منين أنت؟"},
  {de:"Welche?",         ar:"أنهي؟",                 cat:"wfragen",  note:"للاختيار",                ex:"Welche Sprachen sprichst du?", exar:"بتتكلم أنهي لغات؟"},

  // ── nach dem Befinden fragen ──
  {de:"Wie geht's?",     ar:"عامل إيه؟ (غير رسمي)", cat:"befinden", ex:"Wie geht's dir?",           exar:"عامل إيه انت؟"},
  {de:"Wie geht es Ihnen?",ar:"حضرتك عامل إيه؟ (رسمي)",cat:"befinden",ex:"Guten Tag! Wie geht es Ihnen?",exar:"أهلاً! حضرتك عامل إيه؟"},
  {de:"Sehr gut.",       ar:"كويس جداً 😃",          cat:"befinden", ex:"Mir geht es sehr gut!",    exar:"أنا كويس جداً!"},
  {de:"Danke, gut.",     ar:"شكراً، كويس 🙂",        cat:"befinden", ex:"Danke, gut. Und dir?",     exar:"شكراً، كويس. وانت؟"},
  {de:"Ganz gut.",       ar:"كويس نوعاً ما",         cat:"befinden", ex:"Ganz gut, danke.",         exar:"ماشي تمام، شكراً."},

  // ── Länder und Sprachen ──
  {de:"Deutschland",     ar:"ألمانيا",               cat:"laender",  note:"das Land",               ex:"Ich komme aus Deutschland.",   exar:"أنا من ألمانيا."},
  {de:"Österreich",      ar:"النمسا",                cat:"laender",  note:"das Land",               ex:"Er kommt aus Österreich.",     exar:"هو من النمسا."},
  {de:"die Schweiz",     ar:"سويسرا",                cat:"laender",  art:"die", note:"دايماً مع أرتيكل",ex:"Ich wohne in der Schweiz.",exar:"أنا ساكن في سويسرا."},
  {de:"das Land",  ar:"الدولة / البلد",        cat:"laender",  art:"das", pl:"die Länder",         ex:"Aus welchem Land kommst du?",  exar:"جاي من أنهي دولة؟"},
  {de:"kommen aus",      ar:"يجي من / أصله من",      cat:"laender",  note:"kommen + aus + اسم البلد",ex:"Sie kommt aus Spanien.",      exar:"هي من إسبانيا."},
  {de:"die Sprache", ar:"اللغة",                 cat:"laender",  art:"die", pl:"die Sprachen",       ex:"Welche Sprachen sprechen Sie?",exar:"حضرتك بتتكلم أنهي لغات؟"},
  {de:"Deutsch",         ar:"اللغة الألمانية",        cat:"laender",  note:"بدون أرتيكل كلغة",       ex:"Ich spreche Deutsch.",         exar:"بتكلم ألماني."},
  {de:"Russisch",        ar:"الروسية",               cat:"laender",  ex:"Er spricht Russisch.",     exar:"هو بيتكلم روسي."},

  // ── im Kurs ──
  {de:"fragen",          ar:"يسأل",                  cat:"imkurs",   conj:["ich frage","du fragst","er/sie fragt","wir fragen","ihr fragt","sie/Sie fragen"],
                                                    ex:"Ich frage den Lehrer.",   exar:"بسأل المعلم."},
  {de:"die Antwort",ar:"الإجابة",               cat:"imkurs",   art:"die", pl:"die Antworten",      ex:"Die Antwort ist richtig.",     exar:"الإجابة صح."},
  {de:"hören",           ar:"يسمع / يستمع",          cat:"imkurs",   conj:["ich höre","du hörst","er/sie hört","wir hören","ihr hört","sie/Sie hören"],
                                                    ex:"Bitte hören Sie zu!",     exar:"استمع لو سمحت!"},
  {de:"lesen",           ar:"يقرأ",                  cat:"imkurs",   conj:["ich lese","du liest","er/sie liest","wir lesen","ihr lest","sie/Sie lesen"],
                                                    ex:"Lesen Sie den Text!",     exar:"اقرأ النص!"},
  {de:"machen",          ar:"يعمل / يفعل",           cat:"imkurs",   conj:["ich mache","du machst","er/sie macht","wir machen","ihr macht","sie/Sie machen"],
                                                    ex:"Machen Sie die Aufgabe!", exar:"اعمل التمرين!"},
  {de:"notieren",        ar:"يكتب / يدوّن",          cat:"imkurs",   conj:["ich notiere","du notierst","er/sie notiert","wir notieren","ihr notiert","sie/Sie notieren"],
                                                    ex:"Notieren Sie die Antwort.",exar:"اكتب الإجابة."},
  {de:"raten",           ar:"يخمّن",                 cat:"imkurs",   conj:["ich rate","du rätst","er/sie rät","wir raten","ihr ratet","sie/Sie raten"],
                                                    ex:"Raten Sie mal!",          exar:"خمّن بقى!"},
  {de:"sagen",           ar:"يقول",                  cat:"imkurs",   conj:["ich sage","du sagst","er/sie sagt","wir sagen","ihr sagt","sie/Sie sagen"],
                                                    ex:"Was sagen Sie?",          exar:"بتقول إيه؟"},
  {de:"sammeln",         ar:"يجمع / يلم",            cat:"imkurs",   conj:["ich sammle","du sammelst","er/sie sammelt","wir sammeln","ihr sammelt","sie/Sie sammeln"],
                                                    ex:"Sammeln Sie Wörter!",     exar:"اجمع كلمات!"},
  {de:"schreiben",       ar:"يكتب",                  cat:"imkurs",   conj:["ich schreibe","du schreibst","er/sie schreibt","wir schreiben","ihr schreibt","sie/Sie schreiben"],
                                                    ex:"Schreiben Sie bitte!",    exar:"اكتب لو سمحت!"},
  {de:"spielen",         ar:"يلعب",                  cat:"imkurs",   conj:["ich spiele","du spielst","er/sie spielt","wir spielen","ihr spielt","sie/Sie spielen"],
                                                    ex:"Spielen Sie zu zweit!",   exar:"العبوا اتنين!"},
  {de:"zuordnen",        ar:"يرتب / يطابق",          cat:"imkurs",   conj:["ich ordne zu","du ordnest zu","er/sie ordnet zu","wir ordnen zu","ihr ordnet zu","sie/Sie ordnen zu"],
                                                    ex:"Ordnen Sie zu!",          exar:"رتّب!"},
  {de:"der Partner",  ar:"الشريك (ذكر)",          cat:"imkurs",   art:"der", pl:"die Partner",        ex:"Arbeiten Sie mit Ihrem Partner!",exar:"اشتغل مع شريكك!"},
  {de:"die Partnerin",ar:"الشريكة (أنثى)",    cat:"imkurs",   art:"die", pl:"die Partnerinnen",   ex:"Fragen Sie Ihre Partnerin!",   exar:"اسأل شريكتك!"},
  {de:"die Person", ar:"الشخص",                 cat:"imkurs",   art:"die", pl:"die Personen",       ex:"Welche Person ist das?",       exar:"ده مين؟"},
  {de:"der Text",    ar:"النص",                  cat:"imkurs",   art:"der", pl:"die Texte",          ex:"Lesen Sie den Text!",          exar:"اقرأ النص!"},
  {de:"das Wort",  ar:"الكلمة",                cat:"imkurs",   art:"das", pl:"die Wörter",         ex:"Schreiben Sie das Wort!",      exar:"اكتب الكلمة!"},

  // ── andere wichtige Wörter und Wendungen ──
  {de:"die Autobahn",ar:"الطريق السريع",        cat:"wendungen", art:"die", pl:"die Autobahnen",    ex:"Die Autobahn ist sehr lang.",  exar:"الطريق السريع طويل جداً."},
  {de:"die Flasche", ar:"الزجاجة",               cat:"wendungen", art:"die", pl:"die Flaschen",      ex:"Eine Flasche Wasser, bitte!",  exar:"زجاجة مية لو سمحت!"},
  {de:"der Kindergarten",ar:"روضة الأطفال",      cat:"wendungen", art:"der", pl:"die Kindergärten",  ex:"Das Kind geht in den Kindergarten.",exar:"الطفل بيروح الروضة."},
  {de:"der Koffer",   ar:"الحقيبة / الشنطة",      cat:"wendungen", art:"der", pl:"die Koffer",        ex:"Der Koffer ist sehr schwer.",  exar:"الشنطة تقيلة جداً."},
  {de:"Wie bitte?",      ar:"ممكن تعيد؟ / إيه؟",    cat:"wendungen", ex:"Wie bitte? Ich habe das nicht verstanden.",exar:"نعم؟ أنا مش فاهم."},
  {de:"Entschuldigung, noch einmal, bitte.",ar:"عذراً، ممكن تعيد تاني؟",cat:"wendungen",
                                                    ex:"Entschuldigung, noch einmal, bitte.",exar:"عذراً، ممكن تعيدها؟"},
  {de:"Das verstehe ich nicht.",ar:"أنا مش فاهم ده",cat:"wendungen",
                                                    ex:"Das verstehe ich nicht. Können Sie erklären?",exar:"مش فاهم، ممكن تشرح؟"},
  {de:"Bitte ein bisschen langsamer!",ar:"لو سمحت اتكلم أبطأ شوية!",cat:"wendungen",
                                                    ex:"Bitte sprechen Sie ein bisschen langsamer!",exar:"لو سمحت اتكلم أبطأ!"},

  // ── Zahlen 0–20 ──
  {de:"null",     ar:"٠ — صفر",    cat:"zahlen", ex:"Es ist null Grad.",            exar:"درجة الحرارة صفر."},
  {de:"eins",     ar:"١ — واحد",   cat:"zahlen", ex:"Ich brauche eins.",            exar:"محتاج واحد."},
  {de:"zwei",     ar:"٢ — اثنان",  cat:"zahlen", ex:"Ich habe zwei Kinder.",        exar:"عندي اتنين أطفال."},
  {de:"drei",     ar:"٣ — ثلاثة",  cat:"zahlen", ex:"Bitte drei Kaffee.",           exar:"تلات قهاوي."},
  {de:"vier",     ar:"٤ — أربعة",  cat:"zahlen", ex:"Ich habe vier Geschwister.",   exar:"عندي أربع إخوات."},
  {de:"fünf",     ar:"٥ — خمسة",   cat:"zahlen", ex:"Fünf Minuten, bitte!",         exar:"خمس دقايق لو سمحت!"},
  {de:"sechs",    ar:"٦ — ستة",    cat:"zahlen", ex:"Es ist sechs Uhr.",            exar:"الساعة ستة."},
  {de:"sieben",   ar:"٧ — سبعة",   cat:"zahlen", ex:"Sieben Tage hat die Woche.",   exar:"الأسبوع سبع أيام."},
  {de:"acht",     ar:"٨ — ثمانية", cat:"zahlen", ex:"Ich schlafe acht Stunden.",    exar:"بنام تمان ساعات."},
  {de:"neun",     ar:"٩ — تسعة",   cat:"zahlen", ex:"Der Kurs beginnt um neun.",    exar:"الكورس بيبدأ الساعة تسعة."},
  {de:"zehn",     ar:"١٠ — عشرة",  cat:"zahlen", ex:"Ich lerne zehn Wörter.",       exar:"بذاكر عشر كلمات."},
  {de:"elf",      ar:"١١ — أحد عشر",cat:"zahlen",ex:"Es ist elf Uhr.",              exar:"الساعة أحداشر."},
  {de:"zwölf",    ar:"١٢ — اثنا عشر",cat:"zahlen",ex:"Um zwölf Uhr gibt es Mittagessen.",  exar:"الغدا الساعة اتناشر."},
  {de:"dreizehn", ar:"١٣ — ثلاثة عشر",cat:"zahlen",ex:"Er ist dreizehn.",          exar:"عنده تلتاشر سنة."},
  {de:"vierzehn", ar:"١٤ — أربعة عشر",cat:"zahlen",ex:"Vierzehn Tage Urlaub.",    exar:"أربعتاشر يوم إجازة."},
  {de:"fünfzehn", ar:"١٥ — خمسة عشر",cat:"zahlen",ex:"Fünfzehn Minuten.",         exar:"خمستاشر دقيقة."},
  {de:"sechzehn", ar:"١٦ — ستة عشر",cat:"zahlen", ex:"Er ist sechzehn.",           exar:"عنده ستاشر سنة."},
  {de:"siebzehn", ar:"١٧ — سبعة عشر",cat:"zahlen",ex:"Sie ist siebzehn.",          exar:"عندها سبعتاشر سنة."},
  {de:"achtzehn", ar:"١٨ — ثمانية عشر",cat:"zahlen",ex:"Mit achtzehn ist man erwachsen.",exar:"الواحد بيكبر لما يوصل تمنتاشر."},
  {de:"neunzehn", ar:"١٩ — تسعة عشر",cat:"zahlen",ex:"Neunzehn Grad heute.",       exar:"تسعتاشر درجة النهارده."},
  {de:"zwanzig",  ar:"٢٠ — عشرون", cat:"zahlen", ex:"Ich lerne zwanzig Wörter.",   exar:"بذاكر عشرين كلمة."},
  // ── BUCHSTABEN (alphabet and pronunciation) ─────────────────────────────────────────
  {de:"A — a", ar:"اسمه: آ (طويلة) — مثل: Arzt دكتور", cat:"buchstaben", ex:"Arzt", exar:"دكتور"},
  {de:"B — b", ar:"اسمه: بيه — مثل: Buch كتاب", cat:"buchstaben", ex:"Buch", exar:"كتاب"},
  {de:"C — c", ar:"اسمه: تسيه — نادر في ألماني أصيل، غالباً في كلمات أجنبية", cat:"buchstaben", ex:"Computer", exar:"كمبيوتر"},
  {de:"D — d", ar:"اسمه: ديه — مثل: Danke شكراً", cat:"buchstaben", ex:"Danke", exar:"شكراً"},
  {de:"E — e", ar:"اسمه: إيه — مثل: Ende نهاية", cat:"buchstaben", ex:"Ende", exar:"نهاية"},
  {de:"F — f", ar:"اسمه: إف — مثل: Freund صاحب", cat:"buchstaben", ex:"Freund", exar:"صاحب"},
  {de:"G — g", ar:"اسمه: جيه (ج مصرية) — مثل: gut كويس", cat:"buchstaben", ex:"gut", exar:"كويس / جيد"},
  {de:"H — h", ar:"اسمه: هاه — ينطق هاء خفيفة في أول الكلمة، صامت في نهايتها", cat:"buchstaben", ex:"Hallo", exar:"أهلاً"},
  {de:"I — i", ar:"اسمه: إي — مثل: ich أنا", cat:"buchstaben", ex:"ich", exar:"أنا"},
  {de:"J — j", ar:"اسمه: يوت — ينطق Y (مثل yes) مش J! — ja أيوه", cat:"buchstaben", note:"⚠️ J ينطق مثل Y وليس J الإنجليزي", ex:"ja", exar:"أيوه"},
  {de:"K — k", ar:"اسمه: كاه — مثل: kommen يجي", cat:"buchstaben", ex:"kommen", exar:"يجي"},
  {de:"L — l", ar:"اسمه: إل — مثل: lernen يتعلم", cat:"buchstaben", ex:"lernen", exar:"يتعلم"},
  {de:"M — m", ar:"اسمه: إم — مثل: Morgen صباح", cat:"buchstaben", ex:"Morgen", exar:"صباح / بكرة"},
  {de:"N — n", ar:"اسمه: إن — مثل: Nein لا", cat:"buchstaben", ex:"Nein", exar:"لا"},
  {de:"O — o", ar:"اسمه: أوه — مثل: oder أو", cat:"buchstaben", ex:"oder", exar:"أو"},
  {de:"P — p", ar:"اسمه: پيه (P مش B) — مثل: Pause استراحة", cat:"buchstaben", ex:"Pause", exar:"استراحة"},
  {de:"Q — q", ar:"اسمه: كوه — دايماً معاها u → qu تنطق كف", cat:"buchstaben", note:"دايماً qu معاً → تنطق كف", ex:"Quiz", exar:"اختبار"},
  {de:"R — r", ar:"اسمه: إر — ينطق من الحلق مثل الراء الفرنسية (غنغنة)", cat:"buchstaben", note:"⚠️ R من الحلق مش من طرف اللسان", ex:"Restaurant", exar:"مطعم"},
  {de:"S — s", ar:"اسمه: إس — في أول الكلمة قبل حرف متحرك ينطق Z", cat:"buchstaben", note:"s قبل حرف متحرك = Z — مثل: sein, Sonne, lesen", ex:"sein", exar:"يكون"},
  {de:"T — t", ar:"اسمه: تيه — مثل: Tag يوم", cat:"buchstaben", ex:"Tag", exar:"يوم"},
  {de:"U — u", ar:"اسمه: أوه طويلة — مثل OO بالإنجليزي — und و", cat:"buchstaben", ex:"und", exar:"و"},
  {de:"V — v", ar:"اسمه: فاو — ينطق F في الكلمات الألمانية (مش V!)", cat:"buchstaben", note:"⚠️ V ينطق F — مثل: von من", ex:"von", exar:"من"},
  {de:"W — w", ar:"اسمه: فيه — ينطق مثل V الإنجليزي — wohnen يسكن", cat:"buchstaben", note:"⚠️ W ينطق V — مثل: wohnen", ex:"wohnen", exar:"يسكن"},
  {de:"X — x", ar:"اسمه: إكس — نادر الاستخدام في الألمانية", cat:"buchstaben", ex:"extra", exar:"إضافي"},
  {de:"Y — y", ar:"اسمه: إبسيلون — نادر في الألمانية الأصيلة", cat:"buchstaben", ex:"typisch", exar:"نموذجي / مميز"},
  {de:"Z — z", ar:"اسمه: تسيت — ينطق TS دايماً — Zeit وقت", cat:"buchstaben", note:"⚠️ Z ينطق TS مثل: Zeit — تسايت", ex:"Zeit", exar:"وقت"},
  {de:"Ä — ä", ar:"Umlaut: إيه مفتوحة — مثل e في bed بالإنجليزي", cat:"buchstaben", note:"Ä = أوميلاوت — مثل E مفتوحة", ex:"Ärzte", exar:"أطباء"},
  {de:"Ö — ö", ar:"Umlaut: قل إيه وضيق شفايفك في دايرة", cat:"buchstaben", note:"Ö = أوميلاوت — مثل E مع تضييق الشفاه", ex:"Österreich", exar:"النمسا"},
  {de:"Ü — ü", ar:"Umlaut: قل إي وضيق شفايفك في دايرة", cat:"buchstaben", note:"Ü = أوميلاوت — مثل I مع تضييق الشفاه", ex:"über", exar:"فوق / عن"},
  {de:"ß — ß", ar:"إس-تسيت: يساوي ss دايماً — بعد حرف متحرك طويل", cat:"buchstaben", note:"ß = ss دايماً — مثل: Straße شارع", ex:"Straße", exar:"شارع"},
  {de:"ch → خ", ar:"المقطع ch بعد a, o, u, au ينطق خ", cat:"buchstaben", note:"Bach, noch, Buch, auch", ex:"noch", exar:"لسه / بعد"},
  {de:"ch → ح", ar:"المقطع ch بعد e, i, ie, ei ينطق ح خفيفة من وسط الحلق", cat:"buchstaben", note:"ich, nicht, mich, sprechen", ex:"ich", exar:"أنا"},
  {de:"sch → ش", ar:"sch ينطق ش دايماً — مثل: Schule", cat:"buchstaben", note:"s+c+h معاً = ش واحدة", ex:"Schule", exar:"مدرسة"},
  {de:"ei → آي", ar:"المقطع ei ينطق آي — مثل: mein بتاعي", cat:"buchstaben", note:"ei = آي (مثل I في الإنجليزي)", ex:"mein", exar:"بتاعي / إلي"},
  {de:"ie → إي", ar:"المقطع ie ينطق إي طويلة — مثل: Sie هي", cat:"buchstaben", note:"ie = إي طويلة (مثل EE)", ex:"wie", exar:"كيف"},
  {de:"eu / äu → أوي", ar:"eu وäu ينطقوا أوي — مثل: neu جديد", cat:"buchstaben", note:"eu = äu = أوي (مثل OY)", ex:"neu", exar:"جديد"},
  {de:"au → أاو", ar:"المقطع au ينطق أاو — مثل: Auto عربية", cat:"buchstaben", note:"au = أاو (مثل OW)", ex:"auch", exar:"كمان / أيضاً"},
  {de:"sp → شب", ar:"sp في أول الكلمة ينطق شب — مثل: sprechen", cat:"buchstaben", note:"sp في أول الكلمة = شب", ex:"sprechen", exar:"يتكلم"},
  {de:"st → شت", ar:"st في أول الكلمة ينطق شت — مثل: Straße", cat:"buchstaben", note:"st في أول الكلمة = شت", ex:"studieren", exar:"يدرس"},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"du", ar:"إنت (للصحاب)", cat:"fragen1", ex:"Wie heißt du?", exar:"اسمك إيه؟"},
  {de:"Sie", ar:"حضرتك (رسمي)", cat:"fragen1", note:"بحرف كبير دايماً", ex:"Wie heißen Sie?", exar:"اسم حضرتك إيه؟"},
  {de:"er", ar:"هو", cat:"fragen1", ex:"Er kommt aus Österreich.", exar:"هو من النمسا."},
  {de:"sie", ar:"هي / هما", cat:"fragen1", ex:"Sie wohnt in Berlin.", exar:"هي ساكنة في برلين."},
  {de:"wir", ar:"إحنا", cat:"fragen1", ex:"Wir wohnen in Salzburg.", exar:"إحنا ساكنين في سالزبورج."},
  {de:"in", ar:"في", cat:"fragen1", ex:"Ich wohne in Berlin.", exar:"أنا ساكن في برلين."},
  {de:"auch", ar:"كمان / برضه", cat:"fragen1", ex:"Wir wohnen auch in Salzburg.", exar:"إحنا كمان ساكنين في سالزبورج."},
  {de:"und", ar:"و", cat:"fragen1", ex:"Ich heiße Emma und wohne in Hamburg.", exar:"اسمي إيما وساكنة في هامبورج."},
  {de:"mein / meine", ar:"بتاعي / بتاعتي", cat:"fragen1", ex:"Mein Name ist Weber.", exar:"اسمي فيبر."},
  {de:"welch- (welcher, welches, welchem)", ar:"أنهي", cat:"fragen1", note:"النهاية بتتغير حسب الكلمة", ex:"Aus welchem Land kommst du?", exar:"إنت من أنهي بلد؟"},
  {de:"Jakob", ar:"ياكوب (اسم ولد)", cat:"fragen1", ex:"Tschüs, Jakob!", exar:"سلام يا ياكوب!"},
  {de:"Niko", ar:"نيكو (اسم ولد)", cat:"fragen1", ex:"Niko kommt aus Österreich.", exar:"نيكو من النمسا."},
  {de:"Emma Reiter", ar:"إيما رايتر (اسم ست واسم عيلتها)", cat:"fragen1", ex:"Ich bin Emma Reiter.", exar:"أنا إيما رايتر."},
  {de:"Anna", ar:"آنا (اسم بنت)", cat:"fragen1", ex:"Anna spielt Tennis.", exar:"آنا بتلعب تنس."},
  {de:"Weber", ar:"فيبر (اسم عيلة)", cat:"fragen1", ex:"Mein Familienname ist Weber.", exar:"اسم عيلتي فيبر."},
  {de:"Sofia", ar:"صوفيا (اسم بنت)", cat:"fragen1", ex:"Sie wollen Sofia abholen.", exar:"عايزين ياخدوا صوفيا."},
  {de:"Daniel", ar:"دانيال (اسم ولد)", cat:"fragen1", ex:"Daniel lernt Deutsch.", exar:"دانيال بيتعلم ألماني."},
  {de:"Siemens", ar:"سيمنز (اسم شركة)", cat:"fragen1", ex:"Er arbeitet bei Siemens.", exar:"هو بيشتغل في سيمنز."},
  // countries and cities the questions name
  {de:"Ägypten", ar:"مصر", cat:"laender", note:"das Land", ex:"Ich komme aus Ägypten.", exar:"أنا من مصر."},
  {de:"Berlin", ar:"برلين (عاصمة ألمانيا)", cat:"laender", note:"die Stadt", ex:"Ich wohne in Berlin.", exar:"أنا ساكن في برلين."},
  {de:"Hamburg", ar:"هامبورج (مدينة في ألمانيا)", cat:"laender", note:"die Stadt", ex:"Hamburg liegt in Deutschland.", exar:"هامبورج في ألمانيا."},
  {de:"Frankfurt", ar:"فرانكفورت (مدينة في ألمانيا)", cat:"laender", note:"die Stadt", ex:"Sie wohnt in Frankfurt.", exar:"هي ساكنة في فرانكفورت."},
  {de:"Salzburg", ar:"سالزبورج (مدينة في النمسا)", cat:"laender", note:"die Stadt", ex:"Wir wohnen in Salzburg.", exar:"إحنا ساكنين في سالزبورج."},
  {de:"Innsbruck", ar:"إنسبروك (مدينة في النمسا)", cat:"laender", note:"die Stadt", ex:"Er wohnt in Innsbruck.", exar:"هو ساكن في إنسبروك."},
  {de:"Basel", ar:"بازل (مدينة في سويسرا)", cat:"laender", note:"die Stadt", ex:"Was kann man in Basel machen?", exar:"ممكن الواحد يعمل إيه في بازل؟"},
];

// Vocabulary categories
const CATS = [
  { key:"grüßen",     name:"التحيات والوداع",         icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"vorstellen", name:"التعريف بالنفس",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"verben",     name:"الأفعال وتصريفاتها",       icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"wfragen",    name:"أدوات السؤال W-Fragen",    icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"befinden",   name:"السؤال عن الحال",          icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`, color:"#22c55e", bg:"#d1fae5" },
  { key:"laender",    name:"الدول واللغات",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"zahlen",     name:"الأرقام ٠–٢٠",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7h1l-1 10"/><path d="M14 7h2a2 2 0 0 1 0 4h-2v1a2 2 0 0 0 2 2h1"/><path d="M3 3h18v18H3z" stroke-dasharray="0"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"imkurs",     name:"في الفصل",                 icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"wendungen",  name:"تعبيرات مهمة",             icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"buchstaben", name:"الأبجدية والنطق",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`, color:"#7c3aed", bg:"#ede9fe" },
  { key:"fragen1", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#14b8a6", bg:"#ccfbf1" },
];

// Textbook exercises quiz
const BOOK_QUIZ = [
  // Ex 1: Guten Tag! — name vocabulary (p.6, ex.1)
  { type:"mc", section:"Guten Tag! — تعرف على الكلمات",
    q:"ما معنى 'Wie heißen Sie?'",
    opts:["كيف حالك؟","ما اسمك؟ (رسمي)","من أين أنت؟","أين تسكن؟"],
    a:"ما اسمك؟ (رسمي)" },
  { type:"mc", section:"Guten Tag! — تعرف على الكلمات",
    q:"ما معنى 'Wie heißt du?'",
    opts:["كيف حالك؟","ما اسمك؟ (غير رسمي)","من أين أنت؟","أين تسكن؟"],
    a:"ما اسمك؟ (غير رسمي)" },

  // Ex 2a: Hallo! Tschüs! — dialog completion (p.6, ex.2a)
  { type:"mc", section:"Hallo! Tschüs! — أكمل الحوار",
    q:"صاحبك يقولك 'Tschüs, Jakob!' — ترد بإيه؟",
    opts:["Guten Morgen!","Wie geht's?","Tschüs! Bis bald!","Guten Tag!"],
    a:"Tschüs! Bis bald!" },
  { type:"mc", section:"Hallo! Tschüs! — أكمل الحوار",
    q:"لقيت صاحبك وعايز تحييه بشكل غير رسمي — بتقول إيه؟",
    opts:["Auf Wiedersehen","Guten Tag","Hallo!","Gute Nacht!"],
    a:"Hallo!" },

  // Ex 2b: greetings by time (p.7, ex.3a)
  { type:"mc", section:"ما يناسب الوقت — أوقات التحية",
    q:"الساعة 08:10 صباحاً — أنهي تحية مناسبة؟",
    opts:["Guten Abend!","Gute Nacht!","Guten Morgen!","Tschüs!"],
    a:"Guten Morgen!" },
  { type:"mc", section:"ما يناسب الوقت — أوقات التحية",
    q:"الساعة 19:30 مساءً — أنهي تحية مناسبة؟",
    opts:["Guten Morgen!","Guten Tag!","Guten Abend!","Bis bald!"],
    a:"Guten Abend!" },
  { type:"mc", section:"ما يناسب الوقت — أوقات التحية",
    q:"الساعة 23:40 ليلاً — أنهي تحية مناسبة؟",
    opts:["Guten Tag!","Guten Abend!","Gute Nacht!","Guten Morgen!"],
    a:"Gute Nacht!" },
  { type:"mc", section:"ما يناسب الوقت — أوقات التحية",
    q:"الساعة 13:20 ظهراً — أنهي تحية مناسبة؟",
    opts:["Guten Morgen!","Guten Tag!","Guten Abend!","Gute Nacht!"],
    a:"Guten Tag!" },

  // Ex 4a: Woher kommen Sie? matching (p.9, ex.4a)
  { type:"mc", section:"Woher kommen Sie? — السؤال عن الأصل",
    q:"ما معنى 'Woher kommst du?'",
    opts:["أين تسكن؟","ما اسمك؟","من أين أنت؟","ما مهنتك؟"],
    a:"من أين أنت؟" },
  { type:"mc", section:"Woher kommen Sie? — السؤال عن الأصل",
    q:"أكمل الجملة: 'Ich _____ aus Ägypten.'",
    opts:["heiße","wohne","komme","spreche"],
    a:"komme" },
  { type:"mc", section:"Woher kommen Sie? — السؤال عن الأصل",
    q:"أكمل الجملة: 'Sie _____ in Frankfurt.'",
    opts:["kommt","wohnt","heißt","spricht"],
    a:"wohnt" },

  // Ex 4b: W-Fragen (p.9, ex.4b)
  { type:"mc", section:"W-Fragen — أدوات السؤال",
    q:"أنهي أداة سؤال نستخدمها للسؤال عن المكان؟",
    opts:["Wer?","Wie?","Wo?","Welche?"],
    a:"Wo?" },
  { type:"mc", section:"W-Fragen — أدوات السؤال",
    q:"أنهي أداة سؤال نستخدمها للسؤال عن الأصل / البلد؟",
    opts:["Wo?","Wie?","Woher?","Wer?"],
    a:"Woher?" },
  { type:"mc", section:"W-Fragen — أدوات السؤال",
    q:"أنهي أداة سؤال نستخدمها للسؤال عن اسم شخص؟",
    opts:["Wo?","Wie?","Woher?","Wer?"],
    a:"Wie?" },

  // Ex 4c: Personalpronomina (p.9, ex.4c)
  { type:"mc", section:"Personalpronomina — ضمائر الفاعل",
    q:"أكمل: 'Niko kommt aus Österreich. _____ wohnt in Innsbruck.'",
    opts:["Ich","Du","Er","Wir"],
    a:"Er" },
  { type:"mc", section:"Personalpronomina — ضمائر الفاعل",
    q:"أكمل: '_____ bin Emma Reiter.'",
    opts:["Du","Er","Wir","Ich"],
    a:"Ich" },
  { type:"mc", section:"Personalpronomina — ضمائر الفاعل",
    q:"أكمل: '_____ wohnen auch in Salzburg.'",
    opts:["Ich","Er","Wir","Sie (هي)"],
    a:"Wir" },

  // Ex 4d: verb conjugation table (p.9, ex.4d)
  { type:"mc", section:"تصريف الأفعال — Konjugation",
    q:"صرّف الفعل heißen مع er/sie — الصحيح هو؟",
    opts:["heißen","heißt","heiße","heißest"],
    a:"heißt" },
  { type:"mc", section:"تصريف الأفعال — Konjugation",
    q:"صرّف الفعل wohnen مع du — الصحيح هو؟",
    opts:["wohne","wohnt","wohnst","wohnen"],
    a:"wohnst" },
  { type:"mc", section:"تصريف الأفعال — Konjugation",
    q:"صرّف الفعل kommen مع sie/Sie — الصحيح هو؟",
    opts:["komme","kommst","kommt","kommen"],
    a:"kommen" },
  { type:"mc", section:"تصريف الأفعال — Konjugation",
    q:"صرّف الفعل sein مع du — الصحيح هو؟",
    opts:["bin","ist","sind","bist"],
    a:"bist" },
  { type:"mc", section:"تصريف الأفعال — Konjugation",
    q:"صرّف الفعل sprechen مع er — الصحيح هو؟",
    opts:["spreche","sprichst","spricht","sprechen"],
    a:"spricht" },

  // Ex 4e: correct form selection (p.10, ex.4e)
  { type:"mc", section:"اختار الصيغة الصحيحة",
    q:"'Hamburg _____ in Deutschland.' — اختار الفعل الصحيح",
    opts:["bin","bist","ist","sind"],
    a:"ist" },
  { type:"mc", section:"اختار الصيغة الصحيحة",
    q:"'Wo _____ du?' — اختار الفعل الصحيح",
    opts:["wohne","wohnst","wohnt","wohnen"],
    a:"wohnst" },
  { type:"mc", section:"اختار الصيغة الصحيحة",
    q:"أكمل الجملة: 'Ich _____ nicht aus Berlin. Ich _____ aus Hamburg.'",
    opts:["komme / komme","komme / kommst","kommt / komme","komme / kommen"],
    a:"komme / komme" },

  // Ex 5d: Aussagesatz vs W-Frage (p.11, ex.5e)
  { type:"mc", section:"Aussagesatz und W-Frage — رتّب الجملة",
    q:"رتّب: 'wohne / Ich / in Berlin / .' — الترتيب الصحيح؟",
    opts:["Berlin in wohne Ich.","Ich wohne in Berlin.","Wohne ich Berlin in.","In Berlin ich wohne."],
    a:"Ich wohne in Berlin." },
  { type:"mc", section:"Aussagesatz und W-Frage — رتّب الجملة",
    q:"رتّب: 'heißen / Wie / Sie / ?' — الترتيب الصحيح؟",
    opts:["Sie heißen Wie?","Wie Sie heißen?","Wie heißen Sie?","Heißen Wie Sie?"],
    a:"Wie heißen Sie?" },
  { type:"mc", section:"Aussagesatz und W-Frage — رتّب الجملة",
    q:"في W-Frage الفعل بيجي في أنهي مكان؟",
    opts:["في الآخر","في النص","في الأول","في الثاني مباشرة بعد أداة السؤال"],
    a:"في الثاني مباشرة بعد أداة السؤال" },

  // Ex 6: Zahlen (p.12, ex.6b)
  { type:"mc", section:"Zahlen — الأرقام",
    q:"ما رقم 'zwölf' بالأرقام؟",
    opts:["10","11","12","13"],
    a:"12" },
  { type:"mc", section:"Zahlen — الأرقام",
    q:"ما رقم 'achtzehn' بالأرقام؟",
    opts:["16","17","18","19"],
    a:"18" },
  { type:"mc", section:"Zahlen — الأرقام",
    q:"ما رقم 'fünfzehn' بالأرقام؟",
    opts:["13","14","15","16"],
    a:"15" },
  { type:"mc", section:"Zahlen — الأرقام",
    q:"كيف نكتب الرقم 20 بالألماني؟",
    opts:["zwölf","zwanzig","dreizehn","zehn"],
    a:"zwanzig" },
  { type:"mc", section:"Zahlen — الأرقام",
    q:"كيف نكتب الرقم 11 بالألماني؟",
    opts:["eins","zehn","elf","zwölf"],
    a:"elf" },

  // Ex 7: Buchstaben / buchstabieren (p.13, ex.7c)
  { type:"mc", section:"Buchstaben — الأبجدية",
    q:"ما معنى 'buchstabieren'؟",
    opts:["يكتب جملة","يقرأ النص","يتهجى الحروف","يعدّ الأرقام"],
    a:"يتهجى الحروف" },
  { type:"mc", section:"Buchstaben — الأبجدية",
    q:"'Bitte ein bisschen langsamer!' — ما معنى هذه الجملة؟",
    opts:["أعد مرة ثانية","لو سمحت اتكلم أبطأ شوية","مش فاهم","شكراً"],
    a:"لو سمحت اتكلم أبطأ شوية" },
  { type:"mc", section:"Buchstaben — الأبجدية",
    q:"'Wie bitte?' — ما معنى هذا التعبير؟",
    opts:["أهلاً وسهلاً","من فضلك","ممكن تعيد / مش سمعت","مع السلامة"],
    a:"ممكن تعيد / مش سمعت" },

  // Ex 8: Länder und Sprachen (p.13-14, ex.8)
  { type:"mc", section:"Länder und Sprachen — الدول واللغات",
    q:"أنهي دولة بتيجي دايماً مع أرتيكل؟",
    opts:["Deutschland","Spanien","die Schweiz","Österreich"],
    a:"die Schweiz" },
  { type:"mc", section:"Länder und Sprachen — الدول واللغات",
    q:"ما معنى 'Aus welchem Land kommst du?'",
    opts:["أين تسكن؟","من أي دولة أنت؟","ما اسمك؟","كم عمرك؟"],
    a:"من أي دولة أنت؟" },
  { type:"mc", section:"Länder und Sprachen — الدول واللغات",
    q:"كيف نقول 'أنا بتكلم ألماني' بالألماني؟",
    opts:["Ich lerne Deutsch.","Ich komme aus Deutschland.","Ich spreche Deutsch.","Ich heiße Deutsch."],
    a:"Ich spreche Deutsch." },

  // ── Spelling: Lesson 1 ─────────────────────────────────────────────────────
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: أهلاً (تحية غير رسمية)", de:"Hallo" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: مع السلامة (رسمي)", de:"Wiedersehen" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: شكراً", de:"Danke" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يسكن / يقيم", de:"wohnen" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: يتكلم", de:"sprechen" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: من أين؟", de:"Woher" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: اثنا عشر", de:"zwölf" },
  { type:"spell", section:"تهجئة — هجّي الكلمة",
    q:"هجّي: خمسة عشر", de:"fünfzehn" },

  // ── Speaking: say the word ────────────────────────
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"مرحباً", de:"Hallo" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"شكراً", de:"Danke" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الجملة بالألماني:", ar:"أنا جاي من مصر", de:"Ich komme aus Ägypten" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"مع السلامة", de:"Auf Wiedersehen" },
  { type:"speak", section:"نطق — قول الكلمة بصوت عالٍ",
    q:"قول الكلمة بالألماني:", ar:"عامل إيه؟", de:"Wie geht's" },
];

// Reading dialogues
var _RD=[
  {scene:"A",title:"Hallo, wie geht's? 👋",lines:[
    {spk:"Niklas",de:"Hallo Nina!",               ar:"مرحباً نينا!",    tokens:[{t:"Hallo",ar:"مرحباً"},{t:"Nina!",ar:"نينا"}]},
    {spk:"Nina",  de:"Hallo Niklas! Wie geht's?", ar:"مرحباً نيكلاس! كيف حالك؟", tokens:[{t:"Hallo",ar:"مرحباً"},{t:"Niklas!",ar:"نيكلاس"},{t:"Wie geht's?",ar:"كيف حالك؟",phrase:true}]},
    {spk:"Niklas",de:"Danke, sehr gut! Und dir?", ar:"شكراً، بخير جداً! وأنت؟", tokens:[{t:"Danke,",ar:"شكراً"},{t:"sehr gut!",ar:"بخير جداً",phrase:true},{t:"Und dir?",ar:"وأنت؟",phrase:true}]},
    {spk:"Nina",  de:"Ganz gut, danke.",           ar:"بخير تماماً، شكراً.", tokens:[{t:"Ganz gut,",ar:"بخير تماماً",phrase:true},{t:"danke.",ar:"شكراً"}]}
  ]},
  {scene:"B",title:"Wer bist du? 🙋",lines:[
    {spk:"Julia", de:"Hallo Nina!",               ar:"مرحباً نينا!",    tokens:[{t:"Hallo",ar:"مرحباً"},{t:"Nina!",ar:"نينا"}]},
    {spk:"Nina",  de:"Hallo Julia! Wie geht's dir?", ar:"مرحباً جوليا! كيف حالك؟", tokens:[{t:"Hallo",ar:"مرحباً"},{t:"Julia!",ar:"جوليا"},{t:"Wie geht's dir?",ar:"كيف حالك؟",phrase:true}]},
    {spk:"Julia", de:"Danke, gut. Und dir?",      ar:"شكراً، بخير. وأنت؟", tokens:[{t:"Danke,",ar:"شكراً"},{t:"gut.",ar:"بخير"},{t:"Und dir?",ar:"وأنت؟",phrase:true}]},
    {spk:"Nina",  de:"Auch gut, danke.",           ar:"بخير أيضاً، شكراً.", tokens:[{t:"Auch gut,",ar:"بخير أيضاً",phrase:true},{t:"danke.",ar:"شكراً"}]},
    {spk:"Julia", de:"Hallo, ich bin Julia. Und du? Wer bist du?", ar:"مرحباً، أنا جوليا. وأنت؟ من أنت؟", tokens:[{t:"Hallo,",ar:"مرحباً"},{t:"ich bin Julia.",ar:"أنا جوليا",phrase:true},{t:"Und du?",ar:"وأنت؟",phrase:true},{t:"Wer bist du?",ar:"من أنت؟",phrase:true}]},
    {spk:"Niklas",de:"Ich heiße Niklas.",         ar:"اسمي نيكلاس.",    tokens:[{t:"Ich heiße Niklas.",ar:"اسمي نيكلاس",phrase:true}]},
    {spk:"Julia", de:"Entschuldigung, wie heißt du?", ar:"عفواً، ما اسمك؟", tokens:[{t:"Entschuldigung,",ar:"عفواً"},{t:"wie heißt du?",ar:"ما اسمك؟",phrase:true}]},
    {spk:"Niklas",de:"Niklas.",                   ar:"نيكلاس.",         tokens:[{t:"Niklas.",ar:"نيكلاس"}]}
  ]},
  {scene:"C",title:"Tschüs! Bis bald! 👋",lines:[
    {spk:"Julia", de:"Tschüs!",                   ar:"وداعاً!",         tokens:[{t:"Tschüs!",ar:"وداعاً"}]},
    {spk:"Niklas",de:"Tschüs Julia! Bis bald!",   ar:"وداعاً جوليا! إلى اللقاء!", tokens:[{t:"Tschüs",ar:"وداعاً"},{t:"Julia!",ar:"جوليا"},{t:"Bis bald!",ar:"إلى اللقاء",phrase:true}]},
    {spk:"Nina",  de:"Ciao!",                     ar:"وداعاً!",         tokens:[{t:"Ciao!",ar:"وداعاً"}]}
  ]}
];

// Reading dialogues
var _RD2=[
  {scene:"A",title:"Mein Name ist … 💼",lines:[
    {spk:"Weber", de:"Guten Morgen. Mein Name ist Nina Weber.",  ar:"صباح الخير. اسمي نينا ويبر.", tokens:[{t:"Guten Morgen.",ar:"صباح الخير",phrase:true},{t:"Mein Name ist Nina Weber.",ar:"اسمي نينا ويبر",phrase:true}]},
    {spk:"Hansen",de:"Guten Morgen, Frau Weber! Ich heiße Oliver Hansen.", ar:"صباح الخير، السيدة ويبر! اسمي أوليفر هانسن.", tokens:[{t:"Guten Morgen,",ar:"صباح الخير",phrase:true},{t:"Frau Weber!",ar:"السيدة ويبر"},{t:"Ich heiße Oliver Hansen.",ar:"اسمي أوليفر هانسن",phrase:true}]}
  ]},
  {scene:"B",title:"Wie geht es Ihnen? 🤝",lines:[
    {spk:"Weber",  de:"Guten Tag, Frau Kowalski.", ar:"نهارك سعيد، السيدة كوالسكي.", tokens:[{t:"Guten Tag,",ar:"نهارك سعيد",phrase:true},{t:"Frau Kowalski.",ar:"السيدة كوالسكي"}]},
    {spk:"Kowalski",de:"Guten Tag, Frau Weber. Wie geht es Ihnen?", ar:"نهارك سعيد، السيدة ويبر. كيف حالك؟", tokens:[{t:"Guten Tag,",ar:"نهارك سعيد",phrase:true},{t:"Frau Weber.",ar:"السيدة ويبر"},{t:"Wie geht es Ihnen?",ar:"كيف حالك؟ (رسمي)",phrase:true}]},
    {spk:"Weber",  de:"Danke, gut. Und Ihnen?", ar:"شكراً، بخير. وأنت؟", tokens:[{t:"Danke,",ar:"شكراً"},{t:"gut.",ar:"بخير"},{t:"Und Ihnen?",ar:"وأنت؟ (رسمي)",phrase:true}]},
    {spk:"Kowalski",de:"Auch gut, danke.", ar:"بخير أيضاً، شكراً.", tokens:[{t:"Auch gut,",ar:"بخير أيضاً",phrase:true},{t:"danke.",ar:"شكراً"}]},
    {spk:"Hansen", de:"Hallo Frau Weber.", ar:"مرحباً السيدة ويبر.", tokens:[{t:"Hallo",ar:"مرحباً"},{t:"Frau Weber.",ar:"السيدة ويبر"}]},
    {spk:"Weber",  de:"Hallo Herr Hansen. Das ist Frau Kowalski.", ar:"مرحباً السيد هانسن. هذه السيدة كوالسكي.", tokens:[{t:"Hallo",ar:"مرحباً"},{t:"Herr Hansen.",ar:"السيد هانسن"},{t:"Das ist Frau Kowalski.",ar:"هذه السيدة كوالسكي",phrase:true}]},
    {spk:"Hansen", de:"Guten Tag, Frau Kowalski. Mein Name ist Oliver Hansen.", ar:"نهارك سعيد، السيدة كوالسكي. اسمي أوليفر هانسن.", tokens:[{t:"Guten Tag,",ar:"نهارك سعيد",phrase:true},{t:"Frau Kowalski.",ar:"السيدة كوالسكي"},{t:"Mein Name ist Oliver Hansen.",ar:"اسمي أوليفر هانسن",phrase:true}]},
    {spk:"Kowalski",de:"Guten Tag! Entschuldigung, wie heißen Sie?", ar:"نهارك سعيد! عفواً، ما اسمك؟", tokens:[{t:"Guten Tag!",ar:"نهارك سعيد",phrase:true},{t:"Entschuldigung,",ar:"عفواً"},{t:"wie heißen Sie?",ar:"ما اسمك؟ (رسمي)",phrase:true}]},
    {spk:"Hansen", de:"Oliver Hansen.", ar:"أوليفر هانسن.", tokens:[{t:"Oliver Hansen.",ar:"أوليفر هانسن"}]}
  ]},
  {scene:"C",title:"Auf Wiedersehen! 👋",lines:[
    {spk:"Kowalski",de:"Auf Wiedersehen, Herr Hansen. Tschüs, Frau Weber.", ar:"مع السلامة، السيد هانسن. وداعاً، السيدة ويبر.", tokens:[{t:"Auf Wiedersehen,",ar:"مع السلامة",phrase:true},{t:"Herr Hansen.",ar:"السيد هانسن"},{t:"Tschüs,",ar:"وداعاً"},{t:"Frau Weber.",ar:"السيدة ويبر"}]},
    {spk:"Weber",  de:"Auf Wiedersehen, Frau Kowalski.", ar:"مع السلامة، السيدة كوالسكي.", tokens:[{t:"Auf Wiedersehen,",ar:"مع السلامة",phrase:true},{t:"Frau Kowalski.",ar:"السيدة كوالسكي"}]},
    {spk:"Hansen", de:"Auf Wiedersehen!", ar:"مع السلامة!", tokens:[{t:"Auf Wiedersehen!",ar:"مع السلامة",phrase:true}]}
  ]}
];

// Grammar topics
var GR_DATA = [
  {
    id: 0,
    title: "W-Fragen — أسئلة الاستفسار",
    sections: [
      {
        tag: "القاعدة الأساسية",
        title: "ترتيب الجملة في الألماني",
        content: "تعالى نبص على السؤال. في الألماني السؤال بيبدأ بأداة السؤال، بعدها الفعل، بعدها الضمير. يعني Wo wohnst du؟ أداة، فعل، ضمير. والإجابة بالعكس: الضمير الأول، بعده الفعل، وبعدين باقي الجملة. Ich wohne in Kairo. جرب انت تسألني سؤال زي ده.",
        rules: [
          { de: "Wie heißt du?",    ar: "ما اسمك؟" },
          { de: "Ich heiße Jan.",   ar: "أنا اسمي يان." },
          { de: "Wo wohnst du?",    ar: "أين تسكن؟" },
          { de: "Ich wohne in Zürich.", ar: "أنا أسكن في زيورخ." },
          { de: "Woher kommst du?", ar: "من أين أنت؟" },
          { de: "Ich komme aus Frankfurt.", ar: "أنا من فرانكفورت." }
        ]
      },
      {
        tag: "أدوات السؤال",
        title: "W-Fragen الثلاثة",
        table: {
          headers: ["الأداة", "المعنى", "الاستخدام"],
          rows: [
            ["Wie", "كيف / ما", "للاسم والحال"],
            ["Wo",  "أين",      "للمكان الحالي"],
            ["Woher","من أين",  "لبلد أو مدينة الأصل"]
          ]
        }
      },
      {
        tag: "حروف الجر",
        title: "in vs. aus",
        note: "خد بالك من حرفين بيلخبطوا كتير. لو بتتكلم عن المكان اللي ساكن فيه، استخدم in. Ich wohne in Berlin. لكن لو بتتكلم عن أصلك، البلد اللي انت جاي منها، استخدم aus. Ich komme aus Ägypten. السكن in، والأصل aus. جرب تقول انت ساكن فين وجاي منين.",
        rules: [
          { de: "Ich wohne in Berlin.",       ar: "أنا أسكن في برلين." },
          { de: "Ich komme aus Ägypten.",     ar: "أنا من مصر." },
          { de: "Ich wohne in Kairo.",        ar: "أنا أسكن في القاهرة." },
          { de: "Ich komme aus Deutschland.", ar: "أنا من ألمانيا." }
        ]
      },
      {
        tag: "تصريف الأفعال",
        title: "الأفعال مع ich و du",
        table: {
          headers: ["الفعل الأصلي", "مع ich", "مع du"],
          rows: [
            ["heißen", "heiße",  "heißt"],
            ["wohnen", "wohne",  "wohnst"],
            ["kommen", "komme",  "kommst"]
          ]
        },
        note: "مع du الفعل بياخد st في الآخر، على طول. du lernst. ومع ich بنشيل الـ n اللي في آخر الفعل، فـ lernen تبقى ich lerne. يعني النهاية هي اللي بتقولك مين اللي بيتكلم، مش الفعل نفسه. لو فهمت دي، هتعرف تصرف لوحدك. جرب انت تحط du و ich على فعل جديد."
      }
    ],
    quiz: [
      {
        type:"mc", cat:"اختيار من متعدد",
        q: "Wie heißt du?",
        opts: ["Ich wohne in Berlin.", "Ich heiße Ali.", "Ich komme aus Ägypten."],
        ans: 1,
        explain: "Wie heißt du? سؤال عن الاسم → الإجابة بـ Ich heiße ..."
      },
      {
        type:"mc", cat:"اختيار من متعدد",
        q: "Wo wohnst du?",
        opts: ["Ich wohne in Kairo.", "Ich komme aus Frankfurt.", "Ich heiße Omar."],
        ans: 0,
        explain: "Wo wohnst du? سؤال عن المكان → الإجابة بـ Ich wohne in ..."
      },
      {
        type:"mc", cat:"اختيار من متعدد",
        q: "Woher kommst du?",
        opts: ["Ich heiße Sara.", "Ich wohne in München.", "Ich komme aus Ägypten."],
        ans: 2,
        explain: "Woher kommst du? سؤال عن الأصل → الإجابة بـ Ich komme aus ..."
      },
      {
        type:"fill", cat:"أكمل الجملة",
        q: "Wie _____ du?",
        opts: ["heißt", "wohnst", "kommst", "bist"],
        ans: 0,
        explain: "Wie heißt du? = ما اسمك؟ — مع Wie نستخدم heißt"
      },
      {
        type:"fill", cat:"أكمل الجملة",
        q: "Wo _____ du?",
        opts: ["heißt", "wohnst", "kommst", "wohne"],
        ans: 1,
        explain: "Wo wohnst du? = أين تسكن؟ — مع Wo نستخدم wohnst"
      },
      {
        type:"fill", cat:"أكمل الجملة",
        q: "Woher _____ du?",
        opts: ["heißt", "wohnst", "kommst", "gehst"],
        ans: 2,
        explain: "Woher kommst du? = من أين أنت؟ — مع Woher نستخدم kommst"
      },
      {
        type:"fill", cat:"أكمل الجملة",
        q: "Ich _____ in Berlin.",
        opts: ["heiße", "wohne", "komme", "wohnst"],
        ans: 1,
        explain: "للسكن في مكان → wohnen: Ich wohne in ..."
      },
      {
        type:"fill", cat:"أكمل الجملة",
        q: "Ich _____ aus Frankfurt.",
        opts: ["heiße", "wohne", "komme", "gehe"],
        ans: 2,
        explain: "للأصل من مكان → kommen: Ich komme aus ..."
      },
      {
        type:"order", cat:"رتّب الكلمات",
        q: "رتّب: heiße / Ich / Omar",
        opts: ["Ich heiße Omar.", "heiße Ich Omar.", "Omar Ich heiße.", "Ich Omar heiße."],
        ans: 0,
        explain: "الجملة العادية: الضمير + الفعل + الاسم → Ich heiße Omar."
      },
      {
        type:"order", cat:"رتّب الكلمات",
        q: "رتّب: wohne / in Berlin / Ich",
        opts: ["in Berlin Ich wohne.", "Ich wohne in Berlin.", "wohne Ich in Berlin.", "Ich in Berlin wohne."],
        ans: 1,
        explain: "الجملة العادية: الضمير + الفعل + المكان → Ich wohne in Berlin."
      },
      {
        type:"order", cat:"رتّب الكلمات",
        q: "رتّب: aus München / komme / Ich",
        opts: ["aus München komme Ich.", "komme Ich aus München.", "Ich komme aus München.", "Ich aus München komme."],
        ans: 2,
        explain: "الجملة العادية: الضمير + الفعل + المكان → Ich komme aus München."
      },
      {
        type:"trans", cat:"ترجمة",
        q: "ما اسمك؟",
        opts: ["Wo wohnst du?", "Wie heißt du?", "Woher kommst du?", "Wie geht's?"],
        ans: 1,
        explain: "ما اسمك؟ = Wie heißt du?"
      },
      {
        type:"trans", cat:"ترجمة",
        q: "أنا أسكن في القاهرة.",
        opts: ["Ich komme aus Kairo.", "Ich heiße Kairo.", "Ich wohne in Kairo.", "Ich gehe nach Kairo."],
        ans: 2,
        explain: "أنا أسكن في ... = Ich wohne in ..."
      },
      {
        type:"trans", cat:"ترجمة",
        q: "أنا من ألمانيا.",
        opts: ["Ich wohne in Deutschland.", "Ich heiße Deutschland.", "Ich gehe nach Deutschland.", "Ich komme aus Deutschland."],
        ans: 3,
        explain: "أنا من ... = Ich komme aus ..."
      }
    ]
  }
];
