/* Krishi Sathi - texts for Day 2 (crop suggestions). Adds to the list in i18n.js.
   NOTE for review: Marathi and Hindi are written by Claude. Please show them to a farmer or a
   Marathi/Hindi speaker and fix any word that sounds unnatural. Fix it here, in one place. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var STR = KS.i18n.STR;

  var NEW = {
    crop_soybean: { en: "Soybean", mr: "सोयाबीन", hi: "सोयाबीन" },
    crop_cotton: { en: "Cotton", mr: "कापूस", hi: "कपास" },
    crop_onion: { en: "Onion", mr: "कांदा", hi: "प्याज़" },
    crop_pomegranate: { en: "Pomegranate", mr: "डाळिंब", hi: "अनार" },
    crop_guava: { en: "Guava", mr: "पेरू", hi: "अमरूद" },
    crop_tur: { en: "Tur (pigeon pea)", mr: "तूर", hi: "तूर (अरहर)" },
    crop_gram: { en: "Gram (chickpea)", mr: "हरभरा", hi: "चना (हरभरा)" },
    crop_wheat: { en: "Wheat", mr: "गहू", hi: "गेहूँ" },
    crop_maize: { en: "Maize", mr: "मका", hi: "मक्का" },
    crop_groundnut: { en: "Groundnut", mr: "भुईमूग", hi: "मूंगफली" },
    crop_jowar: { en: "Jowar (sorghum)", mr: "ज्वारी", hi: "ज्वार" },
    crop_sugarcane: { en: "Sugarcane", mr: "ऊस", hi: "गन्ना" },
    crop_tomato: { en: "Tomato", mr: "टोमॅटो", hi: "टमाटर" },
    crop_chilli: { en: "Chilli", mr: "मिरची", hi: "मिर्च" },
    crop_brinjal: { en: "Brinjal", mr: "वांगी", hi: "बैंगन" },
    crop_banana: { en: "Banana", mr: "केळी", hi: "केला" },
    crop_mango: { en: "Mango", mr: "आंबा", hi: "आम" },
    crop_papaya: { en: "Papaya", mr: "पपई", hi: "पपीता" },
    crop_grapes: { en: "Grapes", mr: "द्राक्षे", hi: "अंगूर" },
    crop_custardapple: { en: "Custard apple (sitaphal)", mr: "सीताफळ", hi: "सीताफल" },
    crop_lemon: { en: "Lemon", mr: "लिंबू", hi: "नींबू" },
    crop_bajra: { en: "Bajra (pearl millet)", mr: "बाजरी", hi: "बाजरा" },
    crop_turmeric: { en: "Turmeric", mr: "हळद", hi: "हल्दी" },
    crop_orange: { en: "Orange", mr: "संत्रे", hi: "संतरा" },
    crop_pineapple: { en: "Pineapple", mr: "अननस", hi: "अनानास" },
    crop_paddy: { en: "Paddy (rice)", mr: "भात", hi: "धान" },
    crop_ragi: { en: "Ragi (finger millet)", mr: "नाचणी", hi: "रागी" },
    crop_moong: { en: "Moong (green gram)", mr: "मूग", hi: "मूंग" },
    crop_urad: { en: "Urad (black gram)", mr: "उडीद", hi: "उड़द" },
    crop_sunflower: { en: "Sunflower", mr: "सूर्यफूल", hi: "सूरजमुखी" },
    crop_sesame: { en: "Sesame", mr: "तीळ", hi: "तिल" },
    crop_safflower: { en: "Safflower", mr: "करडई", hi: "कुसुम" },
    crop_mustard: { en: "Mustard", mr: "मोहरी", hi: "सरसों" },
    crop_ginger: { en: "Ginger", mr: "आले", hi: "अदरक" },
    crop_garlic: { en: "Garlic", mr: "लसूण", hi: "लहसुन" },
    crop_okra: { en: "Okra (lady finger)", mr: "भेंडी", hi: "भिंडी" },
    crop_potato: { en: "Potato", mr: "बटाटा", hi: "आलू" },
    crop_cabbage: { en: "Cabbage", mr: "कोबी", hi: "पत्ता गोभी" },
    crop_cauliflower: { en: "Cauliflower", mr: "फुलकोबी", hi: "फूलगोभी" },
    crop_cucumber: { en: "Cucumber", mr: "काकडी", hi: "खीरा" },
    crop_bittergourd: { en: "Bitter gourd", mr: "कारले", hi: "करेला" },
    crop_bottlegourd: { en: "Bottle gourd", mr: "दुधी भोपळा", hi: "लौकी" },
    crop_clusterbean: { en: "Cluster bean (gavar)", mr: "गवार", hi: "ग्वार फली" },
    crop_peas: { en: "Green peas", mr: "वाटाणा", hi: "मटर" },
    crop_carrot: { en: "Carrot", mr: "गाजर", hi: "गाजर" },
    crop_radish: { en: "Radish", mr: "मुळा", hi: "मूली" },
    crop_spinach: { en: "Spinach", mr: "पालक", hi: "पालक" },
    crop_methi: { en: "Fenugreek (methi)", mr: "मेथी", hi: "मेथी" },
    crop_coriander: { en: "Coriander (leaves)", mr: "कोथिंबीर", hi: "धनिया" },
    crop_watermelon: { en: "Watermelon", mr: "कलिंगड", hi: "तरबूज" },
    crop_muskmelon: { en: "Muskmelon", mr: "खरबूज", hi: "खरबूजा" },
    crop_sapota: { en: "Sapota (chikoo)", mr: "चिकू", hi: "चीकू" },
    crop_jackfruit: { en: "Jackfruit", mr: "फणस", hi: "कटहल" },
    crop_cashew: { en: "Cashew", mr: "काजू", hi: "काजू" },
    crop_fig: { en: "Fig (anjeer)", mr: "अंजीर", hi: "अंजीर" },
    crop_amla: { en: "Amla", mr: "आवळा", hi: "आंवला" },
    crop_ber: { en: "Ber (jujube)", mr: "बोर", hi: "बेर" },
    crop_dragonfruit: { en: "Dragon fruit", mr: "ड्रॅगन फ्रूट", hi: "ड्रैगन फ्रूट" },
    crop_mosambi: { en: "Mosambi (sweet lime)", mr: "मोसंबी", hi: "मौसंबी" },
    crop_rabijowar: { en: "Rabi jowar (shalu)", mr: "रब्बी ज्वारी (शाळू)", hi: "रबी ज्वार" },
    crop_masur: { en: "Lentil (masur)", mr: "मसूर", hi: "मसूर" },
    crop_barley: { en: "Barley", mr: "जव", hi: "जौ" },
    crop_niger: { en: "Niger seed", mr: "कारळे", hi: "रामतिल" },
    crop_cowpea: { en: "Cowpea (chavli)", mr: "चवळी", hi: "लोबिया" },
    crop_horsegram: { en: "Horse gram (kulith)", mr: "कुळीथ", hi: "कुलथी" },
    crop_corianderseed: { en: "Coriander seed (dhane)", mr: "धणे", hi: "धनिया बीज" },
    crop_rala: { en: "Foxtail millet (rala)", mr: "राळा", hi: "कंगनी" },
    crop_sava: { en: "Little millet (sava)", mr: "सावा", hi: "कुटकी" },
    crop_castor: { en: "Castor (erand)", mr: "एरंड", hi: "अरंडी" },
    crop_capsicum: { en: "Capsicum", mr: "ढोबळी मिरची", hi: "शिमला मिर्च" },
    crop_frenchbean: { en: "French beans", mr: "घेवडा", hi: "फ्रेंच बीन" },
    crop_pumpkin: { en: "Pumpkin", mr: "लाल भोपळा", hi: "कद्दू" },
    crop_ridgegourd: { en: "Ridge gourd", mr: "दोडका", hi: "तोरई" },
    crop_snakegourd: { en: "Snake gourd", mr: "पडवळ", hi: "चिचिंडा" },
    crop_ashgourd: { en: "Ash gourd", mr: "कोहळा", hi: "पेठा" },
    crop_beetroot: { en: "Beetroot", mr: "बीट", hi: "चुकंदर" },
    crop_sweetcorn: { en: "Sweet corn", mr: "स्वीट कॉर्न", hi: "स्वीट कॉर्न" },
    crop_sweetpotato: { en: "Sweet potato", mr: "रताळे", hi: "शकरकंद" },
    crop_colocasia: { en: "Colocasia (arbi)", mr: "अळूकंद", hi: "अरबी" },
    crop_jamun: { en: "Jamun", mr: "जांभूळ", hi: "जामुन" },
    crop_tamarind: { en: "Tamarind", mr: "चिंच", hi: "इमली" },
    crop_kokum: { en: "Kokum", mr: "कोकम", hi: "कोकम" },
    crop_strawberry: { en: "Strawberry", mr: "स्ट्रॉबेरी", hi: "स्ट्रॉबेरी" },
    crop_bael: { en: "Bael (bel)", mr: "बेल", hi: "बेल" },
    crop_karonda: { en: "Karonda", mr: "करवंद", hi: "करौंदा" },
    crop_phalsa: { en: "Phalsa", mr: "फालसा", hi: "फालसा" },
    crop_avocado: { en: "Avocado", mr: "अॅव्होकाडो", hi: "एवोकाडो" },
    crop_arecanut: { en: "Arecanut (supari)", mr: "सुपारी", hi: "सुपारी" },
    crop_pomelo: { en: "Pomelo", mr: "पपनस", hi: "चकोतरा" },

    dash_suggest: { en: "What should I grow?", mr: "मी काय लावू?", hi: "मैं क्या उगाऊँ?" },
    dash_mychoice: { en: "My choice", mr: "माझी निवड", hi: "मेरी पसंद" },
    next_choose: {
      en: "Tap 'What should I grow?' to see the best options for your farm.",
      mr: "तुमच्या शेतीसाठी सर्वोत्तम पर्याय पाहण्यासाठी 'मी काय लावू?' दाबा.",
      hi: "अपने खेत के लिए सबसे अच्छे विकल्प देखने के लिए 'मैं क्या उगाऊँ?' दबाएँ।"
    },
    mychoice_line: {
      en: "{crop}: plant in {month}",
      mr: "{crop}: {month} मध्ये लावा",
      hi: "{crop}: {month} में लगाएँ"
    },
    mychoice_now: { en: "{crop}: plant now", mr: "{crop}: आता लावा", hi: "{crop}: अभी लगाएँ" },

    sug_title: { en: "What should I grow?", mr: "मी काय लावू?", hi: "मैं क्या उगाऊँ?" },
    sug_month_q: {
      en: "When do you want to plant?",
      mr: "तुम्हाला कधी लावायचे आहे?",
      hi: "आप कब लगाना चाहते हैं?"
    },
    sug_water_title: { en: "Your water", mr: "तुमचे पाणी", hi: "आपका पानी" },
    sug_water_line: {
      en: "Your water gives about {mm} mm a day over your {acres} acre.",
      mr: "तुमच्या {acres} एकरावर तुमचे पाणी रोज सुमारे {mm} मिमी देते.",
      hi: "आपका पानी आपके {acres} एकड़ पर रोज़ लगभग {mm} मिमी देता है।"
    },
    sug_water_none: {
      en: "You have only rain. Plants that need irrigation will be marked 'Not recommended'.",
      mr: "तुमच्याकडे फक्त पाऊस आहे. सिंचन लागणाऱ्या पिकांना 'शिफारस नाही' असे दाखवले जाईल.",
      hi: "आपके पास सिर्फ़ बारिश है। सिंचाई वाली फसलों पर 'सिफ़ारिश नहीं' दिखाया जाएगा।"
    },
    sug_assume: {
      en: "I assume your pump gives about {lps} litres per second. The real flow may be different.",
      mr: "तुमचा पंप सुमारे {lps} लिटर प्रति सेकंद पाणी देतो असे मी गृहीत धरले आहे. प्रत्यक्षात वेगळे असू शकते.",
      hi: "मैंने माना है कि आपका पंप लगभग {lps} लीटर प्रति सेकंड पानी देता है। असल में यह अलग हो सकता है।"
    },
    sug_disclaimer: {
      en: "Prices and costs are approximate ({date}). Check your local market and ask your agriculture officer before you spend money.",
      mr: "भाव आणि खर्च अंदाजे आहेत ({date}). पैसे गुंतवण्यापूर्वी स्थानिक बाजारात भाव तपासा आणि कृषी अधिकाऱ्यांना विचारा.",
      hi: "भाव और खर्च अनुमानित हैं ({date})। पैसे लगाने से पहले स्थानीय मंडी में भाव देखें और कृषि अधिकारी से पूछें।"
    },

    verdict_good: { en: "Good choice", mr: "चांगला पर्याय", hi: "अच्छा विकल्प" },
    verdict_maybe: { en: "Possible, with care", mr: "काळजी घेतल्यास शक्य", hi: "सावधानी से संभव" },
    verdict_no: { en: "Not recommended", mr: "शिफारस नाही", hi: "सिफ़ारिश नहीं" },

    card_now: {
      en: "This is the right time to plant.",
      mr: "लावण्याची हीच योग्य वेळ आहे.",
      hi: "लगाने का यही सही समय है।"
    },
    card_wait: {
      en: "Best time to plant: {month} ({n} months from now).",
      mr: "लावण्याची उत्तम वेळ: {month} ({n} महिन्यांनी).",
      hi: "लगाने का सबसे अच्छा समय: {month} ({n} महीने बाद)।"
    },
    card_wait1: {
      en: "Best time to plant: {month} (next month).",
      mr: "लावण्याची उत्तम वेळ: {month} (पुढच्या महिन्यात).",
      hi: "लगाने का सबसे अच्छा समय: {month} (अगले महीने)।"
    },
    btn_choose: { en: "Choose this", mr: "हे निवडा", hi: "यह चुनें" },
    btn_chosen: {
      en: "Chosen ✓ (tap to remove)",
      mr: "निवडले ✓ (काढण्यासाठी दाबा)",
      hi: "चुना गया ✓ (हटाने के लिए दबाएँ)"
    },
    err_max2: {
      en: "You can choose only 2 of each kind: 2 crops, 2 vegetables and 2 fruit trees. Remove one first.",
      mr: "प्रत्येक प्रकारात फक्त 2 निवडता येतात: 2 पिके, 2 भाज्या आणि 2 फळझाडे. आधी एक काढा.",
      hi: "हर किस्म में सिर्फ़ 2 चुन सकते हैं: 2 फसलें, 2 सब्ज़ियाँ और 2 फलों के पेड़। पहले एक हटाएँ।"
    },
    choice_saved: { en: "Choice saved.", mr: "निवड जतन केली.", hi: "पसंद सहेज ली गई।" },
    choice_removed: { en: "Choice removed.", mr: "निवड काढली.", hi: "पसंद हटा दी गई।" },

    r_soil_good: {
      en: "Your {soil} suits this plant well.",
      mr: "तुमची {soil} या पिकाला चांगली आहे.",
      hi: "आपकी {soil} इस फसल के लिए अच्छी है।"
    },
    r_soil_ok: {
      en: "Your {soil} is okay for this plant, but not the best.",
      mr: "तुमची {soil} या पिकासाठी ठीक आहे, पण सर्वोत्तम नाही.",
      hi: "आपकी {soil} इस फसल के लिए ठीक है, पर सबसे अच्छी नहीं।"
    },
    r_soil_poor: {
      en: "Your {soil} is not good for this plant.",
      mr: "तुमची {soil} या पिकासाठी चांगली नाही.",
      hi: "आपकी {soil} इस फसल के लिए अच्छी नहीं है।"
    },
    r_soil_unknown: {
      en: "Your soil type is not known. Ask at your Krishi Kendra.",
      mr: "तुमच्या मातीचा प्रकार माहित नाही. कृषी केंद्रात विचारा.",
      hi: "आपकी मिट्टी का प्रकार पता नहीं है। कृषि केंद्र में पूछें।"
    },
    r_ph_good: {
      en: "Your soil pH is good for this plant.",
      mr: "तुमच्या मातीचा पीएच या पिकासाठी चांगला आहे.",
      hi: "आपकी मिट्टी का पीएच इस फसल के लिए अच्छा है।"
    },
    r_ph_ok: {
      en: "Your soil pH is a little outside the best range. It can still work.",
      mr: "तुमच्या मातीचा पीएच सर्वोत्तम मर्यादेबाहेर थोडा आहे. तरीही चालू शकते.",
      hi: "आपकी मिट्टी का पीएच सबसे अच्छी सीमा से थोड़ा बाहर है। फिर भी चल सकता है।"
    },
    r_ph_bad: {
      en: "Your soil pH is not good for this plant.",
      mr: "तुमच्या मातीचा पीएच या पिकासाठी चांगला नाही.",
      hi: "आपकी मिट्टी का पीएच इस फसल के लिए अच्छा नहीं है।"
    },
    r_ph_unknown: {
      en: "Your soil pH is not known. Do a soil test before planting (Soil Health Card).",
      mr: "तुमच्या मातीचा पीएच माहित नाही. लावण्यापूर्वी माती तपासणी करा (मृदा आरोग्य पत्रिका).",
      hi: "आपकी मिट्टी का पीएच पता नहीं है। लगाने से पहले मिट्टी की जाँच कराएँ (मृदा स्वास्थ्य कार्ड)।"
    },
    r_time_ok: {
      en: "Your water will last for the whole time this plant needs it.",
      mr: "या पिकाला पाणी लागेल तोपर्यंत तुमचे पाणी पुरेल.",
      hi: "इस फसल को जब तक पानी चाहिए, आपका पानी चलेगा।"
    },
    r_time_rain: {
      en: "Rain covers most of the growing time.",
      mr: "वाढीच्या बहुतेक काळात पाऊस पुरतो.",
      hi: "बढ़त के ज़्यादातर समय बारिश काम चला देती है।"
    },
    r_time_short: {
      en: "Your water may end about {n} month(s) too early. The plant can suffer.",
      mr: "तुमचे पाणी सुमारे {n} महिना(ने) आधीच संपू शकते. पिकाला त्रास होऊ शकतो.",
      hi: "आपका पानी लगभग {n} महीना(ने) पहले खत्म हो सकता है। फसल को नुकसान हो सकता है।"
    },
    r_flow_ok: {
      en: "Your pump gives enough water: about {s} mm a day, and this plant needs about {p} mm a day at its peak.",
      mr: "तुमचा पंप पुरेसे पाणी देतो: रोज सुमारे {s} मिमी, आणि या पिकाला सर्वाधिक गरजेच्या काळात रोज सुमारे {p} मिमी लागते.",
      hi: "आपका पंप काफ़ी पानी देता है: रोज़ लगभग {s} मिमी, और इस फसल को सबसे ज़्यादा माँग के समय रोज़ लगभग {p} मिमी चाहिए।"
    },
    r_flow_part: {
      en: "Water is a little short at the peak time ({s} of {p} mm a day). You can care for about {a} acre. Use drip to save water.",
      mr: "सर्वाधिक गरजेच्या काळात पाणी थोडे कमी पडते (रोज {p} पैकी {s} मिमी). तुम्ही सुमारे {a} एकर सांभाळू शकता. पाणी वाचवण्यासाठी ठिबक वापरा.",
      hi: "सबसे ज़्यादा माँग के समय पानी थोड़ा कम पड़ता है (रोज़ {p} में से {s} मिमी)। आप लगभग {a} एकड़ संभाल सकते हैं। पानी बचाने के लिए ड्रिप लगाएँ।"
    },
    r_flow_low: {
      en: "Water is too little at the peak time ({s} of {p} mm a day). With your water you can care for only about {a} acre.",
      mr: "सर्वाधिक गरजेच्या काळात पाणी खूप कमी आहे (रोज {p} पैकी {s} मिमी). तुमच्या पाण्यावर सुमारे {a} एकरच सांभाळता येईल.",
      hi: "सबसे ज़्यादा माँग के समय पानी बहुत कम है (रोज़ {p} में से {s} मिमी)। आपके पानी से सिर्फ़ लगभग {a} एकड़ संभल पाएगा।"
    },
    r_rain_only_ok: {
      en: "This can grow on rain alone, but a dry spell can reduce the crop.",
      mr: "हे फक्त पावसावर येऊ शकते, पण पावसात खंड पडला तर उत्पादन कमी होऊ शकते.",
      hi: "यह सिर्फ़ बारिश पर उग सकती है, पर बारिश में खंड पड़े तो उपज घट सकती है।"
    },
    r_norain: {
      en: "This plant needs irrigation. You have only rain.",
      mr: "या पिकाला सिंचन लागते. तुमच्याकडे फक्त पाऊस आहे.",
      hi: "इस फसल को सिंचाई चाहिए। आपके पास सिर्फ़ बारिश है।"
    },
    r_profit_crop: {
      en: "Expected profit about ₹{p} per acre (price near ₹{price} per quintal).",
      mr: "अपेक्षित नफा सुमारे ₹{p} प्रति एकर (भाव सुमारे ₹{price} प्रति क्विंटल).",
      hi: "अनुमानित मुनाफ़ा लगभग ₹{p} प्रति एकड़ (भाव लगभग ₹{price} प्रति क्विंटल)।"
    },
    r_profit_fruit: {
      en: "Expected profit about ₹{p} per acre per year, averaged over 10 years.",
      mr: "अपेक्षित नफा सुमारे ₹{p} प्रति एकर प्रति वर्ष, 10 वर्षांची सरासरी.",
      hi: "अनुमानित मुनाफ़ा लगभग ₹{p} प्रति एकड़ प्रति वर्ष, 10 साल का औसत।"
    },
    r_fruit_wait: {
      en: "First fruit comes after about {y} years. You need money to run the orchard until then.",
      mr: "पहिले फळ सुमारे {y} वर्षांनी येते. तोपर्यंत बाग चालवण्यासाठी पैसे लागतात.",
      hi: "पहला फल लगभग {y} साल बाद आता है। तब तक बाग चलाने के लिए पैसे चाहिए।"
    },
    r_msp: {
      en: "The government support price (MSP) protects the minimum price.",
      mr: "सरकारी आधारभूत किंमत (एमएसपी) किमान भावाला संरक्षण देते.",
      hi: "सरकारी न्यूनतम समर्थन मूल्य (एमएसपी) न्यूनतम भाव की सुरक्षा देता है।"
    },
    r_price_risk: {
      en: "The price changes a lot. Do not depend on one price.",
      mr: "भाव खूप बदलतो. एकाच भावावर अवलंबून राहू नका.",
      hi: "भाव बहुत बदलता है। किसी एक भाव पर निर्भर न रहें।"
    }
  };

  Object.keys(NEW).forEach(function (k) {
    if (STR[k]) throw new Error("duplicate text key: " + k);
    STR[k] = NEW[k];
  });
})();
