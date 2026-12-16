/* Destination suggestions for the quote form: every country (names from the browser, in the page's language)
   plus the world's main sea ports. Suggestions only: visitors can still type anything. */
(function () {
  var input = document.getElementById('f-to');
  if (!input) return;
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  // ISO 3166-1 alpha-2 codes of all countries and territories
  var CODES = 'AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
  // Main sea ports: English name | country code | Hebrew name (where common)
  var PORTS = [
    'Ashdod|IL|אשדוד', 'Haifa|IL|חיפה', 'Eilat|IL|אילת',
    'New York|US|ניו יורק', 'Newark|US|ניוארק', 'Baltimore|US|בולטימור', 'Philadelphia|US|פילדלפיה', 'Norfolk|US|נורפוק', 'Savannah|US|סוואנה', 'Charleston|US|צ\'רלסטון', 'Jacksonville|US|ג\'קסונוויל', 'Miami|US|מיאמי', 'Port Everglades|US|פורט אוורגליידס', 'Boston|US|בוסטון', 'Houston|US|יוסטון', 'New Orleans|US|ניו אורלינס', 'Mobile|US|מובייל', 'Los Angeles|US|לוס אנג\'לס', 'Long Beach|US|לונג ביץ\'', 'Oakland|US|אוקלנד', 'Seattle|US|סיאטל', 'Tacoma|US|טקומה',
    'Montreal|CA|מונטריאול', 'Toronto|CA|טורונטו', 'Halifax|CA|הליפקס', 'Vancouver|CA|ונקובר', 'Prince Rupert|CA|פרינס רופרט', 'Saint John|CA|סנט ג\'ון',
    'Veracruz|MX|ורקרוס', 'Manzanillo|MX|מנסנייו', 'Altamira|MX', 'Lázaro Cárdenas|MX', 'Colón|PA|קולון', 'Balboa|PA|בלבואה', 'Kingston|JM|קינגסטון', 'Caucedo|DO', 'San Juan|PR|סן חואן', 'Cartagena|CO|קרטחנה', 'Buenaventura|CO', 'Callao|PE|קאיאו', 'Guayaquil|EC|גואיאקיל', 'San Antonio|CL|סן אנטוניו', 'Valparaíso|CL|ולפראיסו', 'Santos|BR|סנטוס', 'Rio de Janeiro|BR|ריו דה ז\'ניירו', 'Paranaguá|BR', 'Itajaí|BR', 'Buenos Aires|AR|בואנוס איירס', 'Montevideo|UY|מונטווידאו',
    'Rotterdam|NL|רוטרדם', 'Amsterdam|NL|אמסטרדם', 'Antwerp|BE|אנטוורפן', 'Zeebrugge|BE|זיברוגה', 'Hamburg|DE|המבורג', 'Bremerhaven|DE|ברמרהאפן', 'Le Havre|FR|לה האבר', 'Marseille|FR|מרסיי', 'Fos-sur-Mer|FR|פוס סור מר', 'Felixstowe|GB|פליקסטו', 'Southampton|GB|סאות\'המפטון', 'London Gateway|GB|לונדון גייטוויי', 'Liverpool|GB|ליברפול', 'Dublin|IE|דבלין', 'Valencia|ES|ולנסיה', 'Barcelona|ES|ברצלונה', 'Algeciras|ES|אלחסירס', 'Bilbao|ES|בילבאו', 'Lisbon|PT|ליסבון', 'Sines|PT|סינש', 'Genoa|IT|גנואה', 'La Spezia|IT|לה ספציה', 'Livorno|IT|ליבורנו', 'Naples|IT|נאפולי', 'Salerno|IT|סלרנו', 'Gioia Tauro|IT|ג\'ויה טאורו', 'Trieste|IT|טריאסטה', 'Venice|IT|ונציה', 'Koper|SI|קופר', 'Rijeka|HR|רייקה', 'Piraeus|GR|פיראוס', 'Thessaloniki|GR|סלוניקי', 'Limassol|CY|לימסול', 'Malta Freeport|MT|מלטה', 'Gdańsk|PL|גדנסק', 'Gdynia|PL|גדיניה', 'Gothenburg|SE|גטבורג', 'Aarhus|DK|ארהוס', 'Copenhagen|DK|קופנהגן', 'Oslo|NO|אוסלו', 'Helsinki|FI|הלסינקי', 'Tallinn|EE|טאלין', 'Riga|LV|ריגה', 'Klaipėda|LT|קלייפדה', 'Constanța|RO|קונסטנצה', 'Varna|BG|ורנה', 'Odesa|UA|אודסה', 'Novorossiysk|RU', 'St. Petersburg|RU|סנט פטרסבורג',
    'Istanbul (Ambarlı)|TR|איסטנבול', 'Mersin|TR|מרסין', 'İzmir|TR|איזמיר', 'Gemlik|TR', 'Iskenderun|TR', 'Port Said|EG|פורט סעיד', 'Damietta|EG|דמיאט', 'Alexandria|EG|אלכסנדריה', 'Sokhna|EG|סוחנה', 'Aqaba|JO|עקבה', 'Beirut|LB|ביירות', 'Tanger Med|MA|טנג\'יר', 'Casablanca|MA|קזבלנקה', 'Algiers|DZ|אלג\'יר', 'Tunis (Radès)|TN|תוניס', 'Jebel Ali (Dubai)|AE|ג\'בל עלי (דובאי)', 'Abu Dhabi (Khalifa)|AE|אבו דאבי', 'Dammam|SA|דמאם', 'Jeddah|SA|ג\'דה', 'Hamad (Doha)|QA|דוחא', 'Shuwaikh|KW', 'Khalifa Bin Salman|BH|בחריין', 'Sohar|OM|סוחאר', 'Salalah|OM|סלאלה', 'Bandar Abbas|IR', 'Umm Qasr|IQ',
    'Mumbai (Nhava Sheva)|IN|מומבאי', 'Mundra|IN|מונדרה', 'Chennai|IN|צ\'נאי', 'Kolkata|IN|קולקטה', 'Cochin|IN|קוצ\'ין', 'Karachi|PK|קראצ\'י', 'Colombo|LK|קולומבו', 'Chittagong|BD|צ\'יטגונג',
    'Shanghai|CN|שנגחאי', 'Ningbo|CN|נינגבו', 'Shenzhen|CN|שנז\'ן', 'Guangzhou|CN|גואנגג\'ו', 'Qingdao|CN|צ\'ינגדאו', 'Tianjin|CN|טיאנג\'ין', 'Xiamen|CN|שיאמן', 'Dalian|CN|דליאן', 'Hong Kong|HK|הונג קונג', 'Kaohsiung|TW|קאושיונג', 'Keelung|TW', 'Busan|KR|בוסאן', 'Incheon|KR|אינצ\'ון', 'Tokyo|JP|טוקיו', 'Yokohama|JP|יוקוהמה', 'Kobe|JP|קובה', 'Osaka|JP|אוסקה', 'Nagoya|JP|נגויה',
    'Singapore|SG|סינגפור', 'Port Klang|MY|פורט קלאנג', 'Tanjung Pelepas|MY', 'Laem Chabang|TH|לאם צ\'בנג', 'Bangkok|TH|בנגקוק', 'Ho Chi Minh City (Cat Lai)|VN|הו צ\'י מין', 'Hai Phong|VN|האי פונג', 'Cai Mep|VN', 'Manila|PH|מנילה', 'Jakarta (Tanjung Priok)|ID|ג\'קרטה', 'Surabaya|ID|סורבאיה',
    'Sydney (Port Botany)|AU|סידני', 'Melbourne|AU|מלבורן', 'Brisbane|AU|בריסביין', 'Fremantle|AU|פרימנטל', 'Auckland|NZ|אוקלנד', 'Tauranga|NZ',
    'Durban|ZA|דרבן', 'Cape Town|ZA|קייפטאון', 'Mombasa|KE|מומבסה', 'Dar es Salaam|TZ|דאר א-סלאם', 'Djibouti|DJ|ג\'יבוטי', 'Lagos (Apapa)|NG|לאגוס', 'Tema|GH|טמה', 'Abidjan|CI|אביג\'אן', 'Dakar|SN|דקאר', 'Lomé|TG|לומה', 'Luanda|AO|לואנדה', 'Maputo|MZ|מאפוטו', 'Port Louis|MU|פורט לואי'
  ];
  var dn = null;
  try { dn = new Intl.DisplayNames([lang], { type: 'region' }); } catch (e) {}
  var cname = function (c) { try { return dn ? dn.of(c) : c; } catch (e) { return c; } };
  var seen = {}, opts = [];
  var add = function (v) { if (v && !seen[v]) { seen[v] = 1; opts.push(v); } };
  CODES.forEach(function (c) { add(cname(c)); });
  PORTS.forEach(function (p) {
    var a = p.split('|'), name = (lang === 'he' && a[2]) ? a[2] : a[0];
    add(name + ', ' + cname(a[1]));
  });
  opts.sort(function (x, y) { return x.localeCompare(y, lang); });
  var dl = document.createElement('datalist');
  dl.id = 'places-to';
  opts.forEach(function (v) { var o = document.createElement('option'); o.value = v; dl.appendChild(o); });
  document.body.appendChild(dl);
  input.setAttribute('list', 'places-to');
})();
