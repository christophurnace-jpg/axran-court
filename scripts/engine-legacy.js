
/* COUNTRIES loaded before this script. */
const BY_ID = Object.fromEntries(COUNTRIES.map(c => [c.id, c]));
// Static names for historical records only; never enumerated as playable realms.
for(const c of AXRAN_EXTERNAL_COUNTRIES)Object.defineProperty(BY_ID,c.id,{value:c,enumerable:false});
const KUL = COUNTRIES.find(c => c.name === "Kulvarian Bastion").id;
const SAVE_KEY = "axran-court-save-v11";
const LEGACY_SAVE_KEY = "axran-court-save-v1";
const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];

// Game rules (numbers below are game rules, not figures from the setting notes)
const RULES = {
  actionsPerSeason: 3,
  startAge: 45,            // Matilda's age is not given in the notes
  retireAge: 65,           // the notes say "a certain age" without giving it
  income: 12,
  envoyCost: 8,
  allyThreshold: 60,
  pactThreshold: 50
};

const ORDERS = [
  ["Order of the Shining Star", "We are Sabran's chosen", "Foremost order, Sabran's former bodyguards.", true],
  ["Order of the Valkyrie", "Glory in death", "Courage in the face of death is their highest virtue.", true],
  ["Order of the Raven", "We are the swift", "Scouts and messengers of Sabran's armies.", true],
  ["Order of the Dragoons", "", "Heavy cavalry in black plate.", true],
  ["Bastion Outriders", "There is no place we have not gone before", "Light cavalry, escorts for envoys and travelling knights.", true],
  ["Order of the Dragon", "Dragons do not know fear", "Daredevils known for boasts and flamboyant armour.", false],
  ["Order of the Griffin", "We rule the skies", "Griffin riders, few but battle hardened.", false],
  ["Order of the Shield", "We are the wall of the homeland. The world may break but we will not.", "Defenders of Kulvarian.", false],
  ["Order of Law", "", "Recruited from all orders; settles disputes between orders and answers to the high council.", false]
];

const FIRST = ["Aldric","Brenna","Cedric","Dagna","Edric","Fenna","Garrick","Hilde","Joran","Katrin","Lorenz","Mira","Oswin","Petra","Roland","Sabela","Torvald","Ulrika","Wystan","Ysabet"];
const EPITHET = ["the Bold","the Steady","the Fair","the Stern","Ironhand","the Wise","Brightlance","the Patient","the Keen","Oakenshield","the Swift","Lionheart"];

