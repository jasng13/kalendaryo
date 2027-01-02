// Kalendaryo widget for Scriptable
// Copyright (c) 2026-2027 jasng13. MIT License: https://github.com/jasng13/kalendaryo/blob/main/LICENSE
// You may change and share this script. Please keep these lines, so people can find the original.
// Tides and weather from Open-Meteo (https://open-meteo.com, CC BY 4.0). Not for navigation.
const HOLIDAYS = {"2026-01-01":["New Year's Day","regular"],"2026-02-17":["Chinese New Year","special"],"2026-02-25":["EDSA Anniversary","working"],"2026-03-20":["Eid'l Fitr","regular"],"2026-04-02":["Maundy Thursday","regular"],"2026-04-03":["Good Friday","regular"],"2026-04-04":["Black Saturday","special"],"2026-04-09":["Araw ng Kagitingan","regular"],"2026-05-01":["Labor Day","regular"],"2026-05-27":["Eid'l Adha","regular"],"2026-06-12":["Independence Day","regular"],"2026-08-21":["Ninoy Aquino Day","special"],"2026-08-31":["National Heroes Day","regular"],"2026-11-01":["All Saints' Day","special"],"2026-11-02":["All Souls' Day","special"],"2026-11-30":["Bonifacio Day","regular"],"2026-12-08":["Immaculate Conception","special"],"2026-12-24":["Christmas Eve","special"],"2026-12-25":["Christmas Day","regular"],"2026-12-30":["Rizal Day","regular"],"2026-12-31":["New Year's Eve","special"],"2027-01-01":["New Year's Day","regular"],"2027-02-06":["Chinese New Year","special"],"2027-02-25":["EDSA Anniversary","working"],"2027-03-25":["Maundy Thursday","regular"],"2027-03-26":["Good Friday","regular"],"2027-03-27":["Black Saturday","special"],"2027-04-09":["Araw ng Kagitingan","regular"],"2027-05-01":["Labor Day","regular"],"2027-06-12":["Independence Day","regular"],"2027-08-21":["Ninoy Aquino Day","special"],"2027-08-30":["National Heroes Day","regular"],"2027-11-01":["All Saints' Day","special"],"2027-11-02":["All Souls' Day","special"],"2027-11-30":["Bonifacio Day","regular"],"2027-12-08":["Immaculate Conception","special"],"2027-12-24":["Christmas Eve","special"],"2027-12-25":["Christmas Day","regular"],"2027-12-30":["Rizal Day","regular"],"2027-12-31":["New Year's Eve","special"]};
const SAYINGS = {"lines":[["Kung may tiyaga, may nilaga.","With patience comes the stew."],["Suntok sa buwan","A punch at the moon: a long shot."],["Kung ano ang itinanim, siyang aanihin.","You reap what you sow."],["Pusong mamon","A heart of sponge cake: soft-hearted."],["Daig ng maagap ang masipag.","Being early beats working hard."],["Ningas-kugon","A cogon grass fire: keen at first, then gone."],["Kung may isinuksok, may madudukot.","Save today, have something tomorrow."],["Nagsusunog ng kilay","Burning one's eyebrows: studying hard."],["Aanhin pa ang damo kung patay na ang kabayo?","What use is grass when the horse is dead?"],["Itaga mo sa bato","Carve it in stone: mark my words."],["Matibay ang walis, palibhasa'y magkabigkis.","A broom is strong because it is bound."],["Balitang kutsero","A coachman's news: only a rumor."],["Kung ano ang puno, siya ang bunga.","As the tree is, so is the fruit."],["Butas ang bulsa","A hole in the pocket: broke."],["Habang maikli ang kumot, matutong mamaluktot.","While the blanket is short, learn to curl up."],["Bukas ang palad","An open palm: generous."],["Kung gusto, may paraan. Kung ayaw, may dahilan.","If you want to, there is a way. If not, an excuse."],["Parang aso't pusa","Like dog and cat: always fighting."],["Nasa Diyos ang awa, nasa tao ang gawa.","Mercy is God's, the work is ours."],["Naniningalang-pugad","Looking up at a nest: courting someone."],["Ang lumalakad nang matulin, kung matinik ay malalim.","Walk too fast and the thorn goes deep."],["Nagbibilang ng poste","Counting posts: out of work."],["Ubos-ubos biyaya, bukas nakatunganga.","Spend it all today, have nothing tomorrow."],["Ilaw ng tahanan","The light of the home: a mother."],["Huli man daw at magaling, naihahabol din.","A good thing is never too late."],["Haligi ng tahanan","The pillar of the home: a father."],["Bato-bato sa langit, ang tamaan huwag magalit.","A stone from the sky: if hit, don't be angry."],["Kapit sa patalim","Holding on to a blade: desperate."],["Pulot-gata","Honey and coconut milk: a honeymoon."],["Basang sisiw","A wet chick: a pitiful sight."],["Di makabasag-pinggan","Couldn't break a plate: very gentle."]],"holidays":{"New Year's Day":["Manigong Bagong Taon!","Round fruits on the table are said to bring prosperity."],"Chinese New Year":["Kung Hei Fat Choi!","Binondo, founded in 1594, is the world's oldest Chinatown."],"EDSA Anniversary":["Lakas ng Bayan","People Power lasted four days, February 22 to 25, 1986."],"Eid'l Fitr":["Eid Mubarak!","Eid'l Fitr marks the end of Ramadan, the month of fasting."],"Maundy Thursday":["Huwebes Santo","For Visita Iglesia, many visit seven churches today."],"Good Friday":["Biyernes Santo","A senakulo is a stage play of the Passion of Christ."],"Black Saturday":["Sabado de Gloria","Tomorrow at dawn, the Salubong: Mary meets the risen Christ."],"Araw ng Kagitingan":["Araw ng Kagitingan","Bataan fell on April 9, 1942, with over 76,000 troops."],"Labor Day":["Araw ng Paggawa","First celebrated in the Philippines on May 1, 1903."],"Eid'l Adha":["Eid Mubarak!","Eid'l Adha is the Feast of the Sacrifice."],"Independence Day":["Araw ng Kalayaan","It was on July 4 until it moved to June 12 in 1962."],"Ninoy Aquino Day":["Araw ni Ninoy Aquino","“The Filipino is worth dying for,” he said in 1980."],"National Heroes Day":["Araw ng mga Bayani","It also recalls the Cry of Pugad Lawin of August 1896."],"All Saints' Day":["Undas","Families visit the graves of their loved ones."],"All Souls' Day":["Araw ng mga Kaluluwa","In pangangaluluwa, singers go house to house as lost souls."],"Bonifacio Day":["Araw ni Bonifacio","It marks his birthday, while Rizal Day marks a death."],"Immaculate Conception":["Inmaculada Concepcion","Principal patroness of the Philippines since 1942."],"Christmas Eve":["Noche Buena","Today is the ninth and last Mass of Simbang Gabi."],"Christmas Day":["Maligayang Pasko!","Aguinaldo is the word for a Christmas gift."],"Rizal Day":["Araw ni Rizal","Emilio Aguinaldo declared the first one in December 1898."],"New Year's Eve":["Media Noche","A midnight feast for a prosperous new year."]}};
const SKY = {"moon":{"first":20456,"phase":2,"gaps":"79777877887787788768877886788778778867977787788778867887788688778777886887779678877877788688778868877796788778868877787788688777877887697778868877886887778868877886788778778777887787788768877886887778877877886887779678877877788688778777886887788769777886887788688777877887688778868877787788688778876887788778777886887787779768877886788778778877877797688778876977788688778777886887779678877877797778778877877887688778867977787788688777877887788678877877887787779768877886788778777877887787788777"},"start":20819,"speeds":[28.9841042,30,28.4397295,30.0821373,15.0410686,13.9430356,14.9589314,13.3986609,15.5854433,15,28.5125832,27.9682085,27.8953548,29.5284789,29.9589314,57.9682085,58.9841042,44.0251729,0],"tides":{"Manila":[[196,99],[63,248],[44,22],[23,120],[336,178],[302,354],[98,158],[54,275],[19,308],[3,260],[9,22],[6,288],[6,306],[8,4],[5,251],[8,32],[8,44],[0,92],[523,0]],"Bacolod":[[416,80],[203,235],[73,9],[96,86],[383,170],[366,341],[106,140],[74,262],[18,290],[3,145],[18,353],[7,131],[7,267],[26,340],[6,196],[10,228],[15,60],[0,343],[799,0]],"Baler":[[510,242],[224,52],[97,156],[80,263],[153,295],[130,80],[47,266],[28,351],[13,51],[7,201],[19,155],[13,50],[13,77],[20,143],[13,66],[3,344],[1,211],[0,326],[719,0]],"Basco":[[335,231],[158,47],[65,145],[53,258],[115,248],[124,44],[37,225],[29,324],[9,14],[2,119],[12,144],[10,40],[8,61],[13,135],[8,66],[2,16],[2,222],[0,316],[451,0]],"Batangas":[[254,90],[103,236],[46,9],[37,93],[335,178],[305,351],[98,157],[58,270],[19,304],[1,254],[10,6],[5,263],[7,295],[10,344],[7,229],[2,79],[1,6],[0,141],[586,0]],"Baybay":[[518,90],[260,225],[70,5],[111,83],[341,172],[340,344],[102,140],[69,260],[15,287],[4,174],[18,355],[12,184],[8,261],[28,343],[17,203],[10,192],[10,112],[0,266],[849,0]],"Bislig":[[524,241],[226,49],[96,158],[83,261],[187,294],[143,82],[57,266],[29,350],[14,51],[8,216],[20,154],[12,45],[13,76],[22,141],[14,58],[1,181],[1,76],[0,33],[762,0]],"Bongao":[[349,239],[216,34],[54,154],[77,244],[218,203],[214,1],[63,179],[46,279],[12,336],[13,163],[11,147],[11,38],[6,90],[16,130],[14,35],[11,175],[2,267],[0,268],[511,0]],"Boracay":[[357,88],[167,238],[59,9],[68,94],[364,175],[338,347],[108,151],[66,265],[19,299],[4,129],[14,4],[6,228],[8,290],[16,345],[11,233],[3,96],[3,32],[0,202],[711,0]],"Borongan":[[505,242],[223,50],[98,157],[82,262],[174,298],[134,84],[53,268],[28,355],[13,54],[5,209],[19,154],[11,51],[13,76],[22,141],[13,60],[1,283],[1,118],[0,85],[734,0]],"Bulacan":[[197,99],[64,247],[44,22],[23,120],[336,178],[302,354],[99,158],[54,275],[20,307],[3,245],[9,21],[7,288],[6,305],[8,4],[5,248],[9,33],[8,43],[0,101],[524,0]],"Butuan":[[369,92],[185,239],[51,16],[76,97],[315,176],[325,346],[96,144],[67,263],[14,291],[4,197],[13,7],[6,207],[6,276],[20,350],[10,231],[7,192],[5,93],[0,8],[686,0]],"Cagayan de Oro":[[354,94],[182,241],[51,17],[77,98],[325,176],[331,346],[101,144],[69,263],[15,293],[5,192],[13,8],[5,201],[6,277],[20,350],[10,233],[6,183],[5,97],[0,307],[677,0]],"Calapan":[[319,87],[147,234],[56,7],[53,90],[353,176],[318,349],[104,154],[62,268],[19,301],[1,192],[13,5],[6,246],[8,292],[13,342],[10,228],[4,98],[3,28],[0,272],[665,0]],"Camiguin":[[346,93],[176,239],[49,16],[76,97],[316,175],[323,345],[100,143],[68,262],[15,291],[5,171],[13,6],[6,199],[6,274],[20,350],[10,232],[6,185],[5,95],[0,280],[659,0]],"Candon":[[90,139],[17,349],[20,56],[9,173],[249,181],[238,355],[75,162],[46,278],[15,310],[1,64],[4,58],[5,342],[3,333],[2,42],[0,71],[2,39],[3,203],[0,299],[309,0]],"Catarman":[[477,243],[217,51],[94,156],[80,263],[156,297],[119,80],[48,264],[28,351],[12,48],[5,204],[18,154],[12,52],[13,76],[20,142],[12,61],[1,286],[1,156],[0,52],[682,0]],"Cebu":[[409,89],[215,232],[60,10],[95,88],[338,172],[334,344],[104,142],[70,261],[16,290],[5,166],[16,0],[9,184],[7,268],[24,346],[13,214],[7,182],[8,113],[0,222],[742,0]],"Coron":[[270,97],[115,251],[48,15],[47,106],[353,180],[327,352],[106,157],[63,270],[20,304],[4,104],[11,10],[5,261],[6,296],[12,352],[7,242],[2,84],[1,98],[0,9],[617,0]],"Cotabato":[[592,237],[355,33],[100,156],[134,247],[169,237],[138,29],[53,213],[31,301],[10,12],[12,183],[22,152],[15,31],[11,67],[31,137],[22,37],[1,6],[0,319],[0,255],[747,0]],"Davao":[[546,240],[267,42],[96,159],[100,255],[161,274],[124,63],[50,247],[27,331],[12,39],[10,216],[20,154],[13,38],[12,75],[26,140],[16,48],[1,150],[1,49],[0,301],[739,0]],"Dipolog":[[289,100],[145,254],[47,21],[65,106],[344,176],[337,345],[105,147],[69,263],[16,296],[5,160],[12,11],[2,182],[5,284],[18,352],[8,250],[2,183],[2,94],[0,341],[612,0]],"Dumaguete":[[330,94],[174,242],[52,16],[78,96],[336,174],[329,345],[104,143],[69,262],[16,293],[5,170],[14,6],[5,180],[6,276],[21,349],[9,231],[6,175],[4,100],[0,233],[654,0]],"El Nido":[[195,101],[68,260],[38,17],[27,119],[335,182],[316,357],[99,161],[59,276],[21,309],[3,68],[7,15],[6,287],[6,296],[7,356],[4,254],[1,99],[1,206],[0,328],[536,0]],"General Santos":[[588,238],[341,35],[99,157],[128,248],[169,245],[136,35],[52,220],[31,306],[10,17],[12,197],[21,152],[16,30],[11,69],[30,137],[21,38],[1,9],[0,344],[0,168],[750,0]],"Iloilo":[[341,88],[160,245],[59,14],[73,95],[374,172],[358,342],[108,145],[71,262],[17,291],[5,180],[15,0],[4,133],[6,280],[21,343],[6,233],[5,198],[8,63],[0,200],[697,0]],"Infanta":[[549,242],[243,51],[104,157],[89,264],[158,296],[133,81],[48,266],[29,352],[13,50],[6,208],[21,154],[14,51],[14,78],[22,143],[14,62],[3,327],[4,241],[0,214],[767,0]],"Kalibo":[[429,84],[210,230],[67,6],[84,87],[365,173],[339,347],[110,149],[67,265],[19,297],[3,143],[16,0],[8,222],[9,284],[19,342],[14,228],[2,100],[5,24],[0,4],[791,0]],"Laoang":[[512,241],[225,50],[98,156],[83,262],[172,299],[136,84],[51,268],[29,355],[13,54],[5,205],[19,155],[12,50],[13,76],[22,141],[13,62],[1,296],[1,156],[0,64],[742,0]],"Legazpi":[[510,241],[226,50],[98,157],[84,263],[165,297],[129,81],[51,266],[29,354],[13,50],[5,205],[19,155],[12,52],[13,77],[21,142],[13,64],[2,311],[1,154],[0,51],[730,0]],"Lucena":[[389,84],[187,230],[66,4],[66,85],[367,174],[327,347],[107,151],[64,265],[19,298],[1,198],[15,0],[8,235],[8,291],[17,341],[12,228],[4,94],[4,24],[0,114],[746,0]],"Maasin":[[361,92],[179,238],[50,15],[77,95],[319,175],[325,345],[97,144],[67,262],[14,291],[5,177],[13,5],[6,199],[6,275],[20,350],[11,229],[6,190],[5,98],[0,323],[676,0]],"Masbate":[[427,81],[226,221],[64,359],[82,78],[336,172],[313,347],[100,146],[65,264],[16,290],[1,210],[15,355],[12,215],[8,276],[19,341],[17,215],[6,141],[4,24],[0,359],[767,0]],"Mati":[[529,241],[235,48],[95,159],[87,260],[190,290],[143,78],[58,261],[30,346],[13,48],[10,214],[20,154],[12,42],[13,77],[23,141],[14,56],[1,156],[1,61],[0,313],[766,0]],"Nasugbu":[[171,100],[52,251],[34,20],[20,113],[314,180],[288,354],[92,160],[54,275],[19,307],[1,292],[7,18],[5,294],[5,301],[6,354],[3,235],[2,57],[1,194],[0,63],[480,0]],"Naval":[[476,85],[282,217],[72,359],[114,77],[335,168],[321,342],[99,137],[67,259],[15,285],[3,190],[18,349],[16,186],[8,255],[28,341],[23,193],[4,185],[4,199],[0,51],[806,0]],"Ormoc":[[502,88],[257,224],[69,5],[110,82],[339,171],[336,343],[102,140],[69,260],[15,287],[4,179],[18,354],[13,184],[8,260],[28,344],[17,203],[10,192],[10,113],[0,298],[833,0]],"Ozamiz":[[333,95],[179,242],[50,17],[77,99],[328,175],[328,346],[103,144],[69,263],[15,294],[4,176],[13,7],[5,196],[5,277],[20,350],[10,234],[6,172],[5,96],[0,319],[656,0]],"Pagadian":[[588,237],[353,33],[100,156],[133,247],[166,235],[134,28],[52,211],[31,300],[10,12],[12,176],[22,152],[14,32],[11,68],[31,137],[22,38],[1,6],[0,332],[0,271],[738,0]],"Palompon":[[489,86],[262,222],[70,3],[112,80],[340,170],[334,343],[102,139],[69,260],[15,287],[4,179],[18,353],[14,183],[8,259],[28,343],[19,199],[9,192],[9,120],[0,202],[826,0]],"Panglao":[[340,93],[176,241],[52,16],[79,96],[331,174],[330,345],[102,143],[69,262],[15,293],[5,167],[14,6],[6,186],[6,276],[21,349],[10,229],[5,174],[5,101],[0,245],[663,0]],"Puerto Princesa":[[279,95],[142,252],[47,13],[57,107],[368,175],[341,345],[112,149],[66,264],[17,297],[8,137],[11,6],[2,145],[2,278],[15,353],[7,253],[2,274],[0,69],[0,264],[629,0]],"Romblon":[[431,82],[212,229],[67,3],[80,85],[371,173],[343,346],[109,149],[67,264],[18,296],[3,123],[17,0],[9,222],[9,287],[19,342],[14,226],[3,104],[5,24],[0,10],[799,0]],"Siargao":[[514,241],[222,49],[97,158],[82,262],[180,297],[140,83],[55,267],[29,352],[14,52],[7,214],[19,154],[11,49],[13,77],[22,141],[13,58],[1,218],[1,87],[0,355],[749,0]],"Siquijor":[[314,96],[162,245],[49,18],[73,99],[333,175],[330,345],[103,144],[69,262],[16,294],[5,169],[13,7],[5,182],[5,279],[20,350],[9,236],[4,171],[4,97],[0,305],[634,0]],"Subic":[[153,106],[42,261],[31,25],[18,123],[308,181],[282,355],[91,161],[53,276],[19,309],[2,318],[6,24],[5,305],[5,305],[5,0],[2,242],[1,62],[2,203],[0,49],[453,0]],"Tandag":[[520,241],[223,49],[96,158],[82,262],[183,296],[140,83],[56,266],[29,351],[14,51],[7,216],[19,154],[11,47],[13,77],[22,141],[13,58],[1,205],[1,80],[0,296],[756,0]],"Virac":[[519,240],[228,50],[99,156],[85,262],[171,297],[136,82],[52,268],[29,355],[13,52],[5,192],[20,155],[12,51],[14,77],[22,141],[13,63],[1,316],[1,165],[0,301],[747,0]]}};
const MOON_ICONS = ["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"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const MOONS = ["New Moon", "First Quarter", "Full Moon", "Last Quarter"];

const epochDay = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;

function dayInfo(date, holidays) {
  const pad = (n) => String(n).padStart(2, "0");
  const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const [holiday, type] = holidays[key] || ["", ""];
  return {
    year: date.getFullYear(),
    month: MONTHS[date.getMonth()],
    day: date.getDate(),
    weekday: WEEKDAYS[date.getDay()],
    holiday,
    red: date.getDay() === 0 || type === "regular" || type === "special",
  };
}

function upcoming(events, now, limit) {
  return events
    .filter((e) => e.endDate > now)
    .sort((a, b) => b.isAllDay - a.isAllDay || a.startDate - b.startDate)
    .slice(0, limit);
}

// For days with no events, a [Tagalog, English] pair: the holiday's own, or one idiom a day in order.
function sayingFor(date, sayings, holiday) {
  if (sayings.holidays[holiday]) return sayings.holidays[holiday];
  return sayings.lines[epochDay(date) % sayings.lines.length];
}

const sameDay = (a, b) => a.toDateString() === b.toDateString();
const sameMonth = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

// Where an arrow leads: a day or a month away, or null for years whose holidays are not known.
function step(from, today, unit, by, holidays) {
  const target = unit === "month"
    ? new Date(from.getFullYear(), from.getMonth() + by, 1)
    : new Date(from.getFullYear(), from.getMonth(), from.getDate() + by);
  if (unit === "month" && sameMonth(target, today)) return today;
  const known = Object.keys(holidays).some((key) => key.startsWith(`${target.getFullYear()}-`));
  return known || target.getFullYear() === today.getFullYear() ? target : null;
}

// "1 New Year's Day, 15 ..." for the month that holds the date. A number never ends a line without its holiday.
function monthHolidays(date, holidays) {
  return monthWeeks(date, date, holidays).flat()
    .filter((cell) => cell && cell.holiday)
    .map((cell) => `${cell.day}\u00A0${cell.holiday}`)
    .join(", ");
}

// The date's month as weeks from Sunday to Saturday; days outside the month are null.
function monthWeeks(date, today, holidays) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const cells = Array(new Date(year, month, 1).getDay()).fill(null);
  for (let day = 1; day <= new Date(year, month + 1, 0).getDate(); day++) {
    const cell = new Date(year, month, day);
    const { red, holiday } = dayInfo(cell, holidays);
    cells.push({ day, red, holiday, today: sameDay(cell, today) });
  }
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

// The place in MOONS of the phase that falls on this date in the Philippines, or -1. "gaps" holds the days between phases.
function moonOn(date, { first, phase, gaps }) {
  let day = first;
  for (let i = 0; i <= gaps.length && day <= epochDay(date); day += Number(gaps[i++])) {
    if (day === epochDay(date)) return (phase + i) % 4;
  }
  return -1;
}

// The month's empty boxes that show its moon phases, as on the printed calendar: first those before the 1st, then the
// last ones. Each box number leads to [phase, day], or [phase, day, day] when a phase comes twice.
function moonBoxes(date, moon) {
  const cells = monthWeeks(date, date, {}).flat();
  const found = [];
  for (const cell of cells) {
    const phase = cell ? moonOn(new Date(date.getFullYear(), date.getMonth(), cell.day), moon) : -1;
    const same = found.find((box) => box[0] === phase);
    if (same) same.push(cell.day);
    else if (phase >= 0) found.push([phase, cell.day]);
  }
  const before = cells.findIndex(Boolean);
  return Object.fromEntries(found.map((box, i) => [i < before ? i : cells.length - found.length + i, box]));
}

// The city's name as listed, or the first city.
function cityNamed(name, sky) {
  const cities = Object.keys(sky.tides);
  return cities.find((city) => city.toLowerCase() === String(name || "").trim().toLowerCase()) || cities[0];
}

// High and low waters as [minutes after midnight Philippine time, tenths of a metre above the average lower low water]. The sea level is a sum of waves,
// each [millimetres, degrees at the start], so walk through the day in steps of 6 minutes and note each turn.
function tidesOn(date, city, sky) {
  const midnight = (epochDay(date) - sky.start) * 24 - 8;
  const level = (hour) => sky.tides[city].reduce((sum, [height, angle], i) =>
    sum + height * Math.cos(((sky.speeds[i] * hour + angle) * Math.PI) / 180), 0);
  const tides = { high: [], low: [] };
  let before = level(midnight - 0.1);
  let here = level(midnight);
  for (let i = 0; i < 240; i++) {
    const after = level(midnight + (i + 1) / 10);
    if (here > before !== after > here) {
      const turn = (before - after) / (2 * (before - 2 * here + after)); // Top of the curve through the three points.
      tides[here > before ? "high" : "low"].push([
        Math.max(0, Math.round(6 * (i + turn))),
        Math.round((here - ((before - after) * turn) / 4) / 100),
      ]);
    }
    before = here;
    here = after;
  }
  return tides;
}

// The first one after 6 AM, for where only one fits.
const dayTide = (tides) => tides.find(([minute]) => minute >= 360) ?? tides[tides.length - 1];

const clock = ([minute] = []) =>
  minute === undefined ? "–" : `${(Math.floor(minute / 60) + 11) % 12 + 1}:${String(minute % 60).padStart(2, "0")} ${minute < 720 ? "AM" : "PM"}`;

const metres = ([, height] = []) => (height === undefined ? "" : `${(height / 10).toFixed(1)}m`);

if (typeof module !== "undefined") module.exports = { dayInfo, upcoming, sayingFor, step, monthHolidays, monthWeeks, moonOn, moonBoxes, cityNamed, tidesOn, dayTide, clock, metres };

const PLACES = {"Manila":[14.58,120.95],"Bacolod":[10.67,122.92],"Baler":[15.75,121.65],"Basco":[20.45,121.95],"Batangas":[13.75,121.04],"Baybay":[10.68,124.72],"Bislig":[8.2,126.37],"Bongao":[5,119.77],"Boracay":[11.96,121.9],"Borongan":[11.6,125.47],"Bulacan":[14.7,120.85],"Butuan":[9.05,125.5],"Cagayan de Oro":[8.5,124.66],"Calapan":[13.45,121.2],"Camiguin":[9.27,124.7],"Candon":[17.2,120.38],"Catarman":[12.55,124.6],"Cebu":[10.3,123.92],"Coron":[11.98,120.2],"Cotabato":[7.25,124.15],"Davao":[7.05,125.63],"Dipolog":[8.6,123.32],"Dumaguete":[9.31,123.32],"El Nido":[11.18,119.36],"General Santos":[6.05,125.17],"Iloilo":[10.67,122.58],"Infanta":[14.75,121.72],"Kalibo":[11.75,122.38],"Laoang":[12.6,125.03],"Legazpi":[13.15,123.76],"Lucena":[13.88,121.6],"Maasin":[10.12,124.82],"Masbate":[12.4,123.63],"Mati":[6.9,126.22],"Nasugbu":[14.07,120.6],"Naval":[11.56,124.37],"Ormoc":[10.98,124.58],"Ozamiz":[8.14,123.87],"Pagadian":[7.78,123.44],"Palompon":[11.05,124.33],"Panglao":[9.55,123.77],"Puerto Princesa":[9.74,118.76],"Romblon":[12.6,122.24],"Siargao":[9.8,126.2],"Siquijor":[9.23,123.5],"Subic":[14.8,120.25],"Tandag":[9.08,126.22],"Virac":[13.55,124.24]};
// Tinted and clear Home Screens turn every colour into one shade and keep only how see-through it is. Scripts cannot
// tell when that happens, so typing "Tinted" in the widget's Parameter swaps the solid fills for faint ones.
const TINTED = /tinted/i.test(args.widgetParameter || "");
const pair = (light, dark, tintedAlpha = 1) => {
  const alpha = TINTED ? tintedAlpha : 1;
  return Color.dynamic(new Color(light, alpha), new Color(dark, alpha));
};
const PAPER = pair("#FFFFFF", "#1A1A1A");
const CELL = TINTED ? null : PAPER;
const NAVY = pair("#1F4E8C", "#9CC2F2", 0.8);
const RED = pair("#D9161E", "#FF7A75");
const LINE = pair("#1F4E8C", "#38547C", 0.35);
const NAVY_BAND = pair("#1F4E8C", "#1F4E8C", 0.15);
const RED_BAND = pair("#D9161E", "#D9161E", 0.3);
const ON_BAND = TINTED ? pair("#000000", "#FFFFFF") : new Color("#FFFFFF");

const EVENT_LIMIT = { small: 0, medium: 2, large: 2 };
const BAND = 30;
const BUTTON = 28;
const GAP = 8; // iOS never makes a flexible space smaller than this. Anything too big pushes the band off its edge.
const BROWSE_MS = 10 * 60 * 1000; // Back to today by itself after this long.
const HOUR = 60 * 60 * 1000;

// iOS does not tell scripts how big the widget is, so look it up by screen height: Apple's design
// guidelines, and measurements for the iPhone 16 Pro and newer, which Apple does not list. Large Home Screen icons make
// widgets bigger than this, so everything that reaches the edges stretches instead of trusting the width.
function widgetSize(family) {
  const screen = Device.screenSize();
  const tall = Math.max(screen.width, screen.height);
  const narrow = Math.min(screen.width, screen.height);
  const [side, width, height] =
    narrow >= 1000 ? [170, 378, 378]
    : narrow >= 820 ? [155, 342, 342]
    : narrow >= 700 ? [141, 305, 305]
    : narrow <= 320 ? [141, 292, 311]
    : tall === 874 ? [164, 350, 365]
    : tall >= 926 ? [170, 364, 382]
    : tall >= 896 ? [169, 360, 379]
    : tall >= 844 ? [158, 338, 354]
    : tall >= 812 ? [155, 329, 345]
    : tall >= 736 ? [159, 348, 357]
    : [148, 321, 324];
  if (family === "small") return { width: side, height: side };
  return { width, height: family === "medium" ? side : height };
}

function addText(parent, text, font, color, lines = 1) {
  const line = parent.addText(text);
  line.font = font;
  line.textColor = color;
  line.lineLimit = lines;
  line.minimumScaleFactor = 0.6;
  return line;
}

// A box with its text in the middle. Boxes of width STRETCH share the space that is left equally.
const STRETCH = 0;
function addBox(parent, width, height, background, text, font, color) {
  const box = parent.addStack();
  box.size = new Size(width, height);
  box.centerAlignContent();
  if (background) box.backgroundColor = background;
  if (width === STRETCH) box.addSpacer();
  if (text) addText(box, text, font, color).centerAlignText();
  if (width === STRETCH && text) box.addSpacer();
  return box;
}

function addColumn(parent, width, height) {
  const column = parent.addStack();
  column.size = new Size(width, height);
  column.layoutVertically();
  return column;
}

// 2026 | JANUARY | the weather, or 2026 again without it. JAN | 2026 where space is short.
function addBand(parent, day, small) {
  const yearWidth = small ? 46 : 72;
  const addYear = () => addBox(band, yearWidth, BAND, NAVY_BAND, String(day.year), new Font("Impact", small ? 15 : 20), ON_BAND);
  const band = parent.addStack();
  if (!small) addYear();
  const name = small ? day.month.slice(0, 3) : day.month;
  const month = addBox(band, STRETCH, BAND, RED_BAND, name.toUpperCase(), new Font("Superclarendon-Black", 20), ON_BAND);
  if (weather && !small) {
    const sky = addBox(band, yearWidth, BAND, NAVY_BAND);
    sky.spacing = 4;
    addWeather(sky, sky, 20, new Font("Impact", 18), ON_BAND);
  } else addYear();
  return month;
}

// Opens the Calendar app on this date. The address counts seconds from the start of 2001.
const calendarUrl = (date) =>
  `calshow:${(new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12) - Date.UTC(2001, 0, 1)) / 1000}`;

// The ‹ Today › row, as wide as the notes above it. An arrow with nowhere to go leaves its space empty.
function addButtons(parent, go) {
  const row = parent.addStack();
  row.setPadding(0, 14, 0, 14);
  row.spacing = 8;
  const addButton = (label, font, name, target) => {
    const box = addBox(row, STRETCH, BUTTON, null, target ? label : "", font, NAVY);
    if (!target) return;
    box.borderColor = LINE;
    box.borderWidth = 1;
    box.cornerRadius = 6;
    addAction(box, name, target);
  };
  addButton("‹", Font.heavySystemFont(24), "Previous", go.previous);
  addButton("Today", Font.boldSystemFont(13), "Today", go.today);
  addButton("›", Font.heavySystemFont(24), "Next", go.next);
}

// Older Scriptable versions have no widget buttons; there the arrows just do nothing.
function addAction(box, name, date) {
  if (box.setAction) box.setAction(name, { id: String(date.getTime()) });
}

// The date a tap moved this widget size to, or today.
function browsedDate(now, family) {
  const key = `kalendaryo-${family}`;
  if (args.widgetAction) Keychain.set(key, JSON.stringify({ date: Number(args.widgetAction.id), at: now.getTime() }));
  if (!Keychain.contains(key)) return now;
  const saved = JSON.parse(Keychain.get(key));
  const date = new Date(saved.date);
  return now - saved.at < BROWSE_MS && !sameDay(date, now) ? date : now;
}

// The phase's face. The picture is a stencil, so one works in light and dark.
function addMoon(parent, phase, size) {
  const image = parent.addImage(Image.fromData(Data.fromBase64String(MOON_ICONS[phase])));
  image.imageSize = new Size(size, size);
  image.tintColor = RED;
}

function addWeather(iconBox, textBox, size, font, color) {
  const image = iconBox.addImage(SFSymbol.named(weather.icon).image);
  image.imageSize = new Size(size, size);
  image.tintColor = color;
  addText(textBox, `${weather.degrees}°`, font, color);
}

// Up to two highs and two lows with their heights, under the city's name: a line for each, or across in two lines.
function addTides(parent, size, { across = false, title = true } = {}) {
  // Large names the date too, unless it is today: its header only shows the month.
  const name = large && browsing ? `${city}, ${day.month.slice(0, 3)} ${day.day}` : `Tides in ${city}`;
  if (title) addText(parent, name, Font.boldSystemFont(size), NAVY);
  const table = parent.addStack();
  const addList = (texts, bold, gap) => {
    const column = table.addStack();
    column.layoutVertically();
    column.spacing = 2;
    for (const [text, color] of texts) addText(column, text || "\u00A0", bold ? Font.boldSystemFont(size) : Font.mediumSystemFont(size), color);
    if (gap) table.addSpacer(gap);
  };
  const { high, low } = tides;
  if (!across) {
    const lines = [...high.map((tide) => [tide, NAVY]), ...low.map((tide) => [tide, RED])];
    addList(lines.map(([tide, color]) => [tide === high[0] ? "High" : tide === low[0] ? "Low" : "", color]), true, 8);
    addList(lines.map(([tide, color]) => [clock(tide), color]), false, 8);
    addList(lines.map(([tide, color]) => [metres(tide), color]), false);
    return;
  }
  addList([["High", NAVY], ["Low", RED]], true, 6);
  for (let i = 0; i < Math.max(high.length, low.length); i++) {
    addList([[clock(high[i]), NAVY], [clock(low[i]), RED]], false, 3);
    addList([[metres(high[i]), NAVY], [metres(low[i]), RED]], false, i ? 0 : 6);
  }
}

// scale: the number's share of its space. phase: the moon's phase to name under the date, or -1.
function addToday(parent, day, width, height, scale, phase = -1) {
  const accent = day.red ? RED : NAVY;
  const numberHeight = height - 20 - (day.holiday ? 16 : 0) - (phase < 0 ? 0 : 20) - 4;
  parent.addSpacer(4);
  addBox(parent, width, 20, null, day.weekday.toUpperCase(), Font.boldSystemFont(14), accent);
  addBox(parent, width, numberHeight, null, String(day.day), new Font("Impact", numberHeight * scale), accent);
  if (day.holiday) addBox(parent, width, 16, null, day.holiday, Font.semiboldSystemFont(12), RED);
  if (phase >= 0) {
    const row = addBox(parent, width, 20);
    row.spacing = 4;
    addMoon(row, phase, 16);
    addText(row, MOONS[phase], Font.semiboldSystemFont(12), RED);
  }
}

// Tapping a date moves the widget to it.
function addMonth(parent, weeks, moons, width, rowHeight) {
  const cell = (width - 6) / 7;
  // One size for all seven names, so MON does not shrink alone. It is the widest: 2.5 times its height.
  const weekdayFont = Font.boldSystemFont(Math.min(13, (cell - 2 * GAP) / 2.5));
  const addRow = (table, height, fill) => {
    const row = table.addStack();
    row.spacing = gap;
    for (let i = 0; i < 7; i++) {
      if (TINTED && i) addBox(row, 1, height, LINE);
      fill(row, i, height);
    }
    if (TINTED) addBox(table, STRETCH, 1, LINE);
  };
  // Grid lines are the table's own colour showing through the gaps between boxes. See-through boxes need drawn lines.
  const gap = TINTED ? 0 : 1;
  const table = parent.addStack();
  table.layoutVertically();
  table.spacing = gap;
  if (!TINTED) table.backgroundColor = LINE;
  addRow(table, 20, (row, i, h) =>
    addBox(row, STRETCH, h, CELL, WEEKDAYS[i].slice(0, 3).toUpperCase(), weekdayFont, i ? NAVY : RED));
  weeks.forEach((week, n) => {
    addRow(table, rowHeight, (row, i, h) => {
      const date = week[i];
      const moon = moons[n * 7 + i];
      const font = new Font("Impact", rowHeight * (date && date.today ? 0.68 : 0.76)); // White on red looks bigger than it is.
      if (date) {
        const background = !date.today ? CELL : date.red ? RED_BAND : NAVY_BAND;
        const box = addBox(row, STRETCH, h, background, String(date.day), font, date.today ? ON_BAND : date.red ? RED : NAVY);
        addAction(box, `Day ${date.day}`, new Date(day.year, MONTHS.indexOf(day.month), date.day));
        if (date.day === day.day && !date.today) {
          box.borderColor = NAVY;
          box.borderWidth = 2;
        }
      } else if (!moon) addBox(row, STRETCH, h, CELL);
      else {
        const [phase, ...days] = moon;
        const box = addColumn(row, STRETCH, h);
        if (CELL) box.backgroundColor = CELL;
        const face = addBox(box, STRETCH, h - 12);
        addMoon(face, phase, Math.min(24, h - 14));
        face.addSpacer();
        addBox(box, cell - 1, 11, null, `${day.month.slice(0, 3).toUpperCase()} ${days.join(", ")}`, Font.boldSystemFont(9), RED);
      }
    });
  });
  addBox(table, STRETCH, 0.5, LINE);
}

const eventTime = (event) =>
  event.isAllDay ? "All day" : event.startDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

async function eventsOn(date, now, limit) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  try {
    return upcoming(await CalendarEvent.between(start, end), sameDay(date, now) ? now : start, limit);
  } catch (error) {
    return null; // Calendar access denied: the date still shows.
  }
}

