/* Krishi Sathi - Maharashtra districts, so the app can check the weather forecast for the farm.
   lat / lon are the district headquarters (rounded). A farmer can also use the phone's own location.
   Names: Claude wrote the Marathi and Hindi spellings. Please have them checked. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var D = [
    ["ahilyanagar", 19.09, 74.74, "Ahilyanagar", "अहिल्यानगर", "अहिल्यानगर"],
    ["akola", 20.71, 77.0, "Akola", "अकोला", "अकोला"],
    ["amravati", 20.93, 77.75, "Amravati", "अमरावती", "अमरावती"],
    ["sambhajinagar", 19.88, 75.34, "Chhatrapati Sambhajinagar", "छत्रपती संभाजीनगर", "छत्रपति संभाजीनगर"],
    ["beed", 18.99, 75.76, "Beed", "बीड", "बीड"],
    ["bhandara", 21.17, 79.65, "Bhandara", "भंडारा", "भंडारा"],
    ["buldhana", 20.53, 76.18, "Buldhana", "बुलढाणा", "बुलढाणा"],
    ["chandrapur", 19.96, 79.3, "Chandrapur", "चंद्रपूर", "चंद्रपुर"],
    ["dhule", 20.9, 74.78, "Dhule", "धुळे", "धुले"],
    ["gadchiroli", 20.18, 80.0, "Gadchiroli", "गडचिरोली", "गढ़चिरौली"],
    ["gondia", 21.46, 80.19, "Gondia", "गोंदिया", "गोंदिया"],
    ["hingoli", 19.72, 77.15, "Hingoli", "हिंगोली", "हिंगोली"],
    ["jalgaon", 21.01, 75.57, "Jalgaon", "जळगाव", "जलगाँव"],
    ["jalna", 19.84, 75.88, "Jalna", "जालना", "जालना"],
    ["kolhapur", 16.7, 74.24, "Kolhapur", "कोल्हापूर", "कोल्हापुर"],
    ["latur", 18.4, 76.58, "Latur", "लातूर", "लातूर"],
    ["mumbai", 19.08, 72.88, "Mumbai", "मुंबई", "मुंबई"],
    ["nagpur", 21.15, 79.09, "Nagpur", "नागपूर", "नागपुर"],
    ["nanded", 19.16, 77.32, "Nanded", "नांदेड", "नांदेड़"],
    ["nandurbar", 21.37, 74.24, "Nandurbar", "नंदुरबार", "नंदुरबार"],
    ["nashik", 20.0, 73.79, "Nashik", "नाशिक", "नासिक"],
    ["dharashiv", 18.19, 76.04, "Dharashiv", "धाराशिव", "धाराशिव"],
    ["palghar", 19.7, 72.77, "Palghar", "पालघर", "पालघर"],
    ["parbhani", 19.27, 76.77, "Parbhani", "परभणी", "परभणी"],
    ["pune", 18.52, 73.86, "Pune", "पुणे", "पुणे"],
    ["raigad", 18.64, 72.88, "Raigad", "रायगड", "रायगढ़"],
    ["ratnagiri", 16.99, 73.3, "Ratnagiri", "रत्नागिरी", "रत्नागिरी"],
    ["sangli", 16.85, 74.56, "Sangli", "सांगली", "सांगली"],
    ["satara", 17.68, 74.0, "Satara", "सातारा", "सतारा"],
    ["sindhudurg", 16.35, 73.75, "Sindhudurg", "सिंधुदुर्ग", "सिंधुदुर्ग"],
    ["solapur", 17.66, 75.91, "Solapur", "सोलापूर", "सोलापुर"],
    ["thane", 19.22, 72.98, "Thane", "ठाणे", "ठाणे"],
    ["wardha", 20.75, 78.6, "Wardha", "वर्धा", "वर्धा"],
    ["washim", 20.11, 77.13, "Washim", "वाशीम", "वाशिम"],
    ["yavatmal", 20.39, 78.13, "Yavatmal", "यवतमाळ", "यवतमाल"]
  ].map(function (r) {
    return { id: r[0], lat: r[1], lon: r[2], name: { en: r[3], mr: r[4], hi: r[5] } };
  });

  KS.places = {
    list: D,
    get: function (id) {
      for (var i = 0; i < D.length; i++) {
        if (D[i].id === id) return D[i];
      }
      return null;
    }
  };
})();
