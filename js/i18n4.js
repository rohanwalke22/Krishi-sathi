/* Krishi Sathi - texts for Day 4 (voice answers and photo check). Adds to the list in i18n.js.
   NOTE for review: Marathi and Hindi are written by Claude. Please have a farmer or a native speaker
   read them and fix any word that sounds unnatural. Fix it here, in one place.
   SAFETY: no chemical names and no doses anywhere in this file, on purpose. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var STR = KS.i18n.STR;

  var NEW = {
    /* ---- voice ---- */
    v_speak: { en: "Speak your answer", mr: "तुमचे उत्तर बोला", hi: "अपना जवाब बोलें" },
    v_listening: { en: "Listening... speak now.", mr: "ऐकत आहे... आता बोला.", hi: "सुन रहा हूँ... अब बोलें।" },
    v_again: {
      en: "I did not understand. Please say it again.",
      mr: "मला समजले नाही. कृपया पुन्हा सांगा.",
      hi: "मुझे समझ नहीं आया। कृपया फिर से बोलें।"
    },
    v_tap_hint: {
      en: "You can also tap an answer.",
      mr: "तुम्ही उत्तर दाबूनही निवडू शकता.",
      hi: "आप जवाब दबाकर भी चुन सकते हैं।"
    },
    v_denied: {
      en: "The microphone is blocked. Allow the microphone in your browser settings, or tap an answer.",
      mr: "मायक्रोफोन बंद आहे. ब्राउझर सेटिंग्जमध्ये मायक्रोफोनला परवानगी द्या किंवा उत्तर दाबा.",
      hi: "माइक्रोफ़ोन बंद है। ब्राउज़र सेटिंग में माइक्रोफ़ोन की अनुमति दें, या जवाब दबाएँ।"
    },
    v_error: {
      en: "Voice did not work. Please tap an answer.",
      mr: "आवाज चालली नाही. कृपया उत्तर दाबा.",
      hi: "आवाज़ काम नहीं की। कृपया जवाब दबाएँ।"
    },
    v_heard: { en: "I heard: {a}", mr: "मी ऐकले: {a}", hi: "मैंने सुना: {a}" },

    /* ---- AI photo check (optional: needs the Cloudflare Worker, see AI-SETUP.md) ---- */
    ai_ask: { en: "Ask the AI to look at the photo", mr: "AI ला फोटो पाहायला सांगा", hi: "AI से फोटो देखने को कहें" },
    ph_guided: { en: "Answer the questions myself", mr: "मी स्वतः प्रश्नांची उत्तरे देतो", hi: "मैं खुद सवालों के जवाब देता हूँ" },
    ph_private_ai: {
      en: "This app does not save the photo. It is sent to the AI only if you choose to ask it.",
      mr: "हे अॅप फोटो साठवत नाही. तुम्ही AI ला विचारायचे ठरवले तरच तो पाठवला जातो.",
      hi: "यह ऐप फोटो सेव नहीं करता। आप AI से पूछना चुनें तभी वह भेजी जाती है।"
    },
    ph_honest_ai: {
      en: "The AI can look at the photo, but it can be wrong. Always confirm at the Krishi Kendra.",
      mr: "AI फोटो पाहू शकतो, पण तो चुकू शकतो. नेहमी कृषी केंद्रात खात्री करा.",
      hi: "AI फोटो देख सकता है, पर वह गलत हो सकता है। हमेशा कृषि केंद्र में पक्का करें।"
    },
    ai_consent_title: { en: "Send this photo to the AI?", mr: "हा फोटो AI ला पाठवायचा?", hi: "यह फोटो AI को भेजें?" },
    ai_consent_body: {
      en: "The photo will be sent once to Google's AI so it can look at it. Google may use it to improve its products, and a person at Google may see it. This app does not save the photo. Do not send photos with people in them.",
      mr: "फोटो एकदा Google च्या AI ला पाठवला जाईल, म्हणजे तो फोटो पाहू शकेल. Google तो आपली उत्पादने सुधारण्यासाठी वापरू शकते आणि Google मधील एखादी व्यक्ती तो पाहू शकते. हे अॅप फोटो साठवत नाही. माणसे असलेले फोटो पाठवू नका.",
      hi: "फोटो एक बार Google के AI को भेजा जाएगा ताकि वह उसे देख सके। Google इसे अपने उत्पाद बेहतर बनाने में इस्तेमाल कर सकता है, और Google का कोई व्यक्ति इसे देख सकता है। यह ऐप फोटो सेव नहीं करता। लोगों वाली फोटो न भेजें।"
    },
    ai_allow: { en: "Yes, send it", mr: "हो, पाठवा", hi: "हाँ, भेजें" },
    ai_deny: { en: "No, I will answer the questions", mr: "नाही, मी प्रश्नांची उत्तरे देतो", hi: "नहीं, मैं सवालों के जवाब दूँगा" },
    ai_wait: {
      en: "The AI is looking at your photo... this can take up to 30 seconds.",
      mr: "AI तुमचा फोटो पाहत आहे... यास 30 सेकंद लागू शकतात.",
      hi: "AI आपकी फोटो देख रहा है... इसमें 30 सेकंड तक लग सकते हैं।"
    },
    ai_title: { en: "What the AI sees", mr: "AI ला काय दिसते", hi: "AI को क्या दिखता है" },
    ai_conf_low: { en: "The AI is not sure.", mr: "AI ला खात्री नाही.", hi: "AI को पक्का नहीं पता।" },
    ai_conf_medium: { en: "The AI thinks this is likely.", mr: "AI ला वाटते की हे शक्य आहे.", hi: "AI को लगता है कि यह हो सकता है।" },
    ai_conf_high: { en: "The AI is fairly sure.", mr: "AI ला बऱ्यापैकी खात्री आहे.", hi: "AI को काफ़ी भरोसा है।" },
    ai_warn: {
      en: "The AI can be wrong. Please confirm at the Krishi Kendra before you do anything big.",
      mr: "AI चुकू शकतो. कोणतीही मोठी कृती करण्यापूर्वी कृषी केंद्रात खात्री करा.",
      hi: "AI गलत हो सकता है। कोई बड़ा कदम उठाने से पहले कृषि केंद्र में पक्का कर लें।"
    },
    ai_trimmed: {
      en: "Some advice from the AI was removed because it named a chemical or an amount. Ask at the Krishi Kendra about that.",
      mr: "AI च्या काही सल्ल्यात रसायनाचे नाव किंवा प्रमाण होते, म्हणून तो काढला. त्याबद्दल कृषी केंद्रात विचारा.",
      hi: "AI की कुछ सलाह में रसायन का नाम या कितना डालना है, यह लिखा था, इसलिए उसे हटा दिया। इसके बारे में कृषि केंद्र में पूछें।"
    },
    ai_notplant: {
      en: "This does not look like a plant photo. Please take a closer photo of the leaf, insect or weed.",
      mr: "हा वनस्पतीचा फोटो दिसत नाही. पान, किडा किंवा तणाचा जवळून फोटो काढा.",
      hi: "यह पौधे की फोटो नहीं लगती। पत्ते, कीड़े या खरपतवार की पास से फोटो लें।"
    },
    ai_unclear: {
      en: "The photo is not clear enough. Please take another one, closer, in daylight.",
      mr: "फोटो पुरेसा स्पष्ट नाही. दिवसाच्या उजेडात, जवळून दुसरा फोटो काढा.",
      hi: "फोटो साफ़ नहीं है। दिन की रोशनी में, पास से दूसरी फोटो लें।"
    },
    ai_err_net: {
      en: "The AI could not be reached. Check your internet, or answer the questions yourself.",
      mr: "AI शी संपर्क होऊ शकला नाही. इंटरनेट तपासा किंवा स्वतः प्रश्नांची उत्तरे द्या.",
      hi: "AI से संपर्क नहीं हो सका। इंटरनेट जाँचें, या खुद सवालों के जवाब दें।"
    },
    ai_err_limit: {
      en: "The free AI limit for today is used up. Please answer the questions yourself, or try tomorrow.",
      mr: "आजची मोफत AI मर्यादा संपली आहे. कृपया स्वतः प्रश्नांची उत्तरे द्या किंवा उद्या प्रयत्न करा.",
      hi: "आज की मुफ़्त AI सीमा खत्म हो गई है। कृपया खुद सवालों के जवाब दें, या कल कोशिश करें।"
    },
    ai_code: {
      en: "Reason code: {c}",
      mr: "कारण कोड: {c}",
      hi: "कारण कोड: {c}"
    },
    ai_err_busy: {
      en: "The AI could not look at the photo now. Please answer the questions yourself.",
      mr: "AI ला आत्ता फोटो पाहता आला नाही. कृपया स्वतः प्रश्नांची उत्तरे द्या.",
      hi: "AI अभी फोटो नहीं देख सका। कृपया खुद सवालों के जवाब दें।"
    },
    ai_err_big: {
      en: "The photo is too big to send. Please take another photo.",
      mr: "फोटो पाठवण्यासाठी खूप मोठा आहे. कृपया दुसरा फोटो काढा.",
      hi: "फोटो भेजने के लिए बहुत बड़ी है। कृपया दूसरी फोटो लें।"
    },
    hist_ph_ai: {
      en: "{date}: {crop}, AI: {problem}. {urg}",
      mr: "{date}: {crop}, AI: {problem}. {urg}",
      hi: "{date}: {crop}, AI: {problem}। {urg}"
    },

    /* ---- admin (the farmers registered on this phone) ---- */
    adm_link: { en: "Admin (this phone)", mr: "अॅडमिन (हा फोन)", hi: "एडमिन (यह फ़ोन)" },
    adm_title: { en: "Admin", mr: "अॅडमिन", hi: "एडमिन" },
    adm_set_q: { en: "Choose a 4-digit admin PIN", mr: "4 अंकी अॅडमिन पिन निवडा", hi: "4 अंकों का एडमिन पिन चुनें" },
    adm_enter: { en: "Enter the admin PIN", mr: "अॅडमिन पिन टाका", hi: "एडमिन पिन डालें" },
    adm_pin: { en: "Admin PIN", mr: "अॅडमिन पिन", hi: "एडमिन पिन" },
    adm_pin2: { en: "Type the PIN again", mr: "पिन पुन्हा टाका", hi: "पिन फिर से डालें" },
    adm_btn_set: { en: "Save PIN", mr: "पिन जतन करा", hi: "पिन सेव करें" },
    adm_btn_open: { en: "Open", mr: "उघडा", hi: "खोलें" },
    adm_err_pin: { en: "The admin PIN must be 4 digits.", mr: "अॅडमिन पिन 4 अंकी असावा.", hi: "एडमिन पिन 4 अंकों का होना चाहिए।" },
    adm_err_match: { en: "The two PINs are not the same.", mr: "दोन्ही पिन सारखे नाहीत.", hi: "दोनों पिन एक जैसे नहीं हैं।" },
    adm_err_wrong: { en: "Wrong admin PIN.", mr: "अॅडमिन पिन चुकीचा आहे.", hi: "एडमिन पिन गलत है।" },
    adm_err_dl: { en: "The file could not be made.", mr: "फाईल तयार करता आली नाही.", hi: "फ़ाइल नहीं बन सकी।" },
    adm_saved: { en: "Admin PIN saved.", mr: "अॅडमिन पिन जतन केला.", hi: "एडमिन पिन सेव हो गया।" },
    adm_note: {
      en: "This list shows only the farmers who registered on this phone. Farmers on other phones are not here. The PIN only keeps casual users out.",
      mr: "ही यादी फक्त या फोनवर नोंदणी केलेल्या शेतकऱ्यांची आहे. इतर फोनवरील शेतकरी यात नाहीत. पिन फक्त सहज उघडण्यापासून रोखतो.",
      hi: "यह सूची सिर्फ़ इस फ़ोन पर रजिस्टर हुए किसानों की है। दूसरे फ़ोन के किसान इसमें नहीं हैं। पिन सिर्फ़ आम लोगों को रोकता है।"
    },
    adm_count: { en: "Farmers on this phone: {n}", mr: "या फोनवरील शेतकरी: {n}", hi: "इस फ़ोन के किसान: {n}" },
    adm_none: {
      en: "No farmers have registered on this phone yet.",
      mr: "या फोनवर अजून कोणत्याही शेतकऱ्याने नोंदणी केलेली नाही.",
      hi: "इस फ़ोन पर अभी किसी किसान ने रजिस्टर नहीं किया है।"
    },
    adm_no_plants: { en: "none yet", mr: "अजून नाही", hi: "अभी नहीं" },
    adm_row: {
      en: "{village}, {acres} acres. Plants: {plants}. Check-ins: {ci}. Photo checks: {ph}. Rain entries: {rain}.",
      mr: "{village}, {acres} एकर. पिके: {plants}. साप्ताहिक तपासण्या: {ci}. फोटो तपासण्या: {ph}. पावसाच्या नोंदी: {rain}.",
      hi: "{village}, {acres} एकड़। पौधे: {plants}। साप्ताहिक जाँच: {ci}। फोटो जाँच: {ph}। बारिश की प्रविष्टियाँ: {rain}।"
    },
    adm_csv: { en: "Download list (CSV)", mr: "यादी डाउनलोड करा (CSV)", hi: "सूची डाउनलोड करें (CSV)" },
    adm_lock: { en: "Lock", mr: "बंद करा", hi: "बंद करें" },

    /* ---- photo check: screens ---- */
    dash_photo: { en: "Photo check", mr: "फोटो तपासणी", hi: "फोटो जाँच" },
    ph_title: { en: "Photo check", mr: "फोटो तपासणी", hi: "फोटो जाँच" },
    ph_any_plant: { en: "Plant", mr: "झाड", hi: "पौधा" },
    ph_pick_q: {
      en: "Which plant is the photo of?",
      mr: "फोटो कोणत्या रोपाचा आहे?",
      hi: "फोटो किस पौधे की है?"
    },
    ph_photo_q: { en: "Take a photo of the problem", mr: "समस्येचा फोटो काढा", hi: "समस्या की फोटो लें" },
    ph_photo_tips: {
      en: "Go close, in daylight. Show one leaf, insect or weed clearly.",
      mr: "जवळून, दिवसाच्या उजेडात फोटो काढा. एक पान, किडा किंवा तण स्पष्ट दाखवा.",
      hi: "पास से, दिन की रोशनी में फोटो लें। एक पत्ता, कीड़ा या खरपतवार साफ़ दिखाएँ।"
    },
    ph_take: { en: "Take or choose a photo", mr: "फोटो काढा किंवा निवडा", hi: "फोटो लें या चुनें" },
    ph_retake: { en: "Take a different photo", mr: "दुसरा फोटो काढा", hi: "दूसरी फोटो लें" },
    ph_alt: { en: "Your photo", mr: "तुमचा फोटो", hi: "आपकी फोटो" },
    ph_private: {
      en: "The photo stays on your phone. It is not saved or sent anywhere.",
      mr: "फोटो तुमच्या फोनमध्येच राहतो. तो कुठेही साठवला किंवा पाठवला जात नाही.",
      hi: "फोटो आपके फ़ोन में ही रहती है। वह कहीं सेव या भेजी नहीं जाती।"
    },
    ph_honest: {
      en: "I cannot read the photo myself. Tell me what you see, and show the photo at the Krishi Kendra.",
      mr: "मला फोटो स्वतः वाचता येत नाही. तुम्हाला काय दिसते ते सांगा आणि फोटो कृषी केंद्रात दाखवा.",
      hi: "मैं फोटो खुद नहीं पढ़ सकता। आप जो देखते हैं वह बताएँ, और फोटो कृषि केंद्र में दिखाएँ।"
    },
    ph_next: { en: "Next", mr: "पुढे", hi: "आगे" },
    ph_skip_photo: { en: "Continue without a photo", mr: "फोटोशिवाय पुढे जा", hi: "बिना फोटो के आगे बढ़ें" },
    ph_err_notimage: {
      en: "That file is not a photo. Please choose a photo.",
      mr: "ती फाईल फोटो नाही. कृपया फोटो निवडा.",
      hi: "वह फ़ाइल फोटो नहीं है। कृपया फोटो चुनें।"
    },
    ph_err_big: {
      en: "That photo is too big. Please choose a smaller one.",
      mr: "तो फोटो खूप मोठा आहे. कृपया लहान फोटो निवडा.",
      hi: "वह फोटो बहुत बड़ी है। कृपया छोटी फोटो चुनें।"
    },

    /* ---- photo check: questions ---- */
    ph_q_what: { en: "What does the photo show?", mr: "फोटोमध्ये काय दिसते?", hi: "फोटो में क्या दिखता है?" },
    ph_w_leaf: { en: "A leaf", mr: "पान", hi: "पत्ता" },
    ph_w_bug: { en: "Insects or eaten parts", mr: "किडे किंवा खाल्लेला भाग", hi: "कीड़े या खाया हुआ हिस्सा" },
    ph_w_weed: { en: "A weed", mr: "तण", hi: "खरपतवार" },
    ph_w_fruit: { en: "Fruit, flower or pod", mr: "फळ, फूल किंवा शेंग", hi: "फल, फूल या फली" },

    ph_q_leaf: { en: "What is wrong with the leaf?", mr: "पानात काय बिघाड आहे?", hi: "पत्ते में क्या खराबी है?" },
    ph_l_spots: { en: "Spots or patches", mr: "डाग किंवा चट्टे", hi: "धब्बे या चकत्ते" },
    ph_l_yellow: { en: "Turning yellow", mr: "पिवळे पडत आहे", hi: "पीला पड़ रहा है" },
    ph_l_curl: { en: "Curling or twisted", mr: "गुंडाळलेले किंवा वाकडे", hi: "मुड़ा या टेढ़ा" },
    ph_l_powder: { en: "White powder on it", mr: "त्यावर पांढरी पावडर", hi: "उस पर सफ़ेद पाउडर" },
    ph_l_holes: { en: "Holes or eaten edges", mr: "छिद्रे किंवा खाल्लेल्या कडा", hi: "छेद या खाए हुए किनारे" },
    ph_l_dry: { en: "Dry or burnt edges", mr: "कडा सुकलेल्या किंवा जळलेल्या", hi: "किनारे सूखे या जले हुए" },

    ph_q_bug: { en: "What do you see?", mr: "तुम्हाला काय दिसते?", hi: "आपको क्या दिखता है?" },
    ph_b_seen: {
      en: "I can see insects or caterpillars",
      mr: "मला किडे किंवा अळ्या दिसतात",
      hi: "मुझे कीड़े या इल्लियाँ दिखती हैं"
    },
    ph_b_eaten: {
      en: "Eaten leaves, but I see no insect",
      mr: "पाने खाल्लेली आहेत, पण किडा दिसत नाही",
      hi: "पत्ते खाए हुए हैं, पर कीड़ा नहीं दिखता"
    },
    ph_b_sticky: {
      en: "Sticky or black coating on leaves",
      mr: "पानांवर चिकट किंवा काळा थर",
      hi: "पत्तों पर चिपचिपी या काली परत"
    },

    ph_q_weed: { en: "What does the weed look like?", mr: "तण कसे दिसते?", hi: "खरपतवार कैसा दिखता है?" },
    ph_wd_broad: { en: "Broad leaves", mr: "रुंद पाने", hi: "चौड़े पत्ते" },
    ph_wd_grass: { en: "Thin, grass-like", mr: "बारीक, गवतासारखे", hi: "पतला, घास जैसा" },
    ph_wd_climb: { en: "A creeper that climbs", mr: "वर चढणारी वेल", hi: "ऊपर चढ़ने वाली बेल" },
    ph_wd_unknown: { en: "I do not know", mr: "मला माहीत नाही", hi: "मुझे नहीं पता" },

    ph_q_fruit: { en: "What is wrong?", mr: "काय बिघाड आहे?", hi: "क्या खराबी है?" },
    ph_f_crack: { en: "Cracking", mr: "तडे जाणे", hi: "फटना" },
    ph_f_spots: { en: "Spots on the skin", mr: "सालीवर डाग", hi: "छिलके पर धब्बे" },
    ph_f_rot: { en: "Rotting", mr: "सडणे", hi: "सड़ना" },
    ph_f_drop: { en: "Flowers or fruits are falling", mr: "फुले किंवा फळे गळत आहेत", hi: "फूल या फल गिर रहे हैं" },

    ph_q_spread: { en: "How many plants have this?", mr: "किती झाडांना हे आहे?", hi: "कितने पौधों में यह है?" },
    ph_s_few: { en: "A few plants", mr: "थोड्या झाडांना", hi: "कुछ पौधों में" },
    ph_s_half: { en: "Many, about half", mr: "बरीच, सुमारे निम्मी", hi: "काफ़ी, लगभग आधे" },
    ph_s_most: { en: "Most of the field", mr: "बहुतेक शेत", hi: "ज़्यादातर खेत" },
    ph_q_spread_weed: {
      en: "How much of the field has this weed?",
      mr: "शेतात हे तण किती आहे?",
      hi: "खेत में यह खरपतवार कितना है?"
    },
    ph_sw_few: { en: "Only a few places", mr: "फक्त काही ठिकाणी", hi: "सिर्फ़ कुछ जगह" },
    ph_sw_half: { en: "About half the field", mr: "सुमारे निम्मे शेत", hi: "लगभग आधा खेत" },
    ph_sw_most: { en: "Most of the field", mr: "बहुतेक शेत", hi: "ज़्यादातर खेत" },

    /* ---- photo check: result ---- */
    ph_res_title: { en: "Photo check: {crop}", mr: "फोटो तपासणी: {crop}", hi: "फोटो जाँच: {crop}" },
    ph_urg_watch: {
      en: "Not urgent. Look again in 3 days.",
      mr: "तातडीचे नाही. 3 दिवसांनी पुन्हा पाहा.",
      hi: "जल्दी नहीं है। 3 दिन बाद फिर देखें।"
    },
    ph_urg_soon: {
      en: "Act within 2 to 3 days.",
      mr: "2 ते 3 दिवसांत कार्यवाही करा.",
      hi: "2 से 3 दिन में कदम उठाएँ।"
    },
    ph_urg_urgent: {
      en: "Act in the next 1 to 2 days.",
      mr: "पुढील 1 ते 2 दिवसांत कार्यवाही करा.",
      hi: "अगले 1 से 2 दिन में कदम उठाएँ।"
    },
    ph_saved: { en: "Photo check saved.", mr: "फोटो तपासणी जतन केली.", hi: "फोटो जाँच सेव हो गई।" },
    ph_again: { en: "Check something else", mr: "दुसरे काहीतरी तपासा", hi: "कुछ और जाँचें" },
    hist_photo: { en: "Photo checks in {year}", mr: "{year} मधील फोटो तपासण्या", hi: "{year} की फोटो जाँचें" },
    hist_ph_line: {
      en: "{date}: {crop}, {what}. {urg}",
      mr: "{date}: {crop}, {what}. {urg}",
      hi: "{date}: {crop}, {what}। {urg}"
    },

    /* ---- photo check: advice (general causes only, no chemicals, no doses) ---- */
    pd_leaf_spots: {
      en: "Spots can come from a fungus or bacteria. Pick off the worst leaves and take them out of the field.",
      mr: "डाग बुरशी किंवा जिवाणूमुळे येऊ शकतात. जास्त डाग असलेली पाने तोडून शेताबाहेर टाका.",
      hi: "धब्बे फफूँद या बैक्टीरिया से हो सकते हैं। ज़्यादा धब्बों वाले पत्ते तोड़कर खेत से बाहर फेंक दें।"
    },
    pd_dry_leaves: {
      en: "Water at the base of the plant, in the morning. Try not to wet the leaves.",
      mr: "सकाळी झाडाच्या बुंध्याशी पाणी द्या. पाने ओली करू नका.",
      hi: "सुबह पौधे की जड़ के पास पानी दें। पत्ते गीले न करें।"
    },
    pd_leaf_curl: {
      en: "Curled or twisted leaves can come from tiny sucking insects, mites, a virus, or very hot dry weather. Look under the leaf for tiny insects.",
      mr: "गुंडाळलेली किंवा वाकडी पाने लहान रस शोषक किडे, कोळी, विषाणू किंवा खूप गरम कोरड्या हवामानामुळे येऊ शकतात. पानाच्या खाली लहान किडे आहेत का पाहा.",
      hi: "मुड़े या टेढ़े पत्ते छोटे रस चूसने वाले कीड़ों, माइट, वायरस या बहुत गर्म सूखे मौसम से हो सकते हैं। पत्ते के नीचे छोटे कीड़े देखें।"
    },
    pd_wash_hands: {
      en: "After touching a sick plant, wash your hands before you touch healthy plants.",
      mr: "आजारी झाडाला हात लावल्यानंतर निरोगी झाडांना हात लावण्यापूर्वी हात धुवा.",
      hi: "बीमार पौधे को छूने के बाद, स्वस्थ पौधों को छूने से पहले हाथ धो लें।"
    },
    pd_leaf_powder: {
      en: "White powder is usually a fungus. It spreads in cool, humid weather. Pick off the worst leaves and keep air moving between plants.",
      mr: "पांढरी पावडर सहसा बुरशी असते. ती थंड, दमट हवामानात पसरते. जास्त बाधित पाने तोडा आणि झाडांमध्ये हवा खेळती ठेवा.",
      hi: "सफ़ेद पाउडर आमतौर पर फफूँद होती है। यह ठंडे, नम मौसम में फैलती है। ज़्यादा प्रभावित पत्ते तोड़ें और पौधों के बीच हवा आने दें।"
    },
    pd_leaf_holes: {
      en: "Holes usually mean caterpillars or beetles. Look under the leaves and in the early morning. If there are only a few, pick them off by hand.",
      mr: "छिद्रे सहसा अळ्या किंवा भुंगेऱ्यांमुळे पडतात. पानांखाली आणि पहाटे पाहा. कमी असतील तर हाताने काढून टाका.",
      hi: "छेद आमतौर पर इल्लियों या भृंगों से होते हैं। पत्तों के नीचे और सुबह-सुबह देखें। कम हों तो हाथ से चुन लें।"
    },
    pd_leaf_dry: {
      en: "Dry or burnt edges can come from too little water, too much fertiliser, salty water, or hot wind. Check the soil moisture and think about your last fertiliser.",
      mr: "कडा सुकणे किंवा जळणे कमी पाणी, जास्त खत, खारे पाणी किंवा गरम वाऱ्यामुळे होऊ शकते. मातीतील ओलावा तपासा आणि शेवटचे खत कधी दिले ते आठवा.",
      hi: "किनारे सूखना या जलना कम पानी, ज़्यादा खाद, खारे पानी या गर्म हवा से हो सकता है। मिट्टी की नमी देखें और याद करें कि आख़िरी खाद कब दी थी।"
    },
    pd_bug_seen: {
      en: "Take a clear close photo of the insect and note which part of the plant it is on. If there are only a few, pick them off by hand or shake them into a bucket.",
      mr: "किड्याचा जवळून स्पष्ट फोटो काढा आणि तो झाडाच्या कोणत्या भागावर आहे ते लक्षात ठेवा. कमी असतील तर हाताने काढा किंवा बादलीत झटका.",
      hi: "कीड़े की पास से साफ़ फोटो लें और ध्यान दें कि वह पौधे के किस हिस्से पर है। कम हों तो हाथ से चुनें या बाल्टी में झाड़ दें।"
    },
    pd_bug_eaten: {
      en: "Some insects feed at night. Check the plants early in the morning or with a torch after dark, and look in the soil near the stem.",
      mr: "काही किडे रात्री खातात. पहाटे किंवा अंधारात टॉर्चने झाडे तपासा आणि बुंध्याजवळची माती पाहा.",
      hi: "कुछ कीड़े रात में खाते हैं। सुबह-सुबह या अँधेरे में टॉर्च से पौधे देखें और तने के पास की मिट्टी भी देखें।"
    },
    pd_bug_sticky: {
      en: "A sticky or black coating means small sap-sucking insects. Ants walking on the plant are a sign. Look under the leaves for tiny insects.",
      mr: "चिकट किंवा काळा थर म्हणजे लहान रस शोषक किडे. झाडावर मुंग्या फिरत असतील तर तेही लक्षण आहे. पानांखाली लहान किडे पाहा.",
      hi: "चिपचिपी या काली परत का मतलब है छोटे रस चूसने वाले कीड़े। पौधे पर चींटियाँ घूमना भी एक संकेत है। पत्तों के नीचे छोटे कीड़े देखें।"
    },
    pd_weed_hand: {
      en: "Pull weeds or hoe them while they are small, before they flower and make seed.",
      mr: "तण लहान असतानाच, फुले येऊन बिया होण्याआधी, उपटून काढा किंवा कुळवा.",
      hi: "खरपतवार छोटे हों तभी, फूल और बीज बनने से पहले, उखाड़ें या निराई करें।"
    },
    pd_weed_mulch: {
      en: "Cover the bare soil with straw or dry leaves. It keeps weeds down and keeps the soil moist.",
      mr: "उघड्या मातीवर गवत किंवा वाळलेली पाने पसरवा. त्यामुळे तण कमी होते आणि माती ओलसर राहते.",
      hi: "खुली मिट्टी पर भूसा या सूखे पत्ते बिछाएँ। इससे खरपतवार कम होता है और मिट्टी में नमी रहती है।"
    },
    pd_weed_grass: {
      en: "Grass-like weeds have deep roots. Hoe when the soil is moist, and take out the roots.",
      mr: "गवतासारख्या तणांची मुळे खोल असतात. माती ओलसर असताना खुरपा आणि मुळे काढून टाका.",
      hi: "घास जैसे खरपतवार की जड़ें गहरी होती हैं। मिट्टी नम हो तब निराई करें और जड़ें निकाल दें।"
    },
    pd_weed_climb: {
      en: "Pull climbing weeds out by the root before they climb your plants. They block light and pull plants down.",
      mr: "वर चढणाऱ्या वेली झाडावर चढण्याआधी मुळासकट उपटा. त्या प्रकाश अडवतात आणि झाडे खाली ओढतात.",
      hi: "ऊपर चढ़ने वाली बेलों को पौधों पर चढ़ने से पहले जड़ समेत उखाड़ें। वे रोशनी रोकती हैं और पौधों को नीचे खींचती हैं।"
    },
    pd_weed_unknown: {
      en: "Pull one whole weed with its root, and show it at the Krishi Kendra so they can name it.",
      mr: "एक तण मुळासकट उपटून कृषी केंद्रात दाखवा, म्हणजे ते नाव सांगतील.",
      hi: "एक खरपतवार जड़ समेत उखाड़कर कृषि केंद्र में दिखाएँ, ताकि वे नाम बता सकें।"
    },
    pd_weed_seed_dont: {
      en: "Do not wait until the weeds flower. Their seeds make the problem worse next season.",
      mr: "तण फुलेपर्यंत थांबू नका. त्यांच्या बियांमुळे पुढच्या हंगामात त्रास वाढतो.",
      hi: "खरपतवार के फूलने तक इंतज़ार न करें। उनके बीज अगले मौसम में समस्या बढ़ा देते हैं।"
    },
    pd_weedkiller_dont: {
      en: "Do not use a weedkiller before asking at the Krishi Kendra. The wrong one can kill your crop.",
      mr: "कृषी केंद्रात विचारल्याशिवाय तणनाशक वापरू नका. चुकीचे तणनाशक तुमचे पीक मारू शकते.",
      hi: "कृषि केंद्र में पूछे बिना खरपतवारनाशी न डालें। गलत दवा आपकी फसल को मार सकती है।"
    },
    pd_fruit_crack: {
      en: "Fruit often cracks when the soil is dry for a long time and then gets a lot of water or rain. Water a little, regularly, and cover the soil with mulch.",
      mr: "माती बराच काळ कोरडी राहून नंतर खूप पाणी किंवा पाऊस आला की फळे तडकतात. थोडे थोडे नियमित पाणी द्या आणि माती आच्छादनाने झाका.",
      hi: "मिट्टी लंबे समय तक सूखी रहने के बाद अचानक ज़्यादा पानी या बारिश आए तो फल फटते हैं। थोड़ा-थोड़ा नियमित पानी दें और मिट्टी पर मल्च बिछाएँ।"
    },
    pd_fruit_spots: {
      en: "Spots on fruit can come from a fungus or bacteria. Pick off badly spotted fruit and take it away from the plant. Keep the fruit dry.",
      mr: "फळांवरील डाग बुरशी किंवा जिवाणूमुळे असू शकतात. जास्त डाग असलेली फळे काढून झाडापासून दूर न्या. फळे कोरडी ठेवा.",
      hi: "फलों पर धब्बे फफूँद या बैक्टीरिया से हो सकते हैं। ज़्यादा धब्बों वाले फल तोड़कर पौधे से दूर ले जाएँ। फलों को सूखा रखें।"
    },
    pd_fruit_rot: {
      en: "Pick up rotting fruit and bury it or take it far away. Do not leave it under the plant. Make sure water does not stand around the roots.",
      mr: "सडलेली फळे उचलून पुरून टाका किंवा लांब न्या. ती झाडाखाली ठेवू नका. मुळांभोवती पाणी साचणार नाही याची काळजी घ्या.",
      hi: "सड़े फल उठाकर गाड़ दें या दूर ले जाएँ। उन्हें पौधे के नीचे न छोड़ें। जड़ों के पास पानी जमा न होने दें।"
    },
    pd_fruit_drop: {
      en: "Flowers and fruit can fall because of water stress, heat, or too much water. Check the soil moisture, and do not change your watering or fertiliser suddenly.",
      mr: "पाण्याचा ताण, उष्णता किंवा जास्त पाणी यामुळे फुले आणि फळे गळू शकतात. मातीतील ओलावा तपासा आणि पाणी किंवा खत अचानक बदलू नका.",
      hi: "पानी की कमी, गर्मी या ज़्यादा पानी से फूल और फल गिर सकते हैं। मिट्टी की नमी देखें और पानी या खाद अचानक न बदलें।"
    },
    pd_kvk: {
      en: "Take 2 or 3 clear photos, and a sample leaf or insect in a bag, to your Krishi Kendra or the agriculture officer. They can tell you exactly what it is.",
      mr: "2 ते 3 स्पष्ट फोटो आणि पान किंवा किड्याचा नमुना पिशवीत घेऊन कृषी केंद्रात किंवा कृषी अधिकाऱ्याकडे जा. नेमके काय आहे ते ते सांगतील.",
      hi: "2 से 3 साफ़ फोटो और पत्ते या कीड़े का नमूना थैली में लेकर कृषि केंद्र या कृषि अधिकारी के पास जाएँ। वे ठीक-ठीक बता देंगे कि यह क्या है।"
    },
    pd_spread_few: {
      en: "Only a few plants have it. Remove the affected parts or plants, and look again in 3 days.",
      mr: "फक्त थोड्या झाडांना आहे. बाधित भाग किंवा झाडे काढा आणि 3 दिवसांनी पुन्हा पाहा.",
      hi: "सिर्फ़ कुछ पौधों में है। प्रभावित हिस्से या पौधे हटाएँ और 3 दिन बाद फिर देखें।"
    },
    pd_spread_half: {
      en: "About half the field has it. Show the photo at the Krishi Kendra within 2 to 3 days.",
      mr: "सुमारे निम्म्या शेतात आहे. 2 ते 3 दिवसांत फोटो कृषी केंद्रात दाखवा.",
      hi: "लगभग आधे खेत में है। 2 से 3 दिन में फोटो कृषि केंद्र में दिखाएँ।"
    },
    pd_spread_most: {
      en: "Most of the field has it. Go to the Krishi Kendra or call the agriculture officer in the next 1 to 2 days.",
      mr: "बहुतेक शेतात आहे. पुढील 1 ते 2 दिवसांत कृषी केंद्रात जा किंवा कृषी अधिकाऱ्यांना फोन करा.",
      hi: "ज़्यादातर खेत में है। अगले 1 से 2 दिन में कृषि केंद्र जाएँ या कृषि अधिकारी को फ़ोन करें।"
    },
    pd_wspread_few: {
      en: "Only a few places. Pull them now before they spread.",
      mr: "फक्त काही ठिकाणी आहे. पसरण्याआधी आताच उपटा.",
      hi: "सिर्फ़ कुछ जगह है। फैलने से पहले अभी उखाड़ दें।"
    },
    pd_wspread_half: {
      en: "About half the field. Start weeding now. Ask for help if you need it.",
      mr: "सुमारे निम्म्या शेतात आहे. आताच खुरपणी सुरू करा. गरज असेल तर मदत घ्या.",
      hi: "लगभग आधे खेत में है। अभी निराई शुरू करें। ज़रूरत हो तो मदद लें।"
    },
    pd_wspread_most: {
      en: "Most of the field. Weeds take water and food from your crop, so start weeding now. The longer you wait, the more crop you lose.",
      mr: "बहुतेक शेतात आहे. तण पिकाचे पाणी आणि अन्न घेतात, म्हणून आताच खुरपणी सुरू करा. जितका उशीर कराल तितके पीक कमी मिळेल.",
      hi: "ज़्यादातर खेत में है। खरपतवार फसल का पानी और खाद्य लेते हैं, इसलिए अभी निराई शुरू करें। जितनी देर करेंगे, उतनी फसल घटेगी।"
    }
  };

  Object.keys(NEW).forEach(function (k) {
    STR[k] = NEW[k];
  });
})();