// Unfinished reminders due that day. iOS counts ones without a time as due at midnight, so leave out the next day's.
async function remindersOn(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  try {
    return (await Reminder.incompleteDueBetween(start, end))
      .filter((reminder) => reminder.dueDate >= start && reminder.dueDate < end)
      .sort((a, b) => a.dueDate - b.dueDate)
      .map(({ title }) => ({ title, reminder: true }));
  } catch (error) {
    return []; // Access denied: everything else still shows.
  }
}

// Apple's icon for a WMO weather code.
function weatherIcon(code, isDay) {
  if (code >= 95) return "cloud.bolt.rain.fill";
  if (code >= 61) return "cloud.rain.fill";
  if (code >= 51) return "cloud.drizzle.fill";
  if (code >= 45) return "cloud.fog.fill";
  if (code === 3) return "cloud.fill";
  if (code) return isDay ? "cloud.sun.fill" : "cloud.moon.fill";
  return isDay ? "sun.max.fill" : "moon.stars.fill";
}

// The city's weather now, asked for once an hour. Without internet the last answer stays for three hours, then none.
async function weatherIn(city, now) {
  const key = `kalendaryo-weather-${city}`;
  const saved = Keychain.contains(key) ? JSON.parse(Keychain.get(key)) : { at: 0, next: 0 };
  if (now >= saved.next) {
    saved.next = now.getTime() + HOUR / 6;
    try {
      const [latitude, longitude] = PLACES[city];
      const request = new Request(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,is_day`);
      request.timeoutInterval = 5;
      const { current } = await request.loadJSON();
      Object.assign(saved, { at: now.getTime(), next: now.getTime() + HOUR, degrees: Math.round(current.temperature_2m), icon: weatherIcon(current.weather_code, current.is_day) });
    } catch (error) {} // No internet: try again in ten minutes.
    Keychain.set(key, JSON.stringify(saved));
  }
  return now - saved.at < 3 * HOUR ? saved : null;
}

// The day's events, or a Tagalog idiom above its English meaning.
function addNotes(parent, events, [tagalog, english], size) {
  if (!events) return addText(parent, "Allow calendar access in Settings to see your events", Font.systemFont(13), NAVY, 3);
  if (events.length) {
    for (const event of events) addText(parent, event.reminder ? `○ ${event.title}` : `${eventTime(event)}  ${event.title}`, Font.mediumSystemFont(14), NAVY).minimumScaleFactor = 1;
    return;
  }
  addText(parent, tagalog, Font.boldSystemFont(size), NAVY, 2);
  addText(parent, english, Font.italicSystemFont(size - 1), NAVY, 2);
}

const now = new Date();
const family = config.widgetFamily || "large";
const limit = EVENT_LIMIT[family] ?? 2;
const large = family === "large" || family === "extraLarge";
const date = browsedDate(now, family);
const browsing = date !== now;
const otherMonth = large && !sameMonth(date, now);
const day = dayInfo(date, HOLIDAYS);
let events = limit && !otherMonth ? await eventsOn(date, now, limit) : [];
const reminders = limit && !otherMonth ? await remindersOn(date) : [];
if (events && reminders.length) {
  // Large has room for a third line, except under a holiday's name. At least one line is a reminder.
  const lines = large && !day.holiday ? 3 : 2;
  events = [...events.slice(0, lines - 1), ...reminders].slice(0, lines);
}
const saying = sayingFor(date, SAYINGS, day.holiday);
const phase = moonOn(date, SKY.moon);
const city = cityNamed((args.widgetParameter || "").replace(/[\s,]*tinted[\s,]*/i, ""), SKY); // Typed in the widget's settings.
const tides = tidesOn(date, city, SKY);
const weather = browsing ? null : await weatherIn(city, now);
const unit = large ? "month" : "day";
const { width, height } = widgetSize(family);

const widget = new ListWidget();
widget.backgroundColor = PAPER;
widget.setPadding(0, 0, 0, 0);
widget.url = calendarUrl(date);
const month = addBand(widget, day, family === "small");
const bodyHeight = height - BAND - GAP; // The space at the end keeps the band at the top.
const go = {
  previous: step(date, now, unit, -1, HOLIDAYS),
  next: step(date, now, unit, 1, HOLIDAYS),
  today: now,
};

if (family === "small") {
  // No room for the row: the arrows stand beside the date and the month leads back to today.
  const columns = widget.addStack();
  const footer = 28;
  const middle = bodyHeight - footer;
  const addArrow = (parent, height, label, name, target) => {
    const box = addBox(parent, STRETCH, height, null, target ? label : "", Font.heavySystemFont(30), NAVY);
    if (target) addAction(box, name, target);
  };
  const left = addColumn(columns, STRETCH, middle);
  const corner = addBox(left, 32, 28);
  if (phase >= 0) addMoon(corner, phase, 20);
  addArrow(left, middle - 2 * 28, "‹", "Previous", go.previous);
  left.addSpacer(28);
  addToday(addColumn(columns, width - 64, middle), day, width - 64, middle, 0.8);
  const right = addColumn(columns, STRETCH, middle);
  const sky = addColumn(right, 32, 28);
  if (weather) addWeather(addBox(sky, 32, 16), addBox(sky, 32, 12), 14, Font.boldSystemFont(10), NAVY);
  addArrow(right, middle - 2 * 28, "›", "Next", go.next);
  right.addSpacer(28);
  for (const [name, times, color] of [["High", tides.high, NAVY], ["Low", tides.low, RED]]) {
    const tide = dayTide(times);
    addBox(widget, STRETCH, footer / 2, null, `${name} ${clock(tide)}  ${metres(tide)}`, Font.semiboldSystemFont(11), color);
  }
  if (browsing) addAction(month, "Today", now);
} else if (family === "medium") {
  const columns = widget.addStack();
  const left = Math.round(width * 0.36);
  addToday(addColumn(columns, left, bodyHeight), day, left, bodyHeight, 0.72, phase);
  addBox(columns, 1, bodyHeight, LINE);
  const right = addColumn(columns, STRETCH, bodyHeight);
  const notes = addColumn(right, STRETCH, bodyHeight - BUTTON);
  notes.setPadding(2, 14, 5, 14);
  notes.spacing = 1;
  addNotes(notes, events && events.slice(0, height < 148 ? 1 : 2), saying, 12);
  notes.addSpacer();
  addBox(notes, STRETCH, 1, LINE);
  addTides(notes, 11, { across: true, title: height >= 155 }); // The smallest screens have no room for the title.
  addButtons(right, go);
} else {
  const weeks = monthWeeks(date, now, HOLIDAYS);
  // Another month lists its holidays instead of events.
  const holidays = otherMonth ? monthHolidays(date, HOLIDAYS) : day.holiday;
  const holidaySize = otherMonth ? 12 : 14;
  const holidayLines = Math.min(otherMonth ? 5 : 3, Math.ceil(holidays.length / 20));
  const showNotes = !otherMonth || !holidays;
  const tideSize = height < 330 ? 10 : 11;
  const tideHeight = (lines) => 23 + (tideSize + 4) * lines;
  // Always room for four tides, so the month stays put when tapping from date to date.
  const footer = Math.max(tideHeight(4), 12 + (holidaySize + 4) * holidayLines + (!showNotes ? 0 : events && events.length ? 19 * events.length : 58));
  const rowHeight = Math.floor((bodyHeight - 22 - footer - BUTTON) / weeks.length) - 1;
  addMonth(widget, weeks, moonBoxes(date, SKY.moon), width, rowHeight);
  const columns = widget.addStack();
  const addHalf = (left) => {
    const half = columns.addStack();
    half.size = new Size(STRETCH, footer);
    const column = addColumn(half, STRETCH, footer);
    column.setPadding(6, left, 0, 0);
    half.addSpacer();
    return column;
  };
  const notes = addHalf(14);
  notes.spacing = 2;
  if (holidays) addText(notes, holidays, Font.boldSystemFont(holidaySize), RED, holidayLines);
  if (showNotes) addNotes(notes, events, saying, 12);
  notes.addSpacer();
  columns.centerAlignContent();
  addBox(columns, 1, footer - 14, LINE);
  const water = addHalf(10);
  water.spacing = 2;
  addTides(water, tideSize);
  water.addSpacer(Math.max(1, footer - tideHeight(tides.high.length + tides.low.length))); // Not a flexible one: its 8 points would clip the title.
  addButtons(widget, go);
}
widget.addSpacer();

const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
widget.refreshAfterDate = new Date(Math.min(midnight.getTime(), now.getTime() + (browsing ? BROWSE_MS : 30 * 60 * 1000)));

if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentLarge();
Script.complete();
