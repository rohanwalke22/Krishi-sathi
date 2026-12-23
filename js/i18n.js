/* Krishi Sathi - translations (Marathi, Hindi, English) */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var LANGS = {
    mr: { code: "mr-IN", name: "मराठी" },
    hi: { code: "hi-IN", name: "हिन्दी" },
    en: { code: "en-IN", name: "English" }
  };

  var MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    mr: ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"],
    hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"]
  };

  var STR = {
    appName: { en: "Krishi Sathi", mr: "कृषी साथी", hi: "कृषि साथी" },
    tagline: {
      en: "Your farming friend, from choosing the crop to harvest",
      mr: "पीक निवडण्यापासून काढणीपर्यंत तुमचा शेतीतील साथीदार",
      hi: "फसल चुनने से कटाई तक आपका खेती का साथी"
    },
    listen: { en: "Listen", mr: "ऐका", hi: "सुनें" },
    novoice: {
      en: "Voice is not available on this phone.",
      mr: "या फोनवर आवाज उपलब्ध नाही.",
      hi: "इस फोन पर आवाज़ उपलब्ध नहीं है।"
    },

    btn_next: { en: "Next", mr: "पुढे", hi: "आगे" },
    btn_back: { en: "Back", mr: "मागे", hi: "पीछे" },
    btn_save: { en: "Save", mr: "जतन करा", hi: "सहेजें" },
    btn_logout: { en: "Logout", mr: "बाहेर पडा", hi: "लॉग आउट" },
    btn_delete: { en: "Delete", mr: "काढून टाका", hi: "हटाएँ" },
    confirm_delete: {
      en: "Delete this entry?",
      mr: "ही नोंद काढून टाकायची?",
      hi: "यह प्रविष्टि हटानी है?"
    },
    confirm_yes: { en: "Yes, delete", mr: "हो, काढून टाका", hi: "हाँ, हटाएँ" },
    btn_cancel: { en: "No, keep it", mr: "नाही, राहू द्या", hi: "नहीं, रहने दें" },

    welcome_title: { en: "Welcome!", mr: "स्वागत आहे!", hi: "स्वागत है!" },
    welcome_help: {
      en: "I will help you step by step. Tap the speaker button to hear any line.",
      mr: "मी तुम्हाला टप्प्याटप्प्याने मदत करेन. कोणतीही ओळ ऐकण्यासाठी स्पीकरचे बटण दाबा.",
      hi: "मैं आपकी कदम-दर-कदम मदद करूँगा। कोई भी लाइन सुनने के लिए स्पीकर का बटन दबाएँ।"
    },
    welcome_new: { en: "I am new here", mr: "मी नवीन आहे", hi: "मैं नया हूँ" },
    welcome_have: {
      en: "I already have an account",
      mr: "माझे खाते आधीच आहे",
      hi: "मेरा खाता पहले से है"
    },

    reg_title: { en: "Create your account", mr: "तुमचे खाते तयार करा", hi: "अपना खाता बनाएँ" },
    reg_name: { en: "Your name", mr: "तुमचे नाव", hi: "आपका नाम" },
    reg_village: { en: "Village", mr: "गाव", hi: "गाँव" },
    reg_mobile: {
      en: "Mobile number (10 digits)",
      mr: "मोबाईल नंबर (10 अंक)",
      hi: "मोबाइल नंबर (10 अंक)"
    },
    reg_pin: {
      en: "Make a 4-digit PIN",
      mr: "4 अंकी पिन तयार करा",
      hi: "4 अंकों का पिन बनाएँ"
    },
    reg_consent: {
      en: "I agree that my farm details are saved so that I can get advice.",
      mr: "सल्ला मिळावा म्हणून माझी शेतीची माहिती जतन केली जाण्यास माझी संमती आहे.",
      hi: "सलाह मिलने के लिए मेरी खेती की जानकारी सहेजे जाने पर मेरी सहमति है।"
    },
    reg_btn: { en: "Create account", mr: "खाते तयार करा", hi: "खाता बनाएँ" },
    err_name: { en: "Please write your name.", mr: "कृपया तुमचे नाव लिहा.", hi: "कृपया अपना नाम लिखें।" },
    err_mobile: {
      en: "Mobile number must be 10 digits.",
      mr: "मोबाईल नंबर 10 अंकी असला पाहिजे.",
      hi: "मोबाइल नंबर 10 अंकों का होना चाहिए।"
    },
    err_pin: {
      en: "PIN must be 4 digits.",
      mr: "पिन 4 अंकी असला पाहिजे.",
      hi: "पिन 4 अंकों का होना चाहिए।"
    },
    err_consent: {
      en: "Please tick the box to continue.",
      mr: "पुढे जाण्यासाठी चौकटीत खूण करा.",
      hi: "आगे बढ़ने के लिए चौकोर में निशान लगाएँ।"
    },
    err_exists: {
      en: "This mobile number already has an account. Please login.",
      mr: "या मोबाईल नंबरचे खाते आधीच आहे. कृपया लॉगिन करा.",
      hi: "इस मोबाइल नंबर का खाता पहले से है। कृपया लॉगिन करें।"
    },

    login_title: { en: "Login", mr: "लॉगिन", hi: "लॉगिन" },
    login_btn: { en: "Login", mr: "लॉगिन करा", hi: "लॉगिन करें" },
    err_login: {
      en: "Mobile number or PIN is wrong.",
      mr: "मोबाईल नंबर किंवा पिन चुकीचा आहे.",
      hi: "मोबाइल नंबर या पिन गलत है।"
    },
    login_pin: { en: "Your 4-digit PIN", mr: "तुमचा 4 अंकी पिन", hi: "आपका 4 अंकों का पिन" },

    ob_step: { en: "Step {n} of {total}", mr: "टप्पा {n} / {total}", hi: "चरण {n} / {total}" },
    ob_title: { en: "About your farm", mr: "तुमच्या शेतीबद्दल", hi: "आपके खेत के बारे में" },
    ob_type_q: {
      en: "What do you want to grow?",
      mr: "तुम्हाला काय लावायचे आहे?",
      hi: "आप क्या उगाना चाहते हैं?"
    },
    ob_type_crop: {
      en: "Crops (soybean, onion, cotton...)",
      mr: "पिके (सोयाबीन, कांदा, कापूस...)",
      hi: "फसलें (सोयाबीन, प्याज़, कपास...)"
    },
    ob_type_fruit: {
      en: "Fruit trees (pomegranate, guava...)",
      mr: "फळझाडे (डाळिंब, पेरू...)",
      hi: "फलों के पेड़ (अनार, अमरूद...)"
    },
    val_type_crop: { en: "Crops", mr: "पिके", hi: "फसलें" },
    val_type_fruit: { en: "Fruit trees", mr: "फळझाडे", hi: "फलों के पेड़" },

    ob_soil_q: {
      en: "What is the soil of your farm?",
      mr: "तुमच्या शेतीची माती कोणती आहे?",
      hi: "आपके खेत की मिट्टी कौन सी है?"
    },
    soil_black: { en: "Black soil", mr: "काळी माती", hi: "काली मिट्टी" },
    soil_red: { en: "Red soil", mr: "लाल माती", hi: "लाल मिट्टी" },
    soil_light: {
      en: "Light / sandy / murum soil",
      mr: "हलकी / रेताड / मुरमाड माती",
      hi: "हल्की / रेतीली / मुरम वाली मिट्टी"
    },
    dont_know: { en: "I don't know", mr: "मला माहित नाही", hi: "मुझे नहीं पता" },

    ob_ph_q: {
      en: "Do you know the pH of your soil?",
      mr: "तुम्हाला मातीचा पीएच माहित आहे का?",
      hi: "क्या आपको मिट्टी का पीएच पता है?"
    },
    ph_acid: {
      en: "Acidic (below 6.5)",
      mr: "आम्लयुक्त (6.5 पेक्षा कमी)",
      hi: "अम्लीय (6.5 से कम)"
    },
    ph_neutral: {
      en: "Normal (6.5 to 7.5)",
      mr: "सामान्य (6.5 ते 7.5)",
      hi: "सामान्य (6.5 से 7.5)"
    },
    ph_alkaline: {
      en: "Alkaline (above 7.5)",
      mr: "क्षारयुक्त (7.5 पेक्षा जास्त)",
      hi: "क्षारीय (7.5 से ज़्यादा)"
    },
    phs_acid: { en: "Acidic", mr: "आम्लयुक्त", hi: "अम्लीय" },
    phs_neutral: { en: "Normal", mr: "सामान्य", hi: "सामान्य" },
    phs_alkaline: { en: "Alkaline", mr: "क्षारयुक्त", hi: "क्षारीय" },
    ph_exact: {
      en: "Or write the exact pH (example 7.2)",
      mr: "किंवा नेमका पीएच लिहा (उदा. 7.2)",
      hi: "या सटीक पीएच लिखें (जैसे 7.2)"
    },
    ph_hint: {
      en: "The pH is written on your Soil Health Card.",
      mr: "पीएच तुमच्या मृदा आरोग्य पत्रिकेवर लिहिलेला असतो.",
      hi: "पीएच आपके मृदा स्वास्थ्य कार्ड पर लिखा होता है।"
    },
    err_ph: {
      en: "pH must be between 3 and 10.",
      mr: "पीएच 3 ते 10 च्या दरम्यान असला पाहिजे.",
      hi: "पीएच 3 से 10 के बीच होना चाहिए।"
    },

    ob_acre_q: {
      en: "How many acres is your farm?",
      mr: "तुमची शेती किती एकर आहे?",
      hi: "आपका खेत कितने एकड़ का है?"
    },
    acre_hint: {
      en: "You can also write 1.5",
      mr: "1.5 असेही लिहू शकता",
      hi: "1.5 भी लिख सकते हैं"
    },
    err_acre: {
      en: "Acres must be between 0.1 and 500.",
      mr: "एकर 0.1 ते 500 च्या दरम्यान असले पाहिजेत.",
      hi: "एकड़ 0.1 से 500 के बीच होने चाहिए।"
    },

    ob_src_q: {
      en: "From where do you get water for the farm?",
      mr: "शेतीसाठी पाणी कुठून मिळते?",
      hi: "खेत के लिए पानी कहाँ से मिलता है?"
    },
    src_well: { en: "Open well", mr: "विहीर", hi: "कुआँ" },
    src_borewell: { en: "Borewell", mr: "बोअरवेल", hi: "बोरवेल" },
    src_river: { en: "River / canal", mr: "नदी / कालवा", hi: "नदी / नहर" },
    src_pond: { en: "Farm pond", mr: "शेततळे", hi: "खेत तालाब" },
    src_rain: { en: "Only rain", mr: "फक्त पाऊस", hi: "सिर्फ़ बारिश" },

    ob_last_q: {
      en: "Until which month does your water last?",
      mr: "तुमचे पाणी कोणत्या महिन्यापर्यंत पुरते?",
      hi: "आपका पानी किस महीने तक चलता है?"
    },
    last_all: {
      en: "All year, it never ends",
      mr: "वर्षभर, कधीच संपत नाही",
      hi: "पूरे साल, कभी खत्म नहीं होता"
    },
    last_dec: { en: "Until December", mr: "डिसेंबरपर्यंत", hi: "दिसंबर तक" },
    last_feb: { en: "Until February", mr: "फेब्रुवारीपर्यंत", hi: "फरवरी तक" },
    last_apr: { en: "Until April", mr: "एप्रिलपर्यंत", hi: "अप्रैल तक" },
    last_jun: { en: "Until June", mr: "जूनपर्यंत", hi: "जून तक" },

    ob_pump_q: {
      en: "How many hours a day can you run the pump?",
      mr: "पंप दिवसाला किती तास चालवू शकता?",
      hi: "आप दिन में कितने घंटे पंप चला सकते हैं?"
    },
    pump_hint: {
      en: "Write hours, for example 4",
      mr: "तास लिहा, उदा. 4",
      hi: "घंटे लिखें, जैसे 4"
    },
    err_pump: {
      en: "Hours must be between 1 and 24.",
      mr: "तास 1 ते 24 च्या दरम्यान असले पाहिजेत.",
      hi: "घंटे 1 से 24 के बीच होने चाहिए।"
    },
    err_pick: {
      en: "Please choose one option.",
      mr: "कृपया एक पर्याय निवडा.",
      hi: "कृपया एक विकल्प चुनें।"
    },

    dash_hello: { en: "Hello, {name}!", mr: "नमस्कार, {name}!", hi: "नमस्ते, {name}!" },
    dash_next_title: { en: "What to do next", mr: "आता पुढे काय करायचे", hi: "अब आगे क्या करें" },
    next_rain: {
      en: "Write down the rain you got. It helps me advise you.",
      mr: "तुम्हाला मिळालेला पाऊस लिहून ठेवा. त्यामुळे मला सल्ला देता येतो.",
      hi: "आपको मिली बारिश लिख लें। इससे मैं सलाह दे पाऊँगा।"
    },
    next_keep: {
      en: "Add new rain whenever it falls. Your records are saved year by year.",
      mr: "पाऊस पडेल तेव्हा नवीन नोंद करा. तुमच्या नोंदी वर्षानुसार जतन होतात.",
      hi: "जब भी बारिश हो, नई प्रविष्टि जोड़ें। आपके रिकॉर्ड साल के अनुसार सहेजे जाते हैं।"
    },
    dash_farm: { en: "My farm", mr: "माझी शेती", hi: "मेरा खेत" },
    dash_rain: { en: "Add rain", mr: "पाऊस नोंदवा", hi: "बारिश दर्ज करें" },
    dash_history: {
      en: "My records by year",
      mr: "वर्षानुसार माझ्या नोंदी",
      hi: "साल के अनुसार मेरे रिकॉर्ड"
    },
    dash_edit_farm: {
      en: "Change farm details",
      mr: "शेतीची माहिती बदला",
      hi: "खेत की जानकारी बदलें"
    },
    dash_lang: { en: "Change language", mr: "भाषा बदला", hi: "भाषा बदलें" },
    lbl_type: { en: "Growing", mr: "लागवड", hi: "उगाने के लिए" },
    lbl_soil: { en: "Soil", mr: "माती", hi: "मिट्टी" },
    lbl_ph: { en: "pH", mr: "पीएच", hi: "पीएच" },
    lbl_water: { en: "Water", mr: "पाणी", hi: "पानी" },
    lbl_acres: { en: "Land", mr: "जमीन", hi: "ज़मीन" },
    lbl_pump: { en: "Pump", mr: "पंप", hi: "पंप" },
    unit_acre: { en: "acre", mr: "एकर", hi: "एकड़" },
    unit_hours: { en: "hours a day", mr: "तास रोज", hi: "घंटे रोज़" },

    rain_title: { en: "Add rain", mr: "पाऊस नोंदवा", hi: "बारिश दर्ज करें" },
    rain_date_q: {
      en: "On which day did it rain?",
      mr: "कोणत्या दिवशी पाऊस पडला?",
      hi: "किस दिन बारिश हुई?"
    },
    rain_mm_q: {
      en: "How much rain? (in mm)",
      mr: "किती पाऊस पडला? (मिमी मध्ये)",
      hi: "कितनी बारिश हुई? (मिमी में)"
    },
    rain_hint: {
      en: "Light rain is up to 15 mm. Heavy rain is above 65 mm.",
      mr: "हलका पाऊस 15 मिमी पर्यंत. जोरदार पाऊस 65 मिमी पेक्षा जास्त.",
      hi: "हल्की बारिश 15 मिमी तक। भारी बारिश 65 मिमी से ज़्यादा।"
    },
    rain_saved: { en: "Rain saved.", mr: "पाऊस नोंदवला.", hi: "बारिश दर्ज हो गई।" },
    err_date: { en: "Please choose the date.", mr: "कृपया तारीख निवडा.", hi: "कृपया तारीख चुनें।" },
    err_future: {
      en: "The date cannot be in the future.",
      mr: "तारीख भविष्यातील असू शकत नाही.",
      hi: "तारीख आने वाले दिनों की नहीं हो सकती।"
    },
    err_mm: {
      en: "Rain must be between 0.1 and 500 mm.",
      mr: "पाऊस 0.1 ते 500 मिमी च्या दरम्यान असला पाहिजे.",
      hi: "बारिश 0.1 से 500 मिमी के बीच होनी चाहिए।"
    },
    rain_list_title: { en: "Recent entries", mr: "अलीकडच्या नोंदी", hi: "हाल की प्रविष्टियाँ" },
    rain_empty: {
      en: "No rain entries yet.",
      mr: "अजून पावसाची नोंद नाही.",
      hi: "अभी तक बारिश का रिकॉर्ड नहीं है।"
    },
    rain_entry: { en: "{date}: {mm} mm", mr: "{date}: {mm} मिमी", hi: "{date}: {mm} मिमी" },

    hist_title: { en: "My records by year", mr: "वर्षानुसार माझ्या नोंदी", hi: "साल के अनुसार मेरे रिकॉर्ड" },
    hist_year_q: { en: "Choose the year", mr: "वर्ष निवडा", hi: "साल चुनें" },
    hist_total: {
      en: "Total rain in {year}: {mm} mm on {days} days",
      mr: "{year} मध्ये एकूण पाऊस: {days} दिवसांत {mm} मिमी",
      hi: "{year} में कुल बारिश: {days} दिनों में {mm} मिमी"
    },
    hist_none: {
      en: "No records for this year.",
      mr: "या वर्षाची कोणतीही नोंद नाही.",
      hi: "इस साल का कोई रिकॉर्ड नहीं है।"
    },
    hist_month: { en: "{month}: {mm} mm", mr: "{month}: {mm} मिमी", hi: "{month}: {mm} मिमी" }
  };

  function fmt(text, params) {
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(params, k) ? String(params[k]) : m;
    });
  }

  function t(lang, key, params) {
    var entry = STR[key];
    if (!entry) return key;
    var text = entry[lang] || entry.en;
    return fmt(text, params);
  }

  function monthName(lang, index) {
    return (MONTHS[lang] || MONTHS.en)[index];
  }

  KS.i18n = { LANGS: LANGS, STR: STR, MONTHS: MONTHS, t: t, fmt: fmt, monthName: monthName };
})();
