/* Admin list and CSV: the parts that need exact checking. */
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var root = path.join(__dirname, "..");
var passed = 0, failed = 0;
function check(c, n) { if (c) passed++; else { failed++; console.log("  FAIL: " + n); } }

var mem = {};
var sb = { window: {}, console: console };
sb.window.window = sb.window;
sb.window.localStorage = { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; } };
vm.createContext(sb);
["js/i18n.js", "js/i18n2.js", "js/i18n3.js", "js/i18n4.js", "js/crops.js", "js/storage.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
});
var Store = sb.window.KS.Store;

// nobody yet
check(Store.adminRows().length === 0, "no farmers: empty list");
check(Store.adminCsv() === '"mobile","name","village","registered","district","acres","water_source","plants","weekly_checkins","photo_checks","rain_entries"\r\n', "no farmers: header only");

// admin PIN
check(!Store.adminHasPin(), "no admin PIN at first");
check(!Store.adminCheckPin("1234"), "no PIN set: nothing is accepted");
Store.adminSetPin("1234");
check(Store.adminHasPin() && Store.adminCheckPin("1234") && !Store.adminCheckPin("1235") && !Store.adminCheckPin("") && !Store.adminCheckPin(undefined), "admin PIN accepts only the right PIN");
check(JSON.stringify(mem).indexOf('"1234"') === -1 && JSON.stringify(mem).indexOf(":1234") === -1, "admin PIN not stored as text");
// the admin PIN must not unlock a farmer's account with the same digits
Store.register({ name: "A", mobile: "9000000001", pin: "1234", village: "V" });
Store.logout();
check(Store.login("9000000001", "1234").ok, "a farmer's own PIN still works after the admin PIN is set");
check(Store.adminCheckPin("1234"), "admin PIN unaffected by farmers");

// dangerous names
Store.logout();
Store.register({ name: "=HYPERLINK(\"http://x\",\"a\")", mobile: "9000000002", pin: "1111", village: "+cmd|' /C calc'!A0" });
Store.logout();
Store.register({ name: "Ramesh \"Raja\", Patil", mobile: "9000000003", pin: "2222", village: "आळंदी" });
var rows = Store.adminRows();
check(rows.length === 3, "three farmers listed");
var csv = Store.adminCsv();
var lines = csv.trim().split("\r\n");
check(lines.length === 4, "header + 3 rows");
check(csv.indexOf('"\'=HYPERLINK(""http://x"",""a"")"') !== -1, "a name starting with = gets a leading apostrophe and quotes are doubled");
check(csv.indexOf("\"'+cmd") !== -1, "a village starting with + gets a leading apostrophe");
check(csv.indexOf('"Ramesh ""Raja"", Patil"') !== -1, "commas and quotes inside a name stay in one cell");
check(csv.indexOf('"आळंदी"') !== -1, "Marathi text is kept");
var data = JSON.parse(mem["krishiSathi.v1"]);
check(csv.indexOf("pinHash") === -1 && Object.keys(data.users).every(function (m) { return csv.indexOf(data.users[m].pinHash) === -1; }) && csv.indexOf(data.adminPinHash) === -1, "no PIN or hash in the file");
// phone numbers stay text (not turned into numbers)
check(csv.indexOf('"9000000003"') !== -1, "mobile numbers are quoted");

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
