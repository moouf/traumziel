// Lesson 8 — Fit und gesund
// Plain data only, taken from the textbook. All logic lives in src/app.js.
// A vocabulary word: de, ar, cat (category key), ex, exar, conj?, note?, art?, pl?

// Vocabulary
const W8 = [
  // ── fit und gesund ──
  {de:"fit",              ar:"في فورمة / لياقته كويسة",  cat:"fit8",                                      ex:"Ich bin fit und gesund.",              exar:"أنا في فورمة وصحتي كويسة."},
  {de:"sportlich",        ar:"رياضي",                     cat:"fit8",                                        ex:"Meine Schwester ist sehr sportlich.",   exar:"أختي رياضية جداً."},
  {de:"die Sportlerin",   ar:"الرياضية",                  cat:"fit8",      art:"die", pl:"die Sportlerinnen", ex:"Die Sportlerin trainiert jeden Tag.",   exar:"الرياضية بتتمرن كل يوم."},
  {de:"gesund leben",     ar:"يعيش حياة صحية",            cat:"fit8",                                        ex:"Ich möchte gesund leben.",             exar:"عايز أعيش حياة صحية."},
  {de:"anziehen",         ar:"يلبس",                      cat:"fit8",                                        ex:"Ich ziehe die Sportschuhe an.",        exar:"بلبس جزمة الرياضة."},
  {de:"weitermachen",     ar:"يكمل / يستمر",              cat:"fit8",                                        ex:"Mach weiter so!",                      exar:"كمل كده!"},
  {de:"schaffen",         ar:"يقدر يعمل / ينجز",          cat:"fit8",                                        ex:"Egal, ich schaffe das.",               exar:"معلش، أنا هاقدر أعملها."},
  {de:"egal",             ar:"مش فارقة / معلش",           cat:"fit8",                                        ex:"Egal, ich schaffe das.",               exar:"معلش، أنا هاقدر أعملها."},
  {de:"regelmäßig",       ar:"بانتظام",                   cat:"fit8",                                        ex:"Ich mache regelmäßig Sport.",          exar:"بمارس رياضة بانتظام."},
  {de:"täglich",          ar:"يومياً",                    cat:"fit8",                                        ex:"Ich trinke täglich zwei Liter Wasser.", exar:"باشرب لترين مية يومياً."},
  {de:"faul",             ar:"كسول",                      cat:"fit8",                                        ex:"Am Wochenende bin ich faul.",          exar:"في الويك إند بكون كسول."},
  {de:"aktiv",            ar:"نشيط",                      cat:"fit8",                                        ex:"Seid aktiv!",                          exar:"كونوا نشيطين!"},
  {de:"gefährlich",       ar:"خطير",                      cat:"fit8",                                        ex:"Das ist gefährlich.",                  exar:"ده خطير."},
  {de:"müde",             ar:"تعبان",                     cat:"fit8",                                        ex:"Ich bin heute müde.",                  exar:"أنا تعبان النهارده."},
  {de:"hungrig",          ar:"جعان",                      cat:"fit8",                                        ex:"Ich bin richtig hungrig.",             exar:"أنا جعان فعلاً."},
  {de:"richtig",          ar:"فعلاً / قوي",               cat:"fit8",                                        ex:"Ich bin richtig hungrig.",             exar:"أنا جعان فعلاً."},
  {de:"vergessen",        ar:"ينسى",                      cat:"fit8",                                        ex:"Ich vergesse das nicht.",              exar:"مش هانسى ده."},
  {de:"vermissen",        ar:"يفتقد / يحن لـ",            cat:"fit8",                                        ex:"Ich vermisse meine Freunde.",          exar:"باشتاق لأصحابي."},
  {de:"die Süßigkeit",    ar:"الحلوى",                    cat:"fit8",      art:"die", pl:"die Süßigkeiten",   ex:"Ich esse gern Süßigkeiten.",            exar:"بحب آكل حلويات."},
  {de:"mindestens",       ar:"على الأقل",                 cat:"fit8",                                        ex:"Trink mindestens 2 Liter Wasser!",     exar:"اشرب لترين مية على الأقل!"},
  // ── persönliche Angaben ──
  {de:"das Alter",        ar:"العمر",                     cat:"persoenlich8", art:"das",                     ex:"Wie alt bist du?",                     exar:"عندك كام سنة؟"},
  {de:"die Größe",        ar:"الطول",                     cat:"persoenlich8", art:"die", pl:"die Größen",     ex:"Wie groß bist du?",                    exar:"طولك قد إيه؟"},
  {de:"das Gewicht",      ar:"الوزن",                     cat:"persoenlich8", art:"das",                     ex:"Wie viel wiegst du?",                  exar:"وزنك قد إيه؟"},
  {de:"wiegen",           ar:"يزن",                       cat:"persoenlich8",                                ex:"Ich wiege 73 Kilo.",                   exar:"وزني 73 كيلو."},
  {de:"schwer",           ar:"تقيل / صعب",                cat:"persoenlich8",                                ex:"Wie schwer ist er?",                   exar:"وزنه قد إيه؟"},
  // ── Körperteile ──
  {de:"der Körper",       ar:"الجسم",                     cat:"koerper8",  art:"der", pl:"die Körper",        ex:"Der Körper braucht Bewegung.",         exar:"الجسم محتاج حركة."},
  {de:"der Kopf",         ar:"الراس",                     cat:"koerper8",  art:"der", pl:"die Köpfe",          ex:"Mein Kopf tut weh.",                   exar:"دماغي بتوجعني."},
  {de:"der Hals",         ar:"الرقبة / الزور",            cat:"koerper8",  art:"der", pl:"die Hälse",          ex:"Mein Hals tut weh.",                   exar:"زوري بيوجعني."},
  {de:"der Bauch",        ar:"البطن",                     cat:"koerper8",  art:"der", pl:"die Bäuche",         ex:"Ich habe Bauchschmerzen.",             exar:"بطني بتوجعني."},
  {de:"der Rücken",       ar:"الضهر",                     cat:"koerper8",  art:"der", pl:"die Rücken",         ex:"Ich habe Rückenschmerzen.",            exar:"ضهري بيوجعني."},
  {de:"der Arm",          ar:"الدراع",                    cat:"koerper8",  art:"der", pl:"die Arme",           ex:"Ich kann den Arm nicht bewegen.",      exar:"مش قادر أحرك دراعي."},
  {de:"die Hand",         ar:"الإيد",                     cat:"koerper8",  art:"die", pl:"die Hände",          ex:"Meine Hand tut weh.",                  exar:"إيدي بتوجعني."},
  {de:"der Finger",       ar:"الصباع",                    cat:"koerper8",  art:"der", pl:"die Finger",         ex:"Mein Finger tut weh.",                 exar:"صباعي بيوجعني."},
  {de:"das Bein",         ar:"الرجل",                     cat:"koerper8",  art:"das", pl:"die Beine",          ex:"Bewegen Sie das Bein nur wenig.",      exar:"حرك رجلك شوية بس."},
  {de:"das Knie",         ar:"الركبة",                    cat:"koerper8",  art:"das", pl:"die Knie",           ex:"Ihr Knie ist verletzt.",               exar:"ركبتها مجروحة."},
  {de:"der Fuß",          ar:"القدم",                     cat:"koerper8",  art:"der", pl:"die Füße",           ex:"Mein Fuß tut weh.",                    exar:"رجلي (قدمي) بتوجعني."},
  {de:"das Gesicht",      ar:"الوش",                      cat:"koerper8",  art:"das", pl:"die Gesichter",      ex:"A nennt ein Wort, B zeigt es im Gesicht.", exar:"واحد يقول كلمة والتاني يوريها على وشه."},
  {de:"der Mund",         ar:"البق",                      cat:"koerper8",  art:"der", pl:"die Münder",         ex:"Nimm eine Nelke in den Mund.",         exar:"حط قرنفل في بقك."},
  {de:"der Zahn",         ar:"السنة",                     cat:"koerper8",  art:"der", pl:"die Zähne",          ex:"Ich habe Zahnschmerzen.",              exar:"سناني بتوجعني."},
  {de:"das Auge",         ar:"العين",                     cat:"koerper8",  art:"das", pl:"die Augen",          ex:"Meine Augen tun weh.",                 exar:"عنيا بتوجعني."},
  {de:"das Ohr",          ar:"الودن",                     cat:"koerper8",  art:"das", pl:"die Ohren",          ex:"Mein Ohr tut weh.",                    exar:"ودني بتوجعني."},
  {de:"die Nase",         ar:"المناخير",                  cat:"koerper8",  art:"die", pl:"die Nasen",          ex:"Die Nase ist sofort wieder frei.",     exar:"المناخير هتتنضف فوراً."},
  {de:"riechen",          ar:"يشم",                       cat:"koerper8",                                     ex:"Mit der Nase kann man riechen.",       exar:"بالمناخير بتقدر تشم."},
  {de:"das Haar",         ar:"الشعر",                     cat:"koerper8",  art:"das", pl:"die Haare",          ex:"Hast du dir die Haare gewaschen?",     exar:"غسلت شعرك؟"},
  // ── nach dem Unfall ──
  {de:"der Unfall",       ar:"الحادثة",                   cat:"unfall8",   art:"der", pl:"die Unfälle",        ex:"Frau Pohn hatte einen Unfall.",        exar:"مدام بون حصلها حادثة."},
  {de:"der/die Verletzte", ar:"المصاب / المصابة",         cat:"unfall8",   art:"der", pl:"die Verletzten",     ex:"Ich helfe den Verletzten.",            exar:"بساعد المصابين."},
  {de:"verletzt",         ar:"مصاب / مجروح",              cat:"unfall8",                                      ex:"Ihr Knie ist verletzt.",               exar:"ركبتها مجروحة."},
  {de:"wehtun",           ar:"يوجع",                      cat:"unfall8",                                      ex:"Mein Arm tut sehr weh.",               exar:"دراعي بيوجعني أوي."},
  {de:"der Schmerz",      ar:"الألم",                     cat:"unfall8",   art:"der", pl:"die Schmerzen",      ex:"Ich habe Schmerzen.",                  exar:"عندي ألم."},
  {de:"die Wunde",        ar:"الجرح",                     cat:"unfall8",   art:"die", pl:"die Wunden",         ex:"Ich muss die Wunde sauber machen.",    exar:"لازم أنضف الجرح."},
  {de:"sauber machen",    ar:"ينضف",                      cat:"unfall8",                                      ex:"Ich muss die Wunde sauber machen.",    exar:"لازم أنضف الجرح."},
  {de:"der Verband",      ar:"الضمادة / الرباط",          cat:"unfall8",   art:"der", pl:"die Verbände",       ex:"Ich soll den Verband wechseln.",       exar:"المفروض أغير الضمادة."},
  {de:"das Pflaster",     ar:"اللزقة",                    cat:"unfall8",   art:"das", pl:"die Pflaster",       ex:"Ich brauche ein Pflaster.",            exar:"محتاج لزقة."},
  {de:"die Salbe",        ar:"المرهم",                    cat:"unfall8",   art:"die", pl:"die Salben",         ex:"Nehmen Sie die Salbe.",                exar:"خد المرهم."},
  {de:"das Rezept",       ar:"الروشتة",                   cat:"unfall8",   art:"das", pl:"die Rezepte",        ex:"Frau Pohn bekommt ein Rezept.",        exar:"مدام بون هتاخد روشتة."},
  {de:"bekommen",         ar:"يستلم / ياخد",              cat:"unfall8",                                      ex:"Frau Pohn bekommt ein Rezept.",        exar:"مدام بون هتاخد روشتة."},
  {de:"die Apotheke",     ar:"الصيدلية",                  cat:"unfall8",   art:"die", pl:"die Apotheken",      ex:"Ich gehe zur Apotheke.",               exar:"رايح الصيدلية."},
  {de:"bewegen",          ar:"يحرك",                      cat:"unfall8",                                      ex:"Bewegen Sie das Bein nur wenig.",      exar:"حرك رجلك شوية بس."},
  {de:"sollen",           ar:"المفروض / لازم (نصيحة)",    cat:"unfall8",                                      ex:"Ich soll den Verband wechseln.",       exar:"المفروض أغير الضمادة."},
  {de:"Gute Besserung!",  ar:"سلامتك!",                   cat:"unfall8",                                      ex:"Gute Besserung!",                      exar:"سلامتك!"},
  // ── Besuch beim Arzt ──
  {de:"der Doktor",       ar:"الدكتور",                   cat:"arzt8",     art:"der", pl:"die Doktoren",       ex:"Ich gehe zum Doktor.",                 exar:"رايح الدكتور."},
  {de:"die Krankheit",    ar:"المرض",                     cat:"arzt8",     art:"die", pl:"die Krankheiten",    ex:"Das ist eine schwere Krankheit.",      exar:"ده مرض خطير."},
  {de:"der Schnupfen",    ar:"الزكام",                    cat:"arzt8",     art:"der", pl:"die Schnupfen",      ex:"Ich habe Schnupfen.",                  exar:"عندي زكام."},
  {de:"das Fieber",       ar:"السخونية / الحرارة",        cat:"arzt8",     art:"das",                          ex:"Ich habe Fieber.",                     exar:"عندي سخونية."},
  {de:"husten",           ar:"يكح",                       cat:"arzt8",                                        ex:"Ich muss immer husten.",               exar:"باكح على طول."},
  {de:"erkältet sein",    ar:"يكون عنده برد / زكام",      cat:"arzt8",                                        ex:"Ich bin total erkältet.",              exar:"أنا مبرد خالص."},
  {de:"total",            ar:"خالص / تماماً",             cat:"arzt8",                                        ex:"Ich bin total erkältet.",              exar:"أنا مبرد خالص."},
  {de:"schlecht",         ar:"تعبان / مش كويس",           cat:"arzt8",                                        ex:"Mir ist schlecht.",                    exar:"حاسس إني تعبان."},
  {de:"die ...schmerzen", ar:"آلام... (الحلق، الراس...)", cat:"arzt8",                                        ex:"Ich habe Halsschmerzen.",              exar:"زوري بيوجعني."},
  {de:"dürfen",           ar:"يُسمح له / له الحق",        cat:"arzt8",                                        ex:"Ich darf nicht baden.",                exar:"مسموحليش أستحمى."},
  {de:"erlaubt",          ar:"مسموح",                     cat:"arzt8",                                        ex:"Duschen ist erlaubt.",                 exar:"الدش مسموح."},
  {de:"verboten",         ar:"ممنوع",                     cat:"arzt8",                                        ex:"Baden ist verboten.",                  exar:"الاستحمام ممنوع."},
  {de:"rauchen",          ar:"يدخن",                      cat:"arzt8",                                        ex:"Rauchen Sie nicht!",                   exar:"متدخنش!"},
  {de:"ein Medikament nehmen", ar:"ياخد دوا",              cat:"arzt8",                                        ex:"Sie müssen ein Medikament nehmen.",    exar:"لازم تاخد دوا."},
  {de:"die Tablette",     ar:"الحبة / القرص",             cat:"arzt8",     art:"die", pl:"die Tabletten",      ex:"Nehmen Sie die Tabletten vor dem Essen.", exar:"خد الحبوب قبل الأكل."},
  {de:"der Saft",         ar:"العصير / الشراب (دوا)",              cat:"arzt8",     art:"der", pl:"die Säfte",          ex:"Er nimmt einen Saft gegen den Husten.", exar:"بياخد شراب للكحة."},
  {de:"gegen",            ar:"ضد (دوا لحاجة)",            cat:"arzt8",                                        ex:"Ein Saft gegen den Husten.",           exar:"شراب للكحة."},
  {de:"der Tropfen",      ar:"القطرة",                    cat:"arzt8",     art:"der", pl:"die Tropfen",        ex:"10 Tropfen in ein Glas Wasser.",       exar:"10 قطرات في كباية مية."},
  {de:"die Spritze",      ar:"الحقنة",                    cat:"arzt8",     art:"die", pl:"die Spritzen",       ex:"Eine Spritze gegen die Schmerzen.",    exar:"حقنة للألم."},
  {de:"das Hausmittel",   ar:"العلاج البيتي",             cat:"arzt8",     art:"das", pl:"die Hausmittel",     ex:"Hat jemand ein gutes Hausmittel?",     exar:"حد عنده علاج بيتي كويس؟"},
  {de:"die Kontrolle",    ar:"الكشف / المتابعة",          cat:"arzt8",     art:"die", pl:"die Kontrollen",     ex:"Ich muss zur Kontrolle.",              exar:"لازم أروح للمتابعة."},
  {de:"Danke für Ihre Hilfe!", ar:"شكراً على مساعدتك!",   cat:"arzt8",                                        ex:"Danke für Ihre Hilfe!",                exar:"شكراً على مساعدتك!"},
  {de:"das Ergebnis",     ar:"النتيجة",                   cat:"arzt8",     art:"das", pl:"die Ergebnisse",     ex:"Die Ärzte bekommen das Ergebnis.",     exar:"الدكاترة بياخدوا النتيجة."},
  {de:"anstrengend",      ar:"متعب / مجهد",               cat:"arzt8",                                        ex:"Die Arbeit ist anstrengend.",          exar:"الشغل متعب."},
  // ── im Krankenhaus ──
  {de:"der Notarzt",      ar:"طبيب الطوارئ",              cat:"krankenhaus8", art:"der", pl:"die Notärzte",    ex:"Der Notarzt muss immer ruhig bleiben.", exar:"طبيب الطوارئ لازم يفضل هادي دايماً."},
  {de:"die Physiotherapeutin", ar:"أخصائية العلاج الطبيعي", cat:"krankenhaus8", art:"die", pl:"die Physiotherapeutinnen", ex:"Ich zeige den Patienten Übungen.", exar:"بوري المرضى تمارين."},
  {de:"die Übung",        ar:"التمرين",                   cat:"krankenhaus8", art:"die", pl:"die Übungen",     ex:"Ich zeige den Patienten Übungen.",     exar:"بوري المرضى تمارين."},
  {de:"der Krankenpfleger", ar:"الممرض",                  cat:"krankenhaus8", art:"der", pl:"die Krankenpfleger", ex:"Der Krankenpfleger hilft den Patienten.", exar:"الممرض بيساعد المرضى."},
  {de:"die Laborantin",   ar:"فنية المعمل",                cat:"krankenhaus8", art:"die", pl:"die Laborantinnen", ex:"Ich bin Laborantin.",                exar:"أنا فنية معمل."},
  {de:"untersuchen",      ar:"يفحص",                      cat:"krankenhaus8",                                 ex:"Im Labor untersuchen wir das Blut.",   exar:"في المعمل بنفحص الدم."},
  {de:"das Blut",         ar:"الدم",                      cat:"krankenhaus8", art:"das",                       ex:"Wir untersuchen das Blut.",            exar:"بنفحص الدم."},
  // ── im Kurs ──
  {de:"wiederholen",      ar:"يكرر / يراجع",              cat:"kurs8",                                        ex:"Wiederholen Sie bitte.",               exar:"كرر لو سمحت."},
  {de:"aufschreiben",     ar:"يكتب / يدون",               cat:"kurs8",                                        ex:"Schreiben Sie die Wörter auf.",        exar:"اكتب الكلمات."},
  {de:"vorlesen",         ar:"يقرا بصوت عالي",            cat:"kurs8",                                        ex:"Er liest den Text vor.",               exar:"بيقرا النص بصوت عالي."},
  {de:"aufmachen",        ar:"يفتح",                      cat:"kurs8",                                        ex:"Mach bitte das Fenster auf.",          exar:"افتح الشباك لو سمحت."},
  {de:"die Tafel",        ar:"السبورة",                   cat:"kurs8",     art:"die", pl:"die Tafeln",         ex:"Schauen Sie auf die Tafel.",           exar:"بص على السبورة."},
  {de:"das Fenster",      ar:"الشباك",                    cat:"kurs8",     art:"das", pl:"die Fenster",        ex:"Mach bitte das Fenster auf.",          exar:"افتح الشباك لو سمحت."},
  {de:"leise",            ar:"هادي / بصوت واطي",          cat:"kurs8",                                        ex:"Seien Sie bitte leise.",               exar:"خليك هادي لو سمحت."},
  {de:"ruhig",            ar:"هادي / ساكت",               cat:"kurs8",                                        ex:"Seien Sie bitte ruhig.",               exar:"خليك هادي لو سمحت."},
  // ── andere wichtige Wörter und Wendungen ──
  {de:"die Freizeit",     ar:"وقت الفراغ",                cat:"wendungen8", art:"die",                        ex:"In der Freizeit bin ich faul.",        exar:"في وقت فراغي بكون كسول."},
  {de:"das Experiment",   ar:"التجربة",                   cat:"wendungen8", art:"das", pl:"die Experimente",   ex:"Ich finde dein Experiment interessant.", exar:"لاقيت تجربتك مثيرة للاهتمام."},
  {de:"der Tipp",         ar:"النصيحة",                   cat:"wendungen8", art:"der", pl:"die Tipps",         ex:"Hat jemand einen Tipp für mich?",      exar:"حد عنده نصيحة ليا؟"},
  {de:"jemand",           ar:"حد / شخص ما",               cat:"wendungen8",                                   ex:"Hat jemand einen Tipp für mich?",      exar:"حد عنده نصيحة ليا؟"},
  {de:"einschlafen",      ar:"يغط في النوم",              cat:"wendungen8",                                   ex:"Ich kann oft nicht einschlafen.",      exar:"كتير مش بقدر أنام."},
  {de:"versuchen",        ar:"يحاول",                     cat:"wendungen8",                                   ex:"Versuchen Sie es auch.",               exar:"جرب إنت كمان."},
  {de:"baden",            ar:"يستحمى / يستحم في البانيو", cat:"wendungen8",                                   ex:"Sie dürfen nicht baden.",              exar:"متستحميش."},
  {de:"glücklich",        ar:"سعيد",                      cat:"wendungen8",                                   ex:"Ich bin glücklich.",                   exar:"أنا سعيد."},
  {de:"perfekt",          ar:"مثالي / تمام",              cat:"wendungen8",                                   ex:"Für mich ist das perfekt.",            exar:"بالنسبالي ده مثالي."},
  {de:"sofort",           ar:"فوراً / على طول",            cat:"wendungen8",                                   ex:"Kommen Sie bei Problemen sofort.",     exar:"تعال فوراً لو فيه مشكلة."},
  {de:"Hurra!",           ar:"هايلة! / يا سلام!",         cat:"wendungen8",                                   ex:"Hurra, fertig!",                       exar:"يا سلام، خلصت!"},
  {de:"sicher",           ar:"متأكد",                     cat:"wendungen8",                                   ex:"Ich bin sicher die Erste.",            exar:"أنا متأكد إني هاكون الأولى."},
  {de:"die App",          ar:"التطبيق",                   cat:"wendungen8", art:"die", pl:"die Apps",          ex:"Hast du eine Fitness-App?",            exar:"عندك تطبيق لياقة؟"},
  // ── كلمات الأسئلة: words the textbook questions of this lesson use ──
  {de:"das Bett", ar:"السرير", cat:"fragen8", ex:"Ich muss im Bett bleiben.", exar:"لازم أفضل في السرير."},
  {de:"wechseln", ar:"يغيّر", cat:"fragen8", conj:["wechsle", "wechselst", "wechselt", "wechseln", "wechselt", "wechseln"], ex:"Ich muss den Verband wechseln.", exar:"لازم أغيّر الرباط."},
];

