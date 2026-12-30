/* Krishi Sathi - texts for Day 3 (weekly check-in and advice). Adds to the list in i18n.js.
   NOTE for review: Marathi and Hindi are written by Claude. Please have a farmer or a native speaker
   read them and fix any word that sounds unnatural. Fix it here, in one place.
   SAFETY: no pesticide names or doses anywhere in this file, on purpose. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var STR = KS.i18n.STR;

  var NEW = {
    /* ---- dashboard ---- */
    dash_checkin: { en: "Weekly check-in", mr: "साप्ताहिक तपासणी", hi: "साप्ताहिक जाँच" },
    next_plant: {
      en: "Tell me the day you planted, so I can guide you week by week. Tap 'Weekly check-in'.",
      mr: "तुम्ही कोणत्या दिवशी लावले ते सांगा, म्हणजे मी आठवड्या-आठवड्याला मार्गदर्शन करेन. 'साप्ताहिक तपासणी' दाबा.",
      hi: "आपने किस दिन लगाया यह बताएँ, ताकि मैं हर हफ़्ते आपका मार्गदर्शन कर सकूँ। 'साप्ताहिक जाँच' दबाएँ।"
    },
    next_checkin: {
      en: "It is time for this week's check-in. Tap 'Weekly check-in'.",
      mr: "या आठवड्याच्या तपासणीची वेळ झाली आहे. 'साप्ताहिक तपासणी' दाबा.",
      hi: "इस हफ़्ते की जाँच का समय हो गया है। 'साप्ताहिक जाँच' दबाएँ।"
    },
    planted_on: { en: "Planted on {date}", mr: "{date} रोजी लावले", hi: "{date} को लगाया" },
    not_planted: { en: "Not planted yet", mr: "अजून लावले नाही", hi: "अभी लगाया नहीं है" },

    /* ---- check-in steps ---- */
    ci_title: { en: "Weekly check-in", mr: "साप्ताहिक तपासणी", hi: "साप्ताहिक जाँच" },
    ci_pick_q: {
      en: "Which plant do you want to check?",
      mr: "कोणते पीक तपासायचे आहे?",
      hi: "कौन सी फसल जाँचनी है?"
    },
    planted_q: {
      en: "On which day did you plant (or transplant) {crop}?",
      mr: "{crop} कोणत्या दिवशी लावले (किंवा रोपे लावली)?",
      hi: "{crop} किस दिन लगाया (या रोपाई की)?"
    },
    planted_not: { en: "I have not planted yet", mr: "मी अजून लावले नाही", hi: "मैंने अभी लगाया नहीं है" },
    planted_not_msg: {
      en: "Come back after you plant. I will guide you then.",
      mr: "लावल्यानंतर परत या. तेव्हा मी मार्गदर्शन करेन.",
      hi: "लगाने के बाद वापस आएँ। तब मैं मार्गदर्शन करूँगा।"
    },
    err_planted_old: {
      en: "That date is more than one year ago. Please check it.",
      mr: "ती तारीख एका वर्षापेक्षा जुनी आहे. कृपया तपासा.",
      hi: "वह तारीख एक साल से ज़्यादा पुरानी है। कृपया जाँचें।"
    },

    loc_title: { en: "Where is your farm?", mr: "तुमची शेती कुठे आहे?", hi: "आपका खेत कहाँ है?" },
    loc_why: {
      en: "I need your place to check the weather forecast.",
      mr: "हवामानाचा अंदाज पाहण्यासाठी मला तुमचे ठिकाण हवे आहे.",
      hi: "मौसम का पूर्वानुमान देखने के लिए मुझे आपकी जगह चाहिए।"
    },
    loc_gps: {
      en: "📍 Use my phone's location",
      mr: "📍 माझ्या फोनचे ठिकाण वापरा",
      hi: "📍 मेरे फोन की लोकेशन इस्तेमाल करें"
    },
    loc_pick: { en: "Or choose your district", mr: "किंवा तुमचा जिल्हा निवडा", hi: "या अपना ज़िला चुनें" },
    loc_choose: { en: "Choose district", mr: "जिल्हा निवडा", hi: "ज़िला चुनें" },
    loc_wait: { en: "Finding your location…", mr: "तुमचे ठिकाण शोधत आहे…", hi: "आपकी जगह ढूँढ रहा हूँ…" },
    loc_err: {
      en: "I could not find your location. Please choose your district.",
      mr: "तुमचे ठिकाण सापडले नाही. कृपया तुमचा जिल्हा निवडा.",
      hi: "आपकी जगह नहीं मिली। कृपया अपना ज़िला चुनें।"
    },
    loc_saved: { en: "Place saved: {place}", mr: "ठिकाण जतन केले: {place}", hi: "जगह सहेजी गई: {place}" },
    loc_mine: { en: "My location", mr: "माझे ठिकाण", hi: "मेरी जगह" },
    loc_skip: {
      en: "Skip, continue without weather",
      mr: "वगळा, हवामानाशिवाय पुढे जा",
      hi: "छोड़ें, मौसम के बिना आगे बढ़ें"
    },
    err_loc_pick: {
      en: "Please choose your district.",
      mr: "कृपया तुमचा जिल्हा निवडा.",
      hi: "कृपया अपना ज़िला चुनें।"
    },

    q_moisture: {
      en: "Push a finger 5 cm into the soil. How does it feel?",
      mr: "माती 5 सेमी खोल बोटाने दाबून पहा. कशी वाटते?",
      hi: "मिट्टी में 5 सेमी तक उँगली डालकर देखें। कैसी लगती है?"
    },
    m_dry: {
      en: "Dry, it crumbles like dust",
      mr: "कोरडी, धुळीसारखी भुसभुशीत",
      hi: "सूखी, धूल की तरह भुरभुरी"
    },
    m_ok: {
      en: "Slightly moist, it sticks a little",
      mr: "थोडी ओलसर, थोडी चिकटते",
      hi: "थोड़ी नम, थोड़ी चिपकती है"
    },
    m_wet: {
      en: "Wet, it is muddy",
      mr: "ओली, चिखल होतो",
      hi: "गीली, कीचड़ बनता है"
    },
    q_leaves: {
      en: "How do the leaves look?",
      mr: "पाने कशी दिसतात?",
      hi: "पत्ते कैसे दिखते हैं?"
    },
    l_green: { en: "Green and fresh", mr: "हिरवी आणि ताजी", hi: "हरे और ताज़े" },
    l_yellow: { en: "Turning yellow", mr: "पिवळी पडत आहेत", hi: "पीले पड़ रहे हैं" },
    l_droop: { en: "Drooping or curling", mr: "लोंबकळत आहेत किंवा गुंडाळत आहेत", hi: "मुरझा रहे हैं या मुड़ रहे हैं" },
    l_spots: { en: "Spots or holes", mr: "डाग किंवा छिद्रे", hi: "धब्बे या छेद" },
    q_weeds: {
      en: "How many weeds are in the field?",
      mr: "शेतात तण किती आहे?",
      hi: "खेत में खरपतवार कितना है?"
    },
    w_few: { en: "Very few", mr: "फार कमी", hi: "बहुत कम" },
    w_many: { en: "Many, they cover the ground", mr: "खूप, जमीन झाकली आहे", hi: "बहुत, ज़मीन ढक गई है" },
    q_pests: {
      en: "Do you see insects or caterpillars on the plants?",
      mr: "झाडांवर किडे किंवा अळ्या दिसतात का?",
      hi: "क्या पौधों पर कीड़े या इल्लियाँ दिखती हैं?"
    },
    p_no: { en: "No", mr: "नाही", hi: "नहीं" },
    p_yes: { en: "Yes", mr: "हो", hi: "हाँ" },
    q_watered: {
      en: "When did you last water, or when did it last rain well?",
      mr: "शेवटचे पाणी कधी दिले, किंवा शेवटचा चांगला पाऊस कधी झाला?",
      hi: "आखिरी बार पानी कब दिया, या आखिरी अच्छी बारिश कब हुई?"
    },
    wt_today: { en: "Today or yesterday", mr: "आज किंवा काल", hi: "आज या कल" },
    wt_few: { en: "2 to 3 days ago", mr: "2 ते 3 दिवसांपूर्वी", hi: "2 से 3 दिन पहले" },
    wt_week: { en: "4 to 7 days ago", mr: "4 ते 7 दिवसांपूर्वी", hi: "4 से 7 दिन पहले" },
    wt_more: { en: "More than a week ago", mr: "आठवड्यापेक्षा जास्त", hi: "एक हफ़्ते से ज़्यादा पहले" },

    /* ---- result screen ---- */
    res_title: { en: "Advice for {crop}", mr: "{crop} साठी सल्ला", hi: "{crop} के लिए सलाह" },
    res_stage: { en: "{stage} (day {d})", mr: "{stage} (दिवस {d})", hi: "{stage} (दिन {d})" },
    res_stage_only: { en: "{stage}", mr: "{stage}", hi: "{stage}" },
    res_loading: {
      en: "Checking the weather forecast…",
      mr: "हवामानाचा अंदाज पाहत आहे…",
      hi: "मौसम का पूर्वानुमान देख रहा हूँ…"
    },
    res_weather: {
      en: "Next 3 days: about {mm} mm of rain, hottest day {t}°C.",
      mr: "पुढचे 3 दिवस: सुमारे {mm} मिमी पाऊस, सर्वात उष्ण दिवस {t}°C.",
      hi: "अगले 3 दिन: लगभग {mm} मिमी बारिश, सबसे गर्म दिन {t}°C।"
    },
    res_weather_notemp: {
      en: "Next 3 days: about {mm} mm of rain.",
      mr: "पुढचे 3 दिवस: सुमारे {mm} मिमी पाऊस.",
      hi: "अगले 3 दिन: लगभग {mm} मिमी बारिश।"
    },
    res_rain7: {
      en: "Rain you recorded in the last 7 days: {mm} mm.",
      mr: "गेल्या 7 दिवसांत तुम्ही नोंदवलेला पाऊस: {mm} मिमी.",
      hi: "पिछले 7 दिनों में आपके दर्ज किए गए बारिश: {mm} मिमी।"
    },
    res_noweather: {
      en: "I could not get the weather forecast, so this advice uses only your answers and your rain record.",
      mr: "हवामानाचा अंदाज मिळाला नाही, म्हणून हा सल्ला फक्त तुमची उत्तरे आणि पावसाच्या नोंदीवर आधारित आहे.",
      hi: "मौसम का पूर्वानुमान नहीं मिला, इसलिए यह सलाह सिर्फ़ आपके जवाबों और बारिश के रिकॉर्ड पर आधारित है।"
    },
    res_credit: {
      en: "Weather data by Open-Meteo.com",
      mr: "हवामान माहिती: Open-Meteo.com",
      hi: "मौसम का डेटा: Open-Meteo.com"
    },
    res_do: { en: "What to do this week", mr: "या आठवड्यात काय करावे", hi: "इस हफ़्ते क्या करें" },
    res_dont: { en: "What NOT to do", mr: "काय करू नये", hi: "क्या न करें" },
    res_none_do: {
      en: "Nothing special. Keep watching your plants.",
      mr: "काही विशेष नाही. झाडांवर लक्ष ठेवा.",
      hi: "कुछ खास नहीं। पौधों पर नज़र रखें।"
    },
    res_none_dont: {
      en: "Nothing special to avoid.",
      mr: "टाळण्यासारखे काही विशेष नाही.",
      hi: "बचने जैसा कुछ खास नहीं।"
    },
    res_done: { en: "Done", mr: "झाले", hi: "हो गया" },
    res_other: { en: "Check my other plant", mr: "माझे दुसरे पीक तपासा", hi: "मेरी दूसरी फसल जाँचें" },
    res_next: {
      en: "Come back next week for the next check-in.",
      mr: "पुढच्या तपासणीसाठी पुढच्या आठवड्यात परत या.",
      hi: "अगली जाँच के लिए अगले हफ़्ते वापस आएँ।"
    },
    res_saved: { en: "Check-in saved.", mr: "तपासणी जतन केली.", hi: "जाँच सहेज ली गई।" },

    act_now: { en: "Water now", mr: "आता पाणी द्या", hi: "अभी पानी दें" },
    act_soon: { en: "Water in 1 to 2 days", mr: "1 ते 2 दिवसांत पाणी द्या", hi: "1 से 2 दिन में पानी दें" },
    act_wait_rain: { en: "Wait for rain", mr: "पावसाची वाट पहा", hi: "बारिश का इंतज़ार करें" },
    act_skip_wet: { en: "Soil is wet", mr: "माती ओली आहे", hi: "मिट्टी गीली है" },
    act_stop: { en: "Stop watering", mr: "पाणी देणे थांबवा", hi: "पानी देना बंद करें" },
    act_ok: { en: "No water needed", mr: "पाणी लागत नाही", hi: "पानी की ज़रूरत नहीं" },
    act_rain_only_dry: { en: "Dry, only rain", mr: "कोरडी, फक्त पाऊस", hi: "सूखा, सिर्फ़ बारिश" },

    hist_checkins: { en: "Weekly check-ins in {year}", mr: "{year} मधील साप्ताहिक तपासण्या", hi: "{year} की साप्ताहिक जाँचें" },
    hist_ci_line: { en: "{date}: {crop}, {action}", mr: "{date}: {crop}, {action}", hi: "{date}: {crop}, {action}" },

    /* ---- advice ---- */
    a_water_now: {
      en: "Water now. The soil is dry.",
      mr: "आता पाणी द्या. माती कोरडी आहे.",
      hi: "अभी पानी दें। मिट्टी सूखी है।"
    },
    a_water_soon: {
      en: "Water in the next 1 to 2 days. It has been a while since the last water.",
      mr: "पुढच्या 1 ते 2 दिवसांत पाणी द्या. शेवटचे पाणी देऊन बराच काळ झाला आहे.",
      hi: "अगले 1 से 2 दिन में पानी दें। आखिरी पानी दिए काफ़ी समय हो गया है।"
    },
    a_water_ok: {
      en: "No watering needed right now. Check the soil again in a few days.",
      mr: "आत्ता पाणी देण्याची गरज नाही. काही दिवसांनी माती पुन्हा तपासा.",
      hi: "अभी पानी देने की ज़रूरत नहीं। कुछ दिन बाद मिट्टी फिर जाँचें।"
    },
    a_water_skip_wet: {
      en: "Do not water. The soil is already wet.",
      mr: "पाणी देऊ नका. माती आधीच ओली आहे.",
      hi: "पानी न दें। मिट्टी पहले से गीली है।"
    },
    a_water_wait_rain: {
      en: "Do not water now. About {mm} mm of rain is expected in the next 2 days.",
      mr: "आत्ता पाणी देऊ नका. पुढच्या 2 दिवसांत सुमारे {mm} मिमी पाऊस अपेक्षित आहे.",
      hi: "अभी पानी न दें। अगले 2 दिनों में लगभग {mm} मिमी बारिश की उम्मीद है।"
    },
    a_water_stop: {
      en: "Stop watering. The crop is getting ready for harvest.",
      mr: "पाणी देणे थांबवा. पीक काढणीसाठी तयार होत आहे.",
      hi: "पानी देना बंद करें। फसल कटाई के लिए तैयार हो रही है।"
    },
    a_rain_only_dry: {
      en: "The soil is dry and you have no irrigation. Remove weeds and cover the soil with straw (mulch) to save moisture, and wait for rain.",
      mr: "माती कोरडी आहे आणि तुमच्याकडे सिंचन नाही. तण काढा आणि ओलावा टिकवण्यासाठी माती गवताने झाका (आच्छादन), आणि पावसाची वाट पहा.",
      hi: "मिट्टी सूखी है और आपके पास सिंचाई नहीं है। खरपतवार निकालें और नमी बचाने के लिए मिट्टी को पुआल से ढकें (मल्चिंग), और बारिश का इंतज़ार करें।"
    },
    a_pump_hours: {
      en: "To water 1 acre of this plant, run your pump about {h} hours. I assume your pump gives {lps} litres per second.",
      mr: "या पिकाचा 1 एकर भिजवण्यासाठी पंप सुमारे {h} तास चालवा. तुमचा पंप {lps} लिटर प्रति सेकंद पाणी देतो असे मी गृहीत धरले आहे.",
      hi: "इस फसल के 1 एकड़ को सींचने के लिए पंप लगभग {h} घंटे चलाएँ। मैंने माना है कि आपका पंप {lps} लीटर प्रति सेकंड पानी देता है।"
    },
    a_weeds_many: {
      en: "Remove the weeds by hand or with a hoe. Weeds take water and food from your plants.",
      mr: "तण हाताने किंवा कुदळीने काढा. तण झाडांचे पाणी आणि अन्न घेते.",
      hi: "खरपतवार हाथ से या कुदाल से निकालें। खरपतवार पौधों का पानी और खाद्य ले लेता है।"
    },
    a_pest_yes: {
      en: "Look at the underside of leaves and take a clear photo of the insects or the damage. Show a leaf at your Krishi Kendra.",
      mr: "पानांच्या खालची बाजू पहा आणि किडे किंवा नुकसानीचा स्पष्ट फोटो काढा. कृषी केंद्रात एक पान दाखवा.",
      hi: "पत्तों की निचली सतह देखें और कीड़ों या नुकसान की साफ़ फ़ोटो लें। कृषि केंद्र में एक पत्ता दिखाएँ।"
    },
    a_dont_spray_blind: {
      en: "Do not spray any chemical until you know the problem. If you spray, follow the label exactly.",
      mr: "समस्या कळेपर्यंत कोणतेही रसायन फवारू नका. फवारणी केली तर लेबलवरील सूचना तंतोतंत पाळा.",
      hi: "समस्या पता चलने तक कोई रसायन न छिड़कें। छिड़कें तो लेबल की हिदायतें ठीक से मानें।"
    },
    a_leaf_yellow: {
      en: "Yellow leaves can mean too much or too little water, or missing nutrients. Check the soil moisture and the drainage, and ask at your Krishi Kendra.",
      mr: "पिवळी पाने म्हणजे पाणी जास्त किंवा कमी, किंवा अन्नद्रव्यांची कमतरता असू शकते. मातीचा ओलावा आणि निचरा तपासा आणि कृषी केंद्रात विचारा.",
      hi: "पीले पत्ते ज़्यादा या कम पानी, या पोषक तत्वों की कमी का संकेत हो सकते हैं। मिट्टी की नमी और पानी की निकासी जाँचें और कृषि केंद्र में पूछें।"
    },
    a_leaf_yellow_dont: {
      en: "Do not add more water or fertiliser until you know the reason.",
      mr: "कारण कळेपर्यंत जास्त पाणी किंवा खत देऊ नका.",
      hi: "कारण पता चलने तक और पानी या खाद न दें।"
    },
    a_leaf_droop: {
      en: "The soil is not dry but the leaves are drooping. Check the roots and the base of the stem for rot or insects, and ask at your Krishi Kendra.",
      mr: "माती कोरडी नाही पण पाने लोंबकळत आहेत. मुळे आणि खोडाचा तळ कुजणे किंवा किडीसाठी तपासा आणि कृषी केंद्रात विचारा.",
      hi: "मिट्टी सूखी नहीं है पर पत्ते मुरझा रहे हैं। जड़ों और तने के आधार में सड़न या कीड़े देखें और कृषि केंद्र में पूछें।"
    },
    a_leaf_spots: {
      en: "Take a close photo of the spots or holes and show a leaf at your Krishi Kendra.",
      mr: "डाग किंवा छिद्रांचा जवळून फोटो काढा आणि कृषी केंद्रात एक पान दाखवा.",
      hi: "धब्बों या छेदों की पास से फ़ोटो लें और कृषि केंद्र में एक पत्ता दिखाएँ।"
    },
    a_heavy_rain_nospray: {
      en: "Heavy rain is coming. Do not spray or put fertiliser now, the rain will wash it away.",
      mr: "जोरदार पाऊस येत आहे. आत्ता फवारणी किंवा खत देऊ नका, पावसाने ते वाहून जाईल.",
      hi: "भारी बारिश आने वाली है। अभी छिड़काव या खाद न दें, बारिश उसे बहा ले जाएगी।"
    },
    a_heavy_rain_drain: {
      en: "Heavy rain is coming. Clear the drains so water does not stand in the field.",
      mr: "जोरदार पाऊस येत आहे. शेतात पाणी साचू नये म्हणून चर मोकळे करा.",
      hi: "भारी बारिश आने वाली है। नालियाँ साफ़ करें ताकि खेत में पानी न रुके।"
    },
    a_heat: {
      en: "Very hot days are coming. Water in the early morning or evening, not at noon.",
      mr: "खूप उष्ण दिवस येत आहेत. पाणी पहाटे किंवा संध्याकाळी द्या, दुपारी नको.",
      hi: "बहुत गर्म दिन आने वाले हैं। पानी सुबह जल्दी या शाम को दें, दोपहर में नहीं।"
    },

    /* ---- stage names ---- */
    st_establish: { en: "Settling in", mr: "रुजणे आणि सुरुवातीची वाढ", hi: "जमना और शुरुआती बढ़त" },
    st_veg: { en: "Growing leaves and stems", mr: "पाने आणि खोडाची वाढ", hi: "पत्तों और तने की बढ़त" },
    st_flower: { en: "Flowering and setting pods or bolls", mr: "फुले आणि शेंगा किंवा बोंडे लागणे", hi: "फूल आना और फलियाँ या डोडे बनना" },
    st_fill: { en: "Filling pods or bolls", mr: "शेंगा किंवा बोंडे भरणे", hi: "फलियाँ या डोडे भरना" },
    st_bulb: { en: "Bulb forming", mr: "कांद्याची गाठ तयार होणे", hi: "प्याज़ की गाँठ बनना" },
    st_mature: { en: "Getting ready for harvest", mr: "काढणीसाठी तयार होणे", hi: "कटाई के लिए तैयार होना" },
    sug_search_label: { en: "Search plants", mr: "पिके शोधा", hi: "पौधे खोजें" },
    sug_search_ph: { en: "Search any plant, crop, vegetable or fruit", mr: "कोणतेही पीक, भाजी किंवा फळ शोधा", hi: "कोई भी फसल, सब्ज़ी या फल खोजें" },
    sug_found: { en: "{n} plants found", mr: "{n} झाडे सापडली", hi: "{n} पौधे मिले" },
    sug_none: { en: "No plant has these letters in its name. Try fewer letters.", mr: "या अक्षरांचे नाव असलेले एकही झाड नाही. कमी अक्षरे लिहून पहा.", hi: "इन अक्षरों वाला कोई पौधा नहीं मिला। कम अक्षर लिखकर देखें।" },
    sug_clear: { en: "Clear search", mr: "शोध पुसा", hi: "खोज मिटाएँ" },
    sug_show_all: { en: "Show {n} more", mr: "आणखी {n} दाखवा", hi: "{n} और दिखाएँ" },
    st_grand: { en: "Fast growth", mr: "वेगाने वाढ", hi: "तेज़ बढ़त" },
    st_fruiting: { en: "Flowering and fruit setting", mr: "फुले आणि फळे लागणे", hi: "फूल आना और फल लगना" },
    st_grain: { en: "Flowering and grain setting", mr: "फुले आणि दाणे धरणे", hi: "फूल आना और दाने बनना" },
    st_grainfill: { en: "Filling grains", mr: "दाणे भरणे", hi: "दाने भरना" },
    t_harvest_generic: {
      en: "Harvest when the crop looks ripe and dry. Ask your Krishi Kendra for the right time for your variety.",
      mr: "पीक पक्व आणि कोरडे दिसले की काढणी करा. तुमच्या वाणासाठी योग्य वेळ कृषी केंद्रात विचारा.",
      hi: "फसल पकी और सूखी दिखे तब कटाई करें। अपनी किस्म का सही समय कृषि केंद्र से पूछें।"
    },
    st_hot: { en: "Hot dry months", mr: "उष्ण कोरडे महिने", hi: "गर्म सूखे महीने" },
    st_monsoon: { en: "Rainy months", mr: "पावसाळ्याचे महिने", hi: "बारिश के महीने" },
    st_cool: { en: "Cool months", mr: "थंडीचे महिने", hi: "ठंड के महीने" },

    /* ---- stage tips ---- */
    t_weed_early: {
      en: "Weeds take water and food in the first 45 days. Keep the field clean by hand weeding or a hoe.",
      mr: "पहिल्या 45 दिवसांत तण पाणी आणि अन्न घेते. निंदणी किंवा कुदळीने शेत स्वच्छ ठेवा.",
      hi: "पहले 45 दिनों में खरपतवार पानी और खाद्य ले लेता है। निराई या कुदाल से खेत साफ़ रखें।"
    },
    t_no_standing_water: {
      en: "Do not let water stand in the field. Make drains.",
      mr: "शेतात पाणी साचू देऊ नका. चर काढा.",
      hi: "खेत में पानी न रुकने दें। नालियाँ बनाएँ।"
    },
    t_scout: {
      en: "Once a week, look at the underside of leaves for insects or spots.",
      mr: "आठवड्यातून एकदा पानांची खालची बाजू पाहून किडे किंवा डाग तपासा.",
      hi: "हफ़्ते में एक बार पत्तों की निचली सतह पर कीड़े या धब्बे देखें।"
    },
    t_critical_water: {
      en: "This is the most important time for water. Do not let the plants go dry.",
      mr: "हीच पाण्याची सर्वात महत्त्वाची वेळ आहे. झाडे कोरडी पडू देऊ नका.",
      hi: "यह पानी के लिए सबसे ज़रूरी समय है। पौधों को सूखने न दें।"
    },
    t_soy_protective: {
      en: "If it does not rain for 10 days or more now, give one protective watering.",
      mr: "आता 10 दिवस किंवा जास्त पाऊस न पडल्यास एक संरक्षक पाणी द्या.",
      hi: "अब अगर 10 दिन या ज़्यादा बारिश न हो तो एक बचाव सिंचाई दें।"
    },
    t_soy_harvest: {
      en: "Harvest when the pods turn yellow-brown and most leaves have fallen.",
      mr: "शेंगा पिवळसर-तपकिरी झाल्या आणि बहुतेक पाने गळाली की काढणी करा.",
      hi: "जब फलियाँ पीली-भूरी हो जाएँ और ज़्यादातर पत्ते झड़ जाएँ तब कटाई करें।"
    },
    t_cotton_pick: {
      en: "Pick only fully opened, dry bolls. Do not pick wet cotton.",
      mr: "फक्त पूर्ण उमललेली, कोरडी बोंडे वेचा. ओला कापूस वेचू नका.",
      hi: "सिर्फ़ पूरी खिली, सूखी डोडियाँ चुनें। गीली कपास न चुनें।"
    },
    t_onion_light: {
      en: "Give light, regular water so the seedlings take root.",
      mr: "रोपे रुजण्यासाठी हलके, नियमित पाणी द्या.",
      hi: "रोपों के जमने के लिए हल्का, नियमित पानी दें।"
    },
    t_onion_harvest: {
      en: "Harvest when about half of the leaves have fallen over. Dry the bulbs in shade before storing.",
      mr: "सुमारे अर्धी पाने कोलमडली की काढणी करा. साठवण्यापूर्वी कांदे सावलीत वाळवा.",
      hi: "जब लगभग आधे पत्ते गिर जाएँ तब कटाई करें। रखने से पहले प्याज़ को छाँव में सुखाएँ।"
    },
    t_even_water: {
      en: "Water evenly. Dry spells followed by heavy watering can crack the fruit.",
      mr: "समान पाणी द्या. कोरडा काळ आणि नंतर भरपूर पाणी यामुळे फळे तडकू शकतात.",
      hi: "बराबर पानी दें। सूखे के बाद भारी सिंचाई से फल फट सकते हैं।"
    },
    t_mulch: {
      en: "Cover the soil around the trees with straw or dry leaves (mulch) to keep the moisture.",
      mr: "ओलावा टिकवण्यासाठी झाडांभोवतीची माती गवत किंवा वाळलेल्या पानांनी झाका (आच्छादन).",
      hi: "नमी बचाने के लिए पेड़ों के आसपास की मिट्टी को पुआल या सूखे पत्तों से ढकें (मल्चिंग)।"
    },
    t_drain_monsoon: {
      en: "In the rainy months, make sure water drains away from the trees.",
      mr: "पावसाळ्यात झाडांपासून पाणी वाहून जाईल याची काळजी घ्या.",
      hi: "बारिश के महीनों में ध्यान रखें कि पेड़ों के पास से पानी निकल जाए।"
    },
    t_clean_orchard: {
      en: "Remove fallen, rotten fruit and dry twigs from the orchard.",
      mr: "बागेतील गळालेली, सडलेली फळे आणि वाळलेल्या फांद्या काढा.",
      hi: "बाग से गिरे, सड़े फल और सूखी टहनियाँ हटाएँ।"
    }
  };

  Object.keys(NEW).forEach(function (k) {
    if (STR[k]) throw new Error("duplicate text key: " + k);
    STR[k] = NEW[k];
  });
})();
