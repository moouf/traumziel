// Placement exam questions covering the whole level.

const FINAL_EXAM = [
  // ===== Vocabulary (Wortschatz): 5 questions =====
  {skill:"wortschatz",lesson:2,q:"ايه معنى 'die Verabredung'؟",opts:["موعد / تواعد","كتاب","هواية","صديق"],a:"موعد / تواعد"},
  {skill:"wortschatz",lesson:4,q:"ايه معنى 'das Frühstück'؟",opts:["الغدا","الفطار","العشا","الحلو"],a:"الفطار"},
  {skill:"wortschatz",lesson:7,q:"ايه معنى 'der Mitarbeiter'؟",opts:["المدير","العميل","الزميل / الموظف","الزائر"],a:"الزميل / الموظف"},
  {skill:"wortschatz",lesson:9,q:"ايه معنى 'die WG'؟",opts:["شقة فاضية","السكن المشترك","بيت الشباب","الفندق"],a:"السكن المشترك"},
  {skill:"wortschatz",lesson:12,q:"ايه معنى 'die Sehenswürdigkeit'؟",opts:["الفندق","معلم سياحي","الشاطئ","المطار"],a:"معلم سياحي"},

  // ===== Grammar (Grammatik): 5 questions =====
  {skill:"grammatik",lesson:4,q:"Akkusativ: Ich sehe ___ Mann. (der Mann)",opts:["der","den","dem","des"],a:"den"},
  {skill:"grammatik",lesson:7,q:"Dativ: Ich helfe ___ Frau. (die Frau)",opts:["die","der","den","dem"],a:"der"},
  {skill:"grammatik",lesson:8,q:"Imperativ mit du: ___ bitte das Fenster! (öffnen)",opts:["Öffnest","Öffne","Öffnet","Öffnen"],a:"Öffne"},
  {skill:"grammatik",lesson:10,q:"Perfekt mit sein: Er ___ letzte Woche nach München gefahren.",opts:["hat","ist","war","wird"],a:"ist"},
  {skill:"grammatik",lesson:12,q:"Pronomen man: Was kann ___ hier machen?",opts:["er","du","man","ich"],a:"man"},

  // ===== Reading (Lesen): a text + 5 questions =====
  {skill:"lesen",lesson:0,
   passage:"Mein Wochenende\n\nAm Samstag bin ich früh aufgestanden und habe gefrühstückt. Danach bin ich mit meiner Freundin in die Stadt gefahren. Wir haben in einem Café einen Kaffee getrunken und sind dann shoppen gegangen. Ich habe eine neue Jacke gekauft, aber sie war zu teuer — ich habe sie wieder zurückgeschickt. Am Abend haben wir Freunde getroffen und sind zusammen ins Kino gegangen. Der Film war super! Am Sonntag war ich zu Hause und habe mein Zimmer sauber gemacht. Ich war müde, aber froh.",
   q:"إيه اللي عمله الشخص صبح السبت؟",opts:["نام","فطر","اشتغل","طبخ"],a:"فطر"},
  {skill:"lesen",lesson:0,
   passage:"Mein Wochenende\n\nAm Samstag bin ich früh aufgestanden und habe gefrühstückt. Danach bin ich mit meiner Freundin in die Stadt gefahren. Wir haben in einem Café einen Kaffee getrunken und sind dann shoppen gegangen. Ich habe eine neue Jacke gekauft, aber sie war zu teuer — ich habe sie wieder zurückgeschickt. Am Abend haben wir Freunde getroffen und sind zusammen ins Kino gegangen. Der Film war super! Am Sonntag war ich zu Hause und habe mein Zimmer sauber gemacht. Ich war müde, aber froh.",
   q:"ليه رجّع الچاكيت؟",opts:["كانت صغيرة","كانت غالية","اللون كان غلط","كانت خربانة"],a:"كانت غالية"},
  {skill:"lesen",lesson:0,
   passage:"Mein Wochenende\n\nAm Samstag bin ich früh aufgestanden und habe gefrühstückt. Danach bin ich mit meiner Freundin in die Stadt gefahren. Wir haben in einem Café einen Kaffee getrunken und sind dann shoppen gegangen. Ich habe eine neue Jacke gekauft, aber sie war zu teuer — ich habe sie wieder zurückgeschickt. Am Abend haben wir Freunde getroffen und sind zusammen ins Kino gegangen. Der Film war super! Am Sonntag war ich zu Hause und habe mein Zimmer sauber gemacht. Ich war müde, aber froh.",
   q:"عملوا إيه بالليل؟",opts:["اتفرجوا تليفزيون","قابلوا أصحاب وروحوا السينما","ناموا بدري","طبخوا أكل"],a:"قابلوا أصحاب وروحوا السينما"},
  {skill:"lesen",lesson:0,
   passage:"Mein Wochenende\n\nAm Samstag bin ich früh aufgestanden und habe gefrühstückt. Danach bin ich mit meiner Freundin in die Stadt gefahren. Wir haben in einem Café einen Kaffee getrunken und sind dann shoppen gegangen. Ich habe eine neue Jacke gekauft, aber sie war zu teuer — ich habe sie wieder zurückgeschickt. Am Abend haben wir Freunde getroffen und sind zusammen ins Kino gegangen. Der Film war super! Am Sonntag war ich zu Hause und habe mein Zimmer sauber gemacht. Ich war müde, aber froh.",
   q:"الفيلم كان إزاي؟",opts:["ممل","وحش","رهيب","طويل قوي"],a:"رهيب"},
  {skill:"lesen",lesson:0,
   passage:"Mein Wochenende\n\nAm Samstag bin ich früh aufgestanden und habe gefrühstückt. Danach bin ich mit meiner Freundin in die Stadt gefahren. Wir haben in einem Café einen Kaffee getrunken und sind dann shoppen gegangen. Ich habe eine neue Jacke gekauft, aber sie war zu teuer — ich habe sie wieder zurückgeschickt. Am Abend haben wir Freunde getroffen und sind zusammen ins Kino gegangen. Der Film war super! Am Sonntag war ich zu Hause und habe mein Zimmer sauber gemacht. Ich war müde, aber froh.",
   q:"عمل إيه يوم الحد؟",opts:["سافر","نضف أوضته","اشتغل","قعد في السينما"],a:"نضف أوضته"},

  // ===== Listening (Hören): real audio via TTS + 5 questions =====
  {skill:"hoeren",lesson:0,
   passage:"📞 مكالمة تليفون\n\nHerr Krüger: Firma Busch, guten Tag.\nNina: Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen?\nHerr Krüger: Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen?\nNina: Ja, kein Problem. Können Sie mir ihre Durchwahl geben?\nHerr Krüger: Natürlich, das ist die 452.\nNina: Vielen Dank. Auf Wiederhören!",
   audio:"Firma Busch, guten Tag. Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen? Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen? Ja, kein Problem. Können Sie mir ihre Durchwahl geben? Natürlich, das ist die vier fünf zwei. Vielen Dank. Auf Wiederhören!",
   q:"مين اللي بيتصل؟",opts:["Herr Krüger","Nina Faber","Frau Lang","محدش"],a:"Nina Faber"},
  {skill:"hoeren",lesson:0,
   passage:"📞 مكالمة تليفون\n\nHerr Krüger: Firma Busch, guten Tag.\nNina: Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen?\nHerr Krüger: Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen?\nNina: Ja, kein Problem. Können Sie mir ihre Durchwahl geben?\nHerr Krüger: Natürlich, das ist die 452.\nNina: Vielen Dank. Auf Wiederhören!",
   audio:"Firma Busch, guten Tag. Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen? Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen? Ja, kein Problem. Können Sie mir ihre Durchwahl geben? Natürlich, das ist die vier fünf zwei. Vielen Dank. Auf Wiederhören!",
   q:"نينا عايزة تتكلم مع مين؟",opts:["Herr Krüger","Frau Lang","المدير","السكرتيرة"],a:"Frau Lang"},
  {skill:"hoeren",lesson:0,
   passage:"📞 مكالمة تليفون\n\nHerr Krüger: Firma Busch, guten Tag.\nNina: Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen?\nHerr Krüger: Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen?\nNina: Ja, kein Problem. Können Sie mir ihre Durchwahl geben?\nHerr Krüger: Natürlich, das ist die 452.\nNina: Vielen Dank. Auf Wiederhören!",
   audio:"Firma Busch, guten Tag. Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen? Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen? Ja, kein Problem. Können Sie mir ihre Durchwahl geben? Natürlich, das ist die vier fünf zwei. Vielen Dank. Auf Wiederhören!",
   q:"ليه نينا مش هتقدر تتكلم مع Frau Lang دلوقتي؟",opts:["في إجازة","مش موجودة النهارده","الخط مشغول","تعبانة"],a:"مش موجودة النهارده"},
  {skill:"hoeren",lesson:0,
   passage:"📞 مكالمة تليفون\n\nHerr Krüger: Firma Busch, guten Tag.\nNina: Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen?\nHerr Krüger: Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen?\nNina: Ja, kein Problem. Können Sie mir ihre Durchwahl geben?\nHerr Krüger: Natürlich, das ist die 452.\nNina: Vielen Dank. Auf Wiederhören!",
   audio:"Firma Busch, guten Tag. Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen? Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen? Ja, kein Problem. Können Sie mir ihre Durchwahl geben? Natürlich, das ist die vier fünf zwei. Vielen Dank. Auf Wiederhören!",
   q:"نينا خدت إيه في الآخر؟",opts:["رقم جديد","الرقم الداخلي بتاع Frau Lang","إيميل","معاد"],a:"الرقم الداخلي بتاع Frau Lang"},
  {skill:"hoeren",lesson:0,
   passage:"📞 مكالمة تليفون\n\nHerr Krüger: Firma Busch, guten Tag.\nNina: Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen?\nHerr Krüger: Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen?\nNina: Ja, kein Problem. Können Sie mir ihre Durchwahl geben?\nHerr Krüger: Natürlich, das ist die 452.\nNina: Vielen Dank. Auf Wiederhören!",
   audio:"Firma Busch, guten Tag. Guten Tag, hier ist Nina Faber. Kann ich bitte mit Frau Lang sprechen? Es tut mir leid, Frau Lang ist heute nicht da. Können Sie später noch einmal anrufen? Ja, kein Problem. Können Sie mir ihre Durchwahl geben? Natürlich, das ist die vier fünf zwei. Vielen Dank. Auf Wiederhören!",
   q:"الرقم الداخلي كام؟",opts:["254","425","452","524"],a:"452"},

  // ===== Speaking (Sprechen): 5 questions =====
  {skill:"sprechen",lesson:1,q:"حد بيتقابل معاك أول مرة وبيسألك 'Wie heißen Sie?' — هترد بإيه؟",opts:["Ich heiße Ahmed.","Ich komme aus Ägypten.","Mir geht es gut.","Bis bald!"],a:"Ich heiße Ahmed."},
  {skill:"sprechen",lesson:11,q:"في المحل البياع بيسألك 'Kann ich Ihnen helfen?' — أنهي رد مناسب؟",opts:["Ja, bitte. Ich suche eine Jacke.","Nein, danke. Ich bin fertig.","Das macht 50 Euro.","Welche Größe haben Sie?"],a:"Ja, bitte. Ich suche eine Jacke."},
  {skill:"sprechen",lesson:6,q:"حد سألك 'Wie war dein Wochenende?' — أنهي رد منطقي؟",opts:["Es war schön, ich habe Freunde getroffen.","Ich heiße Lisa.","Das tut mir leid.","Ich komme aus Berlin."],a:"Es war schön, ich habe Freunde getroffen."},
  {skill:"sprechen",lesson:10,q:"في التليفون عايز تتأكد إنك فهمت اسم أو رقم صح — تقول إيه؟",opts:["Können Sie das bitte buchstabieren?","Auf Wiedersehen!","Ich danke Ihnen.","Das ist mir egal."],a:"Können Sie das bitte buchstabieren?"},
  {skill:"sprechen",lesson:6,q:"صاحبك سألك 'Hast du Lust, heute Abend auszugehen?' ومش عايز توافق — هترد بأدب إزاي؟",opts:["Ja klar, sofort!","Tut mir leid, ich habe heute keine Zeit.","Das ist super!","Ich weiß nicht, wo das ist."],a:"Tut mir leid, ich habe heute keine Zeit."},

  // ===== Writing (Schreiben): 5 questions =====
  {skill:"schreiben",lesson:6,q:"Ich ___ gestern viel Arbeit. (haben — Präteritum)",opts:["habe","hatte","hat","haben"],a:"hatte"},
  {skill:"schreiben",lesson:10,q:"Er ___ letzte Woche nach München gefahren.",opts:["hat","ist","war","wird"],a:"ist"},
  {skill:"schreiben",lesson:3,q:"رتّب الجملة صح: besuchen / ich / morgen / meine Oma",opts:["Ich besuche morgen meine Oma.","Morgen ich besuche meine Oma.","Ich morgen besuche meine Oma.","Besuche ich morgen meine Oma."],a:"Ich besuche morgen meine Oma."},
  {skill:"schreiben",lesson:8,q:"Imperativ mit Sie: ___ Sie bitte hier! (warten)",opts:["Warte","Wartet","Warten","Gewartet"],a:"Warten"},
  {skill:"schreiben",lesson:11,q:"Dativ: Der Pullover gefällt ___ sehr gut. (ich)",opts:["ich","mich","mir","mein"],a:"mir"}
];