function mulberry(seed) { return function() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let rngState = 1;
function rnd() { rngState |= 0; rngState = rngState + 0x6D2B79F5 | 0; let t = Math.imul(rngState ^ rngState >>> 15, 1 | rngState); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; const v = ((t ^ t >>> 14) >>> 0) / 4294967296; return v; }
function ri(n) { return Math.floor(rnd() * n); }
function pick(a) { return a[ri(a.length)]; }
function clamp(n, lo=0, hi=100) { return Math.max(lo, Math.min(hi, Math.round(n))); }
const AXRAN_DISPLAY_COPY=[["Imperial kin (third in line)","Imperial kin, third in line"],["other nations (especially France) took advantage","other nations took advantage"],["??? (do undead eat?)","No local cuisine is recorded."],["Hardtack and Bitterberries (no fun allowed)","Hardtack and bitterberries"],["After winning (of course I won) I sought","I won, of course, and sought"],["Magicbane Bandersnatches (2 or more of them), escaped slaves","At least two Magicbane Bandersnatches, and escaped slaves"],["Planetouched, Human, Elf, Dwarf, assorted others (very cosmopolitan)","Planetouched, humans, elves, dwarves, and many other peoples"],["Aasimar (of all kinds/species), Humans, Kobolds, Centaurs","Aasimar of many kinds, humans, kobolds, centaurs"],["world’s best (and only) school of Mud Magic","world’s best and only school of Mud Magic"],["Exiled Drow of Neldorexian (city they originated from)","Exiled Drow of Neldorexian"],["prisoners (even the noble ones!)","prisoners, including nobles,"],["The (first or second born) son or daughter","The first- or second-born son or daughter"],["rarely wear full helmets (they prefer having a wider field of view)","rarely wear full helmets in order to retain a wider field of view"],["Fossorarchy (rule by council of gravekeepers)","Fossorarchy, ruled by a council of gravekeepers"],["Dukedom (vampire ruling class)","Dukedom ruled by vampires"],["Monarchy (succession decided by great trial)","Monarchy with succession decided by a great trial"],["Theocratic Council (for the few settlements)","Theocratic council of the few settlements"],["Tribal (Clans rotate leadership positions at regular intervals)","Tribal rule with leadership rotating regularly among clans"],["Abbocy (Monks)","Abbacy ruled by monks"],["Fire’s Rest (built into extinct volcano’s caldera)","Fire’s Rest, built into an extinct volcano’s caldera"],["Shyv’Vera, the Wavering City (partially built over the river)","Shyv’Vera, the Wavering City, partly built over the river"],["(some debates can take months) (family houses)","Debates among the family houses can take months."],["Distrustful of those who use magic in flagrant/egregious ways or without thought of consequence (Vrana) - or knowing exactly what the consequence will be (also Vrana)","Distrustful of those who employ magic recklessly, particularly Vrana, whether they disregard its consequences or intend them."],["Irith (nation that upholds truth in the absolute; Dovarians believe some things are best kept secret)","Irith upholds truth as an absolute; Dovarians believe some things are best kept secret."],["Adults (ruling house)","Adult members of the ruling house"],[" (ruling house)"," · ruling house"],[" (ward)"," · ward"],[" (courtier)"," · courtier"],[" (current reckoning)",", according to the present reckoning"],[" (visitor)"," · visitor"],["Kulvarian Bastion notes on rumoured knight-assassins (taboo rumour).","The Bastion’s forbidden rumours of knight-assassins."],["Ko of 1000 Faces (Robed and masked figure)","Ko of 1000 Faces, robed and masked"],["Yondaran of Sevencoloured Scales (lizardfolk)","Yondaran of Sevencoloured Scales"],["Sealord Hervana Yorem (winterhag changeling)","Sealord Hervana Yorem, winterhag changeling"],["Chammadros, the White Death (white dragon)","Chammadros, the White Death"],["Salimo Lariva, Sovereign of the Spire (Fetchling)","Salimo Lariva, Sovereign of the Spire"],["Burgher Marifor the Meatful (transparent skinned human)","Burgher Marifor the Meatful, transparent-skinned"],["Berta the Big (Giant)","Berta the Big"],["The Many Blinded Mog (beholder mage)","The Many Blinded Mog"],["Queen Helekan the Swift (Aasimar Kobold)","Queen Helekan the Swift, aasimar kobold"],["High Illuminator Helga Gleamgander (Gnome)","High Illuminator Helga Gleamgander"],["Ikawa of Merciful Eyes (Awakened Basilisk)","Ikawa of Merciful Eyes"],["Ramar The Gentle Dusk (Duskwalker male)","Ramar The Gentle Dusk"],["Enil Ozel, The Sanguine Sword  (female half-orc eldritch knight)","Enil Ozel, The Sanguine Sword, eldritch knight"],["Enil Ozel, The Sanguine Sword (female half-orc eldritch knight)","Enil Ozel, The Sanguine Sword, eldritch knight"],["Thrym Odegaard (Cloud giant descended human)","Thrym Odegaard, of cloud-giant descent"],["Duke Grimwald The Sangine (vampire)","Duke Grimwald The Sangine"],["The Council of Metallic Masters (Masked, cowled, kobolds)","The Council of Metallic Masters, masked kobolds in cowls"],["Lord Commander Mortimus Blackguard (drow)","Lord Commander Mortimus Blackguard"],["Tyrant Greengut Mothflame (Ogre Ironcaster)","Tyrant Greengut Mothflame, ironcaster"],["King Yorrik of Rusted Blade (Dwarf bloodrager)","King Yorrik of Rusted Blade, bloodrager"],["Archdruid Arslan Galiev (dwarf, male)","Archdruid Arslan Galiev"],["Jovio Mountainspring (Goat Centaur)","Jovio Mountainspring"],["Arch-Guardian Riel Blade (Shabti)","Arch-Guardian Riel Blade"],["The Council of Chiefs (Strix, Fire Giants, Trolls)","The Council of Chiefs, Strix, Fire Giants and Trolls"],["Margrave Elis Wogan (Elf)","Margrave Elis Wogan"],["Duke Horgus Sunheart (werebat)","Duke Horgus Sunheart"],["Makat the Sky Lord (Sabran’s Griffin Mount)","Makat the Sky Lord, Sabran’s griffin mount"],["Duchess Carmen Boroi (Kitsune bladed scarf master)","Duchess Carmen Boroi, master of the bladed scarf"],["Head Fabricator Gor of Gold (ensouled construct)","Head Fabricator Gor of Gold"],["High Chief Gorgur of Sovereign Blood (Half-giant Sovereign Blooded Human male)","High Chief Gorgur of Sovereign Blood"],["Imperial Regent Aelia Palama (Shabti)","Imperial Regent Aelia Palama"],["Baroness Nevary Pawfoot (halfling)","Baroness Nevary Pawfoot"],["Gudo van Geckat (Tengu)","Gudo van Geckat"],["Archdean Tabris of Golden Gates (Shabti)","Archdean Tabris of Golden Gates"],["Archwarden Duren Heartsworn (Vishkanya)","Archwarden Duren Heartsworn"],["Tarkalar Tarkalarson (all rulers take on this name)","Tarkalar Tarkalarson"],["De’Ula the Deathless, Sage of Sabran (Grippli female)","De’Ula the Deathless, Sage of Sabran"],["High Councillor Jarmul Pureflame (human male)","High Councillor Jarmul Pureflame"],["Duke Doros Duhaven (human)","Duke Doros Duhaven"],["Plutarch Vivec Visek (Viskanya descended human)","Plutarch Vivec Visek, of vishkanya descent"],["Knight Commander Kulrick Vergarten (Oread)","Knight Commander Kulrick Vergarten"],["King Rodbertus el Solitario (Catfolk)","King Rodbertus el Solitario"],["Archduke Carius Lucan (Hobgoblin)","Archduke Carius Lucan"],["Chief Throst the Blue [Elf]","Chief Throst the Blue"],["Chief Throst the Blue (Elf)","Chief Throst the Blue"],["Mayor Drazan Kulak [Shabti]","Mayor Drazan Kulak"],["Mayor Drazan Kulak (Shabti)","Mayor Drazan Kulak"],["Queen Albriede of House Matilde [Human]","Queen Albriede of House Matilde"],["Queen Albriede of House Matilde (Human)","Queen Albriede of House Matilde"],["Chief Ervig Stormbreath [Orc]","Chief Ervig Stormbreath"],["Chief Ervig Stormbreath (Orc)","Chief Ervig Stormbreath"],["Commander Lann Catonius (Undead)","Commander Lann Catonius"],["Count Snad (secured the Kobold vote)","Count Snad"],["Supreme Council of Kadrua (Five elected Judges)","Supreme Council of Kadrua, five elected judges"],["Chief Shrimzu Tallbrow (Goblin)","Chief Shrimzu Tallbrow"],["Prince Alessio Petrucci (Human)","Prince Alessio Petrucci"],["Lord Mateus Shrootenboer (*The First Council)","Lord Mateus Shrootenboer"],["Gatewarden Sava of the Unfixed Door (Fetchling)","Gatewarden Sava of the Unfixed Door"],["Warden Sylvie of the Silver Register (Half-Elf)","Warden Sylvie of the Silver Register"],["First Speaker Nym Brassstep (Ratfolk)","First Speaker Nym Brassstep"]];
function axranDisplayCopy(value){let s=String(value==null?"":value);if(!s.includes(String.fromCharCode(40))&&!s.includes(String.fromCharCode(91)))return s;for(const [from,to] of AXRAN_DISPLAY_COPY){if(s.includes(from))s=s.split(from).join(to);}return s;}
function esc(s) { return axranDisplayCopy(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function shortName(c) { return c.name.split(/[,:(]/)[0].replace(/^The\s+/i, "").trim(); }
function gameName(seedBase) { const r = mulberry(seedBase); return FIRST[Math.floor(r()*FIRST.length)] + " " + EPITHET[Math.floor(r()*EPITHET.length)]; }

let S = null;
let ui = { tab: "court", realmSearch: "", realmGroup: "", realmFilter: "", dipSearch: "", dipFilter: "known", selected: null, openRealms: {} };

function idByName(prefix) { const c = COUNTRIES.find(c => c.name.startsWith(prefix)); return c ? c.id : null; }

function newGame() {
  rngState = (Date.now() & 0x7fffffff) || 7;
  const realms = {};
  COUNTRIES.forEach((c, i) => {
    if (c.id === KUL) return;
    let rel = 45 + Math.floor(mulberry(i * 31 + 5)() * 11);
    if (c.rivals.includes(KUL)) rel = 35;
    realms[c.id] = { rel, ally: false, rival: c.rivals.includes(KUL), pact: null, known: c.rivals.includes(KUL),
      ruler: c.ruler, reigns: 0, gen: 0, lastChange: null };
  });
  ["Crumona", "The Grand Stalemate", "Ingeralia"].forEach(p => { const id = idByName(p); if (id && realms[id]) realms[id].known = true; });
  if (realms[idByName("The Grand Stalemate")]) realms[idByName("The Grand Stalemate")].rel = 40;
  if (realms[idByName("Ingeralia")]) realms[idByName("Ingeralia")].rel = 50;

  S = {
    v: 1, rng: rngState, season: 0, year: 1, turn: 1, actionsLeft: RULES.actionsPerSeason,
    gold: 80, knights: 60, prestige: 40,
    ruler: { name: "Knight King Matilda the Radiant", age: RULES.startAge, since: 1, order: null },
    reigns: [{ name: "Knight King Matilda the Radiant", from: 1, to: null, how: "Starting ruler" }],
    orders: ORDERS.map(([name, motto, desc, original]) => ({ name, motto, desc, original, favour: 50, headAge: 55 + Math.floor(mulberry(name.length * 17)() * 20), headChanges: 0 })),
    orderHeadPending: null,
    candidates: [],
    backing: null,
    house: { betrothal: null, spouse: null, children: [], marriages: 0 },
    realms,
    offers: [],
    usedRumours: [],
    event: null,
    election: null,
    flags: {},
    log: [],
    over: false
  };
  refreshCandidates();
  log("Knight King Matilda the Radiant holds court in Varian Citadel. The council of orders is assembled.");
  save();
}

function councilUnity() {
  const f = S.orders.map(o => o.favour);
  return Math.round(f.reduce((a,b) => a+b, 0) / f.length);
}
function order(name) { return S.orders.find(o => o.name === name); }
function bumpOrder(name, n) { const o = order(name); if (o) o.favour = clamp(o.favour + n); }
function log(msg) { S.log.unshift({ t: SEASONS[S.season] + ", Year " + S.year, m: msg }); if (S.log.length > 300) S.log.length = 300; }
function dateLabel() { return SEASONS[S.season] + ", Year " + S.year; }

function save() {
  try { S.rng = rngState; axWriteSaved(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* storage may be unavailable */ }
}
function load() {
  try {
    const raw = axReadSaved(SAVE_KEY, LEGACY_SAVE_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw);
    if (!s || s.v !== 1 || !s.realms) return false;
    if(AxranScope.blocked(s)){AxranScope.protect(s,SAVE_KEY);return false;} AxranScope.migrate(s); S = s; rngState = s.rng || 3;
    COUNTRIES.forEach(c => { if (c.id !== KUL && !S.realms[c.id]) S.realms[c.id] = { rel: 50, ally: false, rival: false, pact: null, known: false, ruler: c.ruler, reigns: 0, gen: 0 }; });
    return true;
  } catch (e) { return false; }
}

/* ---------- candidates and succession ---------- */
function refreshCandidates() {
  const majors = S.orders.filter(o => o.name !== "Order of Law");
  const old = Object.fromEntries(S.candidates.map(c => [c.order, c]));
  S.candidates = majors.map((o, i) => {
    if (old[o.name]) return old[o.name];
    return { order: o.name, name: gameName(ri(1000000) + i * 977 + S.year * 13), backing: 0 };
  });
  if (S.backing && !S.candidates.find(c => c.order === S.backing)) S.backing = null;
}
function candidateScore(c) {
  const o = order(c.order);
  let s = o ? o.favour : 50;
  s += c.backing * 6;
  if (S.backing === c.order) s += 12;
  return Math.round(s);
}
function rankedCandidates() { return S.candidates.map(c => ({ c, s: candidateScore(c) })).sort((a, b) => b.s - a.s); }

function startElection(reason) {
  refreshCandidates();
  S.event = null;
  S.election = { reason, votes: rankedCandidates().map(x => ({ order: x.c.order, name: x.c.name, score: x.s })) };
  log("The council of orders is called to elect a new monarch: " + reason + ".");
  save(); render();
}

function resolveElection(orderName) {
  if (!S.election) return;
  const c = S.candidates.find(x => x.order === orderName);
  if (!c) return;
  const backed = S.backing === orderName;
  const top = S.election.votes[0].order === orderName;
  S.reigns[S.reigns.length - 1].to = S.year;
  S.ruler = { name: "Knight King " + c.name, age: 34 + ri(14), since: S.year, order: c.order };
  S.reigns.push({ name: S.ruler.name, from: S.year, to: null, how: "Elected by the council (" + c.order + ")" });
  S.house = { betrothal: null, spouse: null, children: [], marriages: S.house.marriages };
  log(S.ruler.name + " of the " + c.order + " is elected by the council of orders." + (backed ? " You backed this candidate." : "") + (top ? "" : " The council passed over its leading candidate."));
  if (backed) S.prestige = clamp(S.prestige + 8, 0, 9999); else S.prestige = clamp(S.prestige - 3, 0, 9999);
  if (!top) S.orders.forEach(o => o.favour = clamp(o.favour - 3));
  bumpOrder(c.order, 10);
  S.candidates = S.candidates.filter(x => x.order !== orderName);
  S.backing = null;
  refreshCandidates();
  S.election = null;
  save(); render();
}

/* ---------- actions ---------- */
function canAct() { return !S.over && !S.event && !S.election && S.actionsLeft > 0; }
function spend() { if (!canAct()) return false; S.actionsLeft--; return true; }
function finishAction() { save(); render(); }

function holdCouncil() {
  if (!spend()) return;
  S.orders.forEach(o => o.favour = clamp(o.favour + 3));
  log("You held council. Every order leaves a little more content.");
  finishAction();
}
function drill() {
  if (S.gold < 15) { log("There is not enough gold to drill the knights."); render(); return; }
  if (!spend()) return;
  S.gold -= 15; S.knights += 6;
  bumpOrder("Order of the Dragoons", 3); bumpOrder("Order of the Shield", 2);
  log("The orders drilled. The Bastion has more knights ready.");
  finishAction();
}
function tournament() {
  if (S.gold < 10) { log("There is not enough gold to host a tournament."); render(); return; }
  if (!spend()) return;
  S.gold -= 10; S.prestige = clamp(S.prestige + 6, 0, 9999);
  bumpOrder("Order of the Dragon", 6); bumpOrder("Order of the Griffin", 2);
  log("A tournament was held. Prestige rose, and the Order of the Dragon enjoyed the boasting.");
  finishAction();
}
function sellHorses() {
  if (!spend()) return;
  S.gold += 18;
  log("Horses, one of the Bastion's exports, were sold for 18 gold.");
  finishAction();
}
function feast() {
  if (S.gold < 12) { log("There is not enough gold for a feast."); render(); return; }
  if (!spend()) return;
  S.gold -= 12; S.prestige = clamp(S.prestige + 2, 0, 9999);
  S.orders.forEach(o => o.favour = clamp(o.favour + 2));
  Object.keys(S.realms).forEach(id => { if (S.realms[id].ally) S.realms[id].rel = clamp(S.realms[id].rel + 2); });
  log("A feast was held at Varian Citadel. The orders and your allies enjoyed it.");
  finishAction();
}
function patronOrder(name) {
  if (S.gold < 10) { log("There is not enough gold to patronise an order."); render(); return; }
  if (!spend()) return;
  S.gold -= 10; bumpOrder(name, 8);
  log("You patronised the " + name + ". Its favour rose.");
  finishAction();
}
function backCandidate(orderName) {
  if (S.backing === orderName) return;
  if (!spend()) return;
  S.backing = orderName;
  bumpOrder(orderName, 3);
  log("You let it be known that you favour the " + orderName + "'s candidate for the succession.");
  finishAction();
}
function promoteCandidate(orderName) {
  if (S.gold < 6) { log("There is not enough gold to promote a candidate."); render(); return; }
  if (!spend()) return;
  S.gold -= 6;
  const c = S.candidates.find(x => x.order === orderName); if (c) c.backing++;
  log("Gifts and good words went out for the " + orderName + "'s candidate.");
  finishAction();
}

/* diplomacy */
function realm(id) { return S.realms[id]; }
function envoy(id) {
  if (S.gold < RULES.envoyCost) { log("There is not enough gold to send an envoy."); render(); return; }
  if (!spend()) return;
  S.gold -= RULES.envoyCost;
  const r = realm(id); r.known = true;
  const gain = 6 + ri(5) + (order("Bastion Outriders").favour > 60 ? 2 : 0);
  r.rel = clamp(r.rel + gain);
  if (r.rival && r.rel >= 55) { r.rival = false; log(shortName(BY_ID[id]) + " is no longer treated as a rival at court."); }
  log("An envoy, escorted by Bastion Outriders, went to " + BY_ID[id].name + ". Relations rose by " + gain + ".");
  finishAction();
}
function proposeAlliance(id) {
  const r = realm(id);
  if (r.ally) return;
  if (!spend()) return;
  r.known = true;
  const chance = (r.rel - 40) / 50 + S.prestige / 400;
  if (r.rel >= RULES.allyThreshold - 10 && rnd() < chance + 0.25) {
    r.ally = true; r.rival = false; r.rel = clamp(r.rel + 8); S.prestige = clamp(S.prestige + 4, 0, 9999);
    log(BY_ID[id].name + " accepted an alliance with the Bastion.");
  } else {
    r.rel = clamp(r.rel - 3);
    log(BY_ID[id].name + " declined the alliance for now. Relations need to be warmer.");
  }
  finishAction();
}
function breakAlliance(id) {
  const r = realm(id); if (!r.ally) return;
  if (!spend()) return;
  r.ally = false; r.rel = clamp(r.rel - 15); S.prestige = clamp(S.prestige - 3, 0, 9999);
  log("The alliance with " + BY_ID[id].name + " was ended.");
  finishAction();
}
function offerBetrothal(id) {
  const r = realm(id);
  if (S.house.betrothal || S.house.spouse) { log("The ruling house already has a betrothal or marriage."); render(); return; }
  if (!spend()) return;
  r.known = true;
  if (r.rel >= RULES.pactThreshold && !r.rival) {
    S.house.betrothal = { realm: id, season: S.turn };
    r.pact = "betrothed"; r.rel = clamp(r.rel + 6);
    log(BY_ID[id].name + " accepted a betrothal with the ruling house of the Bastion. The wedding can now be held.");
  } else {
    r.rel = clamp(r.rel - 2);
    log(BY_ID[id].name + " did not accept the betrothal offer. Relations there are not warm enough.");
  }
  finishAction();
}
function holdWedding() {
  const b = S.house.betrothal; if (!b) return;
  if (S.gold < 15) { log("A wedding needs 15 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 15;
  S.house.spouse = { realm: b.realm }; S.house.betrothal = null;
  const r = realm(b.realm); r.pact = "married"; r.rel = clamp(r.rel + 10);
  S.prestige = clamp(S.prestige + 5, 0, 9999);
  log("The wedding with the ruling house of " + BY_ID[b.realm].name + " was held at Varian Citadel.");
  finishAction();
}
function cancelBetrothal() {
  const b = S.house.betrothal; if (!b) return;
  if (!spend()) return;
  const r = realm(b.realm); r.pact = null; r.rel = clamp(r.rel - 10);
  S.house.betrothal = null;
  log("The betrothal with " + BY_ID[b.realm].name + " was broken off.");
  finishAction();
}
function answerOffer(i, accept) {
  const o = S.offers[i]; if (!o) return;
  const r = realm(o.realm);
  if (accept) {
    if (o.kind === "alliance") { r.ally = true; r.rival = false; r.rel = clamp(r.rel + 8); S.prestige = clamp(S.prestige + 3, 0, 9999); log("You accepted an alliance offered by " + BY_ID[o.realm].name + "."); }
    else if (o.kind === "betrothal") {
      if (S.house.betrothal || S.house.spouse) { r.rel = clamp(r.rel - 2); log("The ruling house already has a betrothal or marriage, so the offer from " + BY_ID[o.realm].name + " was declined."); }
      else { S.house.betrothal = { realm: o.realm, season: S.turn }; r.pact = "betrothed"; r.rel = clamp(r.rel + 6); log("You accepted a betrothal offered by " + BY_ID[o.realm].name + "."); }
    }
  } else {
    r.rel = clamp(r.rel - 4);
    log("You declined the " + o.kind + " offered by " + BY_ID[o.realm].name + ".");
  }
  S.offers.splice(i, 1);
  save(); render();
}

/* ---------- season flow ---------- */
function endSeason() {
  if (S.event || S.election || S.over) return;
  S.event = makeEvent();
  save(); render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function resolveEvent(i) {
  const ev = S.event; if (!ev) return;
  const c = ev.choices[i];
  if (c.cost && S.gold < c.cost) { log("That choice needs " + c.cost + " gold."); render(); return; }
  c.apply();
  if (ev.rumourKey) S.usedRumours.push(ev.rumourKey);
  S.event = null;
  advanceTime();
}

function advanceTime() {
  S.gold = Math.max(0, S.gold);
  maybeForeignOffer();
  driftRelations();
  S.season++;
  S.turn++;
  let electionNext = false;
  if (S.season >= 4) { S.season = 0; S.year++; electionNext = yearEnd(); }
  S.actionsLeft = RULES.actionsPerSeason;
  const allies = Object.values(S.realms).filter(r => r.ally).length;
  const income = RULES.income + Math.min(6, allies * 2);
  S.gold += income;
  log("A new season begins. Taxes brought in " + income + " gold" + (allies ? " (including trade with " + allies + " allied realm" + (allies > 1 ? "s" : "") + ")" : "") + ".");
  if (electionNext) { startElection(electionNext); return; }
  save(); render();
}

function driftRelations() {
  Object.values(S.realms).forEach(r => {
    if (r.ally) r.rel = clamp(r.rel + 1);
    else if (r.rel > 50) r.rel = clamp(r.rel - 1);
    if (r.rival && r.rel > 25 && rnd() < 0.2) r.rel = clamp(r.rel - 1);
  });
}

function maybeForeignOffer() {
  if (S.offers.length >= 3) return;
  const ids = Object.keys(S.realms).filter(id => { const r = S.realms[id]; return r.known && !r.rival && r.rel >= 62; });
  if (!ids.length || rnd() > 0.35) return;
  const id = pick(ids);
  const r = S.realms[id];
  if (S.offers.find(o => o.realm === id)) return;
  let kind = null;
  if (!r.ally) kind = "alliance";
  else if (!S.house.betrothal && !S.house.spouse && r.pact !== "married") kind = "betrothal";
  if (!kind) return;
  if (kind === "betrothal" && (S.house.betrothal || S.house.spouse)) return;
  S.offers.push({ realm: id, kind });
  log(BY_ID[id].name + " has sent an offer of " + (kind === "alliance" ? "alliance" : "betrothal") + ". See the Diplomacy tab.");
}

function yearEnd() {
  S.ruler.age++;
  S.orders.forEach(o => o.headAge++);
  if (S.house.spouse && S.house.children.length < 4 && rnd() < 0.45) {
    const child = { name: gameName(ri(1000000)), born: S.year };
    S.house.children.push(child);
    log("A child, " + child.name + ", was born to the ruling house.");
  }
  foreignSuccession();
  checkOrderHeads();
  const age = S.ruler.age;
  const deathChance = age < 55 ? 0.01 : 0.02 + (age - 55) * 0.006;
  if (rnd() < deathChance) return S.ruler.name + " has died at " + age;
  if (age >= RULES.retireAge) return S.ruler.name + " has reached " + age + ", the age at which the council elects a new monarch";
  if (age === RULES.retireAge - 3) log("The court notes that " + S.ruler.name + " is approaching the age at which the council elects a new monarch. Candidates are being weighed.");
  return false;
}

function checkOrderHeads() {
  if (S.orderHeadPending) return;
  const old = S.orders.filter(o => o.name !== "Order of Law" && o.headAge >= 72);
  if (old.length && rnd() < 0.6) { S.orderHeadPending = old[0].name; S.flags.orderHeadEvent = true; }
}

function foreignSuccession() {
  COUNTRIES.forEach(c => {
    if (c.id === KUL) return;
    const r = S.realms[c.id];
    const st = c.succession;
    let chance = 0.03;
    if (st.label === "Lottery") chance = 1;
    else if (/Contest|Elect|Chosen|Trial|Meritocratic/i.test(st.label)) chance = 0.06;
    if (c.name.startsWith("Cataviedo")) chance = 0.05;
    if (!c.ruler || /^(none|unknown|formerly|contested)\b/i.test(c.ruler)) return;
    if (st.label === "Regency") return;
    if (rnd() >= chance) return;
    r.reigns++;
    const who = shortName(c);
    let text;
    if (st.label === "Lottery") { r.ruler = "A new year's figurehead nobles, drawn by lot"; text = who + " drew a new batch of figurehead nobles by lot for the year."; }
    else if (/Elect/i.test(st.label)) { r.ruler = "A newly elected ruler"; text = who + " elected a new ruler."; }
    else if (/Contest/.test(st.label)) { r.ruler = "The winner of the latest contest"; text = who + " chose a new ruler by contest."; }
    else if (/Trial/.test(st.label)) { r.ruler = "A successor who passed the trial"; text = who + " has a new ruler who passed its trial of succession."; }
    else if (/Elder Fey/.test(st.label)) { r.ruler = "A new ruler chosen by the Elder Fey"; text = "The Elder Fey chose a new ruler for " + who + "."; }
    else if (/Meritocratic/.test(st.label)) { r.ruler = "A newly voted High King"; text = who + " voted in a new High King after debate."; }
    else if (c.name.startsWith("Cataviedo")) { r.ruler = "A successor from among the late king's children"; text = "Cataviedo's ancient king has died. With no appointed heir, the succession among his children is unsettled, and a successor has emerged."; }
    else if (st.label === "Heir not yet appointed") { return; }
    else { r.ruler = "An unnamed heir"; text = who + " passed to an heir."; }
    r.lastChange = "Year " + S.year;
    if (r.known || rnd() < 0.12) log(text);
    if (r.pact === "married" || r.pact === "betrothed") { r.rel = clamp(r.rel - 5); log("The change of ruler in " + who + " cools the marriage tie a little."); }
  });
}

/* ---------- events ---------- */
function knownIds() { return Object.keys(S.realms).filter(id => S.realms[id].known); }

function makeEvent() {
  const pool = [];
  const add = (w, f) => pool.push({ w, f });
  add(3, evOrderHead);
  add(3, evRunawayDaughter);
  add(3, evCrumona);
  add(2, evStalemate);
  add(2, evIngeralia);
  add(3, evResentment);
  add(2, evHorses);
  add(2, evAssassinWhisper);
  add(2, evKnightLandholders);
  add(2, evMinorOrders);
  add(3, evForeignRumour);
  add(2, evRivalRealm);
  add(2, evAllyRequest);
  add(2, evHeirTalk);
  add(2, evSuccessionAbroad);
  add(1, evRoads);
  add(2, evOutsideThreat);
  if (S.flags.orderHeadEvent) add(8, evOrderHead);
  for (let tries = 0; tries < 14; tries++) {
    const total = pool.reduce((a, p) => a + p.w, 0);
    let x = rnd() * total;
    for (const p of pool) { x -= p.w; if (x <= 0) { const ev = p.f(); if (ev) return ev; break; } }
  }
  return evHorses();
}

function E(title, text, choices, source, rumourKey) { return { title, text, choices, source, rumourKey }; }
function ch(label, apply, cost) { return { label, apply, cost }; }

function evOrderHead() {
  S.flags.orderHeadEvent = false;
  const name = S.orderHeadPending || pick(S.orders.filter(o => o.name !== "Order of Law")).name;
  const done = () => { const o = order(name); o.headAge = 45; o.headChanges++; S.orderHeadPending = null; };
  return E("A new head of a major knight company",
    "Rumour has it that a new head of one of the major knightly orders will be announced soon, for the current head is growing very old. The " + name + " is watching closely to see how the crown handles the matter.",
    [
      ch("Let the order choose its own head", () => { bumpOrder(name, 6); done(); log("The " + name + " chose its own new head. The order approved."); }),
      ch("Have the council confirm a head", () => { S.orders.forEach(o => o.favour = clamp(o.favour + 2)); done(); log("The council confirmed the new head of the " + name + "."); }),
      ch("Name a head yourself", () => { S.prestige = clamp(S.prestige + 4, 0, 9999); bumpOrder(name, -6); S.orders.forEach(o => o.favour = clamp(o.favour - 1)); done(); log("You named the new head of the " + name + ". Prestige rose, but the orders cooled."); })
    ], "Kulvarian Bastion rumour: \"a new head of a major knight company will be announced soon as the current head is quite old.\"");
}
function evRunawayDaughter() {
  if (S.flags.daughterDone) return null;
  return E("A rumour of a daughter who left",
    "A quiet rumour says that a daughter of one of the great knightly families is not dead, as her family claims, but abandoned her duty and ran away. No one names her or her family, and most people think the tale untrue.",
    [
      ch("Leave the rumour alone", () => { log("You left the rumour of the runaway daughter alone."); }),
      ch("Have the Order of the Raven look quietly (5 gold)", () => { S.gold -= 5; bumpOrder("Order of the Raven", 3); S.flags.daughterDone = true; log("The Raven looked into the rumour quietly. Nothing was announced."); }, 5),
      ch("Publicly deny it and praise duty", () => { S.prestige = clamp(S.prestige + 2, 0, 9999); bumpOrder("Order of the Valkyrie", 2); S.flags.daughterDone = true; log("The crown praised duty and dismissed the rumour. Abandoning duty is held in contempt in the Bastion."); })
    ], "Kulvarian Bastion rumour: \"a daughter of a major knight family is not dead but has abandoned her duty and run away.\"");
}
function evCrumona() {
  const id = idByName("Crumona"); const r = realm(id);
  return E("Crumona and Sabran's legacy",
    "Word comes from Crumona, the Star Warden Hold, of renewed argument over Sabran's memory. The Star Wardens and the Bastion hold different ideas of Sabran's legacy and of how his deeds should be understood.",
    [
      ch("Answer with a formal letter", () => { r.rel = clamp(r.rel + 4); r.known = true; S.prestige = clamp(S.prestige + 1, 0, 9999); log("A formal letter went to Crumona."); }),
      ch("Invite a Star Warden delegation to debate (8 gold)", () => { S.gold -= 8; r.rel = clamp(r.rel + 9); r.known = true; bumpOrder("Order of the Shining Star", 2); log("Star Wardens debated Sabran's legacy at Varian Citadel. Relations warmed."); }, 8),
      ch("Ignore the dispute", () => { r.rel = clamp(r.rel - 3); log("The dispute with Crumona was left unanswered."); })
    ], "Crumona rivalry: \"In conflict with the Kulvarian Bastion, as they have different ideas of Sabran's legacy and how to interpret his actions.\"");
}
function evStalemate() {
  const rs = ["Livso","Soliv","Vilos"].map(n=>realm(idByName(n))).filter(Boolean);
  return E("Memory of the Crusade of Peace",
    "Some 324 years ago a Kulvarian Knight King led a Crusade of Peace into the Grand Stalemate, where Livso, Soliv and Vilos have been locked in conflict for centuries. The crusade was turned back by the combined effort of all three. Now envoys from that region ask what the Bastion wants there today.",
    [
      ch("Offer clerics of peace and mediation, not knights", () => { rs.forEach(r=>{r.rel = clamp(r.rel + 6); r.known = true;}); log("The Bastion offered mediation, not a crusade, to the Grand Stalemate."); }),
      ch("Send knights to observe the ceremonial contests (6 gold)", () => { S.gold -= 6; rs.forEach(r=>{r.rel = clamp(r.rel + 3); r.known = true;}); S.prestige = clamp(S.prestige + 2, 0, 9999); log("Kulvarian knights watched the ceremonial contests at the contested triple border."); }, 6),
      ch("Stay out of it", () => { log("The Bastion stayed out of the Grand Stalemate."); })
    ], "The Grand Stalemate history: \"324 years ago The Kulvarian Crusade of Peace... The crusade was rebuffed by a combined effort.\"");
}
function evIngeralia() {
  const id = idByName("Ingeralia"); const r = realm(id);
  return E("Ingeralia and an old exile",
    "Ingeralia, the Celestial Host, was united 643 years ago under Ivgar Adar, a knightly ruler who had been exiled from the lands of the Kulvarian Bastion. Its court has not forgotten that history, and a delegation asks how the Bastion looks upon Ingeralia now.",
    [
      ch("Welcome them as fellow knights", () => { r.rel = clamp(r.rel + 6); r.known = true; log("Ingeralia's delegation was welcomed as fellow knights."); }),
      ch("Propose a betrothal between the houses", () => { r.known = true; if (!S.house.betrothal && !S.house.spouse && r.rel >= 45) { S.house.betrothal = { realm: id, season: S.turn }; r.pact = "betrothed"; r.rel = clamp(r.rel + 6); log("Ingeralia accepted a betrothal with the ruling house."); } else { r.rel = clamp(r.rel + 2); log("The talk of a betrothal with Ingeralia went nowhere for now."); } }),
      ch("Keep a cool distance", () => { r.rel = clamp(r.rel - 3); log("The Bastion kept its distance from Ingeralia."); })
    ], "Ingeralia history: \"the land that was to become Ingeralia was united under knightly ruler Ivgar Adar, a powerful yet exiled from the Kulvarian Bastion area.\"");
}
function evResentment() {
  return E("Those who resent the Kulvarians",
    "Travellers say that in lands which never had Sabran's favour, or which resisted his unification, the Kulvarian knights are still called invaders, nosy do-gooders and moralizers.",
    [
      ch("Send the Outriders as escorts and envoys", () => { S.prestige = clamp(S.prestige + 3, 0, 9999); bumpOrder("Bastion Outriders", 4); const ids = Object.keys(S.realms).filter(id => S.realms[id].rel < 45); if (ids.length) { const id = pick(ids); S.realms[id].rel = clamp(S.realms[id].rel + 5); S.realms[id].known = true; log("Outriders went out as escorts to " + BY_ID[id].name + ". The Bastion looked less distant."); } else log("Outriders went out as escorts. The Bastion looked less distant."); }),
      ch("Answer proudly that the Bastion carries on Sabran's ideals", () => { S.prestige = clamp(S.prestige + 3, 0, 9999); bumpOrder("Order of the Shining Star", 3); log("The crown answered proudly. At home this pleased the Shining Star."); }),
      ch("Say nothing", () => { S.prestige = clamp(S.prestige - 2, 0, 9999); log("The court said nothing."); })
    ], "Kulvarian Bastion rivalry: \"Regions that did not have the favour of Sabran, or who resisted more heavily in his goal to unite the land tend to resent the Kulvarians.\"");
}
function evHorses() {
  return E("Horses for export",
    "The Bastion is known abroad for the horses it breeds and the knights it trains. A foreign buyer has come to the studs and offers a fair price for this season's horses.",
    [
      ch("Sell them", () => { S.gold += 18; log("Horses were sold. The treasury grew."); }),
      ch("Keep them for the orders", () => { S.knights += 3; bumpOrder("Order of the Dragoons", 3); log("The horses stayed with the orders."); }),
      ch("Give them as gifts to an ally", () => { const a = Object.keys(S.realms).filter(id => S.realms[id].ally); if (a.length) { const id = pick(a); S.realms[id].rel = clamp(S.realms[id].rel + 6); log("Horses were given to " + BY_ID[id].name + "."); } else { S.knights += 2; log("There was no ally to receive the horses, so they stayed with the orders."); } })
    ], "Kulvarian Bastion exports: \"Horses, knights\".");
}
function evAssassinWhisper() {
  return E("Whispers in dark rooms",
    "In dark rooms, some whisper of an organisation of knight-assassins that removes \"inconvenient\" or \"embarrassing\" knights. There are also rumours of secret sects within the Order of Law. Such things are taboo, and never spoken of in polite company.",
    [
      ch("Refuse to hear of it", () => { S.orders.forEach(o => o.favour = clamp(o.favour + 1)); log("The crown refused to hear the whispers. The orders appreciated the discretion."); }),
      ch("Ask the Order of Law to investigate quietly", () => { bumpOrder("Order of Law", 5); S.prestige = clamp(S.prestige - 1, 0, 9999); log("The Order of Law investigated quietly. Nothing was said aloud."); }),
      ch("Speak of it openly in council", () => { S.orders.forEach(o => o.favour = clamp(o.favour - 4)); S.prestige = clamp(S.prestige + 1, 0, 9999); log("Speaking of the taboo in council shocked the orders."); })
    ], "Kulvarian Bastion culture notes on whispered knight assassins and rumoured secret sects within the Order of Law.");
}
function evKnightLandholders() {
  return E("Only knights can be landholders",
    "A family whose knight has died asks whether a sibling who manages the holdings, but is not a knight, may keep the land. In the Bastion, only knights may hold land.",
    [
      ch("Uphold the custom", () => { bumpOrder("Order of Law", 3); bumpOrder("Order of the Shield", 2); log("The custom was upheld: only knights can be landholders."); }),
      ch("Let the family present a new knight first", () => { S.knights += 1; log("The family presented a new knight, and the holdings stayed with them."); }),
      ch("Make an exception", () => { S.gold += 6; S.orders.forEach(o => o.favour = clamp(o.favour - 3)); log("An exception was made. The orders disapproved."); })
    ], "Kulvarian Bastion culture: \"Only knights can be landholders.\"");
}
function evMinorOrders() {
  return E("A minor order petitions the council",
    "Minor knightly orders are permitted in the Bastion, but none has a representative on the council. A minor order now asks to be heard.",
    [
      ch("Hear them, without a council seat", () => { S.prestige = clamp(S.prestige + 2, 0, 9999); log("The minor order was heard, but the council stayed as it is."); }),
      ch("Give them escort duty for travellers", () => { S.knights += 2; bumpOrder("Bastion Outriders", 2); log("The minor order took up escort duty."); }),
      ch("Turn them away", () => { S.prestige = clamp(S.prestige - 1, 0, 9999); log("The minor order was turned away."); })
    ], "Kulvarian Bastion culture: \"Minor knightly orders are allowed to exist, but do not have a representative on the council.\"");
}
function rumourRealms() {
  return COUNTRIES.filter(c => c.id !== KUL && c.rumour && c.rumour.length > 20 && c.rumour.length < 420 && !S.usedRumours.includes(c.id));
}
function evForeignRumour() {
  const list = rumourRealms(); if (!list.length) return null;
  const c = pick(list); const r = realm(c.id);
  return E("Rumour from " + shortName(c),
    "Travellers bring a rumour from " + c.name + ": " + c.rumour.replace(/\n/g, " "),
    [
      ch("Send an envoy to learn more (8 gold)", () => { S.gold -= 8; r.known = true; r.rel = clamp(r.rel + 5); log("An envoy went to " + c.name + " to learn more about the rumour."); }, 8),
      ch("Note it in the court records", () => { r.known = true; log("The rumour from " + c.name + " was noted. The realm is now listed among known realms."); }),
      ch("Pay it no mind", () => { log("The rumour from " + c.name + " was ignored."); })
    ], c.name + " rumour.", c.id);
}
function evRivalRealm() {
  const ids = Object.keys(S.realms).filter(id => S.realms[id].rival);
  if (!ids.length) return null;
  const id = pick(ids);
  const r = realm(id); const c = BY_ID[id];
  return E("Tension with " + shortName(c),
    "Relations with " + c.name + " are cool." + (c.id === idByName("Crumona") ? " The Star Wardens and the Bastion read Sabran's legacy differently, and neither side hides it." : ""),
    [
      ch("Send gifts with an envoy (12 gold)", () => { S.gold -= 12; r.rel = clamp(r.rel + 8); r.known = true; if (r.rel >= 55) r.rival = false; log("Gifts went to " + c.name + "."); }, 12),
      ch("Show the strength of the knights", () => { S.knights = Math.max(0, S.knights - 2); r.rel = clamp(r.rel - 4); S.prestige = clamp(S.prestige + 3, 0, 9999); log("The Bastion showed its strength toward " + c.name + ". Prestige rose, relations fell."); }),
      ch("Wait", () => { log("The court waited on " + c.name + "."); })
    ], "Rivalry notes.");
}
function evAllyRequest() {
  const ids = Object.keys(S.realms).filter(id => S.realms[id].ally);
  if (!ids.length) return null;
  const id = pick(ids); const r = realm(id);
  return E("An ally asks for help",
    BY_ID[id].name + ", an ally of the Bastion, asks for knights to help with a trouble of their own.",
    [
      ch("Send knights (5 knights)", () => { if (S.knights >= 5) { S.knights -= 5; r.rel = clamp(r.rel + 8); S.prestige = clamp(S.prestige + 3, 0, 9999); log("Knights went to help " + BY_ID[id].name + "."); } else { r.rel = clamp(r.rel - 3); log("The Bastion had too few knights to send."); } }),
      ch("Send gold instead (15 gold)", () => { S.gold -= 15; r.rel = clamp(r.rel + 5); log("Gold went to " + BY_ID[id].name + "."); }, 15),
      ch("Decline", () => { r.rel = clamp(r.rel - 8); log("The Bastion declined to help " + BY_ID[id].name + "."); })
    ], "Alliance game mechanic.");
}
function evHeirTalk() {
  const top = rankedCandidates()[0];
  return E("Talk of the succession",
    "Since the council elects the monarch, the orders talk often about who might follow. Right now the leading candidate is the one put forward by the " + top.c.order + "." + (S.ruler.age >= RULES.retireAge - 5 ? " The monarch's age makes the talk louder." : ""),
    [
      ch("Praise the council's right to choose", () => { S.orders.forEach(o => o.favour = clamp(o.favour + 2)); log("The crown praised the council's right to elect the monarch."); }),
      ch("Speak well of the leading candidate", () => { bumpOrder(top.c.order, 4); top.c.backing++; log("The crown spoke well of the " + top.c.order + "'s candidate."); }),
      ch("Remind the court that the reign continues", () => { S.prestige = clamp(S.prestige + 2, 0, 9999); log("The crown reminded the court that the reign continues."); })
    ], "Kulvarian Bastion government: elected monarchy by a council of the knightly orders.");
}
function evSuccessionAbroad() {
  const ids = knownIds().filter(id => S.realms[id].reigns > 0);
  if (!ids.length) return null;
  const id = pick(ids); const r = realm(id); const c = BY_ID[id];
  return E("A new ruler in " + shortName(c),
    c.name + " has a new ruler: " + r.ruler + ". How it was chosen: " + c.succession.label + ". " + c.succession.desc,
    [
      ch("Send congratulations and gifts (10 gold)", () => { S.gold -= 10; r.rel = clamp(r.rel + 7); log("Congratulations went to the new ruler of " + c.name + "."); }, 10),
      ch("Send a formal greeting", () => { r.rel = clamp(r.rel + 3); log("A formal greeting went to " + c.name + "."); }),
      ch("Wait and see", () => { log("The court waited to see the new ruler of " + c.name + "."); })
    ], "Succession notes for " + c.name + ".");
}
function evRoads() {
  return E("Sabran's roads",
    "Sabran's code guaranteed the right of travel, and the Bastion works with its close allies to keep the land united as far as it can. Merchants now ask for knights to escort travellers on the roads.",
    [
      ch("Send the Outriders to escort travellers", () => { bumpOrder("Bastion Outriders", 4); S.prestige = clamp(S.prestige + 2, 0, 9999); const k = knownIds(); if (k.length) { const id = pick(k); S.realms[id].rel = clamp(S.realms[id].rel + 3); } log("Outriders escorted travellers on the roads."); }),
      ch("Ask allies to share the duty", () => { const a = Object.keys(S.realms).filter(id => S.realms[id].ally); a.forEach(id => S.realms[id].rel = clamp(S.realms[id].rel + 2)); S.gold += 5; log("Allies shared the duty of guarding travellers."); }),
      ch("Leave it to others", () => { S.prestige = clamp(S.prestige - 2, 0, 9999); log("The roads were left to others."); })
    ], "History of Axran (Sabran code, right of travel) and Kulvarian history (\"Working with close allies to try to unite the land\").");
}
function evOutsideThreat() {
  return E("News of pressure from outside Axran",
    "In the past, the states of Axran have rallied together to defeat nations from beyond Axran that came to seize Axranian land, though such unity tends to fall apart once the threat is gone. Now news arrives of raids and pressure from beyond Axran's borders.",
    [
      ch("Call on allies to stand together", () => { const a = Object.keys(S.realms).filter(id => S.realms[id].ally); if (a.length) { a.forEach(id => S.realms[id].rel = clamp(S.realms[id].rel + 4)); S.prestige = clamp(S.prestige + 4, 0, 9999); log("The Bastion and its allies agreed to stand together."); } else { S.prestige = clamp(S.prestige + 1, 0, 9999); log("The Bastion called for unity, but has no allies yet."); } }),
      ch("Strengthen the Order of the Shield (10 gold)", () => { S.gold -= 10; bumpOrder("Order of the Shield", 6); S.knights += 3; log("The Order of the Shield was strengthened."); }, 10),
      ch("Treat it as someone else's problem", () => { log("The court treated the news as someone else's problem."); })
    ], "History of Axran: states rally against non-Axranian invaders.");
}

/* ---------- rendering ---------- */
let TABS = [["court","Court"],["council","Council & Succession"],["house","House & Heirs"],["diplomacy","Diplomacy"],["realms","Realms"],["map","Map"],["chronicle","Chronicle"]];

function render() {
  renderHeader();
  document.getElementById("tabs").innerHTML = TABS.map(([k, l]) => '<button class="' + (ui.tab === k ? "on" : "") + '" data-tab="' + k + '">' + l + (k === "diplomacy" && S.offers.length ? " (" + S.offers.length + ")" : "") + '</button>').join("");
  document.querySelectorAll("nav.tabs button").forEach(b => b.onclick = () => { ui.tab = b.dataset.tab; render(); window.scrollTo({ top: 0 }); });
  const m = document.getElementById("main");
  if (ui.tab === "court") m.innerHTML = viewCourt();
  else if (ui.tab === "council") m.innerHTML = viewCouncil();
  else if (ui.tab === "house") m.innerHTML = viewHouse();
  else if (ui.tab === "diplomacy") m.innerHTML = viewDiplomacy();
  else if (ui.tab === "realms") m.innerHTML = viewRealms();
  else if (ui.tab === "map") m.innerHTML = viewMap();
  else m.innerHTML = viewChronicle();
  bindMain();
  renderModal();
}

function renderHeader() {
  document.getElementById("rulerLine").textContent = axranDisplayCopy(S.ruler.name) + " · Varian Citadel · age " + S.ruler.age + " · " + dateLabel();
  const allies = Object.values(S.realms).filter(r => r.ally).length;
  document.getElementById("stats").innerHTML = [
    [dateLabel(), "Season " + S.turn],
    [S.gold, "Gold"],
    [S.knights, "Knights"],
    [S.prestige, "Prestige"],
    [councilUnity(), "Council favour"],
    [allies, "Allies"],
    [S.actionsLeft, "Actions left"],
    [Object.values(S.realms).filter(r => r.pact).length, "Marriage ties"]
  ].map(([v, k]) => '<div class="stat"><b>' + esc(v) + '</b><span>' + k + '</span></div>').join("");
}

function eventHtml() {
  if (!S.event) return "";
  const ev = S.event;
  return '<section class="card event"><h2>' + esc(ev.title) + '</h2><p>' + esc(ev.text) + '</p>'
    + ev.choices.map((c, i) => '<button class="choice" data-choice="' + i + '"' + (c.cost&&S.gold<c.cost?' disabled title="Insufficient gold"':'') + '>' + esc(c.label) + (c.preview?'<small class="note" style="display:block;font-weight:normal">'+esc(c.preview)+'</small>':'') + '</button>').join("")
    + '</section>';
}

function viewCourt() {
  const dis = !canAct() ? "disabled" : "";
  const acts = [
    ["Hold council", "Spend one action to raise favour with every governing representative.", "holdCouncil"],
    ["Drill the knights", "15 gold and one action increase the forces available to your court.", "drill"],
    ["Host a tournament", "Host a tournament for martial experience and prestige. See Activities and journeys for its current cost.", "tournament"],
    ["Sell horses", "Gain 18 gold.", "sellHorses"],
    ["Hold a feast", "Hold a festival to support the court and its standing. See Activities and journeys for its current cost.", "feast"]
  ];
  return eventHtml()
  + '<section class="card"><h2>This season: ' + dateLabel() + '</h2>'
  + '<p>' + (S.event ? "Resolve the season's event to continue." : S.election ? "The council is electing a new monarch." : "Actions left: " + S.actionsLeft + ".") + ' Council favour averages ' + councilUnity() + '.</p>'
  + '<div class="actions">'
  + acts.map(([l, d, f]) => '<button data-act="' + f + '" ' + dis + '>' + l + '<small>' + d + '</small></button>').join("")
  + '<button class="secondary" data-act="endSeason" ' + (S.event || S.election ? "disabled" : "") + '>End the season<small>Advance the calendar, resolve seasonal income and upkeep, and let foreign courts act.</small></button>'
  + '</div>'
  + '<p class="note">Most decisions use one seasonal action. End the season to collect income, pay upkeep and advance the other courts. Unused actions help your ruler recover. The game saves automatically in this browser.</p>'
  + '</section>'
  + (S.offers.length ? '<section class="card banner"><h2>Offers waiting</h2>' + offersHtml() + '</section>' : "")
  + '<section class="card"><h2>The ruling house</h2>' + houseSummary() + '</section>'
  + '<section class="card"><h2>Latest chronicle</h2><div id="log">' + logHtml(6) + '</div></section>';
}

function offersHtml() {
  return S.offers.map((o, i) => '<div class="row"><span>' + esc(BY_ID[o.realm].name) + ' offers ' + (o.kind === "alliance" ? "an alliance" : "a betrothal") + '.</span>'
    + '<span class="btnrow"><button class="small" data-offer="' + i + '" data-accept="1">Accept</button><button class="small secondary" data-offer="' + i + '" data-accept="0">Decline</button></span></div>').join("");
}

function houseSummary() {
  const h = S.house;
  let tie = "No betrothal or marriage.";
  if (h.betrothal) tie = "Betrothed to the ruling house of " + BY_ID[h.betrothal.realm].name + ".";
  if(h.spouse){const who=h.spouse.name||'a consort';const origin=BY_ID[h.spouse.realm]?.name;tie='Married to '+who+(origin&&h.spouse.realm!==(S.home||KUL)?', from '+origin:'')+'.';}
  if(S.ruler.collectiveOffice)tie='The realm is administered by a governing body, not one ruling family.';
  return '<p><b>' + esc(S.ruler.name) + '</b>' + (S.ruler.collectiveOffice?', governing body':', age '+S.ruler.age) + (S.ruler.order ? ", elected from the " + esc(S.ruler.order) : "") + '.</p>'
    + '<p>' + esc(tie) + '</p>'
    + '<p>Children of the house: ' + (h.children.length ? h.children.map(c => esc(c.name) + " (born Year " + c.born + ")").join(", ") : "none") + '.</p>'
    + '<p class="note">'+(S.home===KUL?'The Bastion is an elected monarchy: children of the ruling house do not inherit the throne, because the council of orders elects the next monarch.':('Succession: '+esc(BY_ID[S.home]?.succession?.label||'Heir')+'. '+esc(BY_ID[S.home]?.succession?.desc||'')))+' Marriage ties are with a realm’s ruling house.</p>';
}

function viewCouncil() {
  const dis = !canAct();
  const ranked = rankedCandidates();
  return eventHtml()
  + '<section class="card"><h2>The council of orders</h2>'
  + S.orders.map(o => '<div class="row"><span><b>' + esc(o.name) + '</b>' + "" + (o.name === "Order of Law" ? ' <span class="tag">answers to the high council</span>' : "") + '<br><span class="note">' + esc(o.motto ? "“" + o.motto + "” · " : "") + esc(o.desc) + '</span>'
      + '<div class="bar"><i style="width:' + o.favour + '%"></i></div></span>'
      + '<span style="text-align:right">' + o.favour + '<br>' + (o.name !== "Order of Law" ? '<button class="small secondary" data-patron="' + esc(o.name) + '" ' + (dis || S.gold < 10 ? "disabled" : "") + '>Patronise (10g)</button>' : "") + '</span></div>').join("")
  + '<p class="note">The council elects the Knight King. Favour measures political support; weak support endangers the reign and strong support helps a candidate. Use Patronise to strengthen a chosen order or Hold council to improve support across the council. The Order of Law mediates disputes and answers to the high council.</p>'
  + '</section>'
  + '<section class="card"><h2>Succession</h2>'
  + '<p>Kulvarian Bastion is an elected monarchy with a council of representatives of the different knightly orders. When the monarch dies or reaches a certain age, the council elects a new monarch.</p>'
  + '<p>Current monarch: <b>' + esc(S.ruler.name) + '</b>, age ' + S.ruler.age + '. ' + (S.backing ? "You currently favour the " + esc(S.backing) + "'s candidate." : "You have not publicly favoured a candidate.") + '</p>'
  + '<h3>Candidates put forward by the orders</h3>'
  + ranked.map(({ c, s }, i) => '<div class="row"><span>' + (i === 0 ? "★ " : "") + '<b>' + esc(c.name) + '</b><br><span class="note">' + esc(c.order) + (S.backing === c.order ? " · favoured by the crown" : "") + (c.backing ? " · promoted " + c.backing + " time" + (c.backing > 1 ? "s" : "") : "") + '</span>'
      + '<div class="bar"><i style="width:' + Math.min(100, s) + '%"></i></div></span>'
      + '<span style="text-align:right">Support ' + s + '<br><span class="btnrow"><button class="small" data-back="' + esc(c.order) + '" ' + (dis || S.backing === c.order ? "disabled" : "") + '>Favour</button><button class="small secondary" data-promote="' + esc(c.order) + '" ' + (dis || S.gold < 6 ? "disabled" : "") + '>Promote (6g)</button></span></span></div>').join("")
  + '<p class="note">Candidates represent the knightly orders, not hereditary heirs. Support reflects order favour, the crown’s endorsement and promotions. Use Favour or Promote before the next election; the council then judges the candidates.</p>'
  + '<h3>Reigns so far</h3>'
  + S.reigns.map(r => '<div class="row"><span>' + esc(r.name) + '<br><span class="note">' + esc(r.how) + '</span></span><span>Year ' + r.from + (r.to ? " to " + r.to : " onward") + '</span></div>').join("")
  + '<div class="btnrow"><button class="secondary small" data-act="abdicate" ' + (S.election ? "disabled" : "") + '>Have the monarch step down and call an election</button></div>'
  + '</section>';
}

function viewHouse() {
  const h = S.house;
  const dis = !canAct() ? "disabled" : "";
  return eventHtml()
  + '<section class="card"><h2>House & heirs</h2>' + houseSummary()
  + '<div class="btnrow">'
  + (h.betrothal ? '<button data-act="holdWedding" ' + (dis || (S.gold < 15 ? "disabled" : "")) + '>Hold the wedding (15 gold)</button><button class="secondary" data-act="cancelBetrothal" ' + dis + '>Break off the betrothal</button>' : "")
  + (!S.ruler.collectiveOffice && !h.betrothal && !h.spouse ? '<button class="secondary" data-tabgo="diplomacy">Offer a betrothal from the Diplomacy tab</button>' : "")
  + '</div></section>'
  + '<section class="card"><h2>Marriage ties and allies</h2>'
  + (Object.entries(S.realms).filter(([id, r]) => r.pact || r.ally).map(([id, r]) => '<div class="row"><span>' + esc(BY_ID[id].name) + '<br>' + (r.ally ? '<span class="tag ally">ally</span>' : "") + (r.pact ? '<span class="tag pact">' + r.pact + '</span>' : "") + '</span><span>' + r.rel + '</span></div>').join("") || "<p class='note'>No allies or marriage ties yet.</p>")
  + '</section>'
  + '<section class="card"><h2>Family customs of the Bastion</h2>'
  + '<p class="lore">The first- or second-born son or daughter is required to join a knight company, while the other sibling or siblings manage the family holdings if they have any, or support the sibling who is knighted.\n\nOnly knights can be landholders.\n\nRules for inheritance differ from order to order, family to family.</p></section>';
}

function realmTags(id) {
  const r = realm(id);
  return (r.ally ? '<span class="tag ally">ally</span>' : "") + (r.rival ? '<span class="tag rival">rival</span>' : "") + (r.pact ? '<span class="tag pact">' + r.pact + "</span>" : "");
}

function viewDiplomacy() {
  const q = ui.dipSearch.toLowerCase();
  let list = COUNTRIES.filter(c => c.id !== KUL);
  if (ui.dipFilter === "known") list = list.filter(c => realm(c.id).known);
  else if (ui.dipFilter === "allies") list = list.filter(c => realm(c.id).ally);
  else if (ui.dipFilter === "rivals") list = list.filter(c => realm(c.id).rival);
  else if (ui.dipFilter === "ties") list = list.filter(c => realm(c.id).pact);
  if (q) list = list.filter(c => (c.name + " " + c.ruler + " " + realm(c.id).ruler).toLowerCase().includes(q));
  list.sort((a, b) => (realm(b.id).known - realm(a.id).known) || realm(b.id).rel - realm(a.id).rel || a.name.localeCompare(b.name));
  const dis = !canAct() ? "disabled" : "";
  return eventHtml()
  + (S.offers.length ? '<section class="card banner"><h2>Offers from other realms</h2>' + offersHtml() + '</section>' : "")
  + '<section class="card"><h2>Diplomacy</h2>'
  + '<div class="filters">'
  + '<input type="search" id="dipSearch" placeholder="Search realms or rulers" value="' + esc(ui.dipSearch) + '">'
  + '<select id="dipFilter">' + [["known","Known realms"],["all","All realms"],["allies","Allies"],["rivals","Rivals"],["ties","Marriage ties"]].map(([v,l]) => '<option value="' + v + '" ' + (ui.dipFilter === v ? "selected" : "") + '>' + l + '</option>').join("") + '</select>'
  + '<span class="note" style="align-self:center">' + list.length + ' shown</span>'
  + '</div>'
  + '<p class="note">Your known realms include established contacts and courts you have approached. Relations run from 0 to 100. Use Envoy to establish contact and improve relations for ' + RULES.envoyCost + ' gold and one action. Select Ally when relations are warm; acceptance also depends on prestige. Betrothal requires relations of ' + RULES.pactThreshold + ' or more, no rivalry and an unmarried ruler; complete the wedding under House.</p>'
  + (list.map(c => { const r = realm(c.id); return '<div class="row"><span><b>' + esc(c.name) + '</b> ' + realmTags(c.id) + '<br><span class="note">' + esc(r.ruler || "No recognised sovereign") + (c.group === "Neighbouring states outside Axran" ? " · outside Axran" : "") + '</span>'
        + '<div class="bar"><i style="width:' + r.rel + '%"></i></div></span>'
      + '<span style="text-align:right; min-width: 120px;">' + (r.known ? r.rel : "?") + '<div class="btnrow" style="justify-content:flex-end">'
        + '<button class="small" data-envoy="' + c.id + '" ' + (dis || (S.gold < RULES.envoyCost ? "disabled" : "")) + '>Envoy</button>'
        + (r.ally ? '<button class="small secondary" data-break="' + c.id + '" ' + dis + '>End alliance</button>' : '<button class="small secondary" data-ally="' + c.id + '" ' + dis + '>Ally</button>')
        + (!S.house.betrothal && !S.house.spouse && r.pact !== "betrothed" && r.pact !== "married" ? '<button class="small secondary" data-betroth="' + c.id + '" ' + dis + '>Betrothal</button>' : "")
        + '<button class="small secondary" data-openrealm="' + c.id + '">Lore</button>'
      + '</div></span></div>'; }).join("") || "<p class='note'>No realms match.</p>")
  + '</section>';
}

function realmCard(c, open) {
  const r = c.id === (S.home||KUL) ? null : realm(c.id);
  const rivals = c.rivals.map(id => BY_ID[id] ? BY_ID[id].name : id);
  const rivalOf = COUNTRIES.filter(o => o.rivals.includes(c.id) && !c.rivals.includes(o.id)).map(o => o.name);
  const kv = [
    ["Ruler", r && r.ruler !== c.ruler ? r.ruler + (c.ruler ? "" : "") : c.ruler],
    ["Capital", c.capital], ["Government", c.government], ["Major species", c.species], ["Major export", c.export],
    ["Alignment", c.alignment], ["Symbol", c.symbol], ["Colours", c.colours], ["Signature food", c.food],
    ["Colonial ruler", c.colonial]
  ].filter(([k, v]) => v);
  return '<details class="realm" data-rid="' + c.id + '" ' + (open ? "open" : "") + '><summary><h4>' + esc(c.name) + ' ' + (r ? realmTags(c.id) : '<span class="tag pact">your realm</span>') + '</h4>'
      + '<span class="note">' + esc(c.ruler || "") + (c.ruler && c.capital ? " · " : "") + esc(c.capital || "") + (c.group === "Neighbouring states outside Axran" ? ' · outside Axran' : "") + '</span></summary>'
    + '<div class="body">'
      + '<div class="kv">' + kv.map(([k, v]) => '<div>' + k + '</div><div>' + esc(v) + '</div>').join("") + '</div>'
      + (c.notes ? '<h3>Lore</h3><p class="lore">' + esc(c.notes) + '</p>' : "")
      + (c.history ? '<h3>History</h3><p class="lore">' + esc(c.history) + '</p>' : "")
      + (c.rivalry ? '<h3>Rivalry</h3><p class="lore">' + esc(c.rivalry) + '</p>' : "")
      + (rivals.length ? '<p><b>Rivals:</b> ' + rivals.map(esc).join("; ") + '</p>' : "")
      + (rivalOf.length ? '<p><b>Named as a rival by:</b> ' + rivalOf.map(esc).join("; ") + '</p>' : "")
      + (c.friendly && c.friendly.length ? '<p><b>Friendly ties:</b> ' + c.friendly.map(id => esc(BY_ID[id].name)).join("; ") + '</p>' : "")
      + (c.rumour ? '<h3>Local rumour</h3><p class="lore">' + esc(c.rumour) + '</p>' : "")
      + (c.culture ? '<h3>Culture and orders</h3><p class="lore">' + esc(c.culture) + '</p>' : "")
      + (c.orderNotes ? '<h3>Orders</h3><p class="lore">' + esc(c.orderNotes) + '</p>' : "")
      + (c.houses ? '<h3>Houses</h3><p class="lore">' + esc(c.houses) + '</p>' : "")
      + '<h3>Succession</h3><p>' + esc(c.succession.label) + '. <span class="note">' + esc(c.succession.desc) + '</span></p>'
      + (r && r.lastChange ? '<p class="note">Last change of ruler: ' + esc(r.lastChange) + '.</p>' : "")
      + (r ? '<div class="btnrow"><button class="small" data-envoy="' + c.id + '" ' + (!canAct() || S.gold < RULES.envoyCost ? "disabled" : "") + '>Send an envoy (' + RULES.envoyCost + ' gold)</button></div>' : "")
    + '</div></details>';
}

function viewRealms() {
  const focused=BY_ID[ui.realmFocus];
  if(focused)return '<section class="card ax-focused-realm"><div class="btnrow"><button class="small secondary" id="realm-directory-back">All realms</button><button class="small secondary" id="realm-my-profile">My realm</button></div><h2>Realm of '+esc(focused.name)+'</h2>'+realmCard(focused,true)+'</section>';
  const q = ui.realmSearch.toLowerCase();
  let list = COUNTRIES.slice();
  if (ui.realmGroup) list = list.filter(c => c.group === ui.realmGroup);
  if (ui.realmFilter === "rivals") list = list.filter(c => c.rivals.length);
  if (ui.realmFilter === "lore") list = list.filter(c => c.succession.lore);
  if (q) list = list.filter(c => [c.name, c.ruler, c.capital, c.government, c.species, c.rivalry, c.notes, c.rumour].join(" ").toLowerCase().includes(q));
  list.sort((a,b)=>a.name.localeCompare(b.name));
  const pageSize=18,pages=Math.max(1,Math.ceil(list.length/pageSize));ui.realmPage=Math.min(Math.max(0,ui.realmPage||0),pages-1);
  const pager='<div class="btnrow"><button class="small secondary" data-realm-page="-1" '+(ui.realmPage===0?'disabled':'')+'>Previous</button><span>Page '+(ui.realmPage+1)+' of '+pages+'</span><button class="small secondary" data-realm-page="1" '+(ui.realmPage>=pages-1?'disabled':'')+'>Next</button></div>';
  const groups = [...new Set(COUNTRIES.map(c => c.group))];
  return '<section class="card">'
    + '<h2>Realms of Axran (' + COUNTRIES.length + ')</h2>'
    + '<div class="filters">'
      + '<input type="search" id="realmSearch" placeholder="Search name, ruler, capital, rivalry..." value="' + esc(ui.realmSearch) + '">'
      + '<select id="realmGroup"><option value="">All realms</option>' + groups.map(g => '<option ' + (ui.realmGroup === g ? "selected" : "") + '>' + esc(g) + '</option>').join("") + '</select>'
      + '<select id="realmFilter">' + [["","All realms"],["rivals","With named rivals"],["lore","Succession described in the realm lore"]].map(([v,l]) => '<option value="' + v + '" ' + (ui.realmFilter === v ? "selected" : "") + '>' + l + '</option>').join("") + '</select>'
    + '</div>'
    + '<div class="btnrow"><button class="small secondary" id="realm-my-profile">My realm</button></div><p class="note">' + list.length + ' matching realms. Choose a realm to open its account.</p>'
    + pager
    + (list.slice(ui.realmPage*pageSize,(ui.realmPage+1)*pageSize).map(c=>'<button class="secondary" style="display:block;width:100%;text-align:left;margin:4px 0" data-openrealm="'+esc(c.id)+'">'+esc(c.name)+'<small>'+esc(c.government||'')+'</small></button>').join("") || "<p class='note'>No realms match.</p>")
    + pager
  + '</section>';
}

function viewMap() {
  const groups = [...new Set(COUNTRIES.map(c => c.group))];
  return '<section class="card">'
    + '<h2>Map of the Fractured Empire</h2>'
    + '<div class="mapbox" id="mapbox"><div><b>Political map</b><br><span class="note" style="color:inherit">When you provide the map of Axran, it can be placed in this panel. Until then the game is fully playable from the lists, and no borders or positions are guessed.</span></div></div>'
    + '<p class="note">Browse the realm list or open Map to locate its territory. A star marks an ally.</p>'
  + '</section>'
  + groups.map(g => '<section class="card"><h3>' + esc(g) + ' (' + COUNTRIES.filter(c => c.group === g).length + ')</h3><div class="chips">'
    + COUNTRIES.filter(c => c.group === g).map(c => '<button data-goto="' + c.id + '">' + esc(c.name) + (c.id !== KUL && realm(c.id).ally ? " ★" : "") + '</button>').join("")
  + '</div></section>').join("");
}

function logHtml(n) {
  const l = n ? S.log.slice(0, n) : S.log;
  return l.map(x => '<p><span class="yr">' + esc(x.t) + '</span><br>' + esc(x.m) + '</p>').join("") || "<p>The court is assembled.</p>";
}
function viewChronicle() {
  return '<section class="card"><h2>Chronicle</h2><div id="log">' + logHtml() + '</div></section>'
  + '<section class="card"><h2>Game options</h2>'
    + '<div class="btnrow"><button class="secondary" data-act="exportSave">Copy save text</button><button class="secondary" data-act="newGame">Start a new game</button></div>'
    + '<p class="note">The game keeps the latest autosave in this browser. Open Game menu to save a named reign, download a portable file, start another campaign or load a previous one.</p>'
    + '<textarea id="saveText" style="width:100%;height:80px;margin-top:6px" placeholder="Save text appears here; paste a save and press Load"></textarea>'
    + '<div class="btnrow"><button class="secondary small" data-act="importSave">Load pasted save</button></div>'
  + '</section>'
  + '';
}

function renderModal() {
  const bg = document.getElementById("modalBg");
  if (!S.election) { bg.hidden = true; document.getElementById("modal").innerHTML = ""; return; }
  const el = S.election;
  bg.hidden = false;
  document.getElementById("modal").innerHTML = '<h2>Election of the next monarch</h2>'
    + '<p>' + esc(el.reason) + '.</p>'
    + '<p>The council of representatives of the knightly orders elects the new monarch. Pick the candidate you want enthroned. A candidate with more support is more likely to be the council\'s own choice; choosing the leading candidate keeps the council content.</p>'
    + el.votes.map((v, i) => '<button class="choice" data-elect="' + esc(v.order) + '">' + (i + 1) + '. <b>' + esc(v.name) + '</b> of the ' + esc(v.order) + ' · support ' + v.score + (S.backing === v.order ? " · favoured by the crown" : "") + '</button>').join("")
    + '<p class="note">The game continues under the elected monarch.</p>';
  document.querySelectorAll("[data-elect]").forEach(b => b.onclick = () => resolveElection(b.dataset.elect));
}

function bindMain() {
  const m = document.getElementById("main");
  m.querySelectorAll("[data-act]").forEach(b => b.onclick = () => doAct(b.dataset.act));
  m.querySelectorAll("[data-choice]").forEach(b => b.onclick = () => resolveEvent(+b.dataset.choice));
  m.querySelectorAll("[data-offer]").forEach(b => b.onclick = () => answerOffer(+b.dataset.offer, b.dataset.accept === "1"));
  m.querySelectorAll("[data-patron]").forEach(b => b.onclick = () => patronOrder(b.dataset.patron));
  m.querySelectorAll("[data-back]").forEach(b => b.onclick = () => backCandidate(b.dataset.back));
  m.querySelectorAll("[data-promote]").forEach(b => b.onclick = () => promoteCandidate(b.dataset.promote));
  m.querySelectorAll("[data-envoy]").forEach(b => b.onclick = () => envoy(b.dataset.envoy));
  m.querySelectorAll("[data-ally]").forEach(b => b.onclick = () => proposeAlliance(b.dataset.ally));
  m.querySelectorAll("[data-break]").forEach(b => b.onclick = () => breakAlliance(b.dataset.break));
  m.querySelectorAll("[data-betroth]").forEach(b => b.onclick = () => offerBetrothal(b.dataset.betroth));
  m.querySelectorAll("[data-tabgo]").forEach(b => b.onclick = () => { ui.tab = b.dataset.tabgo; render(); });
  m.querySelectorAll("[data-openrealm]").forEach(b => b.onclick = () => { ui.tab = "realms"; ui.realmFocus=b.dataset.openrealm; ui.realmSearch = ""; ui.realmGroup = ""; ui.realmFilter = ""; ui.openRealms = {}; ui.openRealms[b.dataset.openrealm] = true; render(); window.scrollTo({ top: 0 }); });
  m.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => { ui.tab = "realms"; ui.realmSearch = ""; ui.realmGroup = ""; ui.realmFilter = ""; ui.openRealms = {}; ui.openRealms[b.dataset.goto] = true; render(); window.scrollTo({ top: 0 }); });
  m.querySelectorAll("details.realm").forEach(d => d.ontoggle = () => { ui.openRealms[d.dataset.rid] = d.open; });
  const keep = (id, set) => { const el = document.getElementById(id); if (!el) return; el.oninput = () => { set(el.value); const pos = el.selectionStart; render(); const n = document.getElementById(id); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }; };
  keep("realmSearch", v => {ui.realmSearch=v;ui.realmPage=0;});
  m.querySelectorAll('[data-realm-page]').forEach(b=>b.onclick=()=>{ui.realmPage=(ui.realmPage||0)+Number(b.dataset.realmPage);render();window.scrollTo({top:0});});
  const back=document.getElementById('realm-directory-back');if(back)back.onclick=()=>{ui.realmFocus=null;render();window.scrollTo({top:0});};
  const my=document.getElementById('realm-my-profile');if(my)my.onclick=()=>{ui.realmFocus=S.home||KUL;render();window.scrollTo({top:0});};
  keep("dipSearch", v => ui.dipSearch = v);
  const rg = document.getElementById("realmGroup"); if (rg) rg.onchange = () => { ui.realmGroup = rg.value; ui.realmPage=0; render(); };
  const rf = document.getElementById("realmFilter"); if (rf) rf.onchange = () => { ui.realmFilter = rf.value; ui.realmPage=0; render(); };
  const df = document.getElementById("dipFilter"); if (df) df.onchange = () => { ui.dipFilter = df.value; render(); };
}

function doAct(a) {
  const f = { holdCouncil, drill, tournament, sellHorses, feast, endSeason, holdWedding, cancelBetrothal }[a];
  if (f) return f();
  if (a === "abdicate") { if (!S.election && confirm("Have " + S.ruler.name + " step down and call a council election?")) startElection(S.ruler.name + " has stepped down"); return; }
  if (a === "newGame") { if (confirm("Start a new game? The current save will be erased.")) { newGame(); render(); } return; }
  if (a === "exportSave") { const t = document.getElementById("saveText"); t.value = JSON.stringify(S); t.select(); return; }
  if (a === "importSave") { const t = document.getElementById("saveText"); try { const s = JSON.parse(t.value); if (s && s.v === 1 && !AxranScope.blocked(s)) { AxranScope.migrate(s); S = s; rngState = s.rng || 3; save(); render(); } else alert("That is not a save for this game."); } catch (e) { alert("Could not read that save."); } return; }
}

/* NPC_DATA loaded before this script. */

/* =====================================================================
   v3: map, roads, house and heirs, intrigue, court positions, disputes,
   traits, factions and more events. All numbers are game rules.
   ===================================================================== */

const MAP_SRC = "__MAP_SRC__";
const MAP_W = 1853, MAP_H = 986;

const TRAITS = ["Bold", "Cautious", "Just", "Ambitious", "Proud", "Gregarious", "Deceitful", "Honest", "Stubborn", "Generous", "Diligent", "Zealous", "Calm", "Wrathful"];
const SKILL_KEYS = ["martial", "diplomacy", "stewardship", "intrigue"];

function genPerson(age, extra) {
  const t = [];
  while (t.length < 2) { const x = pick(TRAITS); if (!t.includes(x)) t.push(x); }
  const p = { name: gameName(ri(1000000) + S.year * 7), age, traits: t,
    skills: { martial: 2 + ri(7), diplomacy: 2 + ri(7), stewardship: 2 + ri(7), intrigue: 2 + ri(7) } };
  return Object.assign(p, extra || {});
}
function ensurePerson(p) {
  if (!p) return p;
  if (!p.traits) { const t = []; while (t.length < 2) { const x = pick(TRAITS); if (!t.includes(x)) t.push(x); } p.traits = t; }
  if (!p.skills) p.skills = { martial: 2 + ri(7), diplomacy: 2 + ri(7), stewardship: 2 + ri(7), intrigue: 2 + ri(7) };
  return p;
}
function traitSkill(traits) {
  const s = { martial: 0, diplomacy: 0, stewardship: 0, intrigue: 0 };
  (traits || []).forEach(t => {
    if (t === "Bold" || t === "Wrathful") s.martial++;
    if (t === "Gregarious" || t === "Generous" || t === "Calm") s.diplomacy++;
    if (t === "Diligent" || t === "Stubborn" || t === "Just") s.stewardship++;
    if (t === "Deceitful" || t === "Ambitious" || t === "Cautious") s.intrigue++;
  });
  return s;
}
function skill(who, key) {
  if (!who || !who.skills) return 4;
  return who.skills[key] + (traitSkill(who.traits)[key] || 0);
}
function personLine(p) {
  if (!p) return "";
  ensurePerson(p);
  return '<b>' + esc(p.name) + '</b>'
    + (p.traits ? ' ' + p.traits.map(t => '<span class="tag">' + esc(t) + '</span>').join("") : "")
    + '<br><span class="note">' + SKILL_KEYS.map(k => k[0].toUpperCase() + k.slice(1) + " " + skill(p, k)).join(" · ") + '</span>';
}

/* ---------- state ---------- */
const POSITIONS = [
  ["marshal", "Marshal of the Orders", "Commands your forces. High martial skill improves drills and shows of force in border disputes."],
  ["envoy", "Envoy-Captain of the Outriders", "Conducts diplomatic missions. High diplomacy improves envoys and negotiations over border disputes."],
  ["steward", "Steward of the Treasury", "Manages the treasury. High stewardship improves income."],
  ["raven", "Whisper-Master", "Oversees the court’s intelligence network. High intrigue improves the chance of successful schemes."],
  ["roads", "Road Warden", "Sees to the upkeep and safety of the Bastion's roads. Stewardship helps the roads."]
];

function ensureV3() {
  if (!S) return;
  const fresh = !S.roads;
  if (!S.roads) S.roads = { condition: 60, patrol: 0, tollDispute: 0, escorts: 0 };
  if (!S.schemes) S.schemes = [];
  if (!S.schemeLog) S.schemeLog = [];
  if (S.secrets == null) S.secrets = 0;
  if (S.suspicion == null) S.suspicion = 0;
  if (!S.positions) S.positions = {};
  if (!S.disputes) S.disputes = [];
  if (!S.wards) S.wards = [];
  if (!S.pastHouses) S.pastHouses = [];
  if (!S.factions) S.factions = {};
  if (!S.house) S.house = { betrothal: null, spouse: null, children: [], marriages: 0 };
  if (!S.house.children) S.house.children = [];
  if (!S.house.siblings) {
    // The notes do not say whether Matilda has siblings. The game gives the starting house two younger siblings (game rule).
    S.house.siblings = fresh && S.reigns.length === 1 && S.ruler.name === "Knight King Matilda the Radiant"
      ? [genPerson(41, { role: "knight", order: "Order of the Griffin", knight: true }), genPerson(38, { role: "holdings", knight: false })]
      : [];
  }
  if (S.house.spouse && !S.house.spouse.name) {
    const sp = genPerson(Math.max(20, S.ruler.age - 3 + ri(6)));
    S.house.spouse.name = sp.name; S.house.spouse.traits = sp.traits; S.house.spouse.skills = sp.skills;
  }
  S.house.children.forEach(c => { if (!c.role) c.role = null; ensurePerson(c); });
  S.house.siblings.forEach(ensurePerson);
  S.wards.forEach(ensurePerson);
  ensurePerson(S.ruler);
  S.candidates.forEach(ensurePerson);
  S.orders.forEach(o => { if (!o.stance) o.stance = "content"; });
  S.v = 3;
}

/* ---------- candidate support with family and traits ---------- */
const _candidateScore = candidateScore;
candidateScore = function(c) {
  ensurePerson(c);
  let s = _candidateScore(c);
  s += Math.round((skill(c, "martial") + skill(c, "diplomacy") - 10) * 0.8);
  if (c.houseMember) s += 4 + familyCouncilSupport();
  if (c.spouseTie) s += 3;
  return Math.round(s);
};
function familyCouncilSupport() {
  // Adult knighted members of the ruling house lend the house's name weight with the council (game rule).
  const members = houseMembers().filter(p => p.knight && personAge(p) >= axPoliticalAge(p));
  return Math.min(8, members.length * 2);
}
function axPoliticalAge(p) { return globalThis.axAgeAdult ? globalThis.axAgeAdult(p) : 16; }
function personAge(p) {
  if (p.born != null) return S.year - p.born;
  return p.age || 0;
}
function houseMembers() {
  const h = S.house;
  return [].concat(h.children || [], h.siblings || []);
}
const _refreshCandidates = refreshCandidates;
refreshCandidates = function() {
  _refreshCandidates();
  S.candidates.forEach(ensurePerson);
  // A knighted adult of the ruling house may stand as their order's candidate. The council still elects.
  const standing = houseMembers().filter(p => p.standsFor && p.knight);
  standing.forEach(p => {
    const c = S.candidates.find(x => x.order === p.order);
    if (c && !c.houseMember) { c.name = p.name; c.houseMember = true; c.traits = p.traits; c.skills = p.skills; }
  });
};

const _resolveElection = resolveElection;
resolveElection = function(orderName) {
  const c = S.candidates.find(x => x.order === orderName);
  const wasHouse = c && c.houseMember;
  const oldHouse = S.house;
  const oldName = S.ruler.name;
  _resolveElection(orderName);
  if (S.election) return;
  ensurePerson(S.ruler);
  if (wasHouse) {
    S.house = oldHouse;
    const m = houseMembers().find(p => p.name === S.ruler.name);
    if (m) { S.ruler.age = personAge(m) || S.ruler.age; S.ruler.traits = m.traits; S.ruler.skills = m.skills; m.standsFor = false; m.becameMonarch = true; }
    S.house.children = S.house.children.filter(p => p.name !== S.ruler.name);
    S.house.siblings = (S.house.siblings || []).filter(p => p.name !== S.ruler.name);
    log(S.ruler.name + " is of the house of " + oldName + ". The house keeps its place at court, though the council, not blood, chose the monarch.");
  } else {
    if ((oldHouse.children || []).length || (oldHouse.siblings || []).length || oldHouse.spouse) {
      S.pastHouses.push({ ruler: oldName, spouse: oldHouse.spouse, children: oldHouse.children || [], siblings: oldHouse.siblings || [] });
    }
    S.house.siblings = [];
  }
  S.house.children.forEach(ensurePerson);
  ensureV3();
  save(); render();
};

/* ---------- roads ---------- */
function roadSafety() {
  const rd = S.roads;
  const out = order("Bastion Outriders");
  const warden = S.positions.roads;
  let s = rd.condition * 0.6 + rd.patrol * 6 + (out ? out.favour / 10 : 5) + (warden ? skill(warden, "stewardship") : 0);
  s -= rd.tollDispute * 5;
  return clamp(s);
}
function roadWord(n) { return n >= 75 ? "well kept" : n >= 50 ? "passable" : n >= 30 ? "worn" : "neglected"; }

function maintainRoads() {
  if (S.gold < 12) { log("Road repairs need 12 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 12;
  const w = S.positions.roads ? Math.round(skill(S.positions.roads, "stewardship") / 3) : 0;
  S.roads.condition = clamp(S.roads.condition + 10 + w);
  if (S.positions.roads) log("The Road Warden oversaw repairs to the Bastion's roads.");
  else log("Workers repaired the Bastion's roads.");
  finishAction();
}
function patrolRoads() {
  if (!spend()) return;
  S.roads.patrol = Math.min(4, S.roads.patrol + 1);
  bumpOrder("Bastion Outriders", 2);
  log("Bastion Outriders patrolled the roads. Travellers are safer for a while.");
  finishAction();
}
function hostRoadKnights() {
  if (S.gold < 8) { log("Hosting the road knights needs 8 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 8;
  S.roads.patrol = Math.min(4, S.roads.patrol + 1);
  S.roads.condition = clamp(S.roads.condition + 3);
  S.prestige = clamp(S.prestige + 2, 0, 9999);
  const roh = idByName("Rohad") || idByName("Rahad");
  if (roh && S.realms[roh]) { S.realms[roh].known = true; S.realms[roh].rel = clamp(S.realms[roh].rel + 5); }
  log("Knights of the road, whose land is ruled by a Road lord, were hosted at the Bastion and rode out on the roads. Sabran blessed his road knights, and interfering with their duties makes one a divine enemy.");
  finishAction();
}
function inviteNothings() {
  if (S.gold < 10) { log("Hiring the Nothings' roadbuilders needs 10 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 10;
  S.roads.condition = clamp(S.roads.condition + 12);
  const n = COUNTRIES.find(c => /Forgotten Principality/.test(c.name));
  if (n && S.realms[n.id]) { S.realms[n.id].known = true; S.realms[n.id].rel = clamp(S.realms[n.id].rel + 4); }
  log("Roadbuilders of the Nothings, who live on the imperial roads in travelling caravans and maintain the Sabranian roadways, worked on the Bastion's roads.");
  finishAction();
}
function settleTollDispute() {
  if (!S.roads.tollDispute) return;
  if (S.gold < 6) { log("Settling the toll complaint needs 6 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 6; S.roads.tollDispute = Math.max(0, S.roads.tollDispute - 1);
  log("The complaint about a toll on travellers was settled. Sabran's law allows free travel.");
  finishAction();
}

/* ---------- intrigue ---------- */
const SCHEMES = {
  secrets: { name: "Gather secrets", seasons: 2, base: 0.55, desc: "Collect compromising knowledge. A successful inquiry grants secrets for later court schemes." },
  sway: { name: "Sway a council order", seasons: 2, base: 0.5, desc: "Quiet persuasion of one order's council representative. Needs 1 secret, or works at lower odds." },
  spread: { name: "Spread a rumour", seasons: 2, base: 0.55, desc: "Spread a rumour about another court to lower its relations with you, or about a council representative to reduce their favour." },
  suppress: { name: "Suppress a rumour", seasons: 1, base: 0.6, desc: "Suppress damaging gossip. Success raises prestige and reduces suspicion." },
  uncover: { name: "Uncover a plot", seasons: 2, base: 0.5, desc: "Investigate threats at your court; success reduces suspicion and may produce a secret." },
  assassins: { name: "Look into the whispered knight-assassins", seasons: 3, base: 0.35, desc: "A discreet inquiry into the taboo whispers. It can only ever turn up rumours." }
};
function schemeChance(sc) {
  const def = SCHEMES[sc.kind];
  let p = def.base + (skill(S.ruler, "intrigue") - 5) * 0.03;
  if (S.positions.raven) p += skill(S.positions.raven, "intrigue") * 0.015;
  p += Math.min(0.1, order("Order of the Raven").favour / 1000);
  if (sc.kind === "sway" && sc.usedSecret) p += 0.15;
  if (sc.kind === "uncover") p += S.suspicion / 400;
  return Math.max(0.1, Math.min(0.9, p));
}
function discoverChance(sc) {
  let p = 0.12 + S.suspicion / 300;
  if (sc.kind === "assassins") p += 0.1;
  if (sc.kind === "suppress") p -= 0.05;
  p -= (skill(S.ruler, "intrigue") - 5) * 0.01;
  return Math.max(0.03, Math.min(0.5, p));
}
function startScheme(kind, target) {
  if (!SCHEMES[kind]) return;
  if (S.schemes.length >= 2) { log("The court can run only two schemes at once."); render(); return; }
  if (S.schemes.find(s => s.kind === kind && s.target === (target || null))) { log("That scheme is already underway."); render(); return; }
  if (!spend()) return;
  const sc = { kind, target: target || null, left: SCHEMES[kind].seasons, total: SCHEMES[kind].seasons, started: S.turn, usedSecret: false };
  if (kind === "sway" && S.secrets > 0) { S.secrets--; sc.usedSecret = true; }
  S.schemes.push(sc);
  log("A scheme began: " + SCHEMES[kind].name.toLowerCase() + (sc.target ? " (" + schemeTargetName(sc) + ")" : "") + ". It takes " + sc.total + " season" + (sc.total > 1 ? "s" : "") + ".");
  finishAction();
}
function schemeTargetName(sc) {
  if (!sc.target) return "";
  if (sc.kind === "sway" || (sc.kind === "spread" && order(sc.target))) return sc.target;
  return BY_ID[sc.target] ? shortName(BY_ID[sc.target]) : sc.target;
}
function cancelScheme(i) {
  const sc = S.schemes[i]; if (!sc) return;
  S.schemes.splice(i, 1);
  log("The scheme to " + SCHEMES[sc.kind].name.toLowerCase() + " was called off.");
  save(); render();
}
function tickSchemes() {
  const done = [];
  S.schemes.forEach(sc => {
    if (rnd() < discoverChance(sc)) { sc.discovered = true; done.push(sc); return; }
    sc.left--;
    if (sc.left <= 0) done.push(sc);
  });
  done.forEach(sc => {
    S.schemes = S.schemes.filter(x => x !== sc);
    const label = SCHEMES[sc.kind].name.toLowerCase() + (sc.target ? " (" + schemeTargetName(sc) + ")" : "");
    if (sc.discovered) {
      S.suspicion = clamp(S.suspicion + 12);
      S.prestige = clamp(S.prestige - 4, 0, 9999);
      if (sc.kind === "sway" && order(sc.target)) bumpOrder(sc.target, -8);
      else S.orders.forEach(o => o.favour = clamp(o.favour - 2));
      if (sc.kind === "spread" && sc.target && S.realms[sc.target]) S.realms[sc.target].rel = clamp(S.realms[sc.target].rel - 8);
      if (sc.kind === "assassins") { S.orders.forEach(o => o.favour = clamp(o.favour - 3)); log("The discreet inquiry into the whispered knight-assassins was noticed. Nothing was proven, but speaking of the taboo is never welcome, and the orders cooled."); }
      else log("The scheme to " + label + " was discovered. Prestige and council favour suffered.");
      S.schemeLog.unshift(dateLabel() + ": " + label + " was discovered.");
      return;
    }
    const ok = rnd() < schemeChance(sc);
    if (sc.kind === "secrets") {
      if (ok) { S.secrets += 1 + (rnd() < 0.3 ? 1 : 0); log("Secrets were gathered for the court. Secrets held: " + S.secrets + "."); }
      else log("The search for secrets turned up nothing useful.");
    } else if (sc.kind === "sway") {
      const o = order(sc.target);
      if (ok && o) { o.favour = clamp(o.favour + 12); log("The " + o.name + " was quietly swayed. Its favour rose."); }
      else if (o) { o.favour = clamp(o.favour - 3); log("The attempt to sway the " + o.name + " failed."); }
    } else if (sc.kind === "spread") {
      if (sc.target && S.realms[sc.target]) { const r = S.realms[sc.target]; if (ok) { r.rel = clamp(r.rel - 6); r.known = true; S.secrets += rnd() < 0.3 ? 1 : 0; log("A rumour spread about the court of " + BY_ID[sc.target].name + ". Its relations with the Bastion cooled."); } else log("The rumour about " + BY_ID[sc.target].name + " did not take hold."); }
      else if (sc.target && order(sc.target)) { if (ok) { bumpOrder(sc.target, -7); log("A rumour spread about the " + sc.target + ", and its favour fell."); } else log("The rumour about the " + sc.target + " did not take hold."); }
    } else if (sc.kind === "suppress") {
      if (ok) { S.prestige = clamp(S.prestige + 3, 0, 9999); S.suspicion = clamp(S.suspicion - 6); log("A rumour that hurt the Bastion was quietly suppressed."); }
      else { S.prestige = clamp(S.prestige - 1, 0, 9999); log("The rumour could not be suppressed and kept circulating."); }
    } else if (sc.kind === "uncover") {
      if (ok) { S.suspicion = clamp(S.suspicion - 15); if (rnd() < 0.5) { S.secrets++; log("A plot at court was uncovered, and the plotters' secrets are now the crown's. Suspicion fell."); } else log("The search found no plot, but the court is warier and suspicion fell."); }
      else log("The search for plots found nothing either way.");
    } else if (sc.kind === "assassins") {
      if (ok) { S.flags.assassinRumour = (S.flags.assassinRumour || 0) + 1; S.secrets++; log("The inquiry heard more whispers of an organisation of knight-assassins, and of secret sects within the Order of Law. They remain rumours: nothing was proven, and nothing can be spoken of openly."); }
      else log("The inquiry into the whispered knight-assassins found only silence. The matter stays a taboo rumour.");
    }
    S.schemeLog.unshift(dateLabel() + ": " + label + (ok ? " succeeded." : " failed."));
  });
  if (S.schemeLog.length > 30) S.schemeLog.length = 30;
}

/* ---------- court positions ---------- */
function positionCandidates() {
  const list = [];
  houseMembers().forEach((p, i) => { if (personAge(p) >= axPoliticalAge(p) && !p.becameMonarch && !p.marriedAway) list.push({ key: "house:" + i, p, label: p.name + " · ruling house" }); });
  S.wards.forEach((p, i) => { if (personAge(p) >= axPoliticalAge(p) && !p.marriedAway) list.push({ key: "ward:" + i, p, label: p.name + " · ward" }); });
  return list;
}
function appointPosition(pos, key) {
  if (!spend()) return;
  let holder;
  if (key === "courtier") holder = genPerson(28 + ri(25), { courtier: true });
  else {
    const [kind, idx] = key.split(":");
    holder = kind === "house" ? houseMembers()[+idx] : S.wards[+idx];
  }
  if (!holder) { S.actionsLeft++; return; }
  ensurePerson(holder);
  markOfficeHolder(holder); S.positions[pos] = holder;
  const pn = POSITIONS.find(x => x[0] === pos)[1];
  log(holder.name + " was appointed " + pn + "." + (holder.courtier ? "" : ""));
  finishAction();
}
function dismissPosition(pos) {
  if (!S.positions[pos]) return;
  if (!spend()) return;
  log(S.positions[pos].name + " was dismissed as " + POSITIONS.find(x => x[0] === pos)[1] + ".");
  delete S.positions[pos];
  finishAction();
}

/* ---------- house, heirs, wards ---------- */
function knightChild(kind, i, orderName) {
  const p = kind === "ward" ? S.wards[i] : houseMembers()[i];
  if (!p || personAge(p) < axPoliticalAge(p)) return;
  if (!spend()) return;
  p.knight = true; p.role = "knight"; p.order = orderName;
  bumpOrder(orderName, 3);
  log(p.name + " joined the " + orderName + " as a knight." + (kind !== "ward" ? " In the Bastion, the first or second born son or daughter is required to join a knight company." : ""));
  finishAction();
}
function holdingsChild(i) {
  const p = houseMembers()[i]; if (!p || personAge(p) < axPoliticalAge(p)) return;
  if (!spend()) return;
  p.role = "holdings";
  log(p.name + " took up managing the family's holdings, as the siblings of the knighted child do.");
  finishAction();
}
function standForCouncil(i, on) {
  const p = houseMembers()[i]; if (!p || !p.knight) return;
  if (!spend()) return;
  houseMembers().forEach(x => x.standsFor = false);
  p.standsFor = !!on;
  S.candidates = S.candidates.filter(c => !c.houseMember);
  refreshCandidates();
  log(on ? p.name + " of the ruling house will stand as the " + p.order + "'s candidate when the council next elects a monarch." : p.name + " will no longer stand for election.");
  finishAction();
}
function marryChild(kind, i, realmId) {
  const p = kind === "ward" ? S.wards[i] : houseMembers()[i];
  const r = realm(realmId);
  if (!p || !r || personAge(p) < axPoliticalAge(p) || p.marriedAway) return;
  if (!spend()) return;
  r.known = true;
  if (r.rel >= 45 && !r.rival) {
    p.marriedAway = realmId; p.spouseRealm = realmId;
    r.pact = r.pact || "family tie"; r.rel = clamp(r.rel + 10);
    S.prestige = clamp(S.prestige + 3, 0, 9999);
    if (r.rel >= 60 && !r.ally && rnd() < 0.5) { r.ally = true; log(BY_ID[realmId].name + " became an ally through the marriage."); }
    log(p.name + " married into the ruling house of " + BY_ID[realmId].name + ". The marriage ties the houses.");
  } else {
    r.rel = clamp(r.rel - 2);
    log(BY_ID[realmId].name + " did not agree to a marriage with " + p.name + ". Relations there are not warm enough.");
  }
  finishAction();
}
function takeWard() {
  if (S.wards.length >= 3) { log("The court already has three wards."); render(); return; }
  if (S.gold < 5) { log("Taking a ward needs 5 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 5;
  const allies = Object.keys(S.realms).filter(id => S.realms[id].ally || S.realms[id].pact);
  const from = allies.length ? pick(allies) : null;
  const w = genPerson(8 + ri(6), { from, role: null, knight: false });
  S.wards.push(w);
  if (from) S.realms[from].rel = clamp(S.realms[from].rel + 5);
  log("A ward, " + w.name + ", came to be raised at Varian Citadel" + (from ? ", sent from " + BY_ID[from].name : ", from a knight family of the Bastion") + ".");
  finishAction();
}

/* ---------- disputes (simplified border conflicts) ---------- */
function startDisputeMaybe() {
  if (S.disputes.length >= 1 || S.turn < 3) return;
  const ids = Object.keys(S.realms).filter(id => S.realms[id].known && (S.realms[id].rival || S.realms[id].rel < 35));
  if (!ids.length || rnd() > 0.18) return;
  const id = pick(ids);
  S.disputes.push({ realm: id, started: S.turn, seasons: 0 });
  log("A border dispute has broken out with " + BY_ID[id].name + ". See the Diplomacy tab.");
}
function disputeAction(i, how) {
  const d = S.disputes[i]; if (!d) return;
  const r = realm(d.realm); const nm = shortName(BY_ID[d.realm]);
  if (how === "negotiate") {
    if (S.gold < 8) { log("Negotiating needs 8 gold."); render(); return; }
    if (!spend()) return;
    S.gold -= 8;
    const dip = S.positions.envoy ? skill(S.positions.envoy, "diplomacy") : skill(S.ruler, "diplomacy");
    if (rnd() < 0.35 + dip * 0.05 + r.rel / 300) { r.rel = clamp(r.rel + 8); S.disputes.splice(i, 1); log("Envoys settled the border dispute with " + nm + "."); }
    else log("The talks with " + nm + " did not settle the dispute.");
  } else if (how === "knights") {
    if (S.knights < 8) { log("A show of force needs 8 knights."); render(); return; }
    if (!spend()) return;
    const mar = S.positions.marshal ? skill(S.positions.marshal, "martial") : skill(S.ruler, "martial");
    if (rnd() < 0.35 + mar * 0.04 + S.knights / 300) { S.knights -= 2; S.prestige = clamp(S.prestige + 4, 0, 9999); r.rel = clamp(r.rel + 3); S.disputes.splice(i, 1); log("The Bastion's knights stood on the border, and " + nm + " backed down. A few knights were lost."); }
    else { S.knights -= 6; S.prestige = clamp(S.prestige - 3, 0, 9999); r.rel = clamp(r.rel - 4); log("The show of force against " + nm + " went badly. Knights were lost and the dispute goes on."); }
  } else if (how === "allies") {
    const a = Object.keys(S.realms).filter(id => S.realms[id].ally);
    if (!a.length) { log("The Bastion has no allies to call on."); render(); return; }
    if (!spend()) return;
    a.forEach(id => S.realms[id].rel = clamp(S.realms[id].rel - 1));
    if (rnd() < 0.4 + a.length * 0.1) { S.disputes.splice(i, 1); r.rel = clamp(r.rel + 4); log("Allies joined the Bastion in pressing " + nm + ", and the dispute ended."); }
    else log("The allies' help was not enough to end the dispute with " + nm + ".");
  } else if (how === "concede") {
    if (!spend()) return;
    S.prestige = clamp(S.prestige - 4, 0, 9999); r.rel = clamp(r.rel + 6); S.disputes.splice(i, 1);
    log("The Bastion conceded in the dispute with " + nm + ". Prestige fell.");
  }
  finishAction();
}
function tickDisputes() {
  S.disputes.forEach(d => {
    d.seasons++;
    const r = realm(d.realm);
    r.rel = clamp(r.rel - 2);
    S.roads.condition = clamp(S.roads.condition - 2);
    if (d.seasons >= 6) { d.expired = true; S.prestige = clamp(S.prestige - 3, 0, 9999); log("The border dispute with " + shortName(BY_ID[d.realm]) + " wore itself out, unresolved. Prestige fell."); }
  });
  S.disputes = S.disputes.filter(d => !d.expired);
  startDisputeMaybe();
}

/* ---------- factions among the orders ---------- */
function tickFactions() {
  S.orders.forEach(o => {
    const prev = o.stance;
    o.stance = o.favour < 30 ? "aggrieved" : o.favour < 45 ? "restless" : o.favour > 75 ? "loyal" : "content";
    if (o.stance === "aggrieved" && prev !== "aggrieved") log("The " + o.name + " is aggrieved with the crown. An aggrieved order may bring a demand to court.");
  });
  if (councilUnity() < 35) S.suspicion = clamp(S.suspicion + 3);
}

/* ---------- time ---------- */
const _advanceTime = advanceTime;
advanceTime = function() {
  tickSchemes();
  // roads
  const rd = S.roads;
  let decay = 3;
  if (S.positions.roads) decay -= 1;
  rd.condition = clamp(rd.condition - decay);
  if (rd.patrol > 0) rd.patrol--;
  if (rd.condition < 30 && rnd() < 0.4) { S.gold = Math.max(0, S.gold - 4); S.prestige = clamp(S.prestige - 1, 0, 9999); log("The Bastion's roads are " + roadWord(rd.condition) + ". Merchants complain and trade suffers (4 gold lost)."); }
  if (rd.tollDispute > 0 && rnd() < 0.3) rd.tollDispute--;
  tickDisputes();
  tickFactions();
  S.suspicion = clamp(S.suspicion - 2);
  _advanceTime();
};

const _yearEnd = yearEnd;
yearEnd = function() {
  const res = _yearEnd();
  houseMembers().concat(S.wards).forEach(p => { if (p.born == null && p.age != null) p.age++; });
  houseMembers().concat(S.wards).forEach(p => {
    if (personAge(p) === axPoliticalAge(p) && !p.grownNoted) { p.grownNoted = true; log(p.name + " has come of age. See the House & Heirs tab."); }
  });
  // stewardship income
  if (S.positions.steward) { const g = Math.round(skill(S.positions.steward, "stewardship") / 2); S.gold += g; log("The Steward of the Treasury improved the year's accounts by " + g + " gold."); }
  const safety = roadSafety();
  if (safety >= 65) { S.gold += 4; log("Safe roads brought traders to the Bastion: 4 gold."); }
  return res;
};

const _newGame = newGame;
newGame = function() { _newGame(); ensureV3(); save(); };
const _load = load;
load = function() { const ok = _load(); if (ok) { ensureV3(); } return ok; };


/* ---------- v3 events ---------- */
function realmByPrefix(p) { const id = idByName(p); return id && S.realms[id] ? id : null; }
function nothingId() { const c = COUNTRIES.find(c => /Forgotten Principality/.test(c.name)); return c ? c.id : null; }
function bumpRealm(id, n) { if (id && S.realms[id]) { S.realms[id].known = true; S.realms[id].rel = clamp(S.realms[id].rel + n); } }

function ev3RoadRepair() {
  return E("The roads need work",
    "Travellers on the roads through the Bastion report deep ruts, broken bridges and long stretches left untended. Long ago the beast lords agreed with Sabran that roads should exist and be maintained, and that those who travel them should be safe from avoidable danger.",
    [
      ch("Pay for repairs (12 gold)", () => { S.gold -= 12; S.roads.condition = clamp(S.roads.condition + 12); log("The roads were repaired."); }, 12),
      ch("Ask the orders to supply labour", () => { S.roads.condition = clamp(S.roads.condition + 6); S.orders.forEach(o => o.favour = clamp(o.favour - 2)); log("The orders supplied labour for the roads, grudgingly."); }),
      ch("Put it off", () => { S.roads.condition = clamp(S.roads.condition - 6); log("The road repairs were put off."); })
    ], "Beast lords' agreement with Sabran: \"that roads exist and be maintained and that those that travel along them be safe from avoidable danger.\"");
}
function ev3RoadKnights() {
  const roh = realmByPrefix("Rohad") || realmByPrefix("Rahad");
  return E("Knights of the road pass through",
    "A company of road knights rides through the Bastion. The knights of the road were formed to protect the roads and supply lines of Sabran's army, and later took up the duty of guarding free travel. When Sabran died and ascended, he blessed his road knights, and any who interfere with their duties make themselves an enemy of the divine.",
    [
      ch("Welcome and supply them (6 gold)", () => { S.gold -= 6; S.roads.patrol = Math.min(4, S.roads.patrol + 1); bumpRealm(roh, 5); S.prestige = clamp(S.prestige + 2, 0, 9999); log("The road knights were welcomed and supplied. The roads are safer for a while."); }, 6),
      ch("Ride with them a while", () => { bumpOrder("Bastion Outriders", 3); S.roads.patrol = Math.min(4, S.roads.patrol + 1); bumpRealm(roh, 3); log("Outriders rode with the road knights."); }),
      ch("Question their right to patrol here", () => { S.prestige = clamp(S.prestige - 4, 0, 9999); bumpRealm(roh, -6); bumpOrder("Order of the Shining Star", -3); log("The court questioned the road knights. Interfering with their duties is held to make one a divine enemy, and word spread."); })
    ], "Rohad history: knights of the road, Sabran's blessing of the road knights.");
}
function ev3Nothings() {
  const n = nothingId();
  return E("Caravans of the Nothings",
    "Travelling caravans of the Nothings arrive, their wagons bright with paint. Cursed to forget the name and place of their homeland, the Nothings made their home on the imperial roads, and their caravans extend and maintain the roadways of Sabran under the law of Sabran that allows free travel.",
    [
      ch("Hire them to mend the roads (10 gold)", () => { S.gold -= 10; S.roads.condition = clamp(S.roads.condition + 12); bumpRealm(n, 4); log("The Nothings mended the roads."); }, 10),
      ch("Buy their maps and travel guides (5 gold)", () => { S.gold -= 5; S.secrets++; bumpRealm(n, 2); log("Maps and travel guides were bought from the Nothings. The court learned more of the roads."); }, 5),
      ch("Let them pass on", () => { log("The Nothings' caravans passed on."); })
    ], "Not County, the Forgotten Principality: the Nothings maintain the Sabranian roadways; export roadbuilding, maps, travel guides.");
}
function ev3Toll() {
  const n = nothingId();
  S.roads.tollDispute = Math.min(3, S.roads.tollDispute + 1);
  return E("A toll on the road",
    "Merchants complain that someone is charging a toll on a stretch of road used by travellers bound for the Bastion. The Nothings keep to approved trade routes and resent those who defy their tolls, while Sabran's code gave free citizens the right of travel.",
    [
      ch("Insist on free travel and pay compensation (6 gold)", () => { S.gold -= 6; S.roads.tollDispute = Math.max(0, S.roads.tollDispute - 1); S.prestige = clamp(S.prestige + 2, 0, 9999); log("The toll was lifted and compensation paid. Free travel was upheld."); }, 6),
      ch("Accept the toll as payment for upkeep", () => { S.gold += 5; S.roads.condition = clamp(S.roads.condition + 3); bumpRealm(n, 2); log("The toll was accepted as payment for upkeep."); }),
      ch("Send the Order of Law to judge the matter", () => { bumpOrder("Order of Law", 3); S.roads.tollDispute = Math.max(0, S.roads.tollDispute - 1); log("The Order of Law judged the toll dispute."); })
    ], "The Nothings' rivalry mentions \"our tolls\" and \"approved trade routes\"; History of Axran: the Sabran code and the right of travel.");
}
function ev3Waywalkers() {
  const seh = realmByPrefix("Sehlen");
  return E("Waywalkers of Sehlen on the road",
    "Waywalkers from Fortress Sehlen are travelling the roads of the Bastion. The Waywalkers keep the teachings of the silver dragon Sehrexandre; they took to the roads in the service of Apsu to protect travellers and defend the people they met, and their order sided with Sabran when he set out to unite Axran.",
    [
      ch("Offer them shelter and supplies (5 gold)", () => { S.gold -= 5; bumpRealm(seh, 6); S.roads.patrol = Math.min(4, S.roads.patrol + 1); log("The Waywalkers were sheltered and supplied."); }, 5),
      ch("Ask them to escort a Kulvarian party", () => { bumpRealm(seh, 3); bumpOrder("Bastion Outriders", 2); S.roads.patrol = Math.min(4, S.roads.patrol + 1); log("Waywalkers escorted a Kulvarian party."); }),
      ch("Keep to your own orders' escort", () => { log("The Bastion kept to its own escorts."); })
    ], "Sehlen: the Order of Waywalkers protects travellers.");
}
function ev3LeaveRoad() {
  const yb = realmByPrefix("Yin Borae");
  return E("A dispute about leaving the road",
    "News comes of an old quarrel: bandits raided caravans outside Yin Borae and fled into its forests, and when armed pursuers left Sabran's road to follow them, the fey drove them out. The dispute turned on whether the Treaty of Passage gave travellers the right to leave the road in pursuit of fugitives. A Kulvarian party now asks whether its knights may leave the road to chase raiders.",
    [
      ch("Order the knights to stay on the road", () => { S.prestige = clamp(S.prestige + 1, 0, 9999); bumpRealm(yb, 4); bumpOrder("Order of Law", 2); log("The knights were ordered to stay on the road."); }),
      ch("Let them pursue, and answer for it", () => { S.knights += 1; bumpRealm(yb, -5); S.prestige = clamp(S.prestige - 1, 0, 9999); log("The knights left the road in pursuit. Some fey took offence."); }),
      ch("Ask the Order of Law for a ruling", () => { bumpOrder("Order of Law", 4); log("The Order of Law was asked to rule on leaving the road."); })
    ], "Yin Borae history: the Treaty of Passage dispute over leaving the road.");
}
function ev3Alstad() {
  const al = realmByPrefix("Al'stad") || realmByPrefix("Al’stad");
  return E("Warnings from Al'stad",
    "Travellers returning from Al'stad, at the ends of the empire, repeat its warning: anyone who stays there longer than a day, or leaves the road, is in terrible danger, though none can say of what kind. A Kulvarian knight wants to lead a company there to search for the 400 knights Sabran led in, of whom he alone returned.",
    [
      ch("Forbid the journey", () => { bumpOrder("Order of the Dragon", -2); log("The journey to Al'stad was forbidden."); }),
      ch("Allow it, on the condition they keep to the road", () => { bumpRealm(al, 2); if (rnd() < 0.5) { S.prestige = clamp(S.prestige + 3, 0, 9999); log("The company went to Al'stad, kept to the road, and returned within a day."); } else { S.knights = Math.max(0, S.knights - 3); log("The company went to Al'stad. Some did not return."); } }),
      ch("Send only a message asking permission to enter", () => { bumpRealm(al, 4); log("A message was sent to Al'stad asking permission to enter, as its ambassador once asked."); })
    ], "Al'stad notes: \"Anyone who stays there for longer than a day or leaves the road is in terrible and non-specific danger.\"");
}
function ev3Somerset() {
  return E("Do not leave the road",
    "A merchant who passed through a strange, placid land repeats its warning: do not leave the road. The land hides mysteries and dark places beneath its undisturbed surface. Merchants ask the Bastion for escorts.",
    [
      ch("Send Outriders as escorts", () => { bumpOrder("Bastion Outriders", 4); S.roads.patrol = Math.min(4, S.roads.patrol + 1); log("Outriders escorted merchants, who kept to the road."); }),
      ch("Warn travellers and leave it", () => { log("Travellers were warned to keep to the road."); }),
      ch("Sponsor a careful survey (8 gold)", () => { S.gold -= 8; S.secrets++; S.prestige = clamp(S.prestige + 1, 0, 9999); log("A careful survey followed the road and returned with notes."); }, 8)
    ], "Somerset / Camlann notes: \"Do not leave the road.\"");
}
function ev3Lamps() {
  return E("The eternally lit road",
    "Pilgrims speak of a road lit eternally by lamps that Sabran created, after the people of that land agreed to join him and allow a road through their country. The original light still burns in its capital. They ask the Bastion to honour Sabran's roads.",
    [
      ch("Send a gift for the upkeep of the lamps (6 gold)", () => { S.gold -= 6; S.prestige = clamp(S.prestige + 3, 0, 9999); bumpOrder("Order of the Shining Star", 3); log("A gift was sent for the lamps of Sabran's road."); }, 6),
      ch("Hold a vigil for Sabran's roads", () => { bumpOrder("Order of the Shining Star", 2); S.prestige = clamp(S.prestige + 1, 0, 9999); log("A vigil was held for Sabran's roads."); }),
      ch("Decline", () => { log("The request was declined."); })
    ], "Country notes: the road eternally lit by lamps created by Sabran.");
}
function ev3Duty() {
  const kids = S.house.children.filter(c => personAge(c) >= axPoliticalAge(c) && !c.role);
  return E("Duty to a knight company",
    "In the Bastion, the first or second born son or daughter is required to join a knight company, while the other siblings manage the family holdings or support the knighted sibling. " + (kids.length ? kids[0].name + " of the ruling house has come of age, and the orders watch what the house does." : "A knight family asks the crown to witness its choice."),
    [
      ch("See the eldest placed with a knight company", () => { if (kids.length) { kids[0].knight = true; kids[0].role = "knight"; kids[0].order = "Order of the Shining Star"; } S.knights += 1; bumpOrder("Order of the Shining Star", 3); log("The eldest was placed with a knight company."); }),
      ch("Let the family decide", () => { S.orders.forEach(o => o.favour = clamp(o.favour + 1)); log("The family decided for itself."); }),
      ch("Keep the child at court", () => { S.orders.forEach(o => o.favour = clamp(o.favour - 2)); log("The child stayed at court, and some orders murmured about duty."); })
    ], "Kulvarian Bastion culture: the first or second born joins a knight company.");
}
function ev3FactionDemand() {
  const ag = S.orders.filter(o => o.favour < 45);
  if (!ag.length) return null;
  const o = ag.sort((a, b) => a.favour - b.favour)[0];
  return E("A demand from the " + o.name,
    "The " + o.name + " is unhappy with the crown and sends its representatives to demand redress. The major orders each have a representative on the council, and a discontented order can sway the others.",
    [
      ch("Grant a gift and a hearing (10 gold)", () => { S.gold -= 10; o.favour = clamp(o.favour + 12); log("The " + o.name + " was granted a gift and a hearing."); }, 10),
      ch("Promise them a say in the next election", () => { o.favour = clamp(o.favour + 6); const c = S.candidates.find(x => x.order === o.name); if (c) c.backing++; log("The " + o.name + " was promised a say in the succession."); }),
      ch("Refuse", () => { o.favour = clamp(o.favour - 6); S.suspicion = clamp(S.suspicion + 8); log("The " + o.name + "'s demand was refused. Suspicion at court grew."); })
    ], "Kulvarian Bastion government: council of representatives of the different knightly orders.");
}
function ev3PlotRumour() {
  if (S.suspicion < 10 && rnd() < 0.5) return null;
  return E("Talk of a plot",
    "Servants whisper that someone at court is plotting. Nothing is certain, but suspicion makes every closed door look guilty.",
    [
      ch("Set the Raven to watch quietly (5 gold)", () => { S.gold -= 5; if (rnd() < 0.6) { S.suspicion = clamp(S.suspicion - 12); S.secrets++; log("The Raven watched quietly and found the source of the whispers."); } else { S.suspicion = clamp(S.suspicion - 3); log("The Raven watched, but learned little."); } }, 5),
      ch("Ask the Order of Law to look into wrongdoing", () => { bumpOrder("Order of Law", 3); S.suspicion = clamp(S.suspicion - 8); log("The Order of Law looked into the talk of a plot."); }),
      ch("Ignore it", () => { S.suspicion = clamp(S.suspicion + 8); log("The talk of a plot was ignored, and suspicion grew."); })
    ], "");
}
function ev3Ward() {
  if (S.wards.length >= 3) return null;
  const allies = Object.keys(S.realms).filter(id => S.realms[id].ally);
  return E("A ward offered to the court",
    (allies.length ? BY_ID[pick(allies)].name + ", an ally," : "A knight family of the Bastion") + " offers to send a child to be raised at Varian Citadel among the orders.",
    [
      ch("Accept the ward", () => { const from = allies.length ? allies[0] : null; const w = genPerson(8 + ri(6), { from, knight: false }); S.wards.push(w); if (from) S.realms[from].rel = clamp(S.realms[from].rel + 5); log("A ward, " + w.name + ", came to Varian Citadel."); }),
      ch("Accept, and offer a gift in return (5 gold)", () => { S.gold -= 5; const w = genPerson(8 + ri(6), { from: allies[0] || null, knight: false }); S.wards.push(w); if (allies.length) S.realms[allies[0]].rel = clamp(S.realms[allies[0]].rel + 8); log("A ward, " + w.name + ", was accepted with a gift."); }, 5),
      ch("Decline politely", () => { if (allies.length) S.realms[allies[0]].rel = clamp(S.realms[allies[0]].rel - 2); log("The offer of a ward was declined."); })
    ], "");
}
function ev3Cataviedo() {
  const id = realmByPrefix("Cataviedo"); if (!id) return null;
  return E("Cataviedo's unappointed heir",
    "Rumour from Cataviedo says that King Rodbertus still refuses to name an heir among his many children, and that the question grows more pressing as the ancient king ages. His court is sounding out its neighbours.",
    [
      ch("Advise patience and send a gift (8 gold)", () => { S.gold -= 8; bumpRealm(id, 6); log("A gift went to Cataviedo with advice of patience."); }, 8),
      ch("Offer a Kulvarian knight as a neutral observer", () => { bumpRealm(id, 3); bumpOrder("Order of Law", 2); log("A Kulvarian knight was offered as a neutral observer."); }),
      ch("Stay out of it", () => { log("The Bastion stayed out of Cataviedo's succession."); })
    ], "Cataviedo rumour about King Rodbertus and his unappointed heir.");
}
function ev3Tarn() {
  const id = realmByPrefix("The Queendom of Tarn"); if (!id) return null;
  return E("The Banshee Crown",
    "From the Queendom of Tarn comes word of the Banshee Crown: any heir who seeks to become queen must survive the wail of the crown before taking the throne.",
    [
      ch("Send respects to the heir who faces the crown", () => { bumpRealm(id, 4); log("Respects were sent to Tarn."); }),
      ch("Send a knight to witness (6 gold)", () => { S.gold -= 6; bumpRealm(id, 6); S.prestige = clamp(S.prestige + 1, 0, 9999); log("A Kulvarian knight witnessed the trial of the Banshee Crown."); }, 6),
      ch("Take no notice", () => { log("The news from Tarn was set aside."); })
    ], "Queendom of Tarn succession: heirs must survive the wail of the crown.");
}
function ev3Dispute() {
  if (!S.disputes.length) return null;
  const d = S.disputes[0]; const nm = BY_ID[d.realm].name;
  return E("The border dispute with " + shortName(BY_ID[d.realm]),
    "The border dispute with " + nm + " continues. Travellers avoid the roads near the trouble, and the orders argue over how to answer.",
    [
      ch("Send envoys to negotiate (8 gold)", () => { S.gold -= 8; const r = realm(d.realm); if (rnd() < 0.6) { r.rel = clamp(r.rel + 8); S.disputes.shift(); log("The dispute with " + nm + " was settled by envoys."); } else log("The talks did not settle the dispute."); }, 8),
      ch("Show force on the border", () => { if (rnd() < 0.55) { S.knights = Math.max(0, S.knights - 2); S.prestige = clamp(S.prestige + 4, 0, 9999); S.disputes.shift(); log("A show of force ended the dispute with " + nm + "."); } else { S.knights = Math.max(0, S.knights - 6); S.prestige = clamp(S.prestige - 3, 0, 9999); log("The show of force went badly."); } }),
      ch("Wait", () => { S.roads.condition = clamp(S.roads.condition - 3); log("The court waited. The roads near the dispute suffered."); })
    ], "");
}
function ev3AssassinRumour() {
  if (!S.flags.assassinRumour) return null;
  return E("The whispers return",
    "Since the inquiry, the whispers of knight-assassins have returned to dark rooms. Some say the rumoured sects within the Order of Law give troublesome knights quiet deaths. It is still taboo, and still only rumour.",
    [
      ch("Let the whispers die down", () => { S.orders.forEach(o => o.favour = clamp(o.favour + 1)); log("The whispers were left to die down."); }),
      ch("Quietly protect knights who fear for their lives (6 gold)", () => { S.gold -= 6; bumpOrder("Order of the Shield", 3); log("Knights who feared for their lives were quietly guarded."); }, 6),
      ch("Raise it with the Order of Law in private", () => { bumpOrder("Order of Law", -2); S.secrets++; log("The matter was raised privately with the Order of Law. Nothing was admitted."); })
    ], "The Bastion’s forbidden rumours of knight-assassins.");
}
function ev3MarriageOfferChild() {
  const kids = houseMembers().concat(S.wards).filter(p => personAge(p) >= axPoliticalAge(p) && !p.marriedAway && !p.becameMonarch);
  const ids = knownIds().filter(id => S.realms[id].rel >= 50 && !S.realms[id].rival);
  if (!kids.length || !ids.length) return null;
  const p = pick(kids); const id = pick(ids); const r = realm(id);
  return E("A marriage proposed for " + p.name,
    BY_ID[id].name + " proposes a marriage between its ruling house and " + p.name + " of the Bastion's court.",
    [
      ch("Accept the marriage", () => { p.marriedAway = id; r.pact = r.pact || "family tie"; r.rel = clamp(r.rel + 10); S.prestige = clamp(S.prestige + 3, 0, 9999); log(p.name + " married into the ruling house of " + BY_ID[id].name + "."); }),
      ch("Ask for time", () => { r.rel = clamp(r.rel - 1); log("The Bastion asked for time on the marriage proposal."); }),
      ch("Decline", () => { r.rel = clamp(r.rel - 4); log("The marriage proposal from " + BY_ID[id].name + " was declined."); })
    ], "");
}

const NEW_EVENTS = [
  [3, ev3RoadRepair], [2, ev3RoadKnights], [2, ev3Nothings], [2, ev3Toll], [2, ev3Waywalkers], [2, ev3LeaveRoad],
  [1, ev3Alstad], [1, ev3Somerset], [1, ev3Lamps], [2, ev3Duty], [3, ev3FactionDemand], [2, ev3PlotRumour],
  [2, ev3Ward], [1, ev3Cataviedo], [1, ev3Tarn], [4, ev3Dispute], [2, ev3AssassinRumour], [2, ev3MarriageOfferChild]
];
const _makeEvent = makeEvent;
makeEvent = function() {
  if (S.disputes.length && rnd() < 0.35) { const e = ev3Dispute(); if (e) return e; }
  if (rnd() < 0.5) {
    for (let tries = 0; tries < 10; tries++) {
      const total = NEW_EVENTS.reduce((a, p) => a + p[0], 0);
      let x = rnd() * total;
      for (const p of NEW_EVENTS) { x -= p[0]; if (x <= 0) { const ev = p[1](); if (ev) return ev; break; } }
    }
  }
  return _makeEvent();
};

/* =====================================================================
   v3c: original Roll20 World Map, per-country generated names, NPC workbook
   details, and the tabs for roads, intrigue, house, court and disputes.
   ===================================================================== */

/* ---------- names styled per country ---------- */
const NAME_STOP = new Set("bastion road ruled glaistag queendom tribes loose band leadership set ruler heads merchant bread arch archwizard archdoge governor ultimate joseph last was industry dusk spire giant turtle forest banshee moor yin".split(" "));
function nameSources(id) {
  const raw = (NPC_DATA.namesrc[id] || []).filter(w => !NAME_STOP.has(w.toLowerCase()));
  return raw.length ? raw : ["Axran"];
}
const VOWELS = "aeiouyàáâäèéêëìíîïòóôöùúûü";
function syllablesOf(word) {
  const w = word.toLowerCase().replace(/[^a-zà-ÿ]/g, "");
  if (!w) return [];
  const out = [];
  let i = 0, cur = "";
  while (i < w.length) {
    // onset
    let onset = "";
    while (i < w.length && !VOWELS.includes(w[i])) { onset += w[i]; i++; }
    let vow = "";
    while (i < w.length && VOWELS.includes(w[i])) { vow += w[i]; i++; }
    cur = onset + vow;
    // coda: consonants before another vowel give one to the next syllable
    let cons = "";
    let j = i;
    while (j < w.length && !VOWELS.includes(w[j])) { cons += w[j]; j++; }
    if (j >= w.length) { cur += cons; i = j; }
    else if (cons.length > 1) { cur += cons.slice(0, cons.length - 1); i += cons.length - 1; }
    if (cur) out.push(cur);
    cur = "";
  }
  return out;
}
function capName(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
function countryName(id) {
  id=id||S?.home||KUL;
  return globalThis.AxranIdentityPolish.countryName(id,NPC_DATA.namesrc[id]||nameSources(id),rnd);
}
// Existing calls to gameName() are for Bastion people (candidates, children, house).
gameName = function() { return countryName(S?.home||KUL); };

function ancestryFor(id) {
  const list = globalThis.AxranWorld?.rosterFor(BY_ID[id]||{id,species:''},NPC_DATA.ancestry)||NPC_DATA.ancestry[id];
  if (list && list.length) {const chosen=pick(list);return globalThis.AxranWorld?.individualAncestry(chosen,id,rngState)||chosen;}
  const c = BY_ID[id];
  const sp = (c && c.species || "").split(/,| and /).map(s => s.trim()).filter(s => s && s.length < 30);
  return sp.length ? pick(sp) : "";
}
function npcDetails(id, courtly) {
  let occ = NPC_DATA.occupations, roles = NPC_DATA.roles;
  if (courtly) {
    const co = occ.filter(o => /Knight|Squire|Steward|Clerk|Scribe|Messenger|Stablemaster|Horse groom|Armourer|Scholar|Archivist|Priest|Soldier|Healer|Musician|Merchant|Household servant/.test(o));
    if (co.length) occ = co;
    const cr = roles.filter(r => /Courtier|Chivalric|Landholder|nobility|Household retainer|Clerk|Civic|Scholar/.test(r));
    if (cr.length) roles = cr;
  }
  return { ancestry: ancestryFor(id), occupation: pick(occ), social: pick(roles), manner: pick(NPC_DATA.personality), generated: true };
}
function npcLine(p) {
  if (!p || !p.npc) return "";
  const n = p.npc;
  return '<br><span class="note">' + [n.ancestry, p.animalForm, n.occupation, n.social, n.manner].filter(Boolean).map(esc).join(" · ") + '</span>';
}

const _genPerson = genPerson;
genPerson = function(age, extra) {
  const p = _genPerson(age, extra);
  const from = extra && extra.from ? extra.from : S?.home||KUL;
  p.name = countryName(from);
  p.home = from;
  p.npc = npcDetails(from, true);if(p.ancestry)p.npc.ancestry=p.ancestry;
  return p;
};
function ensureNpc(p, from) {
  if(p){const origin=p.home||p.realm||((from&&from!==KUL)?from:null)||S?.home||KUL;if(!p.npc)p.npc=npcDetails(origin,true);if(p.ancestry)p.npc.ancestry=p.ancestry;if(!p.home)p.home=origin;}
  return p;
}

/* rename older generated people in existing saves once */
function restyleOldNames() { if(S)S.nameStyle="country"; /* Never rename an existing saved person. */ }

const _ensureV3c = ensureV3;
ensureV3 = function() {
  _ensureV3c();
  if (!S) return;
  if (!S.courtiers) S.courtiers = [];
  if (S.house) {
    (S.house.children || []).forEach(p => ensureNpc(p, KUL));
    (S.house.siblings || []).forEach(p => ensureNpc(p, KUL));
    if (S.house.spouse && S.house.spouse.name) ensureNpc(S.house.spouse, S.house.spouse.realm || KUL);
  }
  (S.wards || []).forEach(p => ensureNpc(p, p.from || KUL));
  (S.candidates || []).forEach(p => ensureNpc(p, KUL));
  Object.values(S.positions || {}).forEach(p => ensureNpc(p, KUL));
  restyleOldNames();
};

const _personLine = personLine;
personLine = function(p) { return _personLine(p) + npcLine(p); };

/* foreign successors get generated names in that country's style */
const _foreignSuccession = foreignSuccession;
foreignSuccession = function() {
  const before = {};
  Object.keys(S.realms).forEach(id => before[id] = S.realms[id].ruler);
  _foreignSuccession();
  Object.keys(S.realms).forEach(id => {
    const r = S.realms[id];
    if (r.ruler !== before[id] && /name not in the notes|unnamed heir/i.test(r.ruler || "")) {
      const nm = countryName(id);
      r.ruler = nm + "";
      r.generatedRuler = true;
    }
  });
};

/* ---------- courtiers ---------- */
function recruitCourtier() {
  if (S.courtiers.length >= 6) { log("The court already has six courtiers from beyond the house."); render(); return; }
  if (S.gold < 4) { log("Inviting a courtier needs 4 gold."); render(); return; }
  if (!spend()) return;
  S.gold -= 4;
  const known = knownIds().filter(id=>S.world?.actors?.[id]?.active&&!S.world.actors[id].annexedBy&&globalThis.AxranWorld?.validRuler(BY_ID[id]));
  const from = known.length && rnd() < 0.4 ? pick(known) : (S.home||KUL);
  const p = genPerson(20 + ri(30), { from, courtier: true });
  S.courtiers.push(p);
  log(p.name + " came to court from " + shortName(BY_ID[from]) + " as a courtier.");
  finishAction();
}
const _positionCandidates = positionCandidates;
positionCandidates = function() {
  const list = _positionCandidates();
  (S.courtiers || []).forEach((p, i) => list.push({ key: "courtier:" + i, p, label: p.name + " · courtier" }));
  return list;
};
function markOfficeHolder(person) { if (!person.officePersonId) { S.officePersonSerial=(S.officePersonSerial||0)+1;person.officePersonId="office-"+S.officePersonSerial; } }
function otherCourtOffices(person,position) {
  if (!person) return [];
  const id=person.dynId||person.id,officeId=person.officePersonId;
  return Object.entries(S.positions||{}).filter(([slot,holder])=>slot!==position&&holder&&(holder===person||(officeId&&holder.officePersonId===officeId)||(id!=null&&id!==""&&(holder.dynId||holder.id)===id))).map(([slot])=>POSITIONS.find(x=>x[0]===slot)?.[1]||slot);
}
const _appointPosition = appointPosition;
appointPosition = function(pos, key) {
  if (!POSITIONS.some(x=>x[0]===pos)) return;
  if (key && key !== "courtier") {
    const person=positionCandidates().find(c=>c.key===key)?.p, offices=otherCourtOffices(person,pos);
    if (!person || offices.length) { log(person?person.name+" already serves as "+offices.join(" and ")+". Dismiss them from that office first.":"That person is no longer eligible for this office."); render(); return; }
  }
  if (key && key.startsWith("courtier:")) {
    if (!spend()) return;
    const holder = S.courtiers[+key.split(":")[1]];
    if (!holder) { S.actionsLeft++; return; }
    ensurePerson(holder);
    markOfficeHolder(holder); S.positions[pos] = holder;
    log(holder.name + " was appointed " + POSITIONS.find(x => x[0] === pos)[1] + ".");
    finishAction();
    return;
  }
  _appointPosition(pos, key);
};

/* ---------- map viewer ---------- */
const MAP_SRC_V3 = "__MAP_SRC__";
const MAP_W_V3 = 3600, MAP_H_V3 = 2329;
let mapState = null; // {scale, x, y} in CSS pixels; scale is image px -> css px

function viewMap() {
  const groups = [...new Set(COUNTRIES.map(c => c.group))];
  return '<section class="card mapcard">'
    + '<h2>Map of Axran</h2>'
    + '<div class="mapctl">'
    + '<button class="secondary" data-map="out" aria-label="Zoom out">−</button>'
    + '<button class="secondary" data-map="in" aria-label="Zoom in">+</button>'
    + '<button class="secondary" data-map="fit">Fit</button>'
    + '<button class="secondary" data-map="bastion">Locate my realm</button>'
    + '<button class="secondary" data-map="full">Full screen</button>'
    + '<span class="note">Drag to pan. Scroll, pinch or use + and − to zoom.</span>'
    + '</div>'
    + '<div class="mapframe"><div class="mapview" id="mapview"><img id="mapimg" src="' + MAP_SRC_V3 + '" width="' + MAP_W_V3 + '" height="' + MAP_H_V3 + '" alt="Political map of Axran with realm labels" draggable="false"></div></div>'
    + '<p class="note">The map shows the current political geography. Drag to pan, zoom to inspect a region, and select a territory to open its realm record.</p>'
  + '</section>'
  + groups.map(g => '<section class="card"><h3>' + esc(g) + ' (' + COUNTRIES.filter(c => c.group === g).length + ')</h3><div class="chips">'
    + COUNTRIES.filter(c => c.group === g).map(c => '<button data-goto="' + c.id + '">' + esc(c.name) + (c.id !== KUL && realm(c.id).ally ? " ★" : "") + '</button>').join("")
  + '</div></section>').join("");
}

function mapApply() {
  const img = document.getElementById("mapimg");
  if (!img || !mapState) return;
  img.style.transform = "translate(" + mapState.x + "px," + mapState.y + "px) scale(" + mapState.scale + ")";
}
function mapFitScale() {
  const v = document.getElementById("mapview");
  if (!v) return 0.1;
  return Math.min(v.clientWidth / MAP_W_V3, v.clientHeight / MAP_H_V3);
}
function mapClamp() {
  const v = document.getElementById("mapview");
  if (!v || !mapState) return;
  const vw = v.clientWidth, vh = v.clientHeight;
  const iw = MAP_W_V3 * mapState.scale, ih = MAP_H_V3 * mapState.scale;
  mapState.x = iw <= vw ? (vw - iw) / 2 : Math.min(0, Math.max(vw - iw, mapState.x));
  mapState.y = ih <= vh ? (vh - ih) / 2 : Math.min(0, Math.max(vh - ih, mapState.y));
}
function mapFit() {
  const v = document.getElementById("mapview"); if (!v) return;
  mapState = { scale: mapFitScale(), x: 0, y: 0 };
  mapClamp(); mapApply();
}
function mapZoomAt(factor, cx, cy) {
  const v = document.getElementById("mapview"); if (!v || !mapState) return;
  const fit = mapFitScale();
  const ns = Math.max(fit, Math.min(fit * 8, mapState.scale * factor));
  const k = ns / mapState.scale;
  mapState.x = cx - (cx - mapState.x) * k;
  mapState.y = cy - (cy - mapState.y) * k;
  mapState.scale = ns;
  mapClamp(); mapApply();
}
function mapToBastion() {
  const v = document.getElementById("mapview"); if (!v) return;
  // Label "Kulvarian Bastion" is at about (6505, 4273) of 10000x6470 on the source page.
  const px = 6505 / 10000 * MAP_W_V3, py = 4273 / 6470 * MAP_H_V3;
  const s = mapFitScale() * 3;
  mapState = { scale: s, x: v.clientWidth / 2 - px * s, y: v.clientHeight / 2 - py * s };
  mapClamp(); mapApply();
}
function bindMap() {
  const v = document.getElementById("mapview");
  if (!v) return;
  const img = document.getElementById("mapimg");
  const start = () => { if (!mapState) mapFit(); else { mapClamp(); mapApply(); } };
  if (img.complete) start(); else img.onload = start;
  const pointers = new Map();
  let lastDist = 0, moved = false;
  v.addEventListener("pointerdown", e => { v.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false; v.classList.add("drag"); });
  v.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId) || !mapState) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      mapState.x += e.clientX - prev.x; mapState.y += e.clientY - prev.y; mapClamp(); mapApply();
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = v.getBoundingClientRect();
      if (lastDist) mapZoomAt(d / lastDist, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      lastDist = d;
    }
  });
  const up = e => { pointers.delete(e.pointerId); if (pointers.size < 2) lastDist = 0; if (!pointers.size) v.classList.remove("drag"); };
  v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
  v.addEventListener("wheel", e => { e.preventDefault(); const r = v.getBoundingClientRect(); mapZoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  v.addEventListener("dblclick", e => { const r = v.getBoundingClientRect(); mapZoomAt(1.6, e.clientX - r.left, e.clientY - r.top); });
  document.querySelectorAll("[data-map]").forEach(b => b.onclick = () => {
    const a = b.dataset.map;
    if (a === "in") mapZoomAt(1.4, v.clientWidth / 2, v.clientHeight / 2);
    else if (a === "out") mapZoomAt(1 / 1.4, v.clientWidth / 2, v.clientHeight / 2);
    else if (a === "fit") mapFit();
    else if (a === "bastion") mapToBastion();
    else if (a === "full") { v.classList.toggle("full"); b.textContent = v.classList.contains("full") ? "Exit full screen" : "Full screen"; setTimeout(() => { mapClamp(); mapApply(); }, 30); }
  });
  window.addEventListener("resize", () => { if (document.getElementById("mapview")) { mapClamp(); mapApply(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && v.classList.contains("full")) { v.classList.remove("full"); mapClamp(); mapApply(); } });
}

/* ---------- views ---------- */
function disAttr() { return !canAct() ? " disabled" : ""; }
function pct(x) { return Math.round(x * 100) + "%"; }

function viewRoads() {
  const rd = S.roads, dis = disAttr();
  let h = eventHtml();
  h += '<section class="card"><h2>The roads</h2>'
    + '<div class="grid3">'
    + '<div class="mini"><b>' + rd.condition + '</b><span>Road condition: ' + roadWord(rd.condition) + '</span></div>'
    + '<div class="mini"><b>' + roadSafety() + '</b><span>Road safety</span></div>'
    + '<div class="mini"><b>' + rd.patrol + '</b><span>Patrols active (seasons)</span></div>'
    + '</div>'
    + '<div class="bar"><i style="width:' + rd.condition + '%"></i></div>'
    + (rd.tollDispute ? '<p><span class="pill warn">Toll complaint open</span> Someone is charging travellers a toll. Sabran\'s law allows free travel.</p>' : "")
    + '<div class="actions">'
    + '<button data-road="maintain" ' + (dis || (S.gold < 12 ? " disabled" : "")) + '>Repair the roads<small>12 gold. Condition rises.</small></button>'
    + '<button data-road="patrol" ' + dis + '>Send road patrols<small>Outriders patrol; safety rises for a few seasons.</small></button>'
    + '<button data-road="knights" ' + (dis || (S.gold < 8 ? " disabled" : "")) + '>Host the road knights<small>8 gold. Knights of the road from Rohad.</small></button>'
    + '<button data-road="nothings" ' + (dis || (S.gold < 10 ? " disabled" : "")) + '>Hire the Nothings\' roadbuilders<small>10 gold. Roadbuilders who maintain the Sabranian roadways.</small></button>'
    + (rd.tollDispute ? '<button data-road="toll" ' + (dis || (S.gold < 6 ? " disabled" : "")) + '>Settle the toll complaint<small>6 gold.</small></button>' : "")
    + '</div>'
    + '<p class="note">Roads wear down each season unless kept up. A Road Warden slows the wear. Safe roads bring trade at year\'s end. Roads mattered across Sabran\'s empire; Rohad keeps road knights.</p>'
    + '</section>';
  h += disputesHtml();
  return h;
}
function disputesHtml() {
  if (!S.disputes.length) return '<section class="card"><h2>Border disputes</h2><p class="note">No border disputes are open. Rivalry and poor relations can lead to disputes; use Diplomacy to improve relations or review alliances.</p></section>';
  const dis = disAttr();
  return '<section class="card"><h2>Border disputes</h2>' + S.disputes.map((d, i) => '<div class="scheme"><b>' + esc(BY_ID[d.realm].name) + '</b> <span class="note">season ' + (d.seasons + 1) + ' of the dispute</span>'
    + '<div class="btnrow"><button class="small" data-dispute="' + i + ':negotiate" ' + dis + '>Negotiate (8g)</button>'
    + '<button class="small secondary" data-dispute="' + i + ':knights" ' + dis + '>Show force</button>'
    + '<button class="small secondary" data-dispute="' + i + ':allies" ' + dis + '>Call on allies</button>'
    + '<button class="small secondary" data-dispute="' + i + ':concede" ' + dis + '>Concede</button></div></div>').join("") + '</section>';
}

function schemeTargetSelect(kind) {
  if (kind === "sway") return '<select class="inline" data-target-for="sway">' + S.orders.map(o => '<option>' + esc(o.name) + '</option>').join("") + '</select>';
  if (kind === "spread") {
    const ids = knownIds().filter(id => id !== KUL);
    return '<select class="inline" data-target-for="spread"><optgroup label="Realms">' + ids.map(id => '<option value="' + id + '">' + esc(shortName(BY_ID[id])) + '</option>').join("") + '</optgroup><optgroup label="Council orders">' + S.orders.filter(o => o.name !== "Order of Law").map(o => '<option value="' + esc(o.name) + '">' + esc(o.name) + '</option>').join("") + '</optgroup></select>';
  }
  return "";
}
function viewIntrigue() {
  const dis = disAttr();
  let h = eventHtml();
  h += '<section class="card"><h2>Intrigue at court</h2>'
    + '<div class="grid3">'
    + '<div class="mini"><b>' + S.secrets + '</b><span>Secrets held</span></div>'
    + '<div class="mini"><b>' + S.suspicion + '</b><span>Suspicion</span></div>'
    + '<div class="mini"><b>' + skill(S.ruler, "intrigue") + '</b><span>Monarch\'s intrigue</span></div>'
    + '</div>'
    + '<p class="note">Court schemes take one action to begin and resolve after the listed seasons. Two can run at once; exposure raises suspicion and costs prestige or favour. Compare the shown chances, then select Begin beside a scheme. A Whisper-Master with strong intrigue improves your odds.</p>'
    + (S.schemes.length ? '<h4 class="sub">Underway</h4>' + S.schemes.map((sc, i) => '<div class="scheme"><b>' + esc(SCHEMES[sc.kind].name) + '</b>' + (sc.target ? " · " + esc(schemeTargetName(sc)) : "")
        + '<br><span class="note">' + sc.left + ' season' + (sc.left === 1 ? "" : "s") + ' left · chance of success about ' + pct(schemeChance(sc)) + ' · chance of discovery each season about ' + pct(discoverChance(sc)) + '</span>'
        + '<div class="btnrow"><button class="small secondary" data-cancel-scheme="' + i + '">Call off</button></div></div>').join("") : "")
    + '<h4 class="sub">Begin a scheme</h4>'
    + Object.entries(SCHEMES).map(([k, d]) => '<div class="scheme"><b>' + esc(d.name) + '</b> <span class="note">' + d.seasons + ' season' + (d.seasons === 1 ? "" : "s") + '</span><br><span class="note">' + esc(d.desc) + '</span>'
        + '<div class="btnrow">' + schemeTargetSelect(k) + '<button class="small" data-scheme="' + k + '" ' + (dis || (S.schemes.length >= 2 ? " disabled" : "")) + '>Begin</button></div></div>').join("")
    + '</section>';
  if (S.schemeLog.length) h += '<section class="card"><h3>Scheme record</h3>' + S.schemeLog.map(x => '<p class="note">' + esc(x) + '</p>').join("") + '</section>';
  h += positionsHtml();
  return h;
}
function positionsHtml() {
  const dis = disAttr();
  const cands = positionCandidates();
  return '<section class="card"><h2>Court positions</h2><p class="note">Office holders use their skills for court duties. Adult children, siblings and wards who remain at court, plus invited courtiers, are eligible. Adulthood depends on ancestry. Each person may hold one appointed court office. Dismiss an existing office holder before moving them. Each dropdown shows the relevant skill: choose a person or a new courtier and appoint for one action. Invite a courtier for 4 gold and one action to see their skills first.</p>'
    + POSITIONS.map(([k, name, desc]) => {
      const p = S.positions[k], key=({marshal:'martial',envoy:'diplomacy',steward:'stewardship',raven:'intrigue',roads:'stewardship'})[k]||'stewardship';
      return '<div class="row"><span><b>' + esc(name) + '</b><br><span class="note">' + esc(desc) + '</span>'
        + (p ? '<br>' + personLine(p) : '<br><span class="note">Vacant.</span>') + '</span>'
        + '<span style="text-align:right"><div class="btnrow" style="justify-content:flex-end">'
        + '<select class="inline" data-pos-select="' + k + '"><option value="courtier">A new courtier</option>' + cands.map(c => {const offices=otherCourtOffices(c.p,k);return '<option value="' + esc(c.key) + '"'+(offices.length?' disabled':'')+'>' + esc(c.label+(offices.length?' · serves as '+offices.join(' and '):'')) + ' · ' + key[0].toUpperCase()+key.slice(1)+' '+skill(c.p,key) + '</option>'}).join("") + '</select>'
        + '<button class="small" data-appoint="' + k + '" ' + dis + '>Appoint</button>'
        + (p ? '<button class="small secondary" data-dismiss="' + k + '" ' + dis + '>Dismiss</button>' : "")
        + '</div></span></div>';
    }).join("")
    + '<h4 class="sub">Courtiers</h4>'
    + ((S.courtiers || []).length ? S.courtiers.map(p => '<div class="row"><span>' + personLine(p) + '<br><span class="note">From ' + esc(shortName(BY_ID[p.home || KUL])) + ', age ' + p.age + '</span></span></div>').join("") : '<p class="note">No courtiers invited yet.</p>')
    + '<div class="btnrow"><button class="small secondary" data-courtier="1" ' + (dis || (S.gold < 4 || S.courtiers.length >= 6 ? " disabled" : "")) + '>Invite a courtier (4 gold)</button></div>'
    + '</section>';
}

function memberCard(p, kind, i) {
  const dis = disAttr();
  const age = personAge(p);
  const adult = age >= axPoliticalAge(p);
  const orders = S.orders.map(o => o.name);
  const realms = knownIds().filter(id => id !== KUL);
  let tags = [];
  if (p.knight) tags.push("knight" + (p.order ? " of the " + p.order : ""));
  if (p.role === "holdings") tags.push("manages the holdings");
  if (p.standsFor) tags.push("stands for election");
  if(p.role==="Twin co-ruler")tags.push("recorded twin co-ruler");
  if(p.bastard)tags.push("born outside marriage");
  
  if (p.marriedAway) tags.push("married into " + shortName(BY_ID[p.marriedAway]));
  let h = '<div class="scheme">' + personLine(p) + '<br><span class="note">Age ' + age + (kind === "sibling" ? " · sibling of the house" : kind === "ward" ? " · ward" + (p.from ? " from " + esc(shortName(BY_ID[p.from])) : "") : " · child of the house") + '</span>'
    + (tags.length ? ' ' + tags.map(t => '<span class="pill">' + esc(t) + '</span>').join("") : "");
  if (!adult) h += '<br><span class="note">Not yet eligible for marriage or office (adult age '+axPoliticalAge(p)+').</span>';
  else if (!p.marriedAway) {
    h += '<div class="btnrow">';
    if (!p.knight) h += '<select class="inline" data-order-for="' + kind + ':' + i + '">' + orders.map(o => '<option>' + esc(o) + '</option>').join("") + '</select><button class="small" data-knight="' + kind + ':' + i + '" ' + dis + '>Place with an order</button>';
    if (kind !== "ward" && p.role !== "holdings") h += '<button class="small secondary" data-holdings="' + i + '" ' + dis + '>Manage the holdings</button>';
    if (kind !== "ward" && p.knight) h += p.standsFor ? '<button class="small secondary" data-stand="' + i + ':0" ' + dis + '>Withdraw from election</button>' : '<button class="small secondary" data-stand="' + i + ':1" ' + dis + '>Stand for election</button>';
    if (realms.length) h += '<select class="inline" data-marry-for="' + kind + ':' + i + '">' + realms.map(id => '<option value="' + id + '">' + esc(shortName(BY_ID[id])) + " (" + S.realms[id].rel + ")" + '</option>').join("") + '</select><button class="small secondary" data-marry="' + kind + ':' + i + '" ' + dis + '>Arrange marriage</button>';
    h += '</div>';
  }
  return h + '</div>';
}
function houseV3Html() {
  const h = S.house;
  let out = '<section class="card"><h2>The ruling house</h2><p class="note">Adults can hold court offices and marry into other ruling families. Ancestry determines adulthood. To arrange a marriage, select a known court beside an eligible family member; good relations matter. Review the succession law in Council before choosing an heir.</p>';
  out += '<p>' + personLine(S.ruler) + '</p>';
  if (h.spouse && h.spouse.name) out += '<p>Spouse: ' + personLine(h.spouse) + (h.spouse.realm && BY_ID[h.spouse.realm] ? ' <span class="note">of ' + esc(shortName(BY_ID[h.spouse.realm])) + '</span>' : "") + '</p>';
  out += '<h4 class="sub">Children</h4>' + (h.children.length ? h.children.map((p, i) => memberCard(p, "child", i)).join("") : '<p class="note">No children yet.</p>');
  const sibs = h.siblings || [];
  const nKids = h.children.length;
  out += '<h4 class="sub">Siblings of the monarch</h4>' + (sibs.length ? sibs.map((p, i) => memberCard(p, "sibling", nKids + i)).join("") : '<p class="note">No recognised siblings in the ruling house.</p>');
  if(h.kin?.length)out += '<h4 class="sub">Other dynastic kin</h4>'+h.kin.map(p=>'<p>'+personLine(p)+' <span class="note">'+esc(p.role||"Collateral kin")+'</span></p>').join("");
  out += '<h4 class="sub">Wards</h4>' + (S.wards.length ? S.wards.map((p, i) => memberCard(p, "ward", i)).join("") : '<p class="note">No wards at court.</p>');
  out += '<div class="btnrow"><button class="small secondary" data-ward="1" ' + (disAttr() || (S.gold < 5 || S.wards.length >= 3 ? " disabled" : "")) + '>Take a ward (5 gold)</button></div>';
  const standing = houseMembers().filter(p => p.standsFor);
  out += '<p class="note">'+(S.home===KUL?'The Bastion is an elected monarchy: the council of orders elects the next monarch, so children do not inherit. A knighted adult of the house may stand as their order’s candidate, and knighted adults of the house add a little weight to that candidacy (now +'+familyCouncilSupport()+').':'Succession: '+esc(BY_ID[S.home]?.succession?.label||'Heir')+'. '+esc(BY_ID[S.home]?.succession?.desc||''))+'</p>';
  if (standing.length) out += '<p>' + esc(standing[0].name) + ' will stand as the ' + esc(standing[0].order) + '\'s candidate.</p>';
  out += '</section>';
  if (S.pastHouses.length) out += '<section class="card"><h3>Earlier ruling houses</h3>' + S.pastHouses.map(x => '<p><b>' + esc(x.ruler) + '</b>: ' + ((x.children || []).concat(x.siblings || []).map(p => esc(p.name)).join(", ") || "no recorded kin") + '</p>').join("") + '</section>';
  return out;
}

/* ---------- hooks into rendering ---------- */
TABS = [["court","Court"],["council","Council & Succession"],["house","House & Heirs"],["roads","Roads"],["intrigue","Intrigue & Court"],["diplomacy","Diplomacy"],["realms","Realms"],["map","Map"],["chronicle","Chronicle"]];

const _renderV3 = render;
render = function() {
  ensureV3();
  renderHeader();
  document.getElementById("tabs").innerHTML = TABS.map(([k, l]) => '<button class="' + (ui.tab === k ? "on" : "") + '" data-tab="' + k + '">' + l + (k === "diplomacy" && S.offers.length ? " (" + S.offers.length + ")" : "") + (k === "roads" && S.disputes.length ? " !" : "") + '</button>').join("");
  document.querySelectorAll("nav.tabs button").forEach(b => b.onclick = () => { ui.tab = b.dataset.tab; render(); window.scrollTo({ top: 0 }); });
  const m = document.getElementById("main");
  if (ui.tab === "court") m.innerHTML = viewCourt() + courtV3Html();
  else if (ui.tab === "council") m.innerHTML = viewCouncil() + councilV3Html();
  else if (ui.tab === "house") m.innerHTML = viewHouse() + houseV3Html();
  else if (ui.tab === "roads") m.innerHTML = viewRoads();
  else if (ui.tab === "intrigue") m.innerHTML = viewIntrigue();
  else if (ui.tab === "diplomacy") m.innerHTML = viewDiplomacy() + disputesHtml();
  else if (ui.tab === "realms") m.innerHTML = viewRealms();
  else if (ui.tab === "map") m.innerHTML = viewMap();
  else m.innerHTML = viewChronicle();
  bindMain();
  bindV3();
  if (ui.tab === "map") bindMap();
  renderModal();
};
function courtV3Html() {
  return '<section class="card"><h2>Realm at a glance</h2><div class="grid3">'
    + '<div class="mini"><b>' + S.roads.condition + '</b><span>Roads: ' + roadWord(S.roads.condition) + '</span></div>'
    + '<div class="mini"><b>' + roadSafety() + '</b><span>Road safety</span></div>'
    + '<div class="mini"><b>' + S.schemes.length + '</b><span>Schemes underway</span></div>'
    + '<div class="mini"><b>' + S.secrets + '</b><span>Secrets</span></div>'
    + '<div class="mini"><b>' + S.suspicion + '</b><span>Suspicion</span></div>'
    + '<div class="mini"><b>' + S.disputes.length + '</b><span>Border disputes</span></div>'
    + '</div><div class="btnrow"><button class="small secondary" data-tabgo="roads">Roads</button><button class="small secondary" data-tabgo="intrigue">Intrigue & Court</button><button class="small secondary" data-tabgo="house">House & Heirs</button><button class="small secondary" data-tabgo="map">Map</button></div></section>';
}
function councilV3Html() {
  return '<section class="card"><h3>The orders\' mood</h3>' + S.orders.map(o => '<div class="row"><span>' + esc(o.name) + '</span><span class="pill ' + (o.stance === "aggrieved" ? "warn" : o.stance === "loyal" ? "good" : "") + '">' + esc(o.stance || "content") + '</span></div>').join("")
    + '<h3>Candidates\' traits</h3>' + S.candidates.map(c => '<div class="row"><span>' + personLine(c) + '<br><span class="note">' + esc(c.order) + (c.houseMember ? " · of the ruling house" : "") + '</span></span><span>Support ' + candidateScore(c) + '</span></div>').join("")
    + '</section>';
}
function namesNoteHtml() { return ""; }

function bindV3() {
  const m = document.getElementById("main");
  const roads = { maintain: maintainRoads, patrol: patrolRoads, knights: hostRoadKnights, nothings: inviteNothings, toll: settleTollDispute };
  m.querySelectorAll("[data-road]").forEach(b => b.onclick = () => roads[b.dataset.road]());
  m.querySelectorAll("[data-dispute]").forEach(b => b.onclick = () => { const [i, how] = b.dataset.dispute.split(":"); disputeAction(+i, how); });
  m.querySelectorAll("[data-scheme]").forEach(b => b.onclick = () => {
    const k = b.dataset.scheme;
    const sel = m.querySelector('[data-target-for="' + k + '"]');
    startScheme(k, sel ? sel.value : null);
  });
  m.querySelectorAll("[data-cancel-scheme]").forEach(b => b.onclick = () => cancelScheme(+b.dataset.cancelScheme));
  m.querySelectorAll("[data-appoint]").forEach(b => b.onclick = () => { const k = b.dataset.appoint; const sel = m.querySelector('[data-pos-select="' + k + '"]'); appointPosition(k, sel ? sel.value : "courtier"); });
  m.querySelectorAll("[data-dismiss]").forEach(b => b.onclick = () => dismissPosition(b.dataset.dismiss));
  m.querySelectorAll("[data-courtier]").forEach(b => b.onclick = () => recruitCourtier());
  m.querySelectorAll("[data-ward]").forEach(b => b.onclick = () => takeWard());
  m.querySelectorAll("[data-knight]").forEach(b => b.onclick = () => { const [kind, i] = b.dataset.knight.split(":"); const sel = m.querySelector('[data-order-for="' + kind + ':' + i + '"]'); knightChild(kind === "ward" ? "ward" : "house", +i, sel ? sel.value : S.orders[0].name); });
  m.querySelectorAll("[data-holdings]").forEach(b => b.onclick = () => holdingsChild(+b.dataset.holdings));
  m.querySelectorAll("[data-stand]").forEach(b => b.onclick = () => { const [i, on] = b.dataset.stand.split(":"); standForCouncil(+i, on === "1"); });
  m.querySelectorAll("[data-marry]").forEach(b => b.onclick = () => { const [kind, i] = b.dataset.marry.split(":"); const sel = m.querySelector('[data-marry-for="' + kind + ':' + i + '"]'); if (sel) marryChild(kind === "ward" ? "ward" : "house", +i, sel.value); });
}

/* =====================================================================
   v4 events: a large pool of lived-in events for the Kulvarian court.
   ===================================================================== */

function rx(p) { const c = COUNTRIES.find(c => new RegExp(p, "i").test(c.name)); return c && S.realms[c.id] ? c.id : null; }
function rname(id) { return id && BY_ID[id] ? shortName(BY_ID[id]) : "a distant realm"; }
function rruler(id) { if (!id) return "its ruler"; const r = S.realms[id]; return (r && r.ruler && !/^(none|unknown)/i.test(r.ruler) ? r.ruler.replace(/\s*\(.*$/, "").trim() : "its ruler") || "its ruler"; }
function rel(id, n) { if (id && S.realms[id]) { S.realms[id].known = true; S.realms[id].rel = clamp(S.realms[id].rel + n); } }
function gold(n) { S.gold = Math.max(0, S.gold + n); }
function prest(n) { S.prestige = clamp(S.prestige + n, 0, 9999); }
function fav(n) { S.orders.forEach(o => o.favour = clamp(o.favour + n)); }
function ord(name, n) { bumpOrder(name, n); }
function kn(n) { S.knights = Math.max(0, S.knights + n); }
function road(n) { S.roads.condition = clamp(S.roads.condition + n); }
function patrol(n) { S.roads.patrol = Math.max(0, Math.min(4, S.roads.patrol + n)); }
function alliesList() { return Object.keys(S.realms).filter(id => S.realms[id].ally); }
function rivalsList() { return Object.keys(S.realms).filter(id => S.realms[id].rival); }
function knownOther() { const k = knownIds().filter(id => id !== KUL); return k.length ? pick(k) : null; }
function allyOr() { const a = alliesList(); return a.length ? pick(a) : knownOther(); }
function rivalOr() { const a = rivalsList(); return a.length ? pick(a) : knownOther(); }
function someOrder() { return pick(S.orders.filter(o => o.name !== "Order of Law")).name; }
function aggrieved() { const o = S.orders.filter(o => o.favour < 45); return o.length ? pick(o).name : null; }
function adults() { return houseMembers().filter(p => personAge(p) >= axPoliticalAge(p) && !p.marriedAway); }
function youngsters() { return houseMembers().concat(S.wards || []).filter(p => personAge(p) < axPoliticalAge(p)); }
function kid() { const a = youngsters(); return a.length ? pick(a) : null; }
function adult() { const a = adults(); return a.length ? pick(a) : null; }
function hasTrait(p, t) { return p && p.traits && p.traits.includes(t); }
function rulerTrait(t) { return hasTrait(S.ruler, t); }
// A check against the monarch's skill; traits feed into skill().
function check(key, dc) { const s = skill(S.ruler, key); return rnd() < Math.max(0.1, Math.min(0.9, 0.5 + (s - dc) * 0.07)); }
function season() { return S.season; }
function once(key) { return !S.flags["ev_" + key]; }
function mark(key) { S.flags["ev_" + key] = true; }

const EV4 = [];
function ev4(id, cat, w, art, fn, cond) { EV4.push({ id, cat, w, art, fn, cond }); }


/* ---------------- roads and travel ---------------- */
ev4("bridge_washout", "roads", 3, "roads", () => E("The bridge at Low Ford",
  "The spring melt came early this year, and the stone bridge at Low Ford went with it. That bridge carries the horse traders into Varian Citadel, and now their wagons splash through the stream axle-deep; yesterday a carter's horse went down and broke a leg. Old Hesper, who keeps the ford, has come to court asking the crown to pay for masons before the summer fairs bring the buyers.",
  [ch("Hire masons and rebuild it properly (14 gold)", () => { gold(-14); road(14); prest(2); log("Masons rebuilt the bridge at Low Ford in dressed stone. Traders praised the crown."); }, 14),
   ch("Raise a timber crossing", () => { gold(-5); road(6); log("A timber crossing went up at Low Ford. It will do, for a few years."); }, 5),
   ch("Leave it to the ford-keeper", () => { road(-6); fav(-1); log("Low Ford stayed broken. Carters grumbled about the crown all season."); })]));

ev4("wolf_winter", "roads", 3, "roads", () => E("Wolves on the winter road",
  "Hunger has driven the wolves down from the hills onto the eastern road. Two Raven couriers were run for a mile before they reached the waystation, and a pilgrim who set out for the shrine beyond has never arrived. The Raven scouts who tracked the prints say the pack is large, and bold enough to follow horses.",
  [ch("Send a hunt with the Raven scouts", () => { const ok = check("martial", 5); if (ok) { patrol(2); ord("Order of the Raven", 4); log("The hunt broke the wolf pack. The Raven scouts were pleased to be trusted with it."); } else { kn(-2); log("The hunt lost two knights to the wolves, though the road grew quieter."); } }),
   ch("Pay village hunters a bounty (6 gold)", () => { gold(-6); patrol(1); log("Village hunters took the bounty and thinned the pack."); }, 6),
   ch("Post warnings and wait for spring", () => { road(-4); log("Warnings were posted. Travel on the eastern road slowed until spring."); })]
), () => season() === 3);

ev4("milestone_quarrel", "roads", 2, "roads", () => E("The quarrel of the milestones",
  "Ashenwell and Dunmarrow, two villages on the old imperial road, both claim the same stretch of road and the toll-free market beside it. Each has dug up the other's boundary stone in the night and set it further along, so travellers now pass three milestones in a single mile. At the last fair the quarrel came to fists, and both reeves have sent to the citadel for judgement.",
  [ch("Ride out and judge the boundary yourself", () => { const ok = check("stewardship", 5) || rulerTrait("Just"); if (ok) { prest(3); road(3); log("You judged the boundary fairly, and the old stones were set back where Sabran's surveyors put them."); } else { prest(-2); log("Your judgement pleased neither village, and the stones were moved again within the month."); } }),
   ch("Send the Order of Law to settle it", () => { ord("Order of Law", 4); log("The Order of Law settled the quarrel of the milestones."); }),
   ch("Let the villages sort it out", () => { road(-3); log("Ashenwell and Dunmarrow kept fighting over the milestones."); })]));

ev4("nothings_map", "roads", 2, "roads", () => { const n = rx("Forgotten Principality"); return E("A Nothing sells a road map",
  "A caravan of the Nothings has pitched camp outside the citadel, their painted wagons drawn up in a ring. One of their roadbuilders, who will not give her name, offers the crown a map of the old imperial roads as they ran in Sabran's day, with every ford, waystation and bridge marked in a small neat hand. Her people are famed for the roads they mend and the maps they sell, and they never speak of the homeland whose name they have forgotten.",
  [ch("Buy the map for the Road Warden (8 gold)", () => { gold(-8); road(6); S.secrets++; rel(n, 3); log("The Road Warden studied the Nothings' map and found neglected stretches no one had marked in years."); }, 8),
   ch("Offer them work on the Bastion's roads (10 gold)", () => { gold(-10); road(12); rel(n, 5); log("The Nothings' roadbuilders worked the Bastion's roads for a season."); }, 10),
   ch("Thank them and let them travel on", () => { rel(n, 1); log("The Nothings' caravan travelled on."); })]
); });

ev4("road_knight_burial", "roads", 2, "roads", () => { const roh = rx("Ro(h|ah)ad"); return E("A road knight found by the wayside",
  "A knight of the road from Rohad has been found dead beside a waymarker, his horse standing over him with its head lowered. There is no wound on him; he seems simply to have died of age, on the road he spent his life serving. The road knights were first raised to guard the supply lines of Sabran's army, and later took up the free travel of citizens. His companions ask leave to bury him where he fell, by the roadside.",
  [ch("Give him a knight's burial with honours", () => { prest(3); rel(roh, 6); ord("Order of the Shining Star", 2); log("The road knight was buried by the waymarker with full honours. Rohad remembered the courtesy."); }),
   ch("Send his body home to Rohad", () => { gold(-4); rel(roh, 4); log("The road knight's body was sent home to Rohad with an escort."); }, 4),
   ch("Leave it to his companions", () => { log("The road knights buried their companion themselves."); })]
); });

ev4("waywalker_pilgrims", "roads", 2, "roads", () => { const seh = rx("Sehlen"); return E("Waywalkers seek shelter",
  "A band of Waywalkers from Sehlen has come to a Bastion waystation at dusk, asking shelter for the night. They are the wandering guardians who keep the teachings of the silver dragon Sehrexandre and watch over travellers, and they have walked a long way: between them they carry a merchant they found beaten and robbed beside the road.",
  [ch("Open the waystation and send healers", () => { gold(-4); rel(seh, 5); prest(2); patrol(1); log("The Waywalkers and the merchant were sheltered and tended. The merchant later spoke well of the Bastion."); }, 4),
   ch("Escort them onward with Outriders", () => { ord("Bastion Outriders", 3); rel(seh, 3); log("Outriders escorted the Waywalkers and their charge onward."); }),
   ch("Tell them the waystation is for Bastion business", () => { rel(seh, -5); prest(-2); log("The Waywalkers were turned from the waystation. Word of it travelled the roads."); })]
); });

ev4("bandit_toll", "roads", 3, "roads", () => E("Robbers at the Thorncross",
  "Horse thieves and robbers have made camp near the Thorncross, where three roads meet. They never call it a toll, but any merchant who refuses to 'hire' one of their guides finds his horses gone by morning. The Order of the Shield calls it an insult to Sabran's law, which promised free citizens the right of travel.",
  [ch("Lead knights against the camp", () => { const ok = check("martial", 5); kn(-1); if (ok) { prest(4); patrol(2); ord("Order of the Shield", 3); log("The robbers at the Thorncross were driven off. The Shield approved."); } else { kn(-4); prest(-2); log("The attack on the Thorncross camp went badly and knights were lost."); } }),
   ch("Set Outrider patrols along the road", () => { patrol(2); ord("Bastion Outriders", 3); log("Outrider patrols rode the roads around the Thorncross, and the robbers moved on."); }),
   ch("Let the merchants hire guards", () => { road(-3); S.roads.tollDispute = Math.min(3, S.roads.tollDispute + 1); log("Merchants hired guards at the Thorncross. Some called it a toll by another name."); })]));

ev4("yin_borae_road", "roads", 2, "roads", () => { const yb = rx("Yin Borae"); return E("A road through the summer woods",
  "Envoys from the Yin Borae marquisate come to court with a quiet warning. Long ago the Summer Court recognised Sabran as king of kings and agreed to a road through its forests, and those who leave that road do so at their peril. A Bastion courier has gone missing after chasing a thief in among the trees. The marquisate wishes to know what the crown intends.",
  [ch("Apologise and send gifts (6 gold)", () => { gold(-6); rel(yb, 6); log("Gifts went to Yin Borae with an apology for the courier who left the road."); }, 6),
   ch("Ask the marquisate to search for the courier", () => { const ok = check("diplomacy", 6); rel(yb, ok ? 3 : -3); log(ok ? "Yin Borae searched and returned the courier, shaken but alive." : "Yin Borae declined to search, and the courier was not seen again."); }),
   ch("Send knights into the woods", () => { rel(yb, -8); kn(-2); log("Knights entered the summer woods after the courier. The fey drove them out, and two did not return."); })]
); });

ev4("lamps_skyming", "roads", 1, "travel", () => { const sk = rx("Skyming"); return E("Travellers from the land of eternal night",
  "Travellers from Skyming arrive at the citadel, blinking in the daylight. In their land of eternal night the roads are lit by lamps that never go out, and it is said that if those lights ever fail, Sabran's oath has been broken or Sabran himself has died. They bring lamps of strange make as gifts, and ask whether the Bastion still keeps Sabran's roads.",
  [ch("Show them the roads and host them well (5 gold)", () => { gold(-5); rel(sk, 6); prest(2); log("The travellers from Skyming were shown the Bastion's roads and hosted well."); }, 5),
   ch("Trade for their lamps", () => { gold(8); rel(sk, 2); log("Lamps from Skyming were bought and hung in the citadel halls."); }),
   ch("Receive them briefly", () => { log("The travellers from Skyming were received briefly and went on."); })]
); });

ev4("caravan_stranded", "roads", 2, "roads", () => E("A caravan stuck in the mud",
  "A week of autumn rain has turned the road below the citadel into a mire. A merchant caravan from Reshutar is stuck fast, its wagons sunk to the hubs, and damp and pilfering are eating into the goods. The Golden Men hired to guard the caravan pace the roadside, growing impatient.",
  [ch("Send knights and oxen to haul them out", () => { const id = rx("Reshutar"); rel(id, 5); ord("Order of the Shield", 2); road(-2); log("Knights and oxen hauled the Reshutari caravan from the mud."); }),
   ch("Offer lodging in the citadel until the road dries (5 gold)", () => { gold(-5); rel(rx("Reshutar"), 6); log("The Reshutari merchants lodged in the citadel until the road dried."); }, 5),
   ch("Let them manage", () => { rel(rx("Reshutar"), -3); log("The Reshutari caravan struggled out on its own, and its merchants remembered."); })]
), () => season() === 2);

ev4("road_shrine", "roads", 2, "faith", () => E("The wayside shrine of Sabran",
  "The little shrine to Sabran beside the western road has fallen into disrepair: its roof sags and moss has crept over the carved stone. Travellers still stop to leave coins and tie ribbons there. The Order of the Shining Star, which holds itself closest to Sabran, asks the crown to restore it, and offers to pay part of the cost if it may keep the shrine afterward.",
  [ch("Restore it together with the Shining Star (6 gold)", () => { gold(-6); ord("Order of the Shining Star", 6); prest(2); log("The wayside shrine was restored with the Shining Star, who now keep it."); }, 6),
   ch("Restore it as a crown shrine (10 gold)", () => { gold(-10); prest(4); ord("Order of the Shining Star", -2); log("The crown restored the wayside shrine. Travellers blessed the monarch's name."); }, 10),
   ch("Leave it as it is", () => { ord("Order of the Shining Star", -3); log("The wayside shrine stayed in disrepair."); })]));

ev4("outrider_lost", "roads", 2, "orders", () => E("An Outrider who went too far",
  "A young Outrider sent with letters to a distant court has not come back. The Bastion Outriders boast that there is no place they have not ridden before, but this rider went beyond the old imperial roads. Her captain asks leave to go looking for her, and her family asks the crown not to forget her.",
  [ch("Send a search party", () => { const ok = check("martial", 5); if (ok) { ord("Bastion Outriders", 5); log("The lost Outrider was found, hurt but alive, and brought home."); } else { ord("Bastion Outriders", 1); log("The search found only the Outrider's horse. Her company mourned her."); } }),
   ch("Provide for her family (5 gold)", () => { gold(-5); ord("Bastion Outriders", 3); log("The crown provided for the missing Outrider's family."); }, 5),
   ch("Wait for news", () => { ord("Bastion Outriders", -3); log("No search was sent for the missing Outrider."); })]));

/* ---------------- seasons ---------------- */
ev4("spring_foaling", "seasons", 3, "house", () => E("Foaling season",
  "Foaling has begun in the stud farms, the heart of the Bastion's trade in horses. The stablemasters report a fine crop of foals on unsteady legs, though one of the great breeding mares, Star of Varian, died in labour, and the stables are in mourning for her. Buyers from Maxral have already arrived to look over the new stock.",
  [ch("Keep the best foals for the orders", () => { kn(4); ord("Order of the Dragoons", 3); log("The best foals were kept for the orders."); }),
   ch("Sell foals to the Maxral buyers", () => { gold(16); rel(rx("Maxral"), 3); log("Foals were sold to buyers from Maxral."); }),
   ch("Give a foal to each order's stables", () => { fav(2); kn(1); log("Each order's stables received a foal. The orders were pleased."); })]
), () => season() === 0);

ev4("summer_tourney", "seasons", 3, "council", () => E("The midsummer tournament",
  "The midsummer tournament draws knights from every corner of the Bastion and beyond, and the lists are crowded with banners. This year a knight of the Order of the Dragon has boasted in the taverns that he will unhorse any champion the Shining Star can field, and the boasts of the Dragons are famous. Wagers run heavy through the town.",
  [ch("Preside over the lists and keep the peace", () => { prest(3); fav(1); log("You presided over the midsummer lists, and the day passed without bloodshed."); }),
   ch("Back the Dragon's challenger", () => { ord("Order of the Dragon", 5); ord("Order of the Shining Star", -3); log("You backed the Dragon's challenger. The Dragon cheered; the Shining Star noticed."); }),
   ch("Enter a champion of the crown", () => { const ok = check("martial", 6); prest(ok ? 5 : -3); log(ok ? "The crown's champion won the midsummer lists." : "The crown's champion was unhorsed in the first pass."); })]
), () => season() === 1);

ev4("autumn_harvest", "seasons", 3, "court", () => E("Harvest dues",
  "The harvest is in, and the knightly families who hold land bring their dues up to Varian Citadel: sacks of grain, young horses, and promises of service. This year the rains came late and the yields are thin, and several families ask for their dues to be eased. The Steward of the Treasury answers that the treasury needs every sack.",
  [ch("Ease the dues for the struggling families", () => { gold(4); fav(3); log("Dues were eased for the struggling families. The families remembered it."); }),
   ch("Collect the dues in full", () => { gold(16); fav(-3); log("The harvest dues were collected in full. Some families grumbled."); }),
   ch("Take service instead of grain", () => { kn(4); gold(6); log("Families gave service in place of grain, and the orders gained recruits."); })]
), () => season() === 2);

ev4("winter_court", "seasons", 3, "court", () => E("The winter court",
  "Snow has closed the high roads, and the court has drawn indoors at Varian Citadel for the winter. Petitioners wait in the draughty halls, singers earn their supper by the hearths, and old knights trade stories of campaigns long past. Winter is the season when old grievances are settled and new friendships made.",
  [ch("Hold open court for petitioners", () => { const ok = check("diplomacy", 5); prest(ok ? 3 : 1); fav(2); log("You held open court through the winter, and petitioners left mostly satisfied."); }),
   ch("Invite the order heads to a private feast (8 gold)", () => { gold(-8); fav(4); log("The order heads dined privately with the crown through the winter."); }, 8),
   ch("Spend the winter with the family", () => { const c = houseMembers(); c.forEach(p => { if (p.loyalty == null) p.loyalty = 50; p.loyalty = Math.min(100, p.loyalty + 5); }); log("You spent the winter with your family, and the house grew closer."); })]
), () => season() === 3);

ev4("spring_flood", "seasons", 2, "roads", () => E("The river at the gate",
  "The river that runs beneath the citadel gate has burst its banks and flooded the lower town. The mills stand in water to their windows and the gate road has become a stream. Townsfolk carry their goods uphill on their backs and keep looking up at the citadel, waiting to see what the crown will do.",
  [ch("Open the citadel stores to the lower town (8 gold)", () => { gold(-8); prest(4); log("The citadel stores were opened to the flooded lower town."); }, 8),
   ch("Set the knights to building dikes", () => { kn(-1); road(-2); prest(2); log("Knights and townsfolk built dikes against the flood."); }),
   ch("Wait for the water to fall", () => { prest(-3); log("The lower town waited for the water to fall without help from the citadel."); })]
), () => season() === 0);

ev4("summer_drought", "seasons", 2, "court", () => E("A dry summer",
  "A dry summer has browned the pastures, and the stud farms are running short of hay. The horse markets are nervous, prices shifting from week to week, and some farmers mutter that the crown has sold too many horses abroad and left too little feed for those at home.",
  [ch("Buy hay from Tarwell (10 gold)", () => { gold(-10); rel(rx("Tarwell"), 4); log("Hay was bought from Tarwell for the stud farms."); }, 10),
   ch("Limit horse sales this season", () => { gold(-6); fav(2); log("Horse sales were limited to save fodder."); }),
   ch("Let the markets settle themselves", () => { gold(4); prest(-1); log("The markets settled themselves, at a cost to some breeders."); })]
), () => season() === 1);


/* ---------------- knightly orders ---------------- */
ev4("star_arrogance", "orders", 3, "council", () => E("The Shining Star and a slighted envoy",
  "At a reception in the great hall, a knight of the Order of the Shining Star looked a visiting envoy up and down and called him a 'stable boy in silk', loudly enough for half the court to hear. The envoy has complained to the crown. The Shining Star is the foremost of the orders and beloved by the people, and its knights believe themselves the elite of the Bastion.",
  [ch("Ask the Shining Star to apologise", () => { const ok = check("diplomacy", 6); if (ok) { ord("Order of the Shining Star", -1); prest(2); log("The Shining Star apologised to the envoy, stiffly but properly."); } else { ord("Order of the Shining Star", -5); log("The Shining Star refused to apologise, and called the request beneath them."); } }),
   ch("Smooth it over with the envoy (5 gold)", () => { gold(-5); prest(1); log("The envoy was soothed with gifts and courtesy."); }, 5),
   ch("Side with the Shining Star", () => { ord("Order of the Shining Star", 4); prest(-3); log("You sided with the Shining Star. The envoy left offended."); })]));

ev4("valkyrie_death", "orders", 2, "council", () => E("Glory in death",
  "A company of the Order of the Valkyrie rode against raiders on the border and lost its captain, who charged alone into the enemy so that her riders could withdraw. The Valkyries hold courage in the face of death as their highest virtue, and they wish to honour her with a rite that the other orders find grim.",
  [ch("Allow the Valkyrie rite", () => { ord("Order of the Valkyrie", 6); log("The Valkyries held their rite for their fallen captain."); }),
   ch("Attend and speak at the rite", () => { ord("Order of the Valkyrie", 8); prest(2); log("You attended the Valkyrie rite and spoke of the captain's courage."); }),
   ch("Ask for a quieter funeral", () => { ord("Order of the Valkyrie", -5); log("The Valkyries held a quieter funeral, and resented the crown's interference."); })]));

ev4("raven_message", "orders", 2, "intrigue", () => E("A message the Ravens would not open",
  "Raven scouts lay a sealed letter before the crown. It was found on a dead messenger on the northern road, addressed to the ruler of the Bastion. The Ravens, scouts and messengers since the days of Sabran's armies, pride themselves on carrying messages unopened, and they have kept this one sealed. The seal pressed into the wax is one nobody at court recognises.",
  [ch("Open it yourself", () => { S.secrets++; log("You opened the sealed letter. It held a list of names, and a promise of payment for a death."); }),
   ch("Have the Whisper-Master examine it", () => { if (S.positions.raven) { S.secrets += 2; log("The Whisper-Master examined the letter and traced its seal to a foreign court."); } else { S.secrets++; log("The letter was examined. Its seal could not be traced without a Whisper-Master."); } }),
   ch("Burn it unopened", () => { ord("Order of the Raven", 2); log("The sealed letter was burned unopened."); })]));

ev4("dragoon_horses", "orders", 2, "council", () => E("Black plate and heavy horses",
  "The Order of the Dragoons, heavy cavalry in black plate, petitions the crown for a new breed of warhorse from the royal studs, heavier than any the Bastion sells abroad, to carry armoured riders at the charge. The stablemasters warn that breeding such horses would take years, and would take the best mares away from the export trade.",
  [ch("Begin breeding heavy warhorses (12 gold)", () => { gold(-12); ord("Order of the Dragoons", 7); kn(3); log("The crown studs began breeding heavy warhorses for the Dragoons."); }, 12),
   ch("Buy heavy horses from abroad (8 gold)", () => { gold(-8); ord("Order of the Dragoons", 4); log("Heavy horses were bought abroad for the Dragoons."); }, 8),
   ch("Refuse", () => { ord("Order of the Dragoons", -4); log("The Dragoons' request for heavy warhorses was refused."); })]));

ev4("dragon_duel", "orders", 2, "council", () => E("A Dragon's boast",
  "A knight of the Order of the Dragon, known for loud boasts and flamboyant armour, has challenged a knight of the Order of the Shield to a duel over words exchanged at a feast. The Shield knight is a steady defender who would rather not fight, but cannot refuse without shame. Both orders wait to see whether the crown will step in.",
  [ch("Forbid the duel", () => { ord("Order of the Dragon", -3); ord("Order of the Shield", 2); log("The duel was forbidden. The Dragon grumbled about lost glory."); }),
   ch("Turn it into a contest at the lists", () => { const ok = check("diplomacy", 5); ord("Order of the Dragon", ok ? 3 : 0); log(ok ? "The duel became a contest at the lists, and both orders enjoyed it." : "The contest at the lists turned bitter, and both knights were hurt."); }),
   ch("Let them fight", () => { kn(-1); fav(-1); log("The duel was fought. The Shield knight was wounded, and the Dragon boasted for weeks."); })]));

ev4("griffin_eyrie", "orders", 2, "council", () => E("The Griffin eyrie",
  "The Order of the Griffin, few in number but hardened by battle, reports that a storm tore through the eyrie where their griffins nest, bringing down part of the walls and scattering the nests. They ask for timber and masons. Without a sound eyrie, the order's riders cannot keep their mounts.",
  [ch("Repair the eyrie (10 gold)", () => { gold(-10); ord("Order of the Griffin", 7); log("The Griffin eyrie was repaired."); }, 10),
   ch("Lend the order's own labour", () => { ord("Order of the Griffin", 2); log("The Griffins repaired their eyrie with their own labour, slowly."); }),
   ch("Refuse", () => { ord("Order of the Griffin", -6); log("The Griffins were refused help for their eyrie."); })]));

ev4("shield_watch", "orders", 2, "council", () => E("The wall of the homeland",
  "The Order of the Shield, defenders of Kulvarian, asks leave to station more of its knights on the walls of Varian Citadel and fewer on campaign. The Shield holds that the world may break but they will not. Other orders mutter that the Shield is growing too comfortable at home.",
  [ch("Grant the Shield more posts on the walls", () => { ord("Order of the Shield", 6); ord("Order of the Dragoons", -2); log("The Shield gained more posts on the citadel walls."); }),
   ch("Keep the Shield on the borders as well", () => { ord("Order of the Shield", -2); prest(1); log("The Shield kept its duties on the borders as well as the walls."); }),
   ch("Ask the council to decide", () => { fav(1); log("The council decided how the Shield would be posted."); })]));

ev4("law_dispute", "orders", 2, "council", () => E("The Order of Law hears a case",
  "Two orders have brought a dispute over a manor's rents before the Order of Law, which settles quarrels between the orders and answers to the high council. Before it rules, the Law sends word to ask whether the crown wishes to be heard.",
  [ch("Speak for a fair settlement", () => { ord("Order of Law", 4); fav(1); log("You spoke for a fair settlement, and the Order of Law ruled accordingly."); }),
   ch("Support the order that favours the crown", () => { const o = someOrder(); ord(o, 4); ord("Order of Law", -2); log("You supported the " + o + " before the Order of Law."); }),
   ch("Leave it to the Order of Law", () => { ord("Order of Law", 2); log("The Order of Law settled the dispute without the crown."); })]));

ev4("minor_order_rank", "orders", 2, "council", () => E("A minor order wants a seat",
  "The Order of the Lantern, a minor knightly order, has grown large enough to ask for a seat on the council. Minor orders are permitted in the Bastion, but none has ever had a voice on the council. The major orders are wary of sharing theirs.",
  [ch("Grant them a voice without a vote", () => { prest(2); fav(-1); log("The Order of the Lantern was granted a voice without a vote."); }),
   ch("Refuse, as tradition holds", () => { fav(2); log("The Order of the Lantern was refused a seat, as tradition holds."); }),
   ch("Invite their knights into a major order", () => { const o = someOrder(); ord(o, 3); log("Knights of the Lantern were invited into the " + o + "."); })]));

ev4("orderless_knight", "orders", 2, "court", () => E("A knight without an order",
  "A knight has come to court wearing no order's colours. In the Bastion a knight who belongs to no order is looked on with suspicion, and the guards at the hall door watched him closely. He asks to serve the crown directly, and says he left his order over a matter of honour that he will not discuss.",
  [ch("Take him into crown service", () => { kn(2); fav(-2); S.suspicion = clamp(S.suspicion + 3); log("The orderless knight was taken into crown service. Courtiers whispered."); }),
   ch("Ask an order to take him", () => { const o = someOrder(); ord(o, 1); kn(1); log("The " + o + " agreed to take the orderless knight on trial."); }),
   ch("Send him away", () => { log("The orderless knight was sent away."); })]));

ev4("failed_knight", "orders", 2, "court", () => E("A knight who failed",
  "A young knight of a respected family broke and fled during a border skirmish. In the Bastion those who fail, or are thought to have failed, are shunned, and already the young man eats alone and is passed over for duties. His family asks the crown to give him a chance to redeem himself.",
  [ch("Give him a hard posting to redeem himself", () => { const ok = rnd() < 0.6; if (ok) { kn(1); prest(2); log("The young knight held his posting and slowly won back his name."); } else { log("The young knight failed again at his posting, and his family was shamed."); } }),
   ch("Let custom take its course", () => { fav(1); log("Custom took its course, and the young knight was shunned."); }),
   ch("Speak for mercy before the orders", () => { const ok = check("diplomacy", 6) || rulerTrait("Just"); fav(ok ? 1 : -2); log(ok ? "You spoke for mercy, and the orders softened toward the young knight." : "You spoke for mercy, and the orders muttered about weakness."); })]));

ev4("head_rivalry", "orders", 2, "council", () => { const a = someOrder(); let b = someOrder(); while (b === a) b = someOrder(); return E("Two heads, one command",
  "The heads of the " + a + " and the " + b + " both claim command of a joint patrol on the eastern border, and each declares the other's order unfit to lead. The patrol has sat in camp for a week while the two argue, and the border goes unwatched.",
  [ch("Give command to the senior knight", () => { prest(1); log("Command of the joint patrol went to the senior knight, and the patrol rode out."); }),
   ch("Split the patrol", () => { ord(a, 1); ord(b, 1); log("The joint patrol was split, and each order rode its own road."); }),
   ch("Back the " + a, () => { ord(a, 4); ord(b, -4); log("You backed the " + a + " for command of the patrol."); })]
); });

/* ---------------- heirs and family ---------------- */
ev4("child_order_choice", "house", 3, "house", () => { const c = kid(); if (!c) return null; return E(c.name + " asks about the orders",
  c.name + ", now " + personAge(c) + ", has begun asking which knightly order they will join when they come of age. In the Bastion the first or second born child is expected to join a knight company, while other siblings manage the family holdings or support the knighted sibling. " + c.name + " has been watching the " + (hasTrait(c, "Bold") ? "Valkyries drill and wants to be brave like them." : "Griffin riders circling the citadel."),
  [ch("Let " + c.name + " choose freely", () => { c.loyalty = Math.min(100, (c.loyalty || 50) + 8); log(c.name + " was promised a free choice of order."); }),
   ch("Steer " + c.name + " toward the house's traditional order", () => { c.loyalty = Math.min(100, (c.loyalty || 50) - 3); fav(1); log(c.name + " was steered toward the house's traditional order."); }),
   ch("Suggest managing the holdings instead", () => { c.role = c.role || null; log(c.name + " was told the holdings might suit them better than a company."); })]
); }, () => youngsters().length > 0);

ev4("sibling_holdings", "house", 2, "house", () => { const s = (S.house.siblings || []).find(p => p.role === "holdings"); if (!s) return null; return E(s.name + " and the family holdings",
  s.name + ", who manages the family holdings, brings the estate accounts to you, every column neatly entered. A tenant family has paid no rent for two seasons, and " + s.name + " asks whether to turn them out or give them time. " + (hasTrait(s, "Generous") ? s.name + " leans toward mercy." : ""),
  [ch("Give the tenants time", () => { gold(-3); s.loyalty = Math.min(100, (s.loyalty || 50) + 4); log("The tenants were given time to pay."); }),
   ch("Evict them", () => { gold(5); prest(-1); log("The tenants were evicted from the family holdings."); }),
   ch("Leave it to " + s.name, () => { const good = skill(s, "stewardship") >= 6; gold(good ? 4 : -2); log(s.name + " settled the tenants' rent " + (good ? "wisely." : "poorly.")); })]
); }, () => (S.house.siblings || []).some(p => p.role === "holdings"));

ev4("marriage_offer_house", "house", 2, "diplomacy", () => { const p = adult(); const id = knownOther(); if (!p || !id) return null; return E("A match proposed for " + p.name,
  "The ruling house of " + rname(id) + " proposes a marriage between " + p.name + " of your house and one of their own. " + rname(id) + " is ruled by " + rruler(id) + ". Such a tie would bind the two houses closely, though in the Bastion it would not decide the succession, which rests with the council.",
  [ch("Accept the match", () => { p.marriedAway = id; rel(id, 12); S.house.marriages = (S.house.marriages || 0) + 1; log(p.name + " was married into the ruling house of " + rname(id) + "."); }),
   ch("Ask for time to consider", () => { rel(id, -1); log("The match for " + p.name + " was left open."); }),
   ch("Decline politely", () => { rel(id, -4); log("The match proposed for " + p.name + " was declined."); })]
); }, () => adults().length > 0 && knownIds().length > 1);

ev4("child_illness", "house", 2, "house", () => { const c = kid() || adult(); if (!c) return null; return E(c.name + " falls ill",
  c.name + " has taken a fever and lies restless in the family chambers. The citadel healers are skilled, but the fever will not break. Word comes that healers from Kraukr, famed for their herbal remedies, are travelling the roads nearby.",
  [ch("Send for the Kraukr healers (8 gold)", () => { gold(-8); rel(rx("Kraukr"), 3); log("Healers from Kraukr tended " + c.name + ", who recovered."); }, 8),
   ch("Trust the citadel healers", () => { const ok = rnd() < 0.75; log(ok ? c.name + " recovered under the citadel healers." : c.name + "'s fever lingered for weeks."); if (!ok) prest(-1); }),
   ch("Keep vigil yourself", () => { c.loyalty = Math.min(100, (c.loyalty || 50) + 6); log("You kept vigil by " + c.name + "'s bed, and the fever broke."); })]
); }, () => houseMembers().length + (S.wards || []).length > 0);

ev4("inheritance_quarrel", "house", 2, "house", () => { const m = houseMembers(); if (m.length < 2) return null; return E("A quarrel over family inheritance",
  "Rules of inheritance differ from order to order and family to family, and now two members of your house, " + m[0].name + " and " + m[1].name + ", quarrel over who should be named heir to the family's holdings and who should stand as backup heir. Some families keep the eldest apart from the others, to avoid what they call 'accidental' deaths.",
  [ch("Name an heir and a backup openly", () => { m[0].familyHeir = true; log(m[0].name + " was named heir to the family holdings, and " + m[1].name + " the backup."); }),
   ch("Let the family elders decide", () => { fav(1); log("The family elders decided the inheritance of the holdings."); }),
   ch("Leave the question open", () => { S.suspicion = clamp(S.suspicion + 3); log("The inheritance question stayed open, and the quarrel simmered."); })]
); }, () => houseMembers().length >= 2);

ev4("ward_runs", "house", 2, "house", () => { const w = (S.wards || [])[0]; if (!w) return null; return E("The ward " + w.name + " slips away",
  "Your ward " + w.name + " has slipped out of the citadel at night and been found at the horse fair, spending coin on sweets and watching the riders. The ward's family" + (w.from ? " in " + rname(w.from) : "") + " entrusted " + w.name + " to your care.",
  [ch("Talk with " + w.name + " kindly", () => { w.loyalty = Math.min(100, (w.loyalty || 50) + 6); log("You spoke kindly with " + w.name + ", who promised not to slip away again."); }),
   ch("Set a guard on the ward", () => { w.loyalty = Math.max(0, (w.loyalty || 50) - 5); log("A guard was set on " + w.name + "."); }),
   ch("Let " + w.name + " ride with the squires", () => { w.loyalty = Math.min(100, (w.loyalty || 50) + 3); log(w.name + " was allowed to ride with the squires, and was happier for it."); })]
); }, () => (S.wards || []).length > 0);

ev4("spouse_counsel", "house", 2, "house", () => { const sp = S.house.spouse; if (!sp || !sp.name) return null; return E(sp.name + " offers counsel",
  "Your spouse " + sp.name + (sp.realm ? ", of " + rname(sp.realm) + "," : "") + " asks for a private word. " + (hasTrait(sp, "Ambitious") ? sp.name + " wants a greater say in court affairs, and suggests appointing friends of their house to posts." : "They have heard concerns among the orders and share them plainly."),
  [ch("Listen and take the counsel", () => { if (sp.realm) rel(sp.realm, 3); fav(1); log("You took " + sp.name + "'s counsel."); }),
   ch("Give " + sp.name + " charge of the household", () => { if (sp.realm) rel(sp.realm, 4); log(sp.name + " took charge of the royal household."); }),
   ch("Keep court affairs separate", () => { if (sp.realm) rel(sp.realm, -3); log("You kept court affairs separate from " + sp.name + "'s counsel."); })]
); }, () => !!(S.house.spouse && S.house.spouse.name));

ev4("coming_of_age", "house", 2, "house", () => { const c = houseMembers().find(p => personAge(p) >= 15 && personAge(p) <= 17 && !p.vigil); if (!c) return null; return E(c.name + "'s vigil",
  c.name + " is near the age to take up a knight's duties. Custom calls for a night's vigil in the citadel chapel, kneeling before the arms of Sabran. The family gathers, and the orders watch to see how the house keeps its traditions.",
  [ch("Hold the vigil with full ceremony (5 gold)", () => { gold(-5); c.vigil = true; fav(2); prest(2); log(c.name + " held the vigil with full ceremony."); }, 5),
   ch("Hold a simple vigil", () => { c.vigil = true; log(c.name + " held a simple vigil."); }),
   ch("Postpone it", () => { fav(-1); log(c.name + "'s vigil was postponed."); })]
); }, () => houseMembers().some(p => personAge(p) >= 15 && personAge(p) <= 17 && !p.vigil));

ev4("old_retainer", "house", 1, "house", () => E("The old master-at-arms",
  "Ser Odran, master-at-arms of the citadel for forty years, asks leave to retire. He trained half the knights of the orders and has served three monarchs. His one request is that his post go to a pupil he names, and not to whoever can offer the most for it.",
  [ch("Grant his wish and honour him (4 gold)", () => { gold(-4); prest(2); fav(1); log("Ser Odran retired with honour, and his pupil took the post."); }, 4),
   ch("Ask him to stay another year", () => { log("Ser Odran agreed to stay another year."); }),
   ch("Open the post to the orders", () => { fav(-1); log("The master-at-arms post was opened to the orders. Ser Odran was hurt."); })]
), () => once("odran"));

ev4("family_banner", "house", 1, "house", () => E("The old house banner",
  "While cleaning the citadel vaults, servants find the banner the ruling family carried in the days when the house first joined Sabran. It is faded but whole. The Shining Star asks that it hang in the great hall for all to see; the family elders want it kept in the family chapel.",
  [ch("Hang it in the great hall", () => { prest(3); ord("Order of the Shining Star", 3); log("The old house banner was hung in the great hall."); }),
   ch("Keep it in the family chapel", () => { houseMembers().forEach(p => p.loyalty = Math.min(100, (p.loyalty || 50) + 3)); log("The old house banner was kept in the family chapel."); }),
   ch("Return it to the vaults", () => { log("The old house banner was returned to the vaults."); })]
), () => once("banner"));


/* ---------------- intrigue ---------------- */
ev4("servant_bribe", "intrigue", 3, "intrigue", () => E("A servant with new boots",
  "A kitchen servant has been seen wearing fine new boots and settling old debts at the tavern. The steward suspects someone is paying for gossip from the royal table. When questioned, the servant denies everything and bursts into tears.",
  [ch("Question the servant quietly", () => { const ok = check("intrigue", 5); if (ok) { S.secrets++; log("The servant admitted carrying gossip to a merchant who serves a foreign court."); } else { S.suspicion = clamp(S.suspicion + 2); log("The servant revealed nothing, and the kitchens talked of little else."); } }),
   ch("Dismiss the servant", () => { log("The servant was dismissed, and whoever paid them lost their ears in the kitchen."); }),
   ch("Feed the servant false gossip", () => { S.secrets++; S.suspicion = clamp(S.suspicion - 2); log("False gossip was fed to the servant, and whoever listened was misled."); })]));

ev4("forged_letter", "intrigue", 2, "intrigue", () => { const o = someOrder(); return E("A letter in your hand",
  "A letter bearing your seal is passing from hand to hand among the " + o + ". It promises them lands that belong to another order. You never wrote it, but the seal is a very good forgery, and they are already talking of taking possession.",
  [ch("Deny it publicly and show the forgery", () => { const ok = check("intrigue", 5); ord(o, ok ? 2 : -3); log(ok ? "The forgery was exposed before the " + o + "." : "Your denial was doubted by some in the " + o + "."); }),
   ch("Find the forger", () => { const ok = check("intrigue", 6); if (ok) { S.secrets += 2; log("The forger was found: a disgraced clerk with debts."); } else { log("The forger was not found."); } }),
   ch("Honour the promise to keep the peace (10 gold)", () => { gold(-10); ord(o, 4); log("The forged promise was honoured to keep the peace."); }, 10)]
); });

ev4("assassin_taboo", "intrigue", 2, "intrigue", () => E("A name spoken in the dark",
  "A knight who failed in his duty has vanished from the citadel. Some say he fled in shame; others, speaking low in dark rooms, whisper of an organisation of knight-assassins that removes inconvenient or embarrassing knights. To speak of such a thing is taboo. A frightened squire brings the whisper to you.",
  [ch("Look into it discreetly", () => { const ok = check("intrigue", 7); if (ok) { S.secrets++; log("Your discreet inquiry found only rumours, but one name kept recurring."); } else { S.suspicion = clamp(S.suspicion + 4); log("Your inquiry was noticed, and whispers spread that the crown asks forbidden questions."); } }),
   ch("Silence the squire's talk", () => { log("The squire was told never to speak of it again."); }),
   ch("Search openly for the vanished knight", () => { prest(-1); log("An open search for the vanished knight found nothing."); })]));

ev4("spy_envoy", "intrigue", 2, "intrigue", () => { const id = rivalOr(); if (!id) return null; return E("An envoy who wanders",
  "An envoy from " + rname(id) + " has twice been found in parts of the citadel where guests do not go: once near the armoury, and once outside the council chamber. Each time the envoy has smiled and claimed to have lost the way.",
  [ch("Have the envoy watched", () => { const ok = check("intrigue", 5); if (ok) { S.secrets++; rel(id, -2); log("The envoy from " + rname(id) + " was seen copying the watch schedule."); } else { log("Watching the envoy revealed nothing."); } }),
   ch("Confront the envoy", () => { rel(id, -6); log("The envoy from " + rname(id) + " was confronted and left early."); }),
   ch("Accept the excuse", () => { rel(id, 1); log("The envoy's excuse was accepted."); })]
); }, () => knownIds().length > 1);

ev4("blackmail_knight", "intrigue", 2, "intrigue", () => { const o = someOrder(); return E("A knight asks for a favour",
  "A knight of the " + o + " asks for a private audience and waits until the door is shut. He knows something shameful about a member of the council, and offers it to you in exchange for a command. He lets it be understood that others would pay for it as well.",
  [ch("Buy the secret", () => { if (S.secrets >= 0) { S.secrets++; } gold(-5); log("The knight's secret was bought."); }, 5),
   ch("Refuse and warn him", () => { ord(o, -1); log("The knight's offer was refused."); }),
   ch("Report him to his order", () => { ord(o, 3); log("The knight was reported to the " + o + " for dealing in secrets."); })]); });

ev4("rumour_cowardice", "intrigue", 2, "intrigue", () => E("A rumour about the crown",
  "A rumour is spreading through the taverns that the crown hesitated during a border raid years ago. It is false, but in the Bastion cowardice is counted the greatest betrayal, and the rumour stings.",
  [ch("Answer it with a public display of arms", () => { kn(-1); prest(3); log("A public display of arms answered the rumour."); }),
   ch("Have the rumour traced and suppressed", () => { const ok = check("intrigue", 5); if (ok) { S.suspicion = clamp(S.suspicion - 2); log("The rumour was traced and quietly suppressed."); } else { prest(-2); log("Attempts to suppress the rumour only spread it."); } }),
   ch("Ignore it", () => { prest(-2); log("The rumour ran its course, slowly."); })]));

ev4("poison_cup", "intrigue", 1, "intrigue", () => E("The taster's warning",
  "The cupbearer notices a strange bitterness in a cup poured for the high table and stops it before it is served. The taster who sipped it is unharmed, but the kitchens are in uproar. No one can say whether it was poison or a spoiled cask.",
  [ch("Investigate the kitchens", () => { const ok = check("intrigue", 6); if (ok) { S.secrets++; S.suspicion = clamp(S.suspicion + 2); log("The investigation found a servant paid to spoil the cask, but not by whom."); } else { log("The investigation found only a spoiled cask."); } }),
   ch("Replace the kitchen staff", () => { gold(-4); log("The kitchen staff were replaced."); }, 4),
   ch("Treat it as an accident", () => { log("The bitter cup was treated as an accident."); })]));

ev4("secret_passage", "intrigue", 1, "intrigue", () => E("A passage behind the chapel",
  "Masons repairing the citadel chapel find a narrow passage hidden behind the altar, leading down into the old vaults. Someone has used it recently: there are fresh footprints in the dust.",
  [ch("Explore it with trusted knights", () => { S.secrets++; log("The passage was explored. It leads to a hidden door in the outer wall."); }),
   ch("Seal it", () => { log("The passage behind the chapel was sealed."); }),
   ch("Set a watch on it", () => { const ok = check("intrigue", 5); if (ok) { S.secrets += 2; log("The watch caught a cloaked figure using the passage."); } else { log("The watch on the passage saw no one."); } })]
), () => once("passage"));

ev4("whisper_master_report", "intrigue", 2, "intrigue", () => { const w = S.positions.raven; if (!w) return null; return E(w.name + " brings a report",
  "Your Whisper-Master, " + w.name + ", reports that letters are passing between two council members in cipher. " + w.name + " cannot yet read them, but believes they concern the next election.",
  [ch("Have the cipher broken", () => { const ok = skill(w, "intrigue") >= 6 || check("intrigue", 6); if (ok) { S.secrets += 2; log("The cipher was broken: the letters discuss which candidate to back."); } else { log("The cipher resisted breaking."); } }),
   ch("Confront the council members", () => { fav(-2); log("The council members were confronted and denied everything."); }),
   ch("Keep watching", () => { S.secrets++; log("The Whisper-Master kept watching the ciphered letters."); })]
); }, () => !!S.positions.raven);

/* ---------------- diplomacy ---------------- */
ev4("ally_marriage_feast", "diplomacy", 2, "diplomacy", () => { const id = alliesList()[0] ? pick(alliesList()) : null; if (!id) return null; return E("A wedding in " + rname(id),
  "The ruling house of " + rname(id) + ", an ally of the Bastion, invites the crown to a wedding. Sending a grand embassy would honour the alliance; sending no one would be noticed.",
  [ch("Send a grand embassy with gifts (10 gold)", () => { gold(-10); rel(id, 8); prest(2); log("A grand embassy attended the wedding in " + rname(id) + "."); }, 10),
   ch("Go yourself with an escort", () => { rel(id, 10); log("You attended the wedding in " + rname(id) + " yourself."); }),
   ch("Send a letter of congratulation", () => { rel(id, -3); log("A letter of congratulation went to " + rname(id) + "."); })]
); }, () => alliesList().length > 0);

ev4("ally_asks_knights", "diplomacy", 3, "diplomacy", () => { const a = alliesList(); if (!a.length) return null; const id = pick(a); return E(rname(id) + " asks for knights",
  rname(id) + ", an ally, asks the Bastion to send knights to help against raiders on its roads. The orders are willing, but knights sent abroad cannot guard the Bastion.",
  [ch("Send a company of knights", () => { kn(-4); rel(id, 10); prest(2); log("A company of knights was sent to help " + rname(id) + "."); }),
   ch("Send Outriders as scouts", () => { rel(id, 5); ord("Bastion Outriders", 2); log("Outriders were sent to scout for " + rname(id) + "."); }),
   ch("Decline", () => { rel(id, -8); log(rname(id) + "'s request for knights was declined."); })]
); }, () => alliesList().length > 0);

ev4("rival_insult", "diplomacy", 2, "diplomacy", () => { const id = rivalOr(); if (!id) return null; return E("An insult from " + rname(id),
  "A herald from " + rname(id) + " delivers a message that calls the Bastion's knights 'Sabran's leftover dogs'. The slight is not new: lands that resisted Sabran's unification have long resented the Kulvarians. The court falls silent and waits to hear how you will answer.",
  [ch("Answer with cold courtesy", () => { prest(2); log("The herald from " + rname(id) + " was answered with cold courtesy."); }),
   ch("Answer with a threat", () => { rel(id, -6); prest(1); fav(2); log("The herald from " + rname(id) + " was answered with a threat."); }),
   ch("Ignore the insult", () => { prest(-2); log("The insult from " + rname(id) + " was ignored."); })]
); }, () => knownIds().length > 1);

ev4("trade_pact", "diplomacy", 2, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("Merchants from " + rname(id),
  "Merchants from " + rname(id) + " propose a trade agreement, Bastion horses in exchange for their goods. They offer good prices, but they also want the right to graze their herds on Bastion pastures.",
  [ch("Agree to the trade", () => { gold(12); rel(id, 6); log("A trade agreement was made with " + rname(id) + "."); }),
   ch("Agree, but refuse grazing rights", () => { gold(6); rel(id, 2); log("Trade with " + rname(id) + " was agreed without grazing rights."); }),
   ch("Refuse", () => { rel(id, -3); log("The merchants from " + rname(id) + " were refused."); })]
); }, () => knownIds().length > 1);

ev4("refugee_plea", "diplomacy", 2, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("Refugees at the gate",
  "A band of refugees from " + rname(id) + " arrives at the citadel gate, footsore and carrying what little they could bring, fleeing unrest at home. They ask for shelter and work. Some townsfolk welcome them; others fear they will bring trouble with them.",
  [ch("Give them shelter and work (6 gold)", () => { gold(-6); rel(id, 3); prest(2); log("The refugees from " + rname(id) + " were given shelter and work."); }, 6),
   ch("Let them settle on the roads as labourers", () => { road(4); log("The refugees settled as road labourers."); }),
   ch("Turn them back", () => { rel(id, -4); prest(-2); log("The refugees from " + rname(id) + " were turned back."); })]
); }, () => knownIds().length > 1);

ev4("foreign_tournament", "diplomacy", 2, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("An invitation to the lists of " + rname(id),
  rname(id) + " invites the knights of the Bastion to compete in its tournament. It is a chance to win prestige and friendship abroad, and just as much a chance to be embarrassed before rivals.",
  [ch("Send champions (6 gold)", () => { gold(-6); const ok = check("martial", 5); prest(ok ? 5 : -1); rel(id, ok ? 5 : 2); log(ok ? "Bastion champions won honours at the tournament in " + rname(id) + "." : "Bastion champions fought bravely but won little at the tournament in " + rname(id) + "."); }, 6),
   ch("Send observers only", () => { rel(id, 2); log("Observers were sent to the tournament in " + rname(id) + "."); }),
   ch("Decline", () => { rel(id, -2); log("The invitation from " + rname(id) + " was declined."); })]
); }, () => knownIds().length > 1);

ev4("border_marker", "diplomacy", 2, "diplomacy", () => { const id = rivalOr(); if (!id) return null; return E("A moved border stone",
  "A border stone between the Bastion and " + rname(id) + " has been moved a bowshot into Bastion land, and the field beside it has been ploughed by farmers from the other side. Farmers on both sides now argue over who owns it.",
  [ch("Send envoys to negotiate", () => { const ok = check("diplomacy", 5); rel(id, ok ? 4 : -3); log(ok ? "Envoys agreed the border with " + rname(id) + "." : "The talks with " + rname(id) + " stalled."); }),
   ch("Move the stone back with knights", () => { rel(id, -6); prest(2); log("Knights moved the border stone back. " + rname(id) + " protested."); }),
   ch("Let the farmers settle it", () => { log("The farmers settled the border stone themselves, uneasily."); })]
); }, () => knownIds().length > 1);

ev4("gift_horses", "diplomacy", 2, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("A gift of horses from " + rname(id),
  rname(id) + " sends the crown a gift of fine horses, sleek and well bred. Such gifts carry expectations. The stablemasters admire them; the council wonders what will be wanted in return.",
  [ch("Accept and send a gift in return (6 gold)", () => { gold(-6); rel(id, 6); kn(2); log("The horses from " + rname(id) + " were accepted and a gift sent in return."); }, 6),
   ch("Accept graciously", () => { rel(id, 3); kn(2); log("The horses from " + rname(id) + " were accepted graciously."); }),
   ch("Decline the gift", () => { rel(id, -5); log("The gift of horses from " + rname(id) + " was declined."); })]
); }, () => knownIds().length > 1);

/* ---------------- succession ---------------- */
ev4("election_talk", "succession", 2, "election", () => E("Whispers about the next election",
  "The monarch is " + S.ruler.age + ", and courtiers have begun to talk, quietly, about whom the council might elect next. The candidates will be champions of the orders, not heirs of the house, yet the standing of the ruling house still matters to many.",
  [ch("Discourage such talk", () => { prest(1); log("Talk of the next election was discouraged."); }),
   ch("Listen to which orders favour whom", () => { S.secrets++; log("You listened to which orders favour which candidates."); }),
   ch("Speak well of the house's knights", () => { const h = houseMembers().filter(p => p.knight).length; prest(h ? 2 : 0); log("You spoke well of the house's knights."); })]
), () => S.ruler.age >= 58);

ev4("candidate_scandal", "succession", 2, "election", () => { const c = S.candidates && S.candidates.length ? pick(S.candidates) : null; if (!c) return null; return E("A candidate's past",
  "A story is spreading that " + c.name + ", candidate of the " + c.order + ", once abandoned a wounded comrade on the field. The story may well be false, but it spreads quickly from hall to hall.",
  [ch("Investigate the story", () => { const ok = check("intrigue", 5); log(ok ? "The story about " + c.name + " was found to be false, and its source exposed." : "The story about " + c.name + " could not be disproved."); if (ok) S.secrets++; }),
   ch("Defend " + c.name + " publicly", () => { ord(c.order, 3); log("You defended " + c.name + " publicly."); }),
   ch("Let the orders judge", () => { log("The orders judged the story about " + c.name + " themselves."); })]
); }, () => S.candidates && S.candidates.length > 0);

ev4("council_reform", "succession", 1, "council", () => E("A proposal to change the council",
  "A group of younger knights proposes that the minor orders be allowed to vote in the election of the monarch. The major orders resist the idea fiercely.",
  [ch("Support the proposal", () => { fav(-3); prest(2); log("You supported letting minor orders vote. The major orders were displeased."); }),
   ch("Uphold the current council", () => { fav(3); log("You upheld the current council."); }),
   ch("Refer it to the Order of Law", () => { ord("Order of Law", 3); log("The proposal was referred to the Order of Law."); })]
), () => once("reform"));

ev4("abdication_talk", "succession", 1, "election", () => E("Talk of laying down the crown",
  "An old knight of the council suggests, very carefully, that a monarch who grows tired might step aside before the appointed age and let the council choose a successor. The suggestion is meant kindly. Perhaps.",
  [ch("Thank him and say nothing", () => { log("You thanked the old knight and said nothing."); }),
   ch("Reaffirm your reign", () => { prest(2); fav(-1); log("You reaffirmed your reign before the council."); }),
   ch("Ask who put him up to it", () => { S.secrets++; log("You asked who put the old knight up to it. He named no one."); })]
), () => S.ruler.age >= 60);

ev4("foreign_succession_crisis", "succession", 2, "diplomacy", () => { const id = rx("Cataviedo"); if (!id) return null; return E("Cataviedo's many children",
  "King Rodbertus of Cataviedo still refuses to name an heir among his many children, and the ancient king grows older with every season. Envoys from Cataviedo quietly sound out the Bastion on which child it would favour.",
  [ch("Stay neutral", () => { rel(id, 2); log("The Bastion stayed neutral on Cataviedo's succession."); }),
   ch("Offer counsel", () => { const ok = check("diplomacy", 6); rel(id, ok ? 5 : -3); log(ok ? "Your counsel was welcomed in Cataviedo." : "Your counsel was resented in Cataviedo."); }),
   ch("Favour one claimant quietly", () => { S.secrets++; rel(id, -1); log("The Bastion quietly favoured one of Cataviedo's claimants."); })]
); });


/* ---------------- faith and custom ---------------- */
ev4("sabran_feast_day", "faith", 3, "court", () => E("Sabran's feast day",
  "The feast day of Sabran comes round, when the Bastion remembers the king who united Axran and then ascended. Knights renew their oaths, and the people fill the streets with banners. The orders compete for the honour of leading the procession.",
  [ch("Let the Shining Star lead", () => { ord("Order of the Shining Star", 4); log("The Shining Star led the procession on Sabran's feast day."); }),
   ch("Lead the procession yourself", () => { prest(3); fav(1); log("You led the procession on Sabran's feast day."); }),
   ch("Let the orders draw lots", () => { fav(2); log("The orders drew lots to lead the procession."); })]));

ev4("pilgrims_deiros", "faith", 2, "diplomacy", () => { const id = rx("Deiros"); return E("Pilgrims from Deiros",
  "Pilgrims from Deiros, the land of living gods, are passing through the Bastion on their way to the shrines of Sabran. They ask for an escort through the hills ahead, where bandits have been seen.",
  [ch("Escort them with knights", () => { rel(id, 5); prest(2); log("Knights escorted the pilgrims from Deiros through the hills."); }),
   ch("Give them lodging only (3 gold)", () => { gold(-3); rel(id, 2); log("The pilgrims from Deiros were given lodging."); }, 3),
   ch("Wish them well", () => { rel(id, -1); log("The pilgrims from Deiros went on without escort."); })]
); });

ev4("temple_orphans", "faith", 2, "house", () => E("The temple orphanage",
  "The temple orphanage in the lower town, one of the guardian temples that take in children who have lost their caretakers, asks the crown for help. Rain comes through its roof, and several of the older children are ready to be apprenticed.",
  [ch("Repair the roof and sponsor apprentices (7 gold)", () => { gold(-7); prest(3); log("The orphanage roof was repaired and apprentices sponsored."); }, 7),
   ch("Take an orphan as a page at court", () => { const w = genPerson(10 + ri(3), { knight: false }); S.wards.push(w); log("An orphan, " + w.name + ", was taken as a page at court."); }),
   ch("Leave it to the temple", () => { prest(-1); log("The orphanage was left to the temple."); })]));

ev4("oath_broken", "faith", 2, "council", () => { const o = someOrder(); return E("An oath broken",
  "A knight of the " + o + " swore to guard a merchant's caravan, then left it on the road when someone offered better pay. The merchant has come to court demanding justice. Duty and honour are paramount to the knights of the Bastion, and the case is talked of everywhere.",
  [ch("Make the knight repay the merchant", () => { ord(o, -1); prest(2); log("The knight repaid the merchant and was shamed before the " + o + "."); }),
   ch("Leave it to the " + o, () => { ord(o, 2); log("The " + o + " judged its own knight."); }),
   ch("Compensate the merchant from the treasury (5 gold)", () => { gold(-5); prest(1); log("The merchant was compensated from the treasury."); }, 5)]
); });

ev4("duel_honour", "faith", 2, "court", () => E("A matter of honour",
  "Two knightly families bring a matter of honour before the crown: the daughter of one family was insulted at a feast. Both families are proud, and both have sons and daughters serving in the orders.",
  [ch("Judge the matter yourself", () => { const ok = check("diplomacy", 5) || rulerTrait("Just"); prest(ok ? 3 : -2); log(ok ? "You judged the matter of honour fairly." : "Your judgement of the matter of honour satisfied neither family."); }),
   ch("Order a formal apology", () => { prest(1); log("A formal apology settled the matter of honour."); }),
   ch("Let them settle it by arms", () => { kn(-1); log("The matter of honour was settled by arms, and one knight was hurt."); })]));

ev4("relic_found", "faith", 1, "court", () => E("A relic of Sabran's campaign",
  "Farmers ploughing a field turn up a rusted shield bearing the mark of Sabran's campaign. Scholars argue over whether it is genuine. The Shining Star wants it for their hall.",
  [ch("Give it to the Shining Star", () => { ord("Order of the Shining Star", 5); log("The relic shield was given to the Shining Star."); }),
   ch("Place it in the citadel chapel", () => { prest(3); log("The relic shield was placed in the citadel chapel."); }),
   ch("Have scholars study it (4 gold)", () => { gold(-4); S.secrets++; log("Scholars studied the relic shield."); }, 4)]
), () => once("relic"));

/* ---------------- individual realms ---------------- */
ev4("crumona_records", "realms", 2, "council", () => { const id = rx("Crumona"); return E("Crumona's old records",
  "Knights in Crumona have found some of the original writings of their order and hope to restore it to what it once was. They write to the Bastion, asking how the orders here keep Sabran's legacy.",
  [ch("Send a copy of the Bastion's chronicles", () => { rel(id, 5); log("A copy of the Bastion's chronicles was sent to Crumona."); }),
   ch("Invite Crumona's knights to study here", () => { gold(-4); rel(id, 6); log("Knights of Crumona were invited to study at the Bastion."); }, 4),
   ch("Reply briefly", () => { log("Crumona received a brief reply."); })]
); });

ev4("maxral_stables", "realms", 2, "diplomacy", () => { const id = rx("Maxral"); return E("Rumour from the Grand Stables",
  "Rumour from Maxral says the former master breeder of the Grand Stables carried out strange experiments, and that the Grand Stables is quietly covering it up. Meanwhile Maxral breeders are offering horses at suspiciously low prices.",
  [ch("Buy the cheap horses", () => { gold(-6); kn(3); const odd = rnd() < 0.4; if (odd) { kn(-2); log("Some of the cheap Maxral horses proved sickly."); } else { log("The cheap Maxral horses proved sound."); } }, 6),
   ch("Send a breeder to look quietly", () => { S.secrets++; rel(id, -1); log("A Bastion breeder looked quietly into the Grand Stables."); }),
   ch("Stay out of it", () => { log("The Bastion stayed out of the Grand Stables affair."); })]
); });

ev4("folone_press", "realms", 1, "diplomacy", () => { const id = rx("Folone"); return E("The papers of Folone",
  "A quarrel between the Review and the Gazette in the Free City of Folone has led both papers to write about the Bastion. One praises the knights; the other calls them relics of a dead age. A correspondent from Folone asks for an interview with the crown.",
  [ch("Grant the interview", () => { const ok = check("diplomacy", 5); rel(id, 3); prest(ok ? 3 : -2); log(ok ? "The interview went well, and Folone's papers praised the crown." : "The interview was twisted in print."); }),
   ch("Decline", () => { log("The Folone correspondent was declined."); }),
   ch("Invite both papers to the tournament (5 gold)", () => { gold(-5); rel(id, 5); prest(2); log("Both Folone papers were invited to the tournament."); }, 5)]
); });

ev4("verelin_diviners", "realms", 2, "intrigue", () => { const id = rx("Verelin"); return E("False diviners",
  "Worshippers of the Lantern King have been posing as bloodline diviners from Verelin, tricking noble families into false beliefs about their ancestry and parentage. One such diviner has arrived at the Bastion and offers to read the lineage of the ruling house.",
  [ch("Refuse the diviner", () => { log("The diviner was refused."); }),
   ch("Have the diviner investigated", () => { const ok = check("intrigue", 5); if (ok) { S.secrets++; rel(id, 2); log("The diviner was exposed as a fraud and driven off."); } else { log("The investigation of the diviner found nothing certain."); } }),
   ch("Let the diviner read the lineage (4 gold)", () => { gold(-4); houseMembers().forEach(p => p.loyalty = Math.max(0, (p.loyalty || 50) - 4)); log("The diviner's reading sowed doubt within the house."); }, 4)]
); });

ev4("kahavia_peace", "realms", 1, "diplomacy", () => { const k = rx("Kahavia"), n = rx("Nodivia|Werevania"); return E("Peace between old enemies",
  "Rumours from the borders say Kahavia is seeking a lasting peace with its old enemy. Many call the idea preposterous. Envoys ask whether the Bastion would host the talks.",
  [ch("Offer Varian Citadel for the talks (6 gold)", () => { gold(-6); rel(k, 4); rel(n, 4); prest(3); log("Varian Citadel hosted talks between old enemies."); }, 6),
   ch("Encourage the talks from afar", () => { rel(k, 2); log("The Bastion encouraged the talks from afar."); }),
   ch("Stay out of it", () => { log("The Bastion stayed out of the peace talks."); })]
); });

ev4("southwall_treasure", "realms", 1, "diplomacy", () => { const id = rx("Southwall"); return E("The treasure cave of Southwall",
  "A new treasure cave has been uncovered in Southwall, but the Lord Commander is stopping all news of it from leaving, meaning to keep it for Southwall alone. Adventurers from the Bastion ask leave to go and explore it.",
  [ch("Forbid Bastion adventurers to go", () => { rel(id, 2); log("Bastion adventurers were forbidden to seek Southwall's treasure."); }),
   ch("Let them go", () => { const ok = rnd() < 0.5; rel(id, -4); gold(ok ? 12 : 0); log(ok ? "Adventurers returned from Southwall with treasure." : "Adventurers returned from Southwall empty-handed and unwelcome."); }),
   ch("Ask Southwall for a share", () => { const ok = check("diplomacy", 7); rel(id, ok ? 1 : -3); gold(ok ? 8 : 0); log(ok ? "Southwall agreed to share some of the treasure." : "Southwall refused to share."); })]
); });

ev4("tri_harvest", "realms", 1, "diplomacy", () => { const id = rx("Triana"); return E("Stolen wheat",
  "One of the entrants to the Harvest Festival is cheating, and a band of thieves is stealing wheat from Triana and Tarwell and selling it on illegally. Some of that wheat has turned up in the markets of the Bastion.",
  [ch("Seize the stolen wheat and return it", () => { rel(id, 5); rel(rx("Tarwell"), 4); log("The stolen wheat was seized and returned."); }),
   ch("Question the merchants", () => { S.secrets++; log("The merchants selling stolen wheat were questioned."); }),
   ch("Ignore it", () => { rel(id, -2); log("The stolen wheat was ignored."); })]
); });

ev4("fulwood_illusion", "realms", 1, "diplomacy", () => { const id = rx("Fulwood"); return E("Trouble in Fulwood's Illusion department",
  "A power struggle is under way in Fulwood's department of Illusion, and members of the Divination department are quietly stirring it on. A scholar from Fulwood has come to the Bastion seeking refuge.",
  [ch("Give the scholar refuge", () => { rel(id, -2); S.secrets++; log("The Fulwood scholar was given refuge and shared useful knowledge."); }),
   ch("Send the scholar home with an escort", () => { rel(id, 4); log("The Fulwood scholar was sent home with an escort."); }),
   ch("Decline to get involved", () => { log("The Bastion declined to get involved in Fulwood's quarrel."); })]
); });

ev4("suvine_project", "realms", 1, "intrigue", () => { const id = rx("Suvine"); return E("The merchant king's project",
  "The merchant king of Suvine has been pouring large sums into some unknown project. The other merchant lords have been trying to learn what he is up to. A merchant from Suvine offers to share whatever he finds out.",
  [ch("Pay for the information (6 gold)", () => { gold(-6); S.secrets++; log("The Suvine merchant shared what he learned of the merchant king's project."); }, 6),
   ch("Ask Suvine openly", () => { rel(id, -2); log("Suvine politely declined to discuss the project."); }),
   ch("Ignore it", () => { log("The merchant king's project was ignored."); })]
); });

ev4("outlands_evil", "realms", 1, "roads", () => { const id = rx("Outlands"); return E("Something in the Outlands mountains",
  "Something evil is said to be lurking in the mountains of the Outlands. A band of foreigners has moved into the area, and no one knows what they intend. Travellers on the roads near the Outlands are frightened.",
  [ch("Send Outriders to investigate", () => { const ok = check("martial", 5); rel(id, 2); patrol(ok ? 1 : 0); log(ok ? "Outriders scouted the Outlands and found the foreigners to be harmless settlers." : "Outriders scouted the Outlands and were driven back by something in the mountains."); }),
   ch("Warn travellers", () => { log("Travellers were warned about the Outlands."); }),
   ch("Ignore it", () => { log("The news from the Outlands was ignored."); })]
); });

ev4("yin_general", "realms", 1, "intrigue", () => { const id = rx("Yin Borae"); return E("A general of the Eternal King",
  "Word comes that one of the Eternal King's generals has escaped imprisonment in the fey realm. The older knights at court remember the tales of the march of the dead, five hundred years ago.",
  [ch("Strengthen the borders", () => { kn(-2); prest(2); log("The borders were strengthened after the news of the escaped general."); }),
   ch("Seek news from Yin Borae", () => { rel(id, 3); S.secrets++; log("Yin Borae shared what it knew of the escaped general."); }),
   ch("Keep the news quiet", () => { log("The news of the escaped general was kept quiet."); })]
); });

ev4("sehlen_ghost", "realms", 1, "diplomacy", () => { const id = rx("Sehlen"); return E("Ghost knights of Sehlen",
  "Sailors swear that on moonless nights they have seen one of the 189 founding knights of Sehlen aboard a ghost ship. Those founding knights still patrol the halls around Sehrexandre's hoard. An envoy from Sehlen asks whether the Bastion's knights have seen anything.",
  [ch("Share stories with the envoy", () => { rel(id, 3); log("Stories were shared with the Sehlen envoy."); }),
   ch("Send a Raven scout to the coast", () => { ord("Order of the Raven", 2); S.secrets++; log("A Raven scout went to the coast and returned with strange tales."); }),
   ch("Dismiss it as sailors' talk", () => { rel(id, -1); log("The ghost ship was dismissed as sailors' talk."); })]
); });

ev4("veth_ships", "realms", 1, "diplomacy", () => { const id = rx("Veth"); return E("Veth ships beyond Axran",
  "Ships of the Veth have been spotted sailing beyond the waters of Axran. Merchants wonder what the Twilight Fleet is seeking, and whether new trade will follow.",
  [ch("Send envoys to the Veth", () => { rel(id, 4); log("Envoys were sent to the Veth."); }),
   ch("Watch the trade routes", () => { S.secrets++; log("The trade routes were watched for Veth ships."); }),
   ch("Ignore it", () => { log("The Veth ships were ignored."); })]
); });

ev4("cataviedo_horses", "realms", 1, "diplomacy", () => { const id = rx("Cataviedo"); return E("Catfolk riders of the Golden Plain",
  "Riders from the Golden Plain of Cataviedo visit the Bastion studs, curious about the horses bred here. They offer to race their finest against yours.",
  [ch("Race them", () => { const ok = rnd() < 0.55; prest(ok ? 3 : -1); rel(id, 3); log(ok ? "The Bastion's horses won the race against Cataviedo's riders." : "Cataviedo's riders won the race."); }),
   ch("Offer a horse as a gift", () => { rel(id, 5); log("A horse was given to the Cataviedo riders."); }),
   ch("Decline", () => { rel(id, -1); log("The race with Cataviedo's riders was declined."); })]
); });

ev4("darazoi_coven", "realms", 1, "diplomacy", () => { const id = rx("Darazoi"); return E("The Red Raven coven",
  "The coven of the Red Raven has been ranging north beyond the borders of Darazoi, against the commands of the Archduke. Travellers on the northern roads are worried.",
  [ch("Offer Darazoi help", () => { rel(id, 4); log("Darazoi was offered help against the Red Raven coven."); }),
   ch("Warn travellers", () => { log("Travellers were warned about the Red Raven coven."); }),
   ch("Ignore it", () => { log("The Red Raven coven was ignored."); })]
); });

/* Outside-Axran storylet retired: tarn_crown */

/* Outside-Axran storylet retired: oplaria_caravan */

/* Outside-Axran storylet retired: reshutar_golden_men */

ev4("ewica_feast", "realms", 1, "court", () => { const id = rx("Ewica"); return E("The gourmet battlefield",
  "Cooks from Ewica, the gourmet battlefield, arrive with their knives and pans and challenge the citadel kitchens to a contest of dishes. The court is delighted at the prospect.",
  [ch("Hold the contest (5 gold)", () => { gold(-5); rel(id, 4); prest(2); log("The cooking contest with Ewica was held, and everyone ate well."); }, 5),
   ch("Decline", () => { rel(id, -1); log("The cooking contest was declined."); }),
   ch("Hire an Ewica cook", () => { gold(-6); prest(1); log("An Ewica cook was hired for the citadel kitchens."); }, 6)]
); });

ev4("rib_pirates", "realms", 1, "roads", () => { const id = rx("Ribenia"); return E("Tales of the Ravener",
  "Merchants from Ribenia bring tales of Augyl the Eyeless and his spectral ship, the Ravener, and of frightened talk in the taverns and along the docks. Trade by sea has grown nervous.",
  [ch("Offer overland trade on the roads", () => { gold(6); road(-2); rel(id, 3); log("Ribenian merchants turned to overland trade on the roads."); }),
   ch("Send sympathy", () => { rel(id, 1); log("Sympathy was sent to Ribenia."); }),
   ch("Ignore it", () => { log("The tales of the Ravener were ignored."); })]
); });

ev4("zuuralia_croc", "realms", 1, "diplomacy", () => { const id = rx("Zuuralia"); return E("Old Three Eye",
  "A giant dire crocodile named Old Three Eye, acidic and terribly cunning, has been terrorising the hunters of Zuuralia. The hunters ask the Bastion for help.",
  [ch("Send knights to hunt it", () => { const ok = check("martial", 6); kn(ok ? -1 : -3); rel(id, ok ? 6 : 1); log(ok ? "Knights helped hunt down Old Three Eye." : "The hunt for Old Three Eye went badly."); }),
   ch("Send sympathy", () => { rel(id, 1); log("Sympathy was sent to Zuuralia."); }),
   ch("Ignore it", () => { log("Old Three Eye was left to Zuuralia."); })]
); });

ev4("bulren_herd", "realms", 1, "diplomacy", () => { const id = rx("Bulren"); return E("The stolen bulette herd",
  "The current Buliff of Bulren is said to have lost his most prized herd of bulettes to a rival clan, and his hold on power is shaky. Envoys ask for the Bastion's support.",
  [ch("Support the Buliff", () => { rel(id, 4); log("The Bastion supported the Buliff."); }),
   ch("Stay neutral", () => { log("The Bastion stayed neutral in Bulren's clan quarrel."); }),
   ch("Offer to mediate", () => { const ok = check("diplomacy", 6); rel(id, ok ? 5 : -1); log(ok ? "The Bastion mediated in Bulren." : "The mediation in Bulren failed."); })]
); });

ev4("havenlight_children", "realms", 1, "faith", () => { const id = rx("Havenlight"); return E("Glowing children of Havenlight",
  "More and more children in Havenlight are being born glowing with the light of the Sunspire, and the Illuminators have been taking them from their parents to raise within the Sunspire. Some parents flee with their children rather than give them up.",
  [ch("Shelter fleeing families", () => { rel(id, -4); prest(2); log("Fleeing families from Havenlight were sheltered."); }),
   ch("Stay out of Havenlight's affairs", () => { log("The Bastion stayed out of Havenlight's affairs."); }),
   ch("Ask Havenlight about it", () => { rel(id, 1); log("Havenlight answered vaguely about the glowing children."); })]
); });

ev4("arghast_mirrors", "realms", 1, "intrigue", () => { const id = rx("Arghast"); return E("Mirrors from Arghast",
  "It is said that Arghast can see and hear through any mirror within his territory. A merchant offers mirrors made in the Tower of Arghast as gifts for the citadel.",
  [ch("Buy the mirrors (5 gold)", () => { gold(-5); S.suspicion = clamp(S.suspicion + 2); log("Mirrors from Arghast were hung in the citadel. Some courtiers avoided them."); }, 5),
   ch("Decline politely", () => { rel(id, -1); log("The mirrors from Arghast were declined."); }),
   ch("Buy one and keep it covered", () => { gold(-3); log("One mirror from Arghast was bought and kept covered."); }, 3)]
); });

ev4("nadavka_curses", "realms", 1, "diplomacy", () => { const id = rx("Nadavka"); return E("Fake curses of Nadavka",
  "A group of young adventurers in Nadavka has been exposing fake curses, and some say they have uncovered strange schemes to swindle buyers of property. A merchant from Nadavka asks the Bastion to invest in property there.",
  [ch("Invest (8 gold)", () => { gold(-8); const ok = rnd() < 0.5; gold(ok ? 16 : 0); log(ok ? "The Nadavka investment paid well." : "The Nadavka investment turned out to be a scam."); }, 8),
   ch("Decline", () => { log("The Nadavka investment was declined."); }),
   ch("Ask the adventurers", () => { S.secrets++; log("The adventurers warned against the Nadavka investment."); })]
); });

ev4("eversummer_pumpkin", "realms", 1, "court", () => { const id = rx("Eversummer"); return E("Berta's pumpkin",
  "Berta the Big's prize pumpkin grew so enormous that a family of ratfolk moved in and made a home of it. Whether that will help Berta win the monarchy at this year's fair, no one can say. A letter from Eversummer invites the Bastion to attend.",
  [ch("Send a delegation (4 gold)", () => { gold(-4); rel(id, 4); log("A delegation was sent to Eversummer's fair."); }, 4),
   ch("Send congratulations", () => { rel(id, 1); log("Congratulations were sent to Eversummer."); }),
   ch("Ignore it", () => { log("The invitation from Eversummer was ignored."); })]
); });

ev4("zarde_poisons", "realms", 1, "intrigue", () => { const id = rx("Zarde"); return E("A thousand poisons",
  "Some say that to become Plutarch of Zarde one must have tasted and survived a thousand poisons. A few fools believe that is the only qualification, and have been poisoning themselves in public. An envoy from Zarde warns the Bastion that poisoners are travelling the roads.",
  [ch("Heed the warning", () => { rel(id, 3); log("The warning from Zarde was heeded, and the kitchens were watched."); }),
   ch("Ask for an antidote (5 gold)", () => { gold(-5); rel(id, 3); log("An antidote was bought from Zarde."); }, 5),
   ch("Ignore it", () => { log("The warning from Zarde was ignored."); })]
); });

ev4("wandering_tower", "realms", 1, "roads", () => { const id = rx("Forgotten Principality"); return E("The Wandering Tower",
  "The Wandering Tower is said to roam the roads of the Forgotten Principality, appearing only to those with pure intentions and noble hearts. A knight of the Bastion claims to have glimpsed it in the distance and asks leave to go and seek it.",
  [ch("Give the knight leave", () => { const ok = rnd() < 0.4; if (ok) { prest(4); S.secrets++; rel(id, 2); log("The knight found the Wandering Tower and returned with ancient knowledge."); } else { log("The knight searched for the Wandering Tower and found nothing."); } }),
   ch("Refuse", () => { log("The knight was refused leave to seek the Wandering Tower."); }),
   ch("Send a small party (5 gold)", () => { gold(-5); S.secrets++; log("A small party searched for the Wandering Tower."); }, 5)]
); });

ev4("dianor_songs", "realms", 1, "court", () => { const id = rx("Dianor"); return E("Singers from Dianor",
  "Singers from Dianor, the city of songs, arrive at court and fill the great hall with music. They sing of Sabran and of the deeds of the Bastion's knights.",
  [ch("Host them for a season (5 gold)", () => { gold(-5); rel(id, 4); prest(2); log("The singers from Dianor were hosted for a season."); }, 5),
   ch("Hear them once", () => { rel(id, 1); log("The singers from Dianor performed once."); }),
   ch("Send them on", () => { rel(id, -1); log("The singers from Dianor were sent on."); })]
); });

/* Outside-Axran storylet retired: krajlask_riders */

ev4("stalemate_envoys", "realms", 1, "diplomacy", () => { const id = rx("Grand Stalemate"); return E("Envoys of the Grand Stalemate",
  "Envoys from the Grand Stalemate of Livso, Soliv and Vilos arrive together, each speaking for a different kingdom and each contradicting the others.",
  [ch("Hear each envoy separately", () => { rel(id, 3); S.secrets++; log("Each envoy of the Grand Stalemate was heard separately."); }),
   ch("Hear them together", () => { rel(id, 1); log("The envoys of the Grand Stalemate were heard together, and argued."); }),
   ch("Send them away", () => { rel(id, -3); log("The envoys of the Grand Stalemate were sent away."); })]
); });

ev4("cassian_or_other", "realms", 1, "faith", () => { const id = rx("Yoral"); return E("Phoenix priests of Yoral",
  "Priests from Yoral, the Phoenix-Home, visit the Bastion. They speak of how Yoral sought help from the positive energy plane when the armies of the dead threatened their lands.",
  [ch("Invite them to bless the chapel (4 gold)", () => { gold(-4); rel(id, 5); prest(1); log("The priests of Yoral blessed the citadel chapel."); }, 4),
   ch("Receive them", () => { rel(id, 2); log("The priests of Yoral were received."); }),
   ch("Decline", () => { rel(id, -1); log("The priests of Yoral were declined."); })]
); });

ev4("ingeralia_scholars", "realms", 1, "diplomacy", () => { const id = rx("Ingeralia"); return E("Scholars of Ingeralia",
  "Scholars from Ingeralia, the Celestial Host, arrive to study the Bastion's histories of the knightly orders, and ask leave to copy from the chronicles.",
  [ch("Open the archives", () => { rel(id, 4); log("The archives were opened to the scholars of Ingeralia."); }),
   ch("Show them only part", () => { rel(id, 1); log("The scholars of Ingeralia were shown only part of the archives."); }),
   ch("Refuse", () => { rel(id, -3); log("The scholars of Ingeralia were refused."); })]
); });

/* ---------------- court life ---------------- */
ev4("court_poet", "court", 2, "court", () => E("A poet at court",
  "A poet presents himself at court and asks leave to compose an epic of your reign. He flatters freely, reciting a few verses in praise of the crown, and asks for patronage to see the work finished.",
  [ch("Patronise the poet (5 gold)", () => { gold(-5); prest(3); log("The poet was patronised and began his epic."); }, 5),
   ch("Allow it without patronage", () => { prest(1); log("The poet was allowed to compose without patronage."); }),
   ch("Refuse", () => { prest(-1); log("The poet was refused."); })]));

ev4("court_debt", "court", 2, "court", () => E("A knight's debts",
  "A knight of good family has run up heavy debts with moneylenders from Quivon, the debtors' princedom. The moneylenders have come to the citadel and threaten to seize his horse and armour to settle the account.",
  [ch("Pay the debts (8 gold)", () => { gold(-8); fav(1); log("The knight's debts were paid."); }, 8),
   ch("Let the moneylenders collect", () => { rel(rx("Quivon"), 2); log("The moneylenders collected the knight's debts."); }),
   ch("Ask the knight's order to help", () => { const o = someOrder(); ord(o, -1); log("The knight's order helped with his debts."); })]));

ev4("court_fire", "court", 2, "court", () => E("Fire in the stables",
  "A fire breaks out in the citadel stables in the middle of the night. Smoke pours from the hayloft and the horses scream in their stalls, while stablehands rush in to cut them loose.",
  [ch("Lead the rescue yourself", () => { const ok = check("martial", 4); prest(ok ? 3 : 0); log(ok ? "You led the rescue, and most of the horses were saved." : "The fire was put out, but several horses were lost."); if (!ok) kn(-2); }),
   ch("Organise the stablehands", () => { gold(-4); log("The stablehands put out the fire."); }, 4),
   ch("Let the watch handle it", () => { kn(-2); gold(-3); log("The watch put out the fire, but horses and stores were lost."); })]));

ev4("court_market", "court", 2, "court", () => E("The horse market",
  "The great horse market fills the lower town with noise, dust and the smell of horses. Breeders, buyers and pickpockets mingle in the crowds, and the market wardens ask the crown for more guards.",
  [ch("Send knights to guard the market", () => { gold(8); prest(1); log("Knights guarded the horse market, and trade was brisk."); }),
   ch("Let the wardens manage", () => { gold(4); log("The wardens managed the horse market."); }),
   ch("Lower market fees", () => { gold(2); prest(2); log("Market fees were lowered, and traders cheered."); })]));

ev4("court_omen", "court", 1, "faith", () => E("An omen in the sky",
  "A strange light crosses the sky at dusk, bright enough to make the sentries on the walls call out. The superstitious say it foretells change, and the heads of the orders ask what the crown makes of it.",
  [ch("Call it a good omen", () => { prest(1); fav(1); log("The crown called the light a good omen."); }),
   ch("Consult priests", () => { log("The priests said the light was only a falling star."); }),
   ch("Say nothing", () => { log("The crown said nothing about the omen."); })]));

ev4("court_fountain", "court", 1, "court", () => E("The citadel fountain",
  "The fountain in the citadel courtyard has run dry, its basin cracked and dusty. Townsfolk say it is a bad sign; the masons say only that the pipes beneath it are old.",
  [ch("Repair the fountain (5 gold)", () => { gold(-5); prest(1); log("The citadel fountain was repaired."); }, 5),
   ch("Leave it dry", () => { prest(-1); log("The citadel fountain stayed dry."); }),
   ch("Turn it into a garden", () => { gold(-3); prest(1); log("The dry fountain was turned into a garden."); }, 3)]));

ev4("court_squire", "court", 2, "house", () => E("A promising squire",
  "A squire of humble birth shows great promise in the training yard, outriding and outfighting squires twice his standing. Knights from noble families object to any talk of promoting him.",
  [ch("Promote the squire", () => { kn(2); fav(-2); log("The promising squire was promoted."); }),
   ch("Let him earn it in the lists", () => { const ok = rnd() < 0.6; if (ok) { kn(1); log("The squire earned promotion in the lists."); } else { log("The squire lost in the lists, and the matter was dropped."); } }),
   ch("Side with the noble families", () => { fav(1); log("The noble families were sided with."); })]));

ev4("court_library", "court", 1, "court", () => E("The citadel library",
  "The citadel library holds chronicles of Sabran's campaign, stacked without order in dusty presses. A scholar offers to catalogue them so that the orders can find what they seek.",
  [ch("Hire the scholar (5 gold)", () => { gold(-5); S.secrets++; prest(1); log("The scholar catalogued the chronicles."); }, 5),
   ch("Decline", () => { log("The scholar was declined."); }),
   ch("Have the Raven scribes do it", () => { ord("Order of the Raven", 1); log("The Raven scribes catalogued the chronicles."); })]));

ev4("court_feud", "court", 2, "council", () => { const a = someOrder(); return E("A feud between families",
  "Two knight families allied to the " + a + " have fallen into a feud over a marriage that was broken off. Their quarrel is spilling into the order itself, and knights who once rode together now refuse to share a table.",
  [ch("Mediate", () => { const ok = check("diplomacy", 5); ord(a, ok ? 3 : -1); log(ok ? "The feud was mediated." : "The mediation failed."); }),
   ch("Order the families to keep the peace", () => { ord(a, 1); log("The families were ordered to keep the peace."); }),
   ch("Ignore it", () => { ord(a, -2); log("The feud continued."); })]
); });

ev4("court_veteran", "court", 2, "orders", () => E("Veterans of the old wars",
  "Old veterans of the campaigns against the lich gather at the citadel, grey and scarred, some leaning on sticks. They ask for pensions and a place of honour at the crown's table.",
  [ch("Grant pensions (8 gold)", () => { gold(-8); prest(3); fav(1); log("The veterans were granted pensions."); }, 8),
   ch("Give them a place of honour", () => { prest(1); log("The veterans were given a place of honour."); }),
   ch("Refuse", () => { prest(-2); log("The veterans were refused."); })]));

ev4("court_messenger", "court", 2, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("A messenger lost",
  "A messenger carrying letters to " + rname(id) + " has gone missing on the road. The horse was found wandering riderless near a ford, but of the messenger and the letters there is no sign.",
  [ch("Send Outriders to search", () => { ord("Bastion Outriders", 2); rel(id, 1); log("Outriders searched for the missing messenger."); }),
   ch("Send the letters again", () => { rel(id, 2); log("The letters to " + rname(id) + " were sent again."); }),
   ch("Wait", () => { rel(id, -2); log("No word came of the missing messenger."); })]
); }, () => knownIds().length > 1);

ev4("court_festival", "court", 2, "court", () => E("The festival of horses",
  "The festival of horses brings breeders from across the Bastion to show their finest animals, groomed until their coats shine. Crowds gather along the paddocks to judge and admire.",
  [ch("Judge the festival yourself", () => { prest(2); fav(1); log("You judged the festival of horses."); }),
   ch("Award prizes (6 gold)", () => { gold(-6); prest(3); log("Prizes were awarded at the festival of horses."); }, 6),
   ch("Skip it", () => { prest(-1); log("The crown skipped the festival of horses."); })]));

ev4("court_wall", "court", 2, "court", () => E("Cracks in the outer wall",
  "Masons inspecting the outer wall of Varian Citadel find long cracks running through the stone near the eastern tower. They warn that winter frost will widen them.",
  [ch("Repair the wall (10 gold)", () => { gold(-10); prest(2); ord("Order of the Shield", 2); log("The outer wall was repaired."); }, 10),
   ch("Patch it cheaply", () => { gold(-3); log("The outer wall was patched cheaply."); }, 3),
   ch("Leave it", () => { prest(-1); log("The cracks in the outer wall were left."); })]));

ev4("court_beggars", "court", 1, "court", () => E("Beggars at the gate",
  "Beggars gather at the citadel gate each morning, thin and cold, asking for bread. The guards turn some away, but more come every day.",
  [ch("Feed them (3 gold)", () => { gold(-3); prest(2); log("The beggars were fed."); }, 3),
   ch("Find them work on the roads", () => { road(3); log("The beggars were given work on the roads."); }),
   ch("Send them away", () => { prest(-2); log("The beggars were sent away."); })]));

ev4("court_gift_sword", "court", 1, "council", () => { const o = someOrder(); return E("A sword for the crown",
  "The " + o + " presents the crown with a fine sword, its hilt worked with the order's emblem, in thanks for past favours.",
  [ch("Accept and wear it", () => { ord(o, 3); log("The sword from the " + o + " was accepted and worn."); }),
   ch("Give it to a worthy knight", () => { ord(o, 1); prest(1); log("The sword was given to a worthy knight."); }),
   ch("Place it in the armoury", () => { ord(o, 2); log("The sword was placed in the armoury."); })]
); });

ev4("court_tax", "court", 2, "court", () => E("Tax collectors' complaint",
  "The tax collectors report that some knightly families are hiding part of their income, keeping rents and horse sales off the rolls.",
  [ch("Investigate", () => { const ok = check("stewardship", 5); gold(ok ? 10 : 2); fav(ok ? -1 : -2); log(ok ? "Hidden income was found and taxed." : "The investigation found little."); }),
   ch("Overlook it", () => { fav(2); log("The hidden income was overlooked."); }),
   ch("Warn the families", () => { gold(4); log("The families were warned."); })]));

ev4("court_dream", "court", 1, "intrigue", () => E("A strange dream",
  "You dream of a long road stretching away into darkness, and a crowned figure walking down it, never looking back. You wake before dawn and cannot sleep again.",
  [ch("Tell no one", () => { log("The dream was kept to yourself."); }),
   ch("Consult a priest", () => { log("The priest said the dream was a reminder of duty."); }),
   ch("Consult a seer (3 gold)", () => { gold(-3); S.secrets++; log("The seer spoke of roads and oaths."); }, 3)]));

ev4("court_horse_thief", "court", 2, "court", () => E("A horse thief caught",
  "A horse thief is caught in the citadel stables before dawn, leading away one of the crown's best mares. He is brought before the court in chains.",
  [ch("Judge him fairly", () => { prest(1); log("The horse thief was judged fairly."); }),
   ch("Make an example of him", () => { prest(2); log("An example was made of the horse thief."); }),
   ch("Pardon him for work on the roads", () => { road(2); log("The horse thief was pardoned for work on the roads."); })]));

ev4("court_envoy_lost", "court", 1, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("A lost envoy",
  "An envoy from " + rname(id) + " arrives at the citadel days late and exhausted, having lost the road in the hills and wandered for two days without food.",
  [ch("Care for the envoy", () => { rel(id, 3); log("The lost envoy from " + rname(id) + " was cared for."); }),
   ch("Receive the envoy formally", () => { rel(id, 1); log("The envoy from " + rname(id) + " was received formally."); }),
   ch("Send the envoy home", () => { rel(id, -2); log("The envoy from " + rname(id) + " was sent home."); })]
); }, () => knownIds().length > 1);

ev4("court_armoury", "court", 2, "orders", () => E("The armoury inventory",
  "An inventory of the citadel armoury finds weapons missing: swords, lances and a rack of good shields, gone without any record of who took them.",
  [ch("Investigate", () => { const ok = check("intrigue", 5); if (ok) { S.secrets++; log("The missing weapons were traced to a corrupt quartermaster."); } else { log("The missing weapons were not traced."); } }),
   ch("Replace them (6 gold)", () => { gold(-6); log("The missing weapons were replaced."); }, 6),
   ch("Ignore it", () => { kn(-1); log("The missing weapons were ignored."); })]));

ev4("court_marriage_dispute", "house", 2, "house", () => { const p = adult(); if (!p) return null; return E(p.name + " refuses a match",
  p.name + " refuses a marriage that the family elders have proposed, and says so plainly before them all. The elders are displeased and look to the crown to settle it.",
  [ch("Respect " + p.name + "'s wishes", () => { p.loyalty = Math.min(100, (p.loyalty || 50) + 6); log(p.name + "'s wishes were respected."); }),
   ch("Press the match", () => { p.loyalty = Math.max(0, (p.loyalty || 50) - 8); log(p.name + " was pressed to accept the match."); }),
   ch("Find another match", () => { log("Another match was sought for " + p.name + "."); })]
); }, () => adults().length > 0);

ev4("court_child_talent", "house", 2, "house", () => { const c = kid(); if (!c) return null; return E(c.name + " shows talent",
  c.name + " shows real talent in the training yard, picking up the lance and the sword faster than the instructors expected.",
  [ch("Encourage it", () => { c.skills.martial = Math.min(12, (c.skills.martial || 4) + 1); log(c.name + " was encouraged in training."); }),
   ch("Send " + c.name + " to a tutor (4 gold)", () => { gold(-4); c.skills.diplomacy = Math.min(12, (c.skills.diplomacy || 4) + 1); log(c.name + " was sent to a tutor."); }, 4),
   ch("Let " + c.name + " grow at their own pace", () => { log(c.name + " grew at their own pace."); })]
); }, () => youngsters().length > 0);

ev4("court_road_fair", "roads", 2, "roads", () => E("A fair on the road",
  "A travelling fair has set up its striped tents beside the road to the citadel. Crowds flock to its jugglers, games and stalls, and pickpockets flock to the crowds.",
  [ch("Allow it and post guards", () => { gold(5); log("The travelling fair was allowed and guarded."); }),
   ch("Tax the fair", () => { gold(8); prest(-1); log("The travelling fair was taxed."); }),
   ch("Move it away from the road", () => { road(2); log("The travelling fair was moved away from the road."); })]));

ev4("court_inn", "roads", 2, "roads", () => E("The waystation inn",
  "Travellers accuse the inn at a waystation on the eastern road of charging double for a bed and a bowl of stew, and of watering the ale. The innkeeper swears the prices are fair.",
  [ch("Fine the innkeeper", () => { gold(3); prest(1); log("The innkeeper was fined."); }),
   ch("Warn the innkeeper", () => { log("The innkeeper was warned."); }),
   ch("Ignore it", () => { prest(-1); log("The innkeeper's overcharging was ignored."); })]));

ev4("court_winter_roads", "roads", 2, "roads", () => E("Snow on the passes",
  "Heavy snow has blocked the high passes, and travellers caught on the far side are stranded in the villages there, short of food and firewood.",
  [ch("Send knights to clear the passes", () => { road(4); prest(2); log("Knights cleared the snowed-in passes."); }),
   ch("Shelter travellers (4 gold)", () => { gold(-4); prest(2); log("Stranded travellers were sheltered."); }, 4),
   ch("Wait for the thaw", () => { road(-3); log("The passes waited for the thaw."); })]
), () => season() === 3);

ev4("court_harvest_road", "roads", 2, "roads", () => E("Harvest carts",
  "Harvest carts piled high with grain crowd the roads into the citadel, and couriers and merchants alike are slowed to a crawl behind them.",
  [ch("Set road wardens to manage traffic", () => { road(2); log("Road wardens managed the harvest traffic."); }),
   ch("Let it be", () => { road(-2); log("Harvest carts crowded the roads."); }),
   ch("Open side roads", () => { road(3); gold(-2); log("Side roads were opened for harvest carts."); })]
), () => season() === 2);

ev4("court_succession_abroad2", "succession", 1, "diplomacy", () => { const id = knownOther(); if (!id) return null; return E("A disputed succession in " + rname(id),
  "A disputed succession troubles " + rname(id) + ". Rival claimants gather supporters, and its neighbours watch to see who will prevail.",
  [ch("Recognise the current ruler", () => { rel(id, 3); log("The Bastion recognised the current ruler of " + rname(id) + "."); }),
   ch("Stay neutral", () => { log("The Bastion stayed neutral in the disputed succession."); }),
   ch("Offer mediation", () => { const ok = check("diplomacy", 6); rel(id, ok ? 5 : -2); log(ok ? "The Bastion mediated the disputed succession." : "The mediation failed."); })]
); }, () => knownIds().length > 1);

ev4("court_election_promise", "succession", 2, "election", () => { const o = someOrder(); return E("A promise to the " + o,
  "The " + o + " sends its senior knights to ask the crown to promise support for its candidate when the council next elects a monarch.",
  [ch("Promise support", () => { ord(o, 5); fav(-1); log("Support was promised to the " + o + "."); }),
   ch("Promise nothing", () => { log("No promise was made to the " + o + "."); }),
   ch("Refuse firmly", () => { ord(o, -4); prest(1); log("The " + o + " was refused."); })]
); });

ev4("court_intrigue_letter", "intrigue", 2, "intrigue", () => E("An anonymous letter",
  "An unsigned letter is left on the council table, accusing a courtier of stealing from the treasury. The hand is disguised, and no one admits to writing it.",
  [ch("Investigate quietly", () => { const ok = check("intrigue", 5); if (ok) { S.secrets++; log("The anonymous letter was found to be a lie."); } else { log("The investigation was inconclusive."); } }),
   ch("Dismiss it", () => { log("The anonymous letter was dismissed."); }),
   ch("Question the courtier", () => { S.suspicion = clamp(S.suspicion + 2); log("The courtier was questioned."); })]));

ev4("court_spy_merchant", "intrigue", 2, "intrigue", () => { const id = rivalOr(); if (!id) return null; return E("A merchant with too many questions",
  "A merchant staying in the lower town has been asking a great many questions about the citadel's defences: how many guards stand watch, and when the gates are changed.",
  [ch("Have the merchant watched", () => { S.secrets++; log("The curious merchant was watched."); }),
   ch("Expel the merchant", () => { rel(id, -2); log("The curious merchant was expelled."); }),
   ch("Ignore it", () => { log("The curious merchant was ignored."); })]
); }, () => knownIds().length > 1);

ev4("court_trait_bold", "court", 1, "council", () => E("A call for bold action",
  "Bold young knights urge the crown to lead a show of strength along the borders, riding out with banners flying so that neighbours and raiders alike see the Bastion's strength.",
  [ch("Lead the ride", () => { prest(rulerTrait("Bold") ? 4 : 2); kn(-1); log("You led a show of strength along the borders."); }),
   ch("Send the marshal", () => { prest(1); log("The marshal led the show of strength."); }),
   ch("Decline", () => { prest(-1); log("The call for bold action was declined."); })]));

ev4("court_trait_just", "court", 1, "court", () => E("A plea for justice",
  "A poor farmer comes to court and accuses a knight of seizing his field and driving off his cattle. The knight denies it and calls the farmer a liar.",
  [ch("Hear the case fairly", () => { prest(rulerTrait("Just") ? 4 : 2); log("The farmer's case was heard fairly."); }),
   ch("Side with the knight", () => { fav(1); prest(-2); log("The crown sided with the knight."); }),
   ch("Send it to the Order of Law", () => { ord("Order of Law", 2); log("The case was sent to the Order of Law."); })]));


/* ---------------- selection with memory ---------------- */
const _makeEventV4 = makeEvent;
function ev4Eligible(e) {
  if (e.cond) { try { if (!e.cond()) return false; } catch (err) { return false; } }
  return true;
}
function pickV4() {
  if (!S.recentEvents) S.recentEvents = [];
  if (!S.recentCats) S.recentCats = [];
  let pool = EV4.filter(e => ev4Eligible(e) && !S.recentEvents.includes(e.id));
  const fresh = pool.filter(e => !S.recentCats.slice(-2).includes(e.cat));
  if (fresh.length >= 5) pool = fresh;
  for (let tries = 0; tries < 12 && pool.length; tries++) {
    const total = pool.reduce((a, e) => a + e.w, 0);
    let x = rnd() * total;
    for (const e of pool) {
      x -= e.w;
      if (x <= 0) {
        let ev = null;
        try { ev = e.fn(); } catch (err) { ev = null; }
        if (ev) {
          ev.evId = e.id; ev.art = e.art;
          S.recentEvents.push(e.id);
          if (S.recentEvents.length > 30) S.recentEvents.shift();
          S.recentCats.push(e.cat);
          if (S.recentCats.length > 6) S.recentCats.shift();
          return ev;
        }
        pool = pool.filter(p => p !== e);
        break;
      }
    }
  }
  return null;
}
makeEvent = function() {
  // Most seasons draw from the large lived-in pool; sometimes an older event.
  if (rnd() < 0.82) { const ev = pickV4(); if (ev) return ev; }
  const ev = _makeEventV4();
  if (ev && S.recentEvents) {
    const key = "old:" + ev.title.replace(/ .*( from | with | of the )/, " ");
    if (S.recentEvents.includes(key)) { const alt = pickV4(); if (alt) return alt; }
    S.recentEvents.push(key);
    if (S.recentEvents.length > 30) S.recentEvents.shift();
  }
  return ev;
};

/* tag older events with art by topic */
const _makeEventArt = makeEvent;
makeEvent = function() {
  const ev = _makeEventArt();
  if (ev && !ev.art) {
    const t = (ev.title || "").toLowerCase();
    ev.art = /road|bridge|toll|waywalker|travel/.test(t) ? "roads" : /intrigue|plot|whisper|assassin|rumour/.test(t) ? "intrigue"
      : /ally|alliance|realm|tension|abroad|envoy|cataviedo|tarn/.test(t) ? "diplomacy" : /heir|ward|marriage|daughter|house/.test(t) ? "house"
      : /election|succession|candidate/.test(t) ? "election" : "council";
  }
  return ev;
};


/* =====================================================================
   v4 map: terrain base with toggleable political colours, country names,
   invented road network, markers and drawn marks. Orange paths are left off.
   ===================================================================== */
const LAYER_TERRAIN = "assets/legacy/230590ce6001f6fac00a462e.jpg";
const LAYER_POLITICAL = "assets/legacy/8543b7efa88774d28e07a425.jpg";
/* LAYER_NAMES loaded before this script. */
/* LAYER_MARKERS loaded before this script. */
/* LAYER_ROADS loaded before this script. */
/* LAYER_PATHS loaded before this script. */
const MW = 10000, MH = 6470;

const MAP_LAYERS = [
  ["political", "Political colours", true],
  ["names", "Country names", true],
  ["roads", "Roads", true],
  ["markers", "Stars and markers", true],
];
let layerOn = null;
function loadLayers() {
  if (layerOn) return;
  layerOn = {};
  MAP_LAYERS.forEach(([k, , d]) => layerOn[k] = d);
  try { const s = JSON.parse(localStorage.getItem("axran-map-layers") || "null"); if (s) Object.assign(layerOn, s); } catch (e) {}
}
function saveLayers() { try { localStorage.setItem("axran-map-layers", JSON.stringify(layerOn)); } catch (e) {} }

let mapState4 = null;

function viewMap() {
  loadLayers();
  const groups = [...new Set(COUNTRIES.map(c => c.group))];
  const pathSvg = { white: LAYER_PATHS["#ffffff"], red: LAYER_PATHS["#ff0000"], black: LAYER_PATHS["#000000"], blue: LAYER_PATHS["#2b4ef0"], pink: LAYER_PATHS["#dc2677"], darkred: LAYER_PATHS["#980000"] };
  const layer = (k, inner) => '<div class="mlayer" data-layer="' + k + '"' + (layerOn[k] ? "" : ' hidden') + '>' + inner + '</div>';
  return '<section class="card mapcard">'
    + '<div class="cardhead"><h2>Map of Axran</h2></div>'
    + '<div class="mapctl">'
    + '<button class="secondary" data-map="out" aria-label="Zoom out">−</button>'
    + '<button class="secondary" data-map="in" aria-label="Zoom in">+</button>'
    + '<button class="secondary" data-map="fit">Fit</button>'
    + '<button class="secondary" data-map="bastion">Kulvarian Bastion</button>'
    + '<button class="secondary" data-map="full">Full screen</button>'
    + '</div>'
    + '<div class="layertoggles">' + MAP_LAYERS.map(([k, l]) => '<label class="ltoggle' + (layerOn[k] ? " on" : "") + '"><input type="checkbox" data-layer-toggle="' + k + '"' + (layerOn[k] ? " checked" : "") + '> ' + l + '</label>').join("") + '</div>'
    + '<div class="mapframe"><div class="mapview" id="mapview"><div class="mapstage" id="mapstage">'
    + '<img class="mbase" src="' + LAYER_TERRAIN + '" width="' + MW + '" height="' + MH + '" alt="Terrain map of Axran" draggable="false">'
    + layer("political", '<img src="' + LAYER_POLITICAL + '" width="' + MW + '" height="' + MH + '" alt="Political colours" draggable="false">')
    + ["white", "black", "red", "blue", "pink", "darkred"].map(k => pathSvg[k] ? layer(k, pathSvg[k]) : "").join("")
    + layer("roads", LAYER_ROADS)
    + layer("markers", LAYER_MARKERS)
    + layer("names", LAYER_NAMES)
    + '</div></div></div>'
    + '<p class="note maplegend"><span class="roadkey"></span> Roads. The dashed line is the sea crossing to the island of Tartalia. Drag to pan; scroll, pinch or use + and − to zoom.</p>'
    + '</section>'
    + groups.map(g => '<section class="card"><h3>' + esc(g) + ' (' + COUNTRIES.filter(c => c.group === g).length + ')</h3><div class="chips">'
      + COUNTRIES.filter(c => c.group === g).map(c => '<button data-goto="' + c.id + '">' + esc(c.name) + (c.id !== KUL && realm(c.id).ally ? " ★" : "") + '</button>').join("")
      + '</div></section>').join("");
}

function mapApply4() {
  const st = document.getElementById("mapstage");
  if (!st || !mapState4) return;
  st.style.transform = "translate(" + mapState4.x + "px," + mapState4.y + "px) scale(" + mapState4.scale + ")";
}
function mapFitScale4() {
  const v = document.getElementById("mapview");
  if (!v) return 0.1;
  return Math.min(v.clientWidth / MW, v.clientHeight / MH);
}
function mapClamp4() {
  const v = document.getElementById("mapview");
  if (!v || !mapState4) return;
  const vw = v.clientWidth, vh = v.clientHeight;
  const iw = MW * mapState4.scale, ih = MH * mapState4.scale;
  mapState4.x = iw <= vw ? (vw - iw) / 2 : Math.min(0, Math.max(vw - iw, mapState4.x));
  mapState4.y = ih <= vh ? (vh - ih) / 2 : Math.min(0, Math.max(vh - ih, mapState4.y));
}
function mapFit4() { mapState4 = { scale: mapFitScale4(), x: 0, y: 0 }; mapClamp4(); mapApply4(); }
function mapZoomAt4(f, cx, cy) {
  const v = document.getElementById("mapview"); if (!v || !mapState4) return;
  const fit = mapFitScale4();
  const ns = Math.max(fit, Math.min(fit * 10, mapState4.scale * f));
  const k = ns / mapState4.scale;
  mapState4.x = cx - (cx - mapState4.x) * k;
  mapState4.y = cy - (cy - mapState4.y) * k;
  mapState4.scale = ns;
  mapClamp4(); mapApply4();
}
function mapToBastion4() {
  const v = document.getElementById("mapview"); if (!v) return;
  const px = 6505 / 10000 * MW, py = 4273 / 6470 * MH;
  const s = mapFitScale4() * 3;
  mapState4 = { scale: s, x: v.clientWidth / 2 - px * s, y: v.clientHeight / 2 - py * s };
  mapClamp4(); mapApply4();
}
function bindMap() {
  const v = document.getElementById("mapview");
  if (!v) return;
  if (!mapState4) mapFit4(); else { mapClamp4(); mapApply4(); }
  const pointers = new Map();
  let lastDist = 0;
  v.addEventListener("pointerdown", e => { v.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); v.classList.add("drag"); });
  v.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId) || !mapState4) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { mapState4.x += e.clientX - prev.x; mapState4.y += e.clientY - prev.y; mapClamp4(); mapApply4(); }
    else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const r = v.getBoundingClientRect();
      if (lastDist) mapZoomAt4(d / lastDist, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      lastDist = d;
    }
  });
  const up = e => { pointers.delete(e.pointerId); if (pointers.size < 2) lastDist = 0; if (!pointers.size) v.classList.remove("drag"); };
  v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
  v.addEventListener("wheel", e => { e.preventDefault(); const r = v.getBoundingClientRect(); mapZoomAt4(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  v.addEventListener("dblclick", e => { const r = v.getBoundingClientRect(); mapZoomAt4(1.6, e.clientX - r.left, e.clientY - r.top); });
  document.querySelectorAll("[data-map]").forEach(b => b.onclick = () => {
    const a = b.dataset.map;
    if (a === "in") mapZoomAt4(1.4, v.clientWidth / 2, v.clientHeight / 2);
    else if (a === "out") mapZoomAt4(1 / 1.4, v.clientWidth / 2, v.clientHeight / 2);
    else if (a === "fit") mapFit4();
    else if (a === "bastion") mapToBastion4();
    else if (a === "full") { v.classList.toggle("full"); b.textContent = v.classList.contains("full") ? "Exit full screen" : "Full screen"; setTimeout(() => { mapClamp4(); mapApply4(); }, 30); }
  });
  document.querySelectorAll("[data-layer-toggle]").forEach(cb => cb.onchange = () => {
    const k = cb.dataset.layerToggle;
    layerOn[k] = cb.checked;
    saveLayers();
    document.querySelectorAll('.mlayer[data-layer="' + k + '"]').forEach(el => { el.hidden = !cb.checked; });
    cb.parentElement.classList.toggle("on", cb.checked);
  });
  window.addEventListener("resize", () => { if (document.getElementById("mapview") && mapState4) { mapClamp4(); mapApply4(); } });
}


/* ---------- v4 look: illustrated header, tab banners, event art ---------- */
const ART = {"portrait":"assets/axran-art/ref-ruler-kulvarian-bastion.jpg","banner":"assets/banners-cover.jpg","council":"assets/axran-art/manuscript-council.jpg","roads":"assets/axran-art/manuscript-roads.jpg","house":"assets/axran-art/manuscript-house.jpg","intrigue":"assets/axran-art/manuscript-intrigue.jpg","diplomacy":"assets/axran-art/manuscript-court.jpg","feast":"assets/axran-art/manuscript-feast.jpg","election":"assets/axran-art/manuscript-election.jpg","faith":"assets/axran-art/manuscript-faith.jpg","seasons":"assets/axran-art/manuscript-seasons.jpg","court":"assets/axran-art/manuscript-court.jpg","orders":"assets/axran-art/manuscript-council.jpg","travel":"assets/axran-art/manuscript-roads.jpg","sq":{"child_f":"assets/legacy/8950d0dc9f6e3dfb46734903.jpg","child_m":"assets/legacy/8e01e6bd55374bfa99ab717f.jpg","dwarf_m":"assets/axran-art/dwarf-58.jpg","elder_f":"assets/axran-art/human-47.jpg","elder_m":"assets/axran-art/human-76.jpg","halfling":"assets/axran-art/halfling-04.jpg","knight_f":"assets/axran-art/human-67.jpg","knight_m":"assets/axran-art/human-40.jpg","noble_f":"assets/axran-art/human-67.jpg","noble_m":"assets/axran-art/human-40.jpg","elf_f":"assets/axran-art/elf-12.jpg","elf_m":"assets/axran-art/elf-13.jpg","halfling_f":"assets/axran-art/halfling-07.jpg","halfling_m":"assets/axran-art/halfling-04.jpg"},"rulers":{"crumona":"assets/legacy/28fd6d0bc35e211c36dbad6b.jpg","cataviedo":"assets/legacy/f7ad0aef65fdae8a1cf5cb3c.jpg","sehlen":"assets/legacy/6dbde1318f9b44069023eb2c.jpg","ingeralia":"assets/legacy/12c0e9fc07b830510aeb71df.jpg","delarr":"assets/axran-art/ref-ruler-delarr.jpg","odanta":"assets/legacy/0a7602b1a3d4f0c491771489.jpg","tarwell":"assets/legacy/ce6117ca6b9c3dff6dba9573.jpg","irith":"assets/legacy/91c03ceb697a28af2679457b.jpg","havurex":"assets/legacy/ddfe3310d8a1221d20f1ff3d.jpg","grove":"assets/legacy/f4bb890463af8f4507c1f8f1.jpg","darazoi":"assets/legacy/5500c2e1f2d3b19cc54f89df.jpg","folone":"assets/legacy/63932fb76c3ce892907a4e28.jpg","fulwood":"assets/axran-art/ref-ruler-fulwood.jpg","maxral":"assets/legacy/adc68ef99eeee08e3fa51d01.jpg","southwall":"assets/axran-art/ref-ruler-southwall.jpg","suvine":"assets/axran-art/ref-ruler-suvine.jpg","triana":"assets/axran-art/ref-ruler-triana.jpg","thorns":"assets/legacy/bc53e19b1810d6f98b71d6bc.jpg","yinborae":"assets/legacy/060817189a2ad1f534fa6ec6.jpg","zarde":"assets/legacy/6eb459b6f4bbfc13761e836b.jpg","barroburg":"assets/legacy/20719b29c9f00f63357e520a.jpg","maradan":"assets/legacy/179a52bc838d925d872d55a4.jpg","glemes":"assets/legacy/ba433e91774924c87797efd6.jpg","notcounty":"assets/legacy/f78f69fa0a68f8f7dc29f2b3.jpg","myrfevung":"assets/legacy/b6e0f5adda98cb09048ea5b3.jpg","sabral":"assets/legacy/93caad089989df5490bfb7b6.jpg","cindervale":"assets/legacy/eac53ddc25cfd335106da56d.jpg","subperro":"assets/legacy/35646c18f74b2af2d986f819.jpg","lodral":"assets/legacy/a0732d82e58140c5830bffcf.jpg","nadavka":"assets/legacy/46e739a7059167f535daa464.jpg","pazal":"assets/legacy/1af437c1f7034f4ff1e8995b.jpg","granbaaur":"assets/legacy/880c365a2e088207cb08a4be.jpg","kulvarian-bastion":"assets/axran-art/ref-ruler-kulvarian-bastion.jpg","greimat-the-sun-empire":"assets/axran-art/ref-ruler-greimat-the-sun-empire.jpg","tarwell-the-wheat-kingdom":"assets/axran-art/ref-ruler-tarwell-the-wheat-kingdom.jpg","glemes-the-conglomerate-of-glemish-merchant-kings":"assets/axran-art/ref-ruler-glemes-the-conglomerate-of-glemish-merchant-kings.jpg","sehlen-fortress-of-the-dragon":"assets/axran-art/ref-ruler-sehlen-fortress-of-the-dragon.jpg","ula-home-of-sabrans-sage":"assets/axran-art/ref-ruler-ula-home-of-sabrans-sage.jpg","new-aluzare-the-elemental-revolution":"assets/axran-art/ruler-galad.jpg","havurex-the-holy-handle":"assets/axran-art/ref-ruler-havurex-the-holy-handle.jpg","cataviedo-the-golden-plain":"assets/axran-art/ref-ruler-cataviedo-the-golden-plain.jpg","dragonrest-the-dragons-graveyard":"assets/axran-art/ref-ruler-dragonrest-the-dragons-graveyard.jpg","kahavia-the-blood-dukedom":"assets/axran-art/ref-ruler-kahavia-the-blood-dukedom.jpg","presaka-of-fleeting-time":"assets/axran-art/ref-ruler-presaka-of-fleeting-time.jpg","ingeralia-the-celestial-host":"assets/axran-art/ref-ruler-ingeralia-the-celestial-host.jpg","crumona-the-star-warden-hold":"assets/axran-art/ref-ruler-crumona-the-star-warden-hold.jpg","gandra-the-spearhome":"assets/axran-art/ref-ruler-gandra-the-spearhome.jpg","darazoi-the-wytchwood":"assets/axran-art/ref-ruler-darazoi-the-wytchwood.jpg","baktis-the-arctic-explorers":"assets/axran-art/ruler-hervana.jpg","alacruth-of-shifting-form":"assets/axran-art/ruler-ko.jpg","cimorith-those-that-live-in-shadow":"assets/axran-art/ruler-salimo.jpg","jaadira-the-heroes-rest":"assets/axran-art/ruler-ramar.jpg","jinget-of-bloodmage-knights":"assets/axran-art/ruler-enil.jpg","ronem-the-ensouled-refuge":"assets/axran-art/ref-ruler-ronem-the-ensouled-refuge.jpg","sabral-the-former-capital":"assets/axran-art/ref-ruler-sabral-the-former-capital.jpg","pazal-the-blade-dancers":"assets/axran-art/ref-ruler-pazal-the-blade-dancers.jpg","ladurwa-the-crown-of-goats":"assets/axran-art/ref-ruler-ladurwa-the-crown-of-goats.jpg","not-county-the-forgotten-principality":"assets/axran-art/ref-ruler-not-county-the-forgotten-principality.jpg","ribenia-the-clanhold-of-the-midnight-sea":"assets/axran-art/ref-ruler-ribenia-the-clanhold-of-the-midnight-sea.jpg","chamma-land-of-the-white-death":"assets/axran-art/ref-ruler-chamma-land-of-the-white-death.jpg","amipalu-the-welcoming-fen":"assets/axran-art/ref-ruler-amipalu-the-welcoming-fen.jpg","the-high-temple-of-havenlight":"assets/axran-art/ref-ruler-the-high-temple-of-havenlight.jpg","kurvia-of-the-great-tribe":"assets/axran-art/ref-ruler-kurvia-of-the-great-tribe.jpg","kutura-the-curse-slayers":"assets/axran-art/ruler-yorrik.jpg","kraukr-the-herbalist-healers":"assets/axran-art/ruler-arslan.jpg","nyama-the-beast-lords":"assets/axran-art/ruler-makat.jpg","fall-court":"assets/axran-art/ruler-british.jpg","eversummer":"assets/axran-art/ref-ruler-eversummer.jpg","jotnor-the-cloud-castle":"assets/axran-art/ruler-thrym.jpg","tasivi-heirs-of-the-crimson-peaks":"assets/axran-art/ref-ruler-tasivi-heirs-of-the-crimson-peaks.jpg","rualed-the-enduring":"assets/axran-art/ruler-gorgur.jpg","raatza":"assets/axran-art/ruler-nym.jpg","paparazzi-spy-nation":"assets/axran-art/ruler-sylvie.jpg","nation-of-everchanging-portals":"assets/axran-art/ruler-sava.jpg","forest-of-eyes":"assets/axran-art/ref-ruler-forest-of-eyes.jpg","iwaar-the-stone-guard":"assets/axran-art/ruler-ikawa.jpg","iomeg-the-mushroom-kingdom":"assets/axran-art/ref-ruler-iomeg-the-mushroom-kingdom.jpg","taalik-the-wordworkers":"assets/axran-art/ref-ruler-taalik-the-wordworkers.jpg","the-kingdom-of-skarr-shee":"assets/axran-art/ref-ruler-the-kingdom-of-skarr-shee.jpg","tojiko-the-fangs-of-kadou":"assets/axran-art/ref-ruler-tojiko-the-fangs-of-kadou.jpg","kren-the-gnawed-mountains":"assets/axran-art/ref-ruler-kren-the-gnawed-mountains.jpg","the-ugsr":"assets/axran-art/ruler-gobbo-father.jpg","suganda-pest-cavalry":"assets/axran-art/ref-ruler-suganda-pest-cavalry.jpg","laohcherr-1000-golden-guardians":"assets/axran-art/ref-ruler-laohcherr-1000-golden-guardians.jpg","tabral-the-chroniclers-of-worlds":"assets/axran-art/ref-ruler-tabral-the-chroniclers-of-worlds.jpg","dianor-city-of-songs":"assets/axran-art/ref-ruler-dianor-city-of-songs.jpg","drucinea-soldiers-rest":"assets/axran-art/ref-ruler-drucinea-soldiers-rest.jpg","nodivia-the-moon-dukedom":"assets/axran-art/ref-ruler-nodivia-the-moon-dukedom.jpg","tartalia-the-graveyard-of-ambition":"assets/axran-art/ref-ruler-tartalia-the-graveyard-of-ambition.jpg","kotantyr-the-blackguard-mountain":"assets/axran-art/ruler-mortimus.jpg","myrfevung-the-coldiron-bog":"assets/axran-art/ref-ruler-myrfevung-the-coldiron-bog.jpg","veth-territories-the-twilight-fleet":"assets/axran-art/ref-ruler-veth-territories-the-twilight-fleet.jpg","granbaaur-into-the-pale":"assets/axran-art/ref-ruler-granbaaur-into-the-pale.jpg","saskyar-freeholds-the-monster-hunters":"assets/axran-art/ref-ruler-saskyar-freeholds-the-monster-hunters.jpg","principality-of-celoran-pursuers-of-perfection":"assets/axran-art/ref-ruler-principality-of-celoran-pursuers-of-perfection.jpg","subperro-the-doglands":"assets/axran-art/ref-ruler-subperro-the-doglands.jpg","yudros-the-painted-wonder":"assets/axran-art/ref-ruler-yudros-the-painted-wonder.jpg","xavik-hunters-of-the-dark":"assets/axran-art/ruler-jarmul.jpg","zarde-the-long-goodbye":"assets/axran-art/ref-ruler-zarde-the-long-goodbye.jpg","zwergerkin-free-holds":"assets/axran-art/ref-ruler-zwergerkin-free-holds.jpg","deywek-tewteh-the-elfish-oldlands":"assets/axran-art/ruler-aendewek.jpg","adaral-the-toothy-coast":"assets/axran-art/ref-ruler-adaral-the-toothy-coast.jpg","archal-the-exiles-lake":"assets/axran-art/ref-ruler-archal-the-exiles-lake.jpg","the-tower-of-arghast":"assets/axran-art/ref-ruler-the-tower-of-arghast.jpg","barroburg-the-clay-kiln":"assets/axran-art/ref-ruler-barroburg-the-clay-kiln.jpg","bulren-clanholds":"assets/axran-art/ref-ruler-bulren-clanholds.jpg","cindervale-the-burning-testament":"assets/axran-art/ref-ruler-cindervale-the-burning-testament.jpg","deiros-the-land-of-living-gods":"assets/axran-art/ref-ruler-deiros-the-land-of-living-gods.jpg","dorothea-of-holy-yeast":"assets/axran-art/ref-ruler-dorothea-of-holy-yeast.jpg","ewica-the-gourmet-battlefield":"assets/axran-art/ref-ruler-ewica-the-gourmet-battlefield.jpg","fallen-margia":"assets/axran-art/ref-ruler-fallen-margia.jpg","the-free-city-of-folone":"assets/axran-art/ref-ruler-the-free-city-of-folone.jpg","fracal-the-pugnacious-dukedom":"assets/axran-art/ref-ruler-fracal-the-pugnacious-dukedom.jpg","fulminia-the-lightning-peak":"assets/axran-art/ref-ruler-fulminia-the-lightning-peak.jpg","hygriva-the-sky-sanctuary":"assets/axran-art/ref-ruler-hygriva-the-sky-sanctuary.jpg","jekash-the-unicorn-university":"assets/axran-art/ref-ruler-jekash-the-unicorn-university.jpg","jorvurr-the-phoenix-academy":"assets/axran-art/ref-ruler-jorvurr-the-phoenix-academy.jpg","lodral-the-demonic-masters":"assets/axran-art/ref-ruler-lodral-the-demonic-masters.jpg","maradan-the-crown-mountains":"assets/axran-art/ref-ruler-maradan-the-crown-mountains.jpg","maxral-the-derby-state":"assets/axran-art/ref-ruler-maxral-the-derby-state.jpg","merphit-keepers-of-the-blade":"assets/axran-art/ref-ruler-merphit-keepers-of-the-blade.jpg","nadavka-the-city-of-curses":"assets/axran-art/ref-ruler-nadavka-the-city-of-curses.jpg","nimiv-the-wickermans-bounty":"assets/axran-art/ref-ruler-nimiv-the-wickermans-bounty.jpg","odanta-the-all-god-abbey":"assets/axran-art/ref-ruler-odanta-the-all-god-abbey.jpg","okyanul-the-sea-elf-land":"assets/axran-art/ref-ruler-okyanul-the-sea-elf-land.jpg","ospralia-the-harliment":"assets/axran-art/ref-ruler-ospralia-the-harliment.jpg","quadon-the-peaceful-bondlands":"assets/axran-art/ref-ruler-quadon-the-peaceful-bondlands.jpg","quivon-the-debtors-princedom":"assets/axran-art/ref-ruler-quivon-the-debtors-princedom.jpg","tuvia-the-unified-chivalric-order-of-the-pegasus":"assets/axran-art/ref-ruler-tuvia-the-unified-chivalric-order-of-the-pegasus.jpg","the-league-of-thorns":"assets/axran-art/ref-ruler-the-league-of-thorns.jpg","uhica-the-sanctuary-land":"assets/axran-art/ref-ruler-uhica-the-sanctuary-land.jpg","yoral-the-phoenix-home":"assets/axran-art/ref-ruler-yoral-the-phoenix-home.jpg","zuuralia-melinars-mire":"assets/axran-art/ref-ruler-zuuralia-melinars-mire.jpg","grove-of-the-first-circle":"assets/axran-art/ref-ruler-grove-of-the-first-circle.jpg","traetan-the-freehold":"assets/axran-art/ref-ruler-traetan-the-freehold.jpg","republic-of-kadrua-the-plain-folk":"assets/axran-art/ref-ruler-republic-of-kadrua-the-plain-folk.jpg","kingdom-of-sidwisidis-artisans-extraordinaire":"assets/axran-art/ref-ruler-kingdom-of-sidwisidis-artisans-extraordinaire.jpg","kingdom-of-irith-the-hosts-of-history":"assets/axran-art/ref-ruler-kingdom-of-irith-the-hosts-of-history.jpg","suprington-palm-peaks":"assets/axran-art/ref-ruler-suprington-palm-peaks.jpg","fraez-plary-hillbillys-moving-castle":"assets/axran-art/ref-ruler-fraez-plary-hillbillys-moving-castle.jpg","yin-borae-the-unconquered-marquisate":"assets/axran-art/ref-ruler-yin-borae-the-unconquered-marquisate.jpg","verelin-the-sorcerer-city":"assets/axran-art/ref-ruler-verelin-the-sorcerer-city.jpg","virag-the-flowerlands":"assets/axran-art/ref-ruler-virag-the-flowerlands.jpg","vrana-the-crow-lords":"assets/axran-art/ref-ruler-vrana-the-crow-lords.jpg","wahia-the-conclave-of-cultists":"assets/axran-art/ref-ruler-wahia-the-conclave-of-cultists.jpg","xadal-the-beloved-augury":"assets/axran-art/ref-ruler-xadal-the-beloved-augury.jpg","yasak-reach-the-hidden-land":"assets/axran-art/ref-ruler-yasak-reach-the-hidden-land.jpg","black-peaks":"assets/axran-art/ref-ruler-black-peaks.jpg","snowmore-winter-fae-court":"assets/axran-art/ref-ruler-snowmore-winter-fae-court.jpg","alati-the-dreaming-sands":"assets/axran-art/new-ruler-alati-the-dreaming-sands.jpg","isuquo-the-bountiful-feast":"assets/axran-art/new-ruler-isuquo-the-bountiful-feast.jpg","duzendorf-the-twin-rulers":"assets/axran-art/new-ruler-duzendorf-the-twin-rulers.jpg","grettany-the-lunar-princedom":"assets/axran-art/new-ruler-grettany-the-lunar-princedom.jpg","haxadruk-the-wyrm-witches":"assets/axran-art/new-ruler-haxadruk-the-wyrm-witches.jpg","kaledis-the-enlightened-glorious-kobold-republics":"assets/axran-art/new-ruler-kaledis-the-enlightened-glorious-kobold-republics.jpg","lobolar-the-exploring-wolves":"assets/axran-art/new-ruler-lobolar-the-exploring-wolves.jpg","lunvert-tribes-of-fire-and-feather":"assets/axran-art/new-ruler-lunvert-tribes-of-fire-and-feather.jpg","ostrovo-the-guardians-of-the-isle":"assets/axran-art/new-ruler-ostrovo-the-guardians-of-the-isle.jpg","ukare-land-of-legacy":"assets/axran-art/new-ruler-ukare-land-of-legacy.jpg","urozul-the-blessed-wild":"assets/axran-art/new-ruler-urozul-the-blessed-wild.jpg","vimmori-the-land-of-long-revenge":"assets/axran-art/new-ruler-vimmori-the-land-of-long-revenge.jpg","xeritalum-the-blood-iron-blades":"assets/axran-art/new-ruler-xeritalum-the-blood-iron-blades.jpg","nyedzviejia-the-reformed-lodge":"assets/axran-art/new-ruler-nyedzviejia-the-reformed-lodge.jpg","the-vault-of-ea":"assets/axran-art/new-ruler-the-vault-of-ea.jpg","verin-city-of-thieves":"assets/axran-art/new-ruler-verin-city-of-thieves.jpg","llevannvell-nature-everlasting-unending":"assets/axran-art/new-ruler-llevannvell-nature-everlasting-unending.jpg","dovaris-ardents-of-order":"assets/axran-art/new-ruler-dovaris-ardents-of-order.jpg","siluren-the-river-passage-of-many-faces":"assets/axran-art/new-ruler-siluren-the-river-passage-of-many-faces.jpg","the-land-of-storms-and-death":"assets/axran-art/new-ruler-the-land-of-storms-and-death.jpg","sabrans-end":"assets/axran-art/new-ruler-sabrans-end.jpg","avalon-spring-fae-court":"assets/axran-art/new-ruler-avalon-spring-fae-court.jpg","skyming-land-of-eternal-night":"assets/axran-art/new-ruler-skyming-land-of-eternal-night.jpg","avarna":"assets/axran-art/new-ruler-avarna.jpg","dominion-of-elcaria":"assets/axran-art/new-ruler-dominion-of-elcaria.jpg","krajlask-the-ends-of-the-mithral-horde":"assets/axran-art/new-ruler-krajlask-the-ends-of-the-mithral-horde.jpg","the-empire-of-oplaria-the-sultan-of-sultans":"assets/axran-art/new-ruler-the-empire-of-oplaria-the-sultan-of-sultans.jpg","the-queendom-of-tarn-wielders-of-the-banshee-crown":"assets/axran-art/new-ruler-the-queendom-of-tarn-wielders-of-the-banshee-crown.jpg","the-grand-trade-states-of-reshutar":"assets/axran-art/new-ruler-the-grand-trade-states-of-reshutar.jpg"}};

const _renderHeaderV4 = renderHeader;
renderHeader = function() {
  _renderHeaderV4();
  const h = document.querySelector("header");
  if (h && !h.classList.contains("hero")) {
    h.classList.add("hero");
    const h1 = h.querySelector("h1");
    h1.textContent = "Banners of Axran";
    const sub = document.createElement("div");
    sub.className = "sub";
    sub.textContent = "Kulvarian Bastion";
    h1.after(sub);
    const img = document.createElement("div"); img.className = "heroimg";
    const port = document.createElement("div"); port.className = "portrait";
    const inner = document.createElement("div"); inner.className = "heroin";
    while (h.firstChild) inner.appendChild(h.firstChild);
    inner.insertBefore(port, inner.firstChild);
    h.appendChild(img); h.appendChild(inner);
  }
  const port = h && h.querySelector(".portrait");
  if (port) {
    const isMatilda = /Matilda/.test(S.ruler.name);
    port.style.backgroundImage = "url(" + (isMatilda ? ART.portrait : ART.council) + ")";
    port.title = axranDisplayCopy(S.ruler.name);
  }
};

const TAB_ART = {
  council: ["council", "The council of orders"],
  house: ["house", "The ruling house"],
  roads: ["roads", "The roads of the Bastion"],
  intrigue: ["intrigue", "Whispers at court"],
  diplomacy: ["diplomacy", "Envoys and alliances"]
};
function tabArtHtml(tab) {
  const a = TAB_ART[tab];
  if (!a) return "";
  const realm = BY_ID[S?.home] || BY_ID[KUL] || null;
  const local = globalThis.AXRAN_REALM_BANNERS?.bannerHtml(realm, tab);
  if (local) return local;
  return '<div class="tabart" style="background-image:url(' + ART[a[0]] + ')"><span>' + a[1] + '</span></div>';
}

eventHtml = function() {
  if (!S.event) return "";
  const ev = S.event;
  const art = ART[ev.art] || ART.council;
  return '<section class="card event"><div class="eventart" style="background-image:url(' + art + ')"></div><div class="evbody"><h2>' + esc(ev.title) + '</h2><p>' + esc(ev.text) + '</p>'
    + ev.choices.map((c, i) => '<button class="choice" data-choice="' + i + '"' + (c.cost&&S.gold<c.cost?' disabled title="Insufficient gold"':'') + '>' + esc(c.label) + (c.preview?'<small class="note" style="display:block;font-weight:normal">'+esc(c.preview)+'</small>':'') + '</button>').join("")
    + '</div></section>';
};

const _renderV4 = render;
render = function() {
  _renderV4();
  const m = document.getElementById("main");
  if (m && TAB_ART[ui.tab]) m.insertAdjacentHTML("afterbegin", tabArtHtml(ui.tab));
  if (m && ui.tab === "house") {
    const card = [...m.querySelectorAll("section.card")].find(c => /ruling house/i.test((c.querySelector("h2") || {}).textContent || ""));
  }
};

const _renderModalV4 = renderModal;
renderModal = function() {
  _renderModalV4();
  const modal = document.getElementById("modal");
  if (modal && S.election && !modal.querySelector(".electionart")) {
    modal.insertAdjacentHTML("afterbegin", '<div class="electionart" style="background-image:url(' + ART.election + ')"></div>');
  }
};


/* ---------- v5 portraits: small square portraits for characters, formal portraits for foreign rulers ---------- */
const SQ = ART.sq || {};
const RULERS5 = ART.rulers || {};
function hash5(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }
function femGuess5(n) {
  const first = String(n || "").replace(/^(Sir|Dame|Lady|Lord|Knight)\s+/i, "").split(/\s+/)[0].toLowerCase();
  if (/a$|elle$|ine$|eth$|ith$|wen$/.test(first)) return true;
  if (/us$|os$|on$|ar$|or$|ic$|an$|en$|rd$|ck$|el$/.test(first)) return false;
  return hash5(n) % 2 === 0;
}
function portraitKey5(p) {
  const age = personAge(p);
  const fem = femGuess5(p.name);
  const anc = ((p.npc && p.npc.ancestry) || "").toLowerCase();
  if (age < axPoliticalAge(p)) return fem ? "child_f" : "child_m";
  if (/dwarf/.test(anc) && !fem) return "dwarf_m";
  if (/halfling/.test(anc)) return fem && SQ.halfling_f ? "halfling_f" : (!fem && SQ.halfling_m ? "halfling_m" : "halfling");
  if (/elf/.test(anc)) return fem ? "elf_f" : "elf_m";
  if (age >= 60) return fem ? "elder_f" : "elder_m";
  const knight = p.knight || /knight|squire|soldier/i.test((p.npc && p.npc.occupation) || "") || !!p.order;
  if (knight || hash5(p.name) % 3 === 0) return fem ? "knight_f" : "knight_m";
  return fem ? "noble_f" : "noble_m";
}
function sqPortrait5(p, cls) {
  const k = portraitKey5(p);
  const src = SQ[k] || SQ.noble_m;
  if (!src) return "";
  return '<span class="sqport ' + (cls || "") + '" style="background-image:url(' + src + ')" title="' + esc(p.name) + '"></span>';
}
const _personLineV5 = personLine;
personLine = function(p) {
  const line = _personLineV5(p);
  if (!p) return line;
  if (p === S.ruler) {
    const src = /Matilda/.test(S.ruler.name) ? ART.portrait : (SQ[portraitKey5(Object.assign({}, p, { knight: true }))] || ART.portrait);
    return '<span class="withport rulerport"><span class="sqport tall" style="background-image:url(' + src + ')"></span><span>' + line + '</span></span>';
  }
  return '<span class="withport">' + sqPortrait5(p) + '<span>' + line + '</span></span>';
};

/* foreign ruler portraits inside realm cards */
function rulerKey5(c) {
  if (/crumona/i.test(c.name)) return ["crumona", "Dechard"];
  if (/cataviedo/i.test(c.name)) return ["cataviedo", "Rodbertus"];
  if (/sehlen/i.test(c.name)) return ["sehlen", "Kulrick"];
  if (/ingeralia/i.test(c.name)) return ["ingeralia", "Avol"];
  if (/^delarr/i.test(c.name)) return ["delarr", "Brodum"];
  if (/odanta/i.test(c.name)) return ["odanta", "Jorgol"];
  if (/tarwell/i.test(c.name)) return ["tarwell", "Tarkalar"];
  if (/irith/i.test(c.name)) return ["irith", "Abbadar"];
  if (/havurex/i.test(c.name)) return ["havurex", "Helekan"];
  if (/grove of the first circle/i.test(c.name)) return ["grove", "Matriarch"];
  if (/darazoi/i.test(c.name)) return ["darazoi", "Carius"];
  if (/folone/i.test(c.name)) return ["folone", "Gundir"];
  if (/^fulwood/i.test(c.name)) return ["fulwood", "Ranni"];
  if (/maxral/i.test(c.name)) return ["maxral", "Yandala"];
  if (/^southwall/i.test(c.name)) return ["southwall", "Katia"];
  if (/^suvine/i.test(c.name)) return ["suvine", "Ovar"];
  if (/^triana/i.test(c.name)) return ["triana", "Oliver"];
  if (/league of thorns/i.test(c.name)) return ["thorns", "Nastani"];
  if (/yin borae/i.test(c.name)) return ["yinborae", "Tassilda"];
  if (/^zarde/i.test(c.name)) return ["zarde", "Vivec"];
  if (/barroburg/i.test(c.name)) return ["barroburg", "Dorian"];
  if (/maradan/i.test(c.name)) return ["maradan", "Darvi"];
  if (/^glemes/i.test(c.name)) return ["glemes", "Aloicia"];
  if (/^not county/i.test(c.name)) return ["notcounty", "Vatsynka"];
  if (/^myrfevung/i.test(c.name)) return ["myrfevung", "Elis"];
  if (/^sabral/i.test(c.name)) return ["sabral", "Aelia"];
  if (/^cindervale/i.test(c.name)) return ["cindervale", "Tonja"];
  if (/^subperro/i.test(c.name)) return ["subperro", "Nevary"];
  if (/^lodral/i.test(c.name)) return ["lodral", "Tobias"];
  if (/^nadavka/i.test(c.name)) return ["nadavka", "Gromberder"];
  if (/^pazal/i.test(c.name)) return ["pazal", "Carmen"];
  if (/^granbaaur/i.test(c.name)) return ["granbaaur", "Albriede"];
  return null;
}
const _realmCardV5 = realmCard;
realmCard = function(c, open) {
  let html = _realmCardV5(c, open);
  const k = rulerKey5(c);
  if (k && RULERS5[k[0]]) {
    const r = S.realms[c.id];
    const still = !r || !r.ruler || r.ruler.indexOf(k[1]) >= 0;
    if (still) html = html.replace('<div class="body">', '<div class="body"><div class="rulerfig"><span class="formalport" style="background-image:url(' + RULERS5[k[0]] + ')"></span><span class="rulername">' + esc((r && r.ruler) || c.ruler) + '</span></div>');
  }
  return html;
};

/* painted initials */
function dropCaps5() {
  document.querySelectorAll("main .event .evbody > p").forEach(p => {
    if (p.querySelector(".dropcap")) return;
    const t = p.textContent || "";
    const m = t.match(/^\s*([A-Za-z])/);
    if (!m) return;
    const idx = t.indexOf(m[1]);
    p.innerHTML = esc(t.slice(0, idx)) + '<span class="dropcap">' + esc(m[1]) + '</span>' + esc(t.slice(idx + 1));
  });
  document.querySelectorAll("main section.card > h2").forEach(h => h.classList.add("rubric"));
}
const _renderV5 = render;
render = function() { _renderV5(); dropCaps5(); };


/* keep older and newer saves loadable */
load = function() {
  try {
    const raw = axReadSaved(SAVE_KEY, LEGACY_SAVE_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw);
    if (!s || !s.realms) return false;
    if(AxranScope.blocked(s)){AxranScope.protect(s,SAVE_KEY);return false;} AxranScope.migrate(s); S = s; rngState = s.rng || 3;
    COUNTRIES.forEach(c => { if (c.id !== KUL && !S.realms[c.id]) S.realms[c.id] = { rel: 50, ally: false, rival: false, pact: null, known: false, ruler: c.ruler, reigns: 0, gen: 0 }; });
    ensureV3();
    return true;
  } catch (e) { return false; }
};

const hadSave10 = (() => { try { return !!axReadSaved(SAVE_KEY, LEGACY_SAVE_KEY); } catch (e) { return false; } })();
if (!load()) newGame();
if (!hadSave10) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
render();