// Vocabulary categories
const CATS8 = [
  { key:"fit8",         name:"اللياقة والصحة",         icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`, color:"#10b981", bg:"#d1fae5" },
  { key:"persoenlich8", name:"بيانات شخصية",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`, color:"#0ea5e9", bg:"#e0f2fe" },
  { key:"koerper8",     name:"أجزاء الجسم",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v7"/><path d="M8 11h8"/><path d="M9 21l3-7 3 7"/></svg>`, color:"#8b5cf6", bg:"#ede9fe" },
  { key:"unfall8",      name:"بعد الحادثة",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#ef4444", bg:"#fee2e2" },
  { key:"arzt8",        name:"زيارة الطبيب",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`, color:"#ec4899", bg:"#fce7f3" },
  { key:"krankenhaus8", name:"في المستشفى",            icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="10" y1="11" x2="14" y2="11"/></svg>`, color:"#f59e0b", bg:"#fef3c7" },
  { key:"kurs8",        name:"في الفصل",               icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`, color:"#6366f1", bg:"#e0e7ff" },
  { key:"wendungen8",   name:"تعبيرات مهمة",           icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, color:"#06b6d4", bg:"#ecfeff" },
  { key:"fragen8", name:"كلمات الأسئلة", icon:`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, color:"#f97316", bg:"#ffedd5" },
];

// Reading dialogues
var _RD_L8=[
  {scene:"A",title:"Fit und gesund 📅",lines:[
    {spk:"31.03.",de:"Morgen geht's los! Acht Wochen gesund leben: 3-mal täglich essen und viel trinken. Schaffe ich das??? Zwei Monate sind laaang! Alle Süßigkeiten (Schokolade ...) gebe ich jetzt Nadine. Sie ist meine Nachbarin und ihre Kinder finden es super!",ar:"بكرة هابدأ! تمن أسابيع حياة صحية: آكل 3 مرات يومياً وأشرب مية كتير. هاقدر أعملها؟؟؟ شهرين مدة طويلة قوي! كل الحلويات (شوكولاتة...) هاديها دلوقتي لنادين. هي جارتي وأولادها شايفين ده حاجة رهيبة!",
     tokens:[{t:"Morgen geht's los!",ar:"بكرة هابدأ!"},{t:"Acht Wochen gesund leben:",ar:"تمن أسابيع حياة صحية:"},{t:"3-mal täglich essen",ar:"آكل 3 مرات يومياً"},{t:"und viel trinken.",ar:"وأشرب مية كتير"},{t:"Schaffe ich das???",ar:"هاقدر أعملها؟؟؟"},{t:"Zwei Monate",ar:"شهرين"},{t:"sind laaang!",ar:"مدة طويلة قوي!"},{t:"Alle Süßigkeiten",ar:"كل الحلويات"},{t:"(Schokolade ...)",ar:"(شوكولاتة...)"},{t:"gebe ich jetzt",ar:"هاديها دلوقتي"},{t:"Nadine.",ar:"لنادين"},{t:"Sie ist meine Nachbarin",ar:"هي جارتي"},{t:"und ihre Kinder",ar:"وأولادها"},{t:"finden es super!",ar:"شايفين ده حاجة رهيبة!"}]},
    {spk:"02.04.",de:"Uff, es ist so früh: Joggen um halb sieben! Egal: Ich mache regelmäßig Sport: 5-mal die Woche. Ich jogge oder gehe ins Fitness-Studio. Dann dusche ich und bin fit für den Tag ...",ar:"آه، الساعة دي مبكر قوي: جوجينج الساعة 6:30! معلش: بمارس رياضة بانتظام: 5 مرات في الأسبوع. باجري أو باروح الجيم. وبعدين باخد دش وباكون جاهز لليوم...",
     tokens:[{t:"Uff, es ist so früh:",ar:"آه، الساعة دي مبكر قوي:"},{t:"Joggen",ar:"جوجينج"},{t:"um halb sieben!",ar:"الساعة 6:30!"},{t:"Egal:",ar:"معلش:"},{t:"Ich mache regelmäßig",ar:"بمارس بانتظام"},{t:"Sport:",ar:"رياضة:"},{t:"5-mal die Woche.",ar:"5 مرات في الأسبوع"},{t:"Ich jogge",ar:"باجري"},{t:"oder gehe",ar:"أو باروح"},{t:"ins Fitness-Studio.",ar:"الجيم"},{t:"Dann dusche ich",ar:"وبعدين باخد دش"},{t:"und bin fit",ar:"وباكون جاهز"},{t:"für den Tag ...",ar:"لليوم..."}]},
    {spk:"10.04.",de:"Lecker: Frühstück! Ich habe Hunger!!! Mittags esse ich nur Salat und am Abend eine Suppe. Da bin ich morgens richtig hungrig.",ar:"يا سلام: فطار! أنا جعان!!! الضهر باكل سلطة بس وبالليل شوربة. فبكون جعان فعلاً الصبح.",
     tokens:[{t:"Lecker: Frühstück!",ar:"يا سلام: فطار!"},{t:"Ich habe Hunger!!!",ar:"أنا جعان!!!"},{t:"Mittags esse ich",ar:"الضهر باكل"},{t:"nur Salat",ar:"سلطة بس"},{t:"und am Abend",ar:"وبالليل"},{t:"eine Suppe.",ar:"شوربة"},{t:"Da bin ich morgens",ar:"فبكون الصبح"},{t:"richtig hungrig.",ar:"جعان فعلاً"}]},
    {spk:"30.04.",de:"Abends bin ich müde und gehe jetzt früh ins Bett. Vielleicht ist das langweilig, aber ich muss früh aufstehen. Und: Ich kann super schlafen.",ar:"بالليل بكون تعبان وباروح أنام بدري دلوقتي. يمكن ده ممل، بس لازم أصحى بدري. وكمان: بقدر أنام تمام.",
     tokens:[{t:"Abends bin ich",ar:"بالليل بكون"},{t:"müde",ar:"تعبان"},{t:"und gehe jetzt",ar:"وباروح دلوقتي"},{t:"früh ins Bett.",ar:"أنام بدري"},{t:"Vielleicht ist das",ar:"يمكن ده"},{t:"langweilig,",ar:"ممل،"},{t:"aber ich muss",ar:"بس لازم"},{t:"früh aufstehen.",ar:"أصحى بدري"},{t:"Und: Ich kann",ar:"وكمان: بقدر"},{t:"super schlafen.",ar:"أنام تمام"}]},
    {spk:"10.05.",de:"Haha, ihr wartet auf die Straßenbahn ... Ich habe mein Fahrrad! Heute bin ich sicher die Erste im Büro ...",ar:"هاها، إنتوا مستنيين الترام... أنا معايا عجلتي! النهارده أكيد هاكون الأولى في المكتب...",
     tokens:[{t:"Haha, ihr wartet",ar:"هاها، إنتوا مستنيين"},{t:"auf die Straßenbahn ...",ar:"الترام..."},{t:"Ich habe",ar:"أنا معايا"},{t:"mein Fahrrad!",ar:"عجلتي!"},{t:"Heute bin ich sicher",ar:"النهارده أكيد"},{t:"die Erste",ar:"هاكون الأولى"},{t:"im Büro ...",ar:"في المكتب..."}]},
    {spk:"31.05.",de:"Hurra, fertig! Endlich kann ich in der Freizeit wieder faul sein und Schokolade essen!",ar:"يا سلام، خلصت! أخيراً أقدر في وقت فراغي أكون كسولة تاني وآكل شوكولاتة!",
     tokens:[{t:"Hurra, fertig!",ar:"يا سلام، خلصت!"},{t:"Endlich kann ich",ar:"أخيراً أقدر"},{t:"in der Freizeit",ar:"في وقت فراغي"},{t:"wieder faul sein",ar:"أكون كسولة تاني"},{t:"und Schokolade essen!",ar:"وآكل شوكولاتة!"}]}
  ]},
  {scene:"B",title:"Die Fitness-App 📱",lines:[
    {spk:"App",de:"Bing-Bing! Mach mit! Los geht's: Steh auf! Mach fünf Minuten Sport.",ar:"بينج بينج! اشترك! يلا بينا: قوم! اعمل خمس دقايق رياضة.",
     tokens:[{t:"Bing-Bing!",ar:"بينج بينج!"},{t:"Mach mit!",ar:"اشترك!"},{t:"Los geht's:",ar:"يلا بينا:"},{t:"Steh auf!",ar:"قوم!"},{t:"Mach fünf Minuten",ar:"اعمل خمس دقايق"},{t:"Sport.",ar:"رياضة"}]},
    {spk:"App",de:"Sehr gut! Mach weiter so! Gib alles!!! Hol ein Glas Wasser! Trink mindestens 2 Liter! Trinken ist gesund.",ar:"برافو! كمل كده! ابذل كل جهدك!!! هات كباية مية! اشرب لترين على الأقل! الشرب صحي.",
     tokens:[{t:"Sehr gut!",ar:"برافو!"},{t:"Mach weiter so!",ar:"كمل كده!"},{t:"Gib alles!!!",ar:"ابذل كل جهدك!!!"},{t:"Hol ein Glas Wasser!",ar:"هات كباية مية!"},{t:"Trink mindestens",ar:"اشرب على الأقل"},{t:"2 Liter!",ar:"لترين!"},{t:"Trinken ist gesund.",ar:"الشرب صحي"}]},
    {spk:"App",de:"Zieh die Sportschuhe an, geh raus und lauf! Iss einen Salat! Geh früh ins Bett!",ar:"البس جزمة الرياضة واخرج واجري! كل سلطة! روح نام بدري!",
     tokens:[{t:"Zieh die Sportschuhe an,",ar:"البس جزمة الرياضة،"},{t:"geh raus",ar:"واخرج"},{t:"und lauf!",ar:"واجري!"},{t:"Iss einen Salat!",ar:"كل سلطة!"},{t:"Geh früh ins Bett!",ar:"روح نام بدري!"}]}
  ]},
  {scene:"C",title:"Der Unfall 🤕",lines:[
    {spk:"Ärztin",de:"Was ist das Problem?",ar:"إيه المشكلة؟",
     tokens:[{t:"Was ist",ar:"إيه"},{t:"das Problem?",ar:"المشكلة؟"}]},
    {spk:"Agim",de:"Ich hatte einen Unfall. Mein Knie ist verletzt. Aua, das tut sehr weh!",ar:"حصلتلي حادثة. ركبتي مجروحة. آه، ده بيوجع أوي!",
     tokens:[{t:"Ich hatte",ar:"حصلتلي"},{t:"einen Unfall.",ar:"حادثة"},{t:"Mein Knie",ar:"ركبتي"},{t:"ist verletzt.",ar:"مجروحة"},{t:"Aua,",ar:"آه،"},{t:"das tut sehr weh!",ar:"ده بيوجع أوي!"}]},
    {spk:"Ärztin",de:"Jetzt mache ich einen Verband.",ar:"دلوقتي هاعمل ضمادة.",
     tokens:[{t:"Jetzt mache ich",ar:"دلوقتي هاعمل"},{t:"einen Verband.",ar:"ضمادة"}]},
    {spk:"Agim",de:"Wann muss ich ihn wechseln?",ar:"لازم أغيرها إمتى؟",
     tokens:[{t:"Wann muss ich",ar:"إمتى لازم"},{t:"ihn wechseln?",ar:"أغيرها؟"}]},
    {spk:"Ärztin",de:"Morgen. Sie müssen die Wunde sauber machen. Ich gebe Ihnen auch ein Rezept für eine Salbe.",ar:"بكرة. لازم تنضف الجرح. وهاديلك كمان روشتة لمرهم.",
     tokens:[{t:"Morgen.",ar:"بكرة"},{t:"Sie müssen",ar:"لازم"},{t:"die Wunde",ar:"الجرح"},{t:"sauber machen.",ar:"تنضف"},{t:"Ich gebe Ihnen auch",ar:"هاديلك كمان"},{t:"ein Rezept",ar:"روشتة"},{t:"für eine Salbe.",ar:"لمرهم"}]},
    {spk:"Agim",de:"Vielen Dank und auf Wiedersehen!",ar:"شكراً جزيلاً ومع السلامة!",
     tokens:[{t:"Vielen Dank",ar:"شكراً جزيلاً"},{t:"und auf Wiedersehen!",ar:"ومع السلامة!"}]}
  ]},
  {scene:"D",title:"Beim Arzt 🩺",lines:[
    {spk:"Arzt",de:"Wie geht es Ihnen? Was tut Ihnen weh? Haben Sie Schmerzen? Haben Sie Fieber?",ar:"عامل إيه؟ بيوجعك إيه؟ عندك ألم؟ عندك سخونية؟",
     tokens:[{t:"Wie geht es Ihnen?",ar:"عامل إيه؟"},{t:"Was tut Ihnen weh?",ar:"بيوجعك إيه؟"},{t:"Haben Sie Schmerzen?",ar:"عندك ألم؟"},{t:"Haben Sie Fieber?",ar:"عندك سخونية؟"}]},
    {spk:"Patientin",de:"Ich bin krank. Mir ist schlecht. Mein Kopf, Hals ... tut weh. Ich habe Kopfschmerzen, Halsschmerzen, Bauchschmerzen ...",ar:"أنا مريضة. حاسة إني تعبانة. دماغي، زوري... بيوجعوني. عندي صداع، وجع زور، وجع بطن...",
     tokens:[{t:"Ich bin krank.",ar:"أنا مريضة"},{t:"Mir ist schlecht.",ar:"حاسة إني تعبانة"},{t:"Mein Kopf, Hals ...",ar:"دماغي، زوري..."},{t:"tut weh.",ar:"بيوجعوني"},{t:"Ich habe",ar:"عندي"},{t:"Kopfschmerzen,",ar:"صداع،"},{t:"Halsschmerzen,",ar:"وجع زور،"},{t:"Bauchschmerzen ...",ar:"وجع بطن..."}]},
    {spk:"Arzt",de:"Ich schreibe/gebe Ihnen ein Rezept für Tabletten / für eine Salbe / ... Nehmen Sie die Tabletten vor dem Essen. Sie dürfen nicht ... / Sie müssen ... / Sie dürfen ... Gute Besserung!",ar:"هاكتبلك/هاديلك روشتة لحبوب/لمرهم/... خدي الحبوب قبل الأكل. مسموحليكيش.../لازم.../مسموحليكي... سلامتك!",
     tokens:[{t:"Ich schreibe/gebe Ihnen",ar:"هاكتبلك/هاديلك"},{t:"ein Rezept",ar:"روشتة"},{t:"für Tabletten /",ar:"لحبوب /"},{t:"für eine Salbe / ...",ar:"لمرهم / ..."},{t:"Nehmen Sie die Tabletten",ar:"خدي الحبوب"},{t:"vor dem Essen.",ar:"قبل الأكل"},{t:"Sie dürfen nicht ... /",ar:"مسموحليكيش... /"},{t:"Sie müssen ... /",ar:"لازم... /"},{t:"Sie dürfen ...",ar:"مسموحليكي..."},{t:"Gute Besserung!",ar:"سلامتك!"}]},
    {spk:"Patientin",de:"Wie lange muss ich im Bett / zu Hause bleiben? Darf ich ...? Muss ich ...?",ar:"لازم أفضل في السرير/البيت قد إيه؟ مسموحلي...؟ لازم...؟",
     tokens:[{t:"Wie lange muss ich",ar:"لازم أفضل قد إيه"},{t:"im Bett / zu Hause",ar:"في السرير/البيت"},{t:"bleiben?",ar:"أفضل / أقعد؟"},{t:"Darf ich ...?",ar:"مسموحلي...؟"},{t:"Muss ich ...?",ar:"لازم...؟"}]}
  ]},
  {scene:"E",title:"Unsere Hausmittel 💬",lines:[
    {spk:"flo@seattle",de:"Ich kann oft nicht einschlafen. Ich bin total müde, aber es geht nicht. Hat jemand einen Tipp? Ich will keine Schlaftabletten nehmen.",ar:"كتير مش بقدر أنام. أنا تعبان خالص، بس مش عارف أنام. حد عنده نصيحة؟ مش عايز آخد حبوب منومة.",
     tokens:[{t:"Ich kann oft nicht",ar:"كتير مش بقدر"},{t:"einschlafen.",ar:"أنام"},{t:"Ich bin total müde,",ar:"أنا تعبان خالص،"},{t:"aber es geht nicht.",ar:"بس مش عارف أنام"},{t:"Hat jemand",ar:"حد عنده"},{t:"einen Tipp?",ar:"نصيحة؟"},{t:"Ich will keine",ar:"مش عايز"},{t:"Schlaftabletten nehmen.",ar:"آخد حبوب منومة"}]},
    {spk:"MimiWe",de:"Ich bin so oft erkältet und habe immer Schnupfen. Tee trinken, baden, Tabletten oder inhalieren: nichts hilft. Was gibt es noch?",ar:"كتير بتصيبني برد وعندي زكام دايماً. أشرب شاي، أستحمى، حبوب أو أستنشق: مفيش حاجة بتفيد. فيه إيه كمان؟",
     tokens:[{t:"Ich bin so oft",ar:"كتير بتصيبني"},{t:"erkältet",ar:"برد"},{t:"und habe immer",ar:"وعندي دايماً"},{t:"Schnupfen.",ar:"زكام"},{t:"Tee trinken, baden,",ar:"أشرب شاي، أستحمى،"},{t:"Tabletten",ar:"حبوب"},{t:"oder inhalieren:",ar:"أو أستنشق:"},{t:"nichts hilft.",ar:"مفيش حاجة بتفيد"},{t:"Was gibt es noch?",ar:"فيه إيه كمان؟"}]},
    {spk:"Jack Jacket",de:"Hilfe, ich habe eine Bitte! Ich bin im Urlaub und habe Zahnschmerzen. Ich möchte nicht immer Tabletten nehmen! Gibt es ein gutes Hausmittel?",ar:"محتاج مساعدة، عندي طلب! أنا في إجازة وعندي وجع سنان. مش عايز آخد حبوب على طول! فيه علاج بيتي كويس؟",
     tokens:[{t:"Hilfe,",ar:"محتاج مساعدة،"},{t:"ich habe eine Bitte!",ar:"عندي طلب!"},{t:"Ich bin im Urlaub",ar:"أنا في إجازة"},{t:"und habe",ar:"وعندي"},{t:"Zahnschmerzen.",ar:"وجع سنان"},{t:"Ich möchte nicht",ar:"مش عايز"},{t:"immer Tabletten nehmen!",ar:"آخد حبوب على طول!"},{t:"Gibt es",ar:"فيه"},{t:"ein gutes Hausmittel?",ar:"علاج بيتي كويس؟"}]},
    {spk:"1.",de:"Versuch mal Nelken. Nimm eine Nelke (immer nur eine!) in den Mund, mindestens 10 Minuten lang. Das sagt auch meine Zahnärztin.",ar:"جرب القرنفل. حط قرنفلة (واحدة بس دايماً!) في بقك، 10 دقايق على الأقل. ده كلام دكتورة أسناني كمان.",
     tokens:[{t:"Versuch mal",ar:"جرب"},{t:"Nelken.",ar:"القرنفل"},{t:"Nimm eine Nelke",ar:"حط قرنفلة"},{t:"(immer nur eine!)",ar:"(واحدة بس دايماً!)"},{t:"in den Mund,",ar:"في بقك،"},{t:"mindestens 10 Minuten",ar:"10 دقايق على الأقل"},{t:"lang.",ar:"لمدة (… كاملة)"},{t:"Das sagt auch",ar:"ده كلام كمان"},{t:"meine Zahnärztin.",ar:"دكتورة أسناني"}]},
    {spk:"2.",de:"Steh früh auf. Dann bist du am Abend richtig müde. Und trink vor dem Schlafen eine Tasse heiße Milch mit Honig. Für mich ist das perfekt. Versuch es auch.",ar:"قوم بدري. وبعدين هتكون تعبان فعلاً بالليل. واشرب كوباية لبن سخن بعسل قبل النوم. بالنسبالي ده مثالي. جرب إنت كمان.",
     tokens:[{t:"Steh früh auf.",ar:"قوم بدري"},{t:"Dann bist du",ar:"وبعدين هتكون"},{t:"am Abend",ar:"بالليل"},{t:"richtig müde.",ar:"تعبان فعلاً"},{t:"Und trink",ar:"واشرب"},{t:"vor dem Schlafen",ar:"قبل النوم"},{t:"eine Tasse",ar:"كوباية"},{t:"heiße Milch mit Honig.",ar:"لبن سخن بعسل"},{t:"Für mich ist das",ar:"بالنسبالي ده"},{t:"perfekt.",ar:"مثالي"},{t:"Versuch es auch.",ar:"جرب إنت كمان"}]},
    {spk:"3.",de:"Meine Oma sagt immer: Hühnersuppe hilft. Die Nase ist sofort wieder frei. Rezept für die Hühnersuppe: 1 halbes Suppenhuhn, 1 Zwiebel, Salz und Pfeffer. Koch die Suppe mindestens eine Stunde lang. Iss die Suppe heiß.",ar:"تيتتي دايماً بتقول: شوربة الفراخ بتفيد. المناخير هتتنضف فوراً. وصفة شوربة الفراخ: نص فرخة شوربة، بصلة، ملح وفلفل. اسلقي الشوربة ساعة على الأقل. كليها سخنة.",
     tokens:[{t:"Meine Oma sagt immer:",ar:"تيتتي دايماً بتقول:"},{t:"Hühnersuppe hilft.",ar:"شوربة الفراخ بتفيد"},{t:"Die Nase ist sofort",ar:"المناخير هتتنضف فوراً"},{t:"wieder frei.",ar:"هتبقى مفتوحة تاني"},{t:"Rezept für die Hühnersuppe:",ar:"وصفة شوربة الفراخ:"},{t:"1 halbes Suppenhuhn,",ar:"نص فرخة شوربة،"},{t:"1 Zwiebel,",ar:"بصلة،"},{t:"Salz und Pfeffer.",ar:"ملح وفلفل"},{t:"Koch die Suppe",ar:"اسلقي الشوربة"},{t:"mindestens eine Stunde",ar:"ساعة على الأقل"},{t:"lang.",ar:"لمدة (… كاملة)"},{t:"Iss die Suppe heiß.",ar:"كليها سخنة"}]}
  ]},
  {scene:"F",title:"Berufe im Krankenhaus 👩‍⚕️",lines:[
    {spk:"A",de:"Unfälle sind Stress. Aber ein Notarzt muss immer ruhig bleiben. Ich helfe bei einem Unfall sofort und bringe die Patienten ins Krankenhaus.",ar:"الحوادث ضغط عصبي. بس طبيب الطوارئ لازم يفضل هادي دايماً. بساعد في الحادثة فوراً وباودي المرضى المستشفى.",
     tokens:[{t:"Unfälle sind Stress.",ar:"الحوادث ضغط عصبي"},{t:"Aber ein Notarzt",ar:"بس طبيب الطوارئ"},{t:"muss immer",ar:"لازم دايماً"},{t:"ruhig bleiben.",ar:"يفضل هادي"},{t:"Ich helfe",ar:"بساعد"},{t:"bei einem Unfall",ar:"في الحادثة"},{t:"sofort",ar:"فوراً"},{t:"und bringe die Patienten",ar:"وباودي المرضى"},{t:"ins Krankenhaus.",ar:"المستشفى"}]},
    {spk:"B",de:"Ich war Sportlerin und war auch oft verletzt. Da war Physiotherapie für mich immer wichtig. Jetzt bin ich selbst Physiotherapeutin und zeige meinen Patienten Übungen.",ar:"كنت رياضية وكنت باتصاب كتير. العلاج الطبيعي كان دايماً مهم بالنسبالي. دلوقتي أنا نفسي أخصائية علاج طبيعي وباوري مرضاي تمارين.",
     tokens:[{t:"Ich war Sportlerin",ar:"كنت رياضية"},{t:"und war auch oft",ar:"وكنت كتير"},{t:"verletzt.",ar:"باتصاب"},{t:"Da war Physiotherapie",ar:"العلاج الطبيعي كان"},{t:"für mich immer",ar:"دايماً بالنسبالي"},{t:"wichtig.",ar:"مهم"},{t:"Jetzt bin ich selbst",ar:"دلوقتي أنا نفسي"},{t:"Physiotherapeutin",ar:"أخصائية علاج طبيعي"},{t:"und zeige meinen Patienten",ar:"وباوري مرضاي"},{t:"Übungen.",ar:"تمارين"}]},
    {spk:"C",de:"Ich arbeite gern mit Menschen. Mein Beruf ist Krankenpfleger. Ich helfe den Patienten beim Waschen, gebe ihnen die Medikamente oder wechsle Verbände. Die Arbeit im Krankenhaus ist anstrengend, aber ich bin glücklich.",ar:"بحب أشتغل مع الناس. مهنتي ممرض. بساعد المرضى في الاستحمام وباديهم الأدوية أو بغير الضمادات. الشغل في المستشفى متعب، بس أنا سعيد.",
     tokens:[{t:"Ich arbeite gern",ar:"بحب أشتغل"},{t:"mit Menschen.",ar:"مع الناس"},{t:"Mein Beruf ist",ar:"مهنتي"},{t:"Krankenpfleger.",ar:"ممرض"},{t:"Ich helfe den Patienten",ar:"بساعد المرضى"},{t:"beim Waschen,",ar:"في الاستحمام،"},{t:"gebe ihnen",ar:"وباديهم"},{t:"die Medikamente",ar:"الأدوية"},{t:"oder wechsle",ar:"أو بغير"},{t:"Verbände.",ar:"الضمادات"},{t:"Die Arbeit im Krankenhaus",ar:"الشغل في المستشفى"},{t:"ist anstrengend,",ar:"متعب،"},{t:"aber ich bin",ar:"بس أنا"},{t:"glücklich.",ar:"سعيد"}]},
    {spk:"D",de:"Ich bin Laborantin. Oft machen die Ärzte Tests. Im Labor untersuchen wir dann zum Beispiel das Blut. Die Ärzte bekommen dann das Ergebnis.",ar:"أنا فنية معمل. كتير الدكاترة بيعملوا تحاليل. في المعمل بنفحص مثلاً الدم. الدكاترة بياخدوا النتيجة بعد كده.",
     tokens:[{t:"Ich bin Laborantin.",ar:"أنا فنية معمل"},{t:"Oft machen die Ärzte",ar:"كتير الدكاترة بيعملوا"},{t:"Tests.",ar:"تحاليل"},{t:"Im Labor untersuchen wir",ar:"في المعمل بنفحص"},{t:"dann zum Beispiel",ar:"مثلاً"},{t:"das Blut.",ar:"الدم"},{t:"Die Ärzte bekommen dann",ar:"الدكاترة بياخدوا بعد كده"},{t:"das Ergebnis.",ar:"النتيجة"}]}
  ]}
];

// Grammar topics
var GR_DATA8 = [
  {
    id:0,
    title:"Imperativ — الأمر بالألماني",
    sections:[
      {tag:"القاعدة",title:"Imperativ mit du",
       content:"أمر du أبسط مما تتخيل. شيل du، وشيل st من آخر الفعل. du kommst بتبقى Komm، و du lernst بتبقى Lern. ولو الفعل فيه تغيير صوتي، زي sprechen، الصوت بيتغير برضه، فتبقى Sprich. جرب انت تأمر حد بحاجة صغيرة، وقولها بنغمة طبيعية.",
       table:{headers:["الفعل مع du","الأمر (Imperativ)"],rows:[
         ["du machst","Mach Sport!"],
         ["du stehst auf","Steh auf!"],
         ["du läufst","Lauf!"],
         ["du bist (شاذ!)","Sei aktiv!"]
       ]},
       note:"sein هي الوحيدة اللي بتعمل كده في الأمر، مفيش فعل تاني بيمشي على نفس الطريقة. du bist أمرها Sei، مش Bist. زي Sei bitte pünktlich. مفيش قاعدة تجيبها، احفظها كلمة واحدة كده، وما تحاولش تفكر فيها. جرب تقولها لواحد صاحبك."},
      {tag:"القاعدة",title:"Imperativ mit ihr و Sie",
       table:{headers:["المجموعة (ihr)","الرسمي (Sie)"],rows:[
         ["ihr macht → Macht weiter!","Sie machen → Machen Sie Sport!"],
         ["ihr steht auf → Steht auf!","Sie stehen auf → Stehen Sie auf!"],
         ["ihr seid → Seid aktiv!","Sie sind → Seien Sie ruhig!"]
       ]},
       note:"مع ihr الحكاية أسهل. بنشيل ihr بس، والفعل بيفضل زي ما هو، فتبقى Kommt. ومع Sie الرسمية بنقول الفعل الأول وبعده Sie، زي Kommen Sie. شكله شبه السؤال، بس من غير علامة استفهام، ومعناه طلب أو تعليمة. جرب انت تطلب من مجموعة تقعد."},
      {tag:"ترتيب الجملة",title:"Imperativsätze — ترتيب جملة الأمر",
       rules:[
         {de:"Geh früh ins Bett!",ar:"روح نام بدري!"},
         {de:"Macht Sport!",ar:"اعملوا رياضة!"},
         {de:"Steht auf!",ar:"قوموا!"},
         {de:"Trinken Sie viel Wasser!",ar:"اشرب مية كتير!"}
       ],
       note:"في جملة الأمر، الفعل دايمًا في المكان الأول، Position eins. ما فيش حاجة قبله خالص، ولا حتى كلمة صغيرة. زي Komm bitte her، الفعل جه على طول في وش الكلام. كده الطلب بيبقى واضح من أول كلمة. جرب انت تعمل أمر وتبدا بالفعل على طول."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"حول 'du machst Sport' لأمر",opts:["Mach Sport!","Machst Sport!","Machen Sport!","Macht Sport!"],ans:0,explain:"du machst → نشيل du والـ -st → Mach Sport!"},
      {type:"mc",cat:"اختيار من متعدد",q:"حول 'ihr steht auf' لأمر",opts:["Steh auf!","Stehst auf!","Steht auf!","Stehen Sie auf!"],ans:2,explain:"ihr steht auf → نشيل ihr بس → Steht auf!"},
      {type:"mc",cat:"اختيار من متعدد",q:"حول 'Sie sind ruhig' لأمر رسمي",opts:["Sei ruhig!","Seid ruhig!","Sind Sie ruhig!","Seien Sie ruhig!"],ans:3,explain:"Sie sind شاذة في الأمر → Seien Sie ruhig!"},
      {type:"mc",cat:"اختيار من متعدد",q:"إيه أمر 'du bist aktiv'؟",opts:["Bist aktiv!","Sei aktiv!","Bin aktiv!","Seid aktiv!"],ans:1,explain:"du bist شاذة → Sei aktiv!"},
      {type:"fill",cat:"أكمل الجملة",q:"'du läufst schnell' → ___ schnell!",opts:["Läufst","Lauf","Laufen","Läuft"],ans:1,explain:"du läufst → نشيل du والـ -st → Lauf schnell!"},
      {type:"mc",cat:"صح أم خطأ",q:"الفعل في جملة الأمر بييجي في المكان الأول دايماً؟",opts:["صح ✔","خطأ ✗"],ans:0,explain:"صح! زي: Geh früh ins Bett!"}
    ]
  },
  {
    id:1,
    title:"dürfen — müssen — sollen",
    sections:[
      {tag:"القاعدة",title:"müssen – nicht dürfen – dürfen",
       rules:[
         {de:"Sie müssen im Bett bleiben.",ar:"لازم تفضل في السرير."},
         {de:"Sie dürfen nicht baden. Baden ist verboten.",ar:"مسموحلكش تستحمى. الاستحمام ممنوع."},
         {de:"Sie dürfen duschen. Duschen ist erlaubt.",ar:"مسموحلك تاخد دش. الدش مسموح."}
       ],
       note:"تلات كلمات وبيتلخبطوا، تعال نرتبهم. müssen يعني لازم، فيه واجب أو ضرورة عليك. و dürfen لوحدها يعني مسموح، عندك إذن. لكن dürfen nicht معناها ممنوع خالص. الفرق كله في كلمة nicht. جرب تقول حاجة مسموحة وحاجة ممنوعة."},
      {tag:"تصريف dürfen",title:"تصريف الفعل dürfen",
       table:{headers:["الضمير","dürfen"],rows:[
         ["ich","darf"],
         ["du","darfst"],
         ["er/es/sie","darf"],
         ["wir","dürfen"],
         ["ihr","dürft"],
         ["sie/Sie","dürfen"]
       ]}},
      {tag:"تصريف sollen",title:"تصريف الفعل sollen",
       table:{headers:["الضمير","sollen"],rows:[
         ["ich","soll"],
         ["du","sollst"],
         ["er/es/sie","soll"],
         ["wir","sollen"],
         ["ihr","sollt"],
         ["sie/Sie","sollen"]
       ]},
       note:"sollen بتيجي لما حد تاني، زي الدكتور، هو اللي بيقولك اعمل حاجة. يعني التعليمات جاية من بره، مش من رغبتك انت. Die Ärztin sagt: Wechseln Sie den Verband! وبعد كده Frau Pohn erzählt: Ich soll den Verband wechseln. هي مش بتقول عايزة، هي بتنقل كلام الدكتورة. جرب انت تنقل تعليمة سمعتها."}
    ],
    quiz:[
      {type:"mc",cat:"اختيار من متعدد",q:"Ich habe Fieber, ich ___ im Bett bleiben.",opts:["darf","dürfen","muss","sollt"],ans:2,explain:"واجب / لازم → müssen: ich muss"},
      {type:"mc",cat:"اختيار من متعدد",q:"Sie ___ nicht baden. Das ist verboten.",opts:["dürfen","müssen","sollen","darfst"],ans:0,explain:"ممنوع = dürfen nicht: Sie dürfen nicht baden."},
      {type:"mc",cat:"اختيار من متعدد",q:"Duschen ist erlaubt. Sie ___ duschen.",opts:["müssen","dürfen","sollen","darfst"],ans:1,explain:"مسموح = dürfen: Sie dürfen duschen."},
      {type:"fill",cat:"أكمل الجملة",q:"Die Ärztin sagt: Ich ___ den Verband wechseln. (تنقل كلام حد تاني)",opts:["darf","muss","soll","kann"],ans:2,explain:"نقل تعليمات حد تاني → sollen: Ich soll den Verband wechseln."},
      {type:"mc",cat:"تصريف",q:"تصريف 'dürfen' مع du؟",opts:["darfst","darf","dürft","dürfen"],ans:0,explain:"du darfst (فعل شاذ Modalverb)"},
      {type:"mc",cat:"تصريف",q:"تصريف 'sollen' مع ihr؟",opts:["soll","sollst","sollt","sollen"],ans:2,explain:"ihr sollt"},
      {type:"trans",cat:"ترجمة",q:"مسموحليش أستحمى، لسه عندي حرارة.",opts:["Ich darf nicht baden, ich habe noch Fieber.","Ich muss nicht baden, ich habe noch Fieber.","Ich soll nicht baden, ich habe noch Fieber.","Ich darf baden, ich habe noch Fieber."],ans:0,explain:"ممنوع / مسموحليش → dürfen nicht"}
    ]
  }
];

// Textbook exercises quiz
const BOOK_QUIZ8 = [
  {type:"mc",section:"لايق وصحة كويسة",q:"ما معنى 'regelmäßig'؟",opts:["نادراً","بانتظام","أبداً","أحياناً"],a:"بانتظام"},
  {type:"mc",section:"لايق وصحة كويسة",q:"ما معنى 'faul'؟",opts:["نشيط","رياضي","كسول","صحي"],a:"كسول"},
  {type:"mc",section:"لايق وصحة كويسة",q:"ما معنى 'egal'؟",opts:["مهم جداً","مش فارقة","خطير","واضح"],a:"مش فارقة"},
  {type:"mc",section:"أجزاء الجسم",q:"ما معنى 'der Rücken'؟",opts:["البطن","الضهر","الرقبة","الراس"],a:"الضهر"},
  {type:"mc",section:"أجزاء الجسم",q:"ما معنى 'das Knie'؟",opts:["الكوع","الركبة","الكاحل","الكتف"],a:"الركبة"},
  {type:"mc",section:"أجزاء الجسم",q:"ما معنى 'riechen'؟",opts:["يسمع","يشوف","يشم","يتكلم"],a:"يشم"},
  {type:"mc",section:"بعد الحادثة",q:"ما معنى 'der Verband'؟",opts:["المرهم","الضمادة","الحقنة","القطرة"],a:"الضمادة"},
  {type:"mc",section:"بعد الحادثة",q:"ما معنى 'die Wunde'؟",opts:["الجرح","الكسر","الحرق","الورم"],a:"الجرح"},
  {type:"mc",section:"بعد الحادثة",q:"ما معنى 'das Rezept' هنا؟",opts:["الوصفة (أكل)","الروشتة (دوا)","الفاتورة","الإيصال"],a:"الروشتة (دوا)"},
  {type:"mc",section:"زيارة الطبيب",q:"ما معنى 'erkältet sein'؟",opts:["يكون معاه حرارة","يكون عنده برد","يكون تعبان","يكون جعان"],a:"يكون عنده برد"},
  {type:"mc",section:"زيارة الطبيب",q:"ما معنى 'verboten'؟",opts:["مسموح","واجب","ممنوع","اختياري"],a:"ممنوع"},
  {type:"mc",section:"زيارة الطبيب",q:"ما معنى 'erlaubt'؟",opts:["ممنوع","مسموح","خطير","نادر"],a:"مسموح"},
  {type:"mc",section:"زيارة الطبيب",q:"ما معنى 'der Tropfen'؟",opts:["الحقنة","القطرة","الحبة","الشراب"],a:"القطرة"},
  {type:"mc",section:"في المستشفى",q:"ما معنى 'der Notarzt'؟",opts:["طبيب الأسنان","طبيب الطوارئ","طبيب العيون","طبيب الأطفال"],a:"طبيب الطوارئ"},
  {type:"mc",section:"في المستشفى",q:"ما معنى 'untersuchen'؟",opts:["يعالج","يفحص","يصف دوا","يحجز"],a:"يفحص"},
  {type:"mc",section:"في الفصل",q:"ما معنى 'aufschreiben'؟",opts:["يقرا","يكتب / يدون","يمسح","يفتح"],a:"يكتب / يدون"},
  {type:"mc",section:"في الفصل",q:"ما معنى 'leise'؟",opts:["بصوت عالي","هادي / بصوت واطي","سريع","بطيء"],a:"هادي / بصوت واطي"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'einschlafen'؟",opts:["يصحى","يغط في النوم","يحلم","يستريح"],a:"يغط في النوم"},
  {type:"mc",section:"تعبيرات مهمة",q:"ما معنى 'sofort'؟",opts:["بعدين","فوراً","أحياناً","أبداً"],a:"فوراً"},
  {type:"mc",section:"Imperativ",q:"حول 'du machst Sport' للأمر",opts:["Mach Sport!","Machst Sport!","Macht Sport!","Machen Sport!"],a:"Mach Sport!"},
  {type:"mc",section:"Imperativ",q:"إيه أمر 'du bist aktiv'؟ (شاذة)",opts:["Bist aktiv!","Sei aktiv!","Bin aktiv!","Seid aktiv!"],a:"Sei aktiv!"},
  {type:"mc",section:"Imperativ",q:"حول 'Sie sind ruhig' لأمر رسمي",opts:["Sei ruhig!","Seid ruhig!","Seien Sie ruhig!","Sind Sie ruhig!"],a:"Seien Sie ruhig!"},
  {type:"mc",section:"dürfen/müssen/sollen",q:"Ich habe Fieber, ich ___ im Bett bleiben.",opts:["darf","muss","soll","kann"],a:"muss"},
  {type:"mc",section:"dürfen/müssen/sollen",q:"Baden ist verboten. Sie ___ nicht baden.",opts:["müssen","dürfen","sollen","können"],a:"dürfen"},
  {type:"mc",section:"dürfen/müssen/sollen",q:"الدكتورة بتقول 'Wechseln Sie den Verband!'. المريضة بتقول: Ich ___ den Verband wechseln.",opts:["darf","muss","soll","kann"],a:"soll"},
];
