
/* =====================================================================
   v10: title screen, new-reign realm choice, in-game menu, saved reigns
   ===================================================================== */
(function () {
  const SLOTS_KEY = "axran-court-slots-v11";
  const LEGACY_SLOTS_KEY = "axran-court-slots-v1";
  globalThis.openAxranMenu10=()=>showMenu10('pause');
  const HOME = () => (S && S.home && BY_ID[S.home]) ? S.home : KUL;
  const foreign = () => HOME() !== KUL;
  const homeC = () => BY_ID[HOME()];
  const homeName = () => shortName(homeC());
  const seatName = () => { const c = homeC(); return (c.capital && !/^none$/i.test(c.capital)) ? c.capital : c.name; };

  /* ---------------- who can hold a throne ---------------- */
  function throneHolder10(c) {
    if(!c||AxranScope.outside(c.id))return null;
    let r = String(c.ruler || "").trim();
    if (!r) {
      if (/lottery/i.test((c.succession && c.succession.label) || "")) return "The figurehead nobles drawn by lot";
      return null;
    }
    if (/^(none|unknown|contested|scattered|no set ruler)\b/i.test(r)) return null;
    if (/^formerly\.?$/i.test(r)) return null;
    const m = r.match(/current leader is ([^.]+)\.?$/i);
    if (m) r = m[1].trim();
    return r;
  }

  /* ---------------- source notes and spelling in what the player sees ---------------- */
  function griemat10(t) { return String(t).replace(/Greimat/g, "Griemat"); }
  function cleanRulerText10(t) {
    if (typeof t !== "string" || !t) return t;
    let r = t.split("\n")[0];
    r = r.replace(/\s*\(all rulers take on this name\)/gi, "")
         .replace(/\s*\(secured the Kobold vote\)/gi, "")
         .replace(/\s*\(\*\s*The First Council\)/gi, "")
         .replace(/\s*\[(Elf|Shabti|Human|Orc)\]/g, " ($1)");
    return griemat10(r.replace(/[ \t]{2,}/g, " ").trim());
  }
  function cleanLoreText10(t) {
    if (typeof t !== "string" || !t) return t;
    let r = t;
    r = r.replace(/^\s*\*\[Possibly[^\]]*\]\s*\n?/gm, "");
    r = r.replace(/\s*\(note-[^)]*\)/gi, "");
    r = r.replace(/\s*\(You ever play[^)]*\)/gi, "");
    r = r.replace(/\s*\[could be named\]/gi, "");
    r = r.replace(/\s*\(inherited name\)/gi, "");
    r = r.replace(/\s*\[[^\]]*(?:\?|maybe|perhaps)[^\]]*\]/gi, "");
    r = r.replace(/\s*\(working name\)/gi, "");
    r = r.replace(/\(unnamed\)\s*/gi, "");
    r = r.replace(/(\S)\s+\*(?=[A-Z])/g, "$1 ");
    r = r.replace(/\s*\[ex:[^\]]*\]/gi, "");
    r = r.replace(/\[(\d+)\]/g, "$1");
    r = r.replace(/\s*\[gnome\]/gi, "");
    r = r.replace(/\[nephew\?\]/gi, "nephew");
    r = r.replace(/\[attempted\]/gi, "attempted");
    r = r.replace(/\*\(/g, "(").replace(/^\s*\*\s?/gm, "");
    r = r.replace(/\(\*/g, "(").replace(/\*\)/g, ")");
    r = r.replace(/^The notes (?:say|list) (?:the government as|the ruler is) /i, m => m.replace(/^The notes (?:say|list) /i, "").replace(/^./, ch => ch.toUpperCase()));
    r = r.replace(/^the government as /i, "The government is ").replace(/^The government as /i, "The government is ");
    return griemat10(r);
  }
  const RULER_NOTE_RE = /\(all rulers take on this name\)|\(secured the Kobold vote\)|\(\*\s*The First Council\)|is whoever can remember the most titles|\n/i;
  function cleanSavedState10(st) {
    if (!st || typeof st !== "object") return;
    const fixRuler = o => { if (o && typeof o.ruler === "string" && (RULER_NOTE_RE.test(o.ruler) || /Greimat/.test(o.ruler))) o.ruler = cleanRulerText10(o.ruler); };
    if (st.ruler && typeof st.ruler.name === "string") st.ruler.name = cleanRulerText10(st.ruler.name);
    if (Array.isArray(st.reigns)) st.reigns.forEach(x => { if (x && typeof x.name === "string") x.name = cleanRulerText10(x.name); });
    if (st.realms) Object.keys(st.realms).forEach(id => fixRuler(st.realms[id]));
    // text kept inside a save (chronicle lines, a pending event) may carry old spellings or notes
    const walk = (o, depth) => {
      if (!o || typeof o !== "object" || depth > 6) return;
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === "string") {
          if (/Greimat|\(all rulers take on this name\)|\(secured the Kobold vote\)|\(\*The First Council\)|\(\*of Many Faces\)/.test(v))
            o[k] = griemat10(v.replace(/\s*\(all rulers take on this name\)/gi, "").replace(/\s*\(secured the Kobold vote\)/gi, "").replace(/\s*\(\*\s*The First Council\)/gi, "").replace(/\(\*of Many Faces\)/g, "of Many Faces"));
        } else if (v && typeof v === "object") walk(v, depth + 1);
      }
    };
    walk(st, 0);
  }
  (function cleanCountryData10() {
    COUNTRIES.forEach(c => {
      Object.keys(c).forEach(k => {
        if (k === "id" || typeof c[k] !== "string") return;
        if (k === "ruler") c[k] = cleanRulerText10(c[k]);
        else if (k === "name") c[k] = griemat10(c[k].replace(/\(\*of Many Faces\)/, "of Many Faces"));
        else c[k] = cleanLoreText10(c[k]);
        if (/^\s*(TBD|N\/A|\?\?\?)/i.test(c[k]) && k !== "ruler") c[k] = "";
      });
      if (c.succession && typeof c.succession.desc === "string") c.succession.desc = cleanLoreText10(c.succession.desc);
    });
    try {
      if (typeof NPC_DATA !== "undefined" && NPC_DATA.namesrc) Object.keys(NPC_DATA.namesrc).forEach(id => {
        NPC_DATA.namesrc[id] = NPC_DATA.namesrc[id].map(w => typeof w === "string" ? griemat10(w) : w);
      });
    } catch (e) {}
    document.querySelectorAll("svg text, svg tspan").forEach(t => { if (/Greimat/.test(t.textContent)) t.textContent = griemat10(t.textContent); });
    document.querySelectorAll("[title],[aria-label]").forEach(el => {
      ["title", "aria-label"].forEach(a => { const v = el.getAttribute(a); if (v && /Greimat/.test(v)) el.setAttribute(a, griemat10(v)); });
    });
  })();

  /* ---------------- saved reigns ---------------- */
  const archives10 = globalThis.AxranArchive;
  function readSlots10() { return archives10.list(); }
  let archiveBusy10=false;
  function readAuto10() {
    try { const raw = axReadSaved(SAVE_KEY, LEGACY_SAVE_KEY); if (!raw) return null; const s = JSON.parse(raw); return (s && s.realms) ? s : null; } catch (e) { return null; }
  }
  function realmOfSave10(s) { return (s && s.home && BY_ID[s.home]) ? s.home : KUL; }
  const _saveMenu10 = save;
  save = function () {
    if (S && S.home && S.home !== KUL && S.realms) delete S.realms[S.home];
    return _saveMenu10.apply(this, arguments);
  };
  function saveSummary10(s) {
    const c = BY_ID[realmOfSave10(s)];
    return { realm: (s.company ? (s.company.mode === "duvalie" ? "Duvalie’s Road" : s.company.mode === "third" ? "The Third Party" : "Constellation Cavalry") : c.name), ruler: s.company ? (s.company.chapter || (s.company.mode === "third" ? "Heralds’ inquiry" : "Company chronicle")) : (s.ruler && s.ruler.name) || "", date: s.company ? "Season " + s.company.turn : SEASONS[s.season || 0] + ", Year " + (s.year || 1) };
  }
  function fmtWhen10(t) { try { return new Date(t).toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
  async function keepCurrent10(label) {
    await archives10.ready;
    if (!S) return true;
    const slots = readSlots10();
    const protectedAuto=AxranScope.protectedAuto;
    const data = JSON.parse(JSON.stringify(protectedAuto||S)); if(!protectedAuto)data.rng = rngState;
    if(protectedAuto)label="Outside Axran · "+saveSummary10(data).realm;
    // Only identical snapshots are redundant; same turn may contain different decisions.
    if(slots.some(x=>JSON.stringify(x.data)===JSON.stringify(data))){if(protectedAuto)AxranScope.release();return true;}
    const ok=await archives10.add({id:"s"+Date.now()+"-"+Math.random().toString(36).slice(2),name:label,savedAt:Date.now(),auto:true,data});if(ok&&protectedAuto)AxranScope.release();return ok;
  }
  function validSave10(s) { return s && typeof s === "object" && s.realms && typeof s.realms === "object" && s.ruler; }
  function downloadSave10(data) {
    if(!validSave10(data))return;
    const snapshot=JSON.parse(JSON.stringify(data));if(data===S)snapshot.rng=rngState;
    const summary=saveSummary10(snapshot),filename=('Banners of Axran - '+summary.realm+' - '+summary.date).replace(/[^a-zA-Z0-9 _-]/g,'').slice(0,110)+'.json';
    const link=document.createElement("a"),blob=new Blob([JSON.stringify(snapshot)],{type:"application/json"});
    link.href=URL.createObjectURL(blob);link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),1200);
  }
  async function importSaveFile10(file){
    if(!file)return;
    const old=S,oldRng=rngState;let data;
    try{
      if(file.size>50*1024*1024)throw Error('File too large');
      data=JSON.parse(AxranSaveCodec.unpack(await file.text()));
      if(AxranScope.blocked(data)){msg10="This reign belongs to a country outside Axran. Keep this file for an older build.";drawMenu10();return;}
      if(!validSave10(data)||!data.ruler.name||!Number.isFinite(Number(data.turn))||(data.home&&!BY_ID[data.home]))throw Error('Not an Axran save');
    }catch(e){msg10="This is not a valid Banners of Axran save file.";drawMenu10();return;}
    if(S&&(!screenAtStart10||readAuto10())&&!await keepCurrent10("Earlier reign · "+shortName(BY_ID[HOME()]))){msg10="Could not archive the current reign. Download it or remove an old saved reign before importing another.";drawMenu10();return;}
    try{adoptSave10(data);screenAtStart10=false;hideMenu10();render();}
    catch(e){S=old;rngState=oldRng;msg10="This reign could not be opened. Your current reign was retained.";drawMenu10();}
  }
  function adoptSave10(s) {
    if(AxranScope.blocked(s))throw Error("Outside Axran");
    AxranScope.migrate(s);
    S = s; rngState = s.rng || 3;
    try { cleanSavedState10(S); } catch (e) { console.warn(e); }
    const h = HOME();
    COUNTRIES.forEach(c => { if (c.id !== h && !S.realms[c.id]) S.realms[c.id] = { rel: 50, ally: false, rival: false, pact: null, known: false, ruler: c.id === KUL ? "Knight King Matilda the Radiant" : c.ruler, reigns: 0, gen: 0 }; });
    if (h !== KUL) delete S.realms[h];
    ensureV3();
    repairPendingEvent10();
    save();
  }

  /* older saves store a pending event without its choice effects; rebuild them from the event itself */
  function eventGenerators10() {
    const fns = [];
    try { if (typeof EV4 !== "undefined") EV4.forEach(e => fns.push(e.fn)); } catch (e) {}
    try { if (typeof NEW_EVENTS !== "undefined") NEW_EVENTS.forEach(p => fns.push(p[1])); } catch (e) {}
    [typeof evOrderHead !== "undefined" ? evOrderHead : null, typeof evRunawayDaughter !== "undefined" ? evRunawayDaughter : null,
     typeof evCrumona !== "undefined" ? evCrumona : null, typeof evStalemate !== "undefined" ? evStalemate : null,
     typeof evIngeralia !== "undefined" ? evIngeralia : null, typeof evResentment !== "undefined" ? evResentment : null,
     typeof evHorses !== "undefined" ? evHorses : null, typeof evAssassinWhisper !== "undefined" ? evAssassinWhisper : null,
     typeof evKnightLandholders !== "undefined" ? evKnightLandholders : null, typeof evMinorOrders !== "undefined" ? evMinorOrders : null,
     typeof evForeignRumour !== "undefined" ? evForeignRumour : null, typeof evRivalRealm !== "undefined" ? evRivalRealm : null,
     typeof evAllyRequest !== "undefined" ? evAllyRequest : null, typeof evHeirTalk !== "undefined" ? evHeirTalk : null,
     typeof evSuccessionAbroad !== "undefined" ? evSuccessionAbroad : null, typeof evRoads !== "undefined" ? evRoads : null,
     typeof evOutsideThreat !== "undefined" ? evOutsideThreat : null, realmRumourEvent10, homeLoreEvent10].forEach(f => { if (typeof f === "function") fns.push(f); });
    return fns;
  }
  function repairPendingEvent10() {
    if (!S || !S.event || !Array.isArray(S.event.choices)) return;
    if (S.event.axMoment) return;
    if (S.event.choices.every(c => typeof c.apply === "function")) return;
    const want = S.event;
    const labels = want.choices.map(c => c.label).join("|");
    const snapshot = JSON.stringify(S), savedRng = rngState;
    let found = null, loose = null;
    const consider = ev => {
      if (!ev || !Array.isArray(ev.choices) || ev.title !== want.title) return;
      if (!ev.choices.every(c => typeof c.apply === "function")) return;
      if (ev.choices.map(c => c.label).join("|") === labels) { if (!found) found = ev; }
      else if (ev.choices.length === want.choices.length && !loose) loose = ev;
    };
    const fns = eventGenerators10();
    try {
      for (let round = 0; round < 12 && !found; round++) {
        for (const f of fns) { let ev = null; try { ev = f(); } catch (e) { ev = null; } consider(ev); if (found) break; }
      }
    } finally {
      S = JSON.parse(snapshot); rngState = savedRng;
    }
    const src = found || loose;
    S.event.choices.forEach((c, i) => {
      if (typeof c.apply === "function") return;
      const m = src && (src.choices.find(x => x.label === c.label) || src.choices[i]);
      c.apply = (m && typeof m.apply === "function") ? m.apply : function () { log("The matter of \u201c" + want.title + "\u201d was settled."); };
    });
    if (src && src.rumourKey && !S.event.rumourKey) S.event.rumourKey = src.rumourKey;
    save();
  }

  /* ---------------- starting in another realm ---------------- */
  function rivalsOf10(a, b) {
    const A = BY_ID[a], B = BY_ID[b];
    return (A.rivals || []).includes(b) || (B.rivals || []).includes(a);
  }
  function friendlyOf10(a, b) {
    const A = BY_ID[a], B = BY_ID[b];
    return (A.friendly || []).includes(b) || (B.friendly || []).includes(a);
  }
  const _newGameForMenu10 = newGame;
  newGame = function (homeId) {
    if(AxranScope.outside(homeId))throw Error("Outside Axran");
    homeId = homeId && BY_ID[homeId] ? homeId : KUL;
    _newGameForMenu10();
    if (homeId === KUL) { S.home = KUL; save(); return; }
    const c = BY_ID[homeId];
    const realms = {};
    COUNTRIES.forEach((x, i) => {
      if (x.id === homeId) return;
      const rival = rivalsOf10(homeId, x.id);
      let rel = 45 + Math.floor(mulberry(i * 31 + 5)() * 11);
      if (rival) rel = 35;
      if (friendlyOf10(homeId, x.id)) rel = 60;
      realms[x.id] = { rel, ally: false, rival, pact: null, known: rival || friendlyOf10(homeId, x.id),
        ruler: x.id === KUL ? "Knight King Matilda the Radiant" : x.ruler, reigns: 0, gen: 0, lastChange: null };
    });
    S.realms = realms;
    S.home = homeId;
    const who = throneHolder10(c) || c.ruler || "The ruler";
    S.ruler = { name: who, age: RULES.startAge, since: 1, order: null };
    S.reigns = [{ name: who, from: 1, to: null, how: "Starting ruler" }];
    S.house = { betrothal: null, spouse: null, children: [], marriages: 0, siblings: [] };
    S.candidates = []; S.backing = null;
    S.log = [];
    ensureV3();
    S.house.siblings = [];
    log(who + " holds court in " + seatName() + ". The court of " + c.name + " is assembled.");
    save();
  };

  /* load: keep realms consistent with the saved home realm */
  const _loadMenu10 = load;
  load = function () {
    const ok = _loadMenu10();
    if (ok && S) {
      const h = HOME();
      if (h !== KUL) {
        delete S.realms[h];
        if (!S.realms[KUL]) S.realms[KUL] = { rel: 50, ally: false, rival: false, pact: null, known: false, ruler: "Knight King Matilda the Radiant", reigns: 0, gen: 0 };
      }
    }
    if (ok && S) { try { cleanSavedState10(S); } catch (e) { console.warn(e); } }
    return ok;
  };

  /* names and homes of court people follow the home realm */
  const _countryName10 = countryName;
  countryName = function (id) { return _countryName10(id || HOME()); };
  const _genPerson10 = genPerson;
  genPerson = function (age, extra) {
    extra = extra || {};
    if (foreign() && !extra.from) extra = Object.assign({}, extra, { from: HOME() });
    return _genPerson10(age, extra);
  };

  /* ---------------- foreign realms: diplomacy perspective ---------------- */
  realmCard = (function (prev) {
    return function (c, open) {
      if (!foreign()) return prev(c, open);
      const h = HOME();
      if (c.id === h) {
        const dummy = { rel: 50, ally: false, rival: false, pact: null, known: true, ruler: S.ruler.name };
        const had = Object.prototype.hasOwnProperty.call(S.realms, h);
        const old = S.realms[h];
        S.realms[h] = dummy;
        let html;
        try { html = prev(c, open); } finally { if (had) S.realms[h] = old; else delete S.realms[h]; }
        html = html.replace(/<span class="tag[^"]*">[^<]*<\/span>\s*(<span class="tag[^"]*">[^<]*<\/span>\s*)*(?=<\/h4>)/, "");
        html = html.replace("</h4>", '<span class="tag pact">your realm</span></h4>');
        html = html.replace(/<div class="btnrow"><button class="small" data-envoy="[^"]+"[^>]*>[^<]*<\/button><\/div>/, "");
        return html;
      }
      if (c.id === KUL) {
        const kc = Object.assign({}, c, { id: "__kul_as_foreign__" });
        S.realms["__kul_as_foreign__"] = S.realms[KUL] || { rel: 50, known: false };
        let html;
        try { html = prev(kc, open); } finally { delete S.realms["__kul_as_foreign__"]; }
        html = html.replace(/data-rid="__kul_as_foreign__"/, 'data-rid="' + KUL + '"').split("__kul_as_foreign__").join(KUL);
        html = html.replace('<span class="tag pact">your realm</span>', realmTags(KUL));
        if (!/data-envoy=/.test(html)) html = html.replace(/<\/div><\/details>$/, '<div class="btnrow"><button class="small" data-envoy="' + KUL + '" ' + (!canAct() || S.gold < RULES.envoyCost ? "disabled" : "") + '>Send an envoy (' + RULES.envoyCost + ' gold)</button></div></div></details>');
        return html;
      }
      return prev(c, open);
    };
  })(realmCard);

  function withHomeDummy10(fn) {
    if (!foreign()) return fn();
    const h = HOME();
    const had = Object.prototype.hasOwnProperty.call(S.realms, h);
    if (!had) S.realms[h] = { rel: 50, ally: false, rival: false, pact: null, known: true, ruler: S.ruler.name };
    try { return fn(); } finally { if (!had) delete S.realms[h]; }
  }
  const _viewDiplomacy10 = viewDiplomacy;
  viewDiplomacy = function () {
    if (!foreign()) return _viewDiplomacy10();
    const q = ui.dipSearch.toLowerCase();
    let list = COUNTRIES.filter(c => c.id !== HOME());
    if (ui.dipFilter === "known") list = list.filter(c => realm(c.id).known);
    else if (ui.dipFilter === "allies") list = list.filter(c => realm(c.id).ally);
    else if (ui.dipFilter === "rivals") list = list.filter(c => realm(c.id).rival);
    else if (ui.dipFilter === "ties") list = list.filter(c => realm(c.id).pact);
    if (q) list = list.filter(c => (c.name + " " + c.ruler + " " + (realm(c.id).ruler || "")).toLowerCase().includes(q));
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
    + '<p class="note">Known realms include established contacts and courts you have approached. Relations run from 0 to 100. Use Envoy to improve relations for ' + RULES.envoyCost + ' gold and one action. Select Ally when relations are warm; acceptance also depends on prestige. Betrothal requires relations of ' + RULES.pactThreshold + ' or more, no rivalry and an unmarried ruler; complete the wedding under House.</p>'
    + (list.map(c => { const r = realm(c.id); const who = c.id === KUL ? (r.ruler || "Knight King Matilda the Radiant") : (r.ruler || "No recognised sovereign"); return '<div class="row"><span><b>' + esc(c.name) + '</b> ' + realmTags(c.id) + '<br><span class="note">' + esc(who) + (c.group === "Neighbouring states outside Axran" ? " · outside Axran" : "") + '</span>'
        + '<div class="bar"><i style="width:' + r.rel + '%"></i></div></span>'
      + '<span style="text-align:right; min-width: 120px;">' + (r.known ? r.rel : "?") + '<div class="btnrow" style="justify-content:flex-end">'
        + '<button class="small" data-envoy="' + c.id + '" ' + (dis || (S.gold < RULES.envoyCost ? "disabled" : "")) + '>Envoy</button>'
        + (r.ally ? '<button class="small secondary" data-break="' + c.id + '" ' + dis + '>End alliance</button>' : '<button class="small secondary" data-ally="' + c.id + '" ' + dis + '>Ally</button>')
        + (!S.ruler.collectiveOffice && !S.world?.actors[c.id]?.ruler?.collectiveOffice && !S.house.betrothal && !S.house.spouse && r.pact !== "betrothed" && r.pact !== "married" ? '<button class="small secondary" data-betroth="' + c.id + '" ' + dis + '>Betrothal</button>' : "")
        + '<button class="small secondary" data-openrealm="' + c.id + '">Lore</button>'
      + '</div></span></div>'; }).join("") || "<p class='note'>No realms match.</p>")
    + '</section>';
  };
  ["viewMap", "viewIntrigue", "viewHouse", "viewRoads", "viewCourt", "viewCouncil", "viewRealms"].forEach(name => {
    try { const f = eval(name); if (typeof f === "function") { const w = function () { return withHomeDummy10(() => f.apply(this, arguments)); }; eval(name + " = w"); } } catch (e) {}
  });

  /* ---------------- foreign realms: succession ---------------- */
  const _startElection10 = startElection;
  startElection = function (reason) {
    if (!foreign()) return _startElection10(reason);
    if (/stepped down|abdica/i.test(reason || "")) return;
    if (/reached .* council elects/i.test(reason || "")) return;
    succeedForeign10(reason);
  };
  function succeedForeign10(reason) {
    const c = homeC();
    const label = (c.succession && c.succession.label) || "Heir";
    const kids = (S.house.children || []).filter(k => !k.marriedAway).sort((a, b) => personAge(b) - personAge(a));
    const old = S.ruler.name;
    S.reigns[S.reigns.length - 1].to = S.year;
    let heir, how;
    if (/lottery/i.test(label)) { heir = "The figurehead nobles drawn by lot"; how = "Drawn by lot for the year"; }
    else if (kids.length && personAge(kids[0]) >= 16) { heir = kids[0].name; how = "Heir of " + old; }
    else if (kids.length) { heir = kids[0].name; how = "Heir of " + old + ", a child, with the court as regent"; }
    else { heir = countryName(HOME()); how = /elect|contest|trial|chosen/i.test(label) ? "Chosen as successor (" + label.toLowerCase() + ")" : "Successor of " + old; }
    S.ruler = { name: heir, age: kids.length && heir === kids[0].name ? Math.max(1, personAge(kids[0])) : 30 + ri(15), since: S.year, order: null };
    ensurePerson(S.ruler);
    S.reigns.push({ name: heir, from: S.year, to: null, how });
    if (kids.length && heir === kids[0].name) S.house.children = S.house.children.filter(k => k !== kids[0]);
    S.house.spouse = null; S.house.betrothal = null;
    S.election = null;
    log(reason + ". " + heir + " succeeds to the throne of " + c.name + ".");
    save(); render();
  }
  const _yearEnd10 = yearEnd;
  yearEnd = function () {
    const res = _yearEnd10();
    if (foreign() && typeof res === "string" && /council elects/.test(res)) return false;
    return res;
  };

  const _foreignSuccession10 = foreignSuccession;
  foreignSuccession = function () {
    if (!foreign()) return _foreignSuccession10();
    const h = HOME();
    const had = Object.prototype.hasOwnProperty.call(S.realms, h);
    if (!had) S.realms[h] = { rel: 50, ally: false, rival: false, pact: null, known: true, ruler: S.ruler.name, reigns: 0, gen: 0 };
    const logLen = S.log.length;
    try { _foreignSuccession10(); } finally {
      if (!had) {
        // discard any change of ruler rolled for the player's own realm; the player's succession is handled separately
        delete S.realms[h];
      }
    }
    if (!had) {
      const hn = homeName();
      const added = S.log.length - logLen;
      if (added > 0) S.log = S.log.filter((x, i) => i >= added || !(x.m.indexOf(hn) === 0 || /cool|succession|heir|ruler/i.test(x.m) && x.m.indexOf(hn) >= 0));
    }
  };

  /* ---------------- foreign realms: events of the Bastion court stay home ---------------- */
  const BASTION_WORDS = /bastion|kulvarian|varian citadel|order of the|orders\b|knight king|matilda|council of orders|outrider|sabran's chosen/i;
  function eventBlob10(ev) { return ev ? [ev.title, ev.text].concat((ev.choices || []).map(c => c.label)).join(" ") : ""; }
  function realmRumourEvent10() {
    const pool = COUNTRIES.filter(c => c.id !== HOME() && S.realms[c.id] && (c.rumour || c.notes) && !S.usedRumours.includes(c.id));
    if (!pool.length) return null;
    const c = pick(pool); const r = S.realms[c.id];
    const txt = c.rumour && c.rumour.length > 20 ? c.rumour.replace(/\n/g, " ") : "Their news concerns ordinary affairs; they bring no specific rumour. An envoy could learn more about the realm.";
    const cut = txt;
    return E("News from " + shortName(c), "Travellers from " + c.name + " tell the court: " + cut, [
      ch("Send an envoy to learn more (8 gold)", () => { S.gold -= 8; r.known = true; r.rel = clamp(r.rel + 5); log("An envoy went to " + c.name + " to learn more."); }, 8),
      ch("Note it in the court records", () => { r.known = true; log("The news from " + c.name + " was noted. The realm is now listed among known realms."); }),
      ch("Pay it no mind", () => { log("The news from " + c.name + " was ignored."); })
    ], null, c.id);
  }
  function homeLoreEvent10() {
    const c = homeC();
    const bits = [c.notes, c.history, c.culture].filter(Boolean); // Preserve random draw when the former lore fallback would draw.
    if(bits.length)ri(bits.length);
    return E("At the court of " + homeName(), "The court of " + seatName() + " meets to hear petitions from across " + c.name + ". Petitioners await a hearing; the household also suggests hosting an occasion to receive them.", [
      ch("Hear the petitioners", () => { S.prestige = clamp(S.prestige + 1, 0, 9999); log("The petitioners of " + homeName() + " were heard at court."); }),
      ch("Hold a feast for the court (12 gold)", () => { if (S.gold >= 12) { S.gold -= 12; S.prestige = clamp(S.prestige + 3, 0, 9999); log("A feast was held at " + seatName() + "."); } else log("There was not enough gold for a feast."); })
    ]);
  }
  const _makeEvent10 = makeEvent;
  makeEvent = function () {
    if (!foreign()) return _makeEvent10();
    for (let i = 0; i < 30; i++) {
      let ev = null;
      try { ev = _makeEvent10(); } catch (e) { ev = null; }
      if (ev && !BASTION_WORDS.test(eventBlob10(ev)) && !(ev.source && /bastion|kulvarian/i.test(ev.source))) return ev;
    }
    return realmRumourEvent10() || homeLoreEvent10();
  };

  /* ---------------- foreign realms: wording of the court ---------------- */
    function reword10(t) {
    if (!foreign() || !t) return t;
    const hn = homeName(), seat = seatName();
    return t
      .replace(/Knight King Matilda the Radiant holds court in Varian Citadel\. The council of orders is assembled\./g, "")
      .replace(/\bVarian Citadel\b/g, seat)
      .replace(/\bBastion Outriders\b/g, "outriders")
      .replace(/\bthe Bastion's\b/g, hn + "'s")
      .replace(/\bThe Bastion's\b/g, hn + "'s")
      .replace(/\bthe Bastion\b/g, hn)
      .replace(/\bThe Bastion\b/g, hn)
      .replace(/\bKulvarian knights\b/g, "knights of " + hn)
      .replace(/\bA Kulvarian knight\b/g, "A knight of " + hn)
      .replace(/\bKulvarian party\b/g, "party from " + hn)
      .replace(/\bMarshal of the Orders\b/g, "Marshal")
      .replace(/The orders and your allies enjoyed it\./g, "The court and your allies enjoyed it.")
      .replace(/, and the Order of the Dragon enjoyed the boasting\./g, ".")
      .replace(/Every order leaves a little more content\./g, "The court leaves a little more content.");
  }
  const _log10 = log;
  log = function (msg) { return _log10(foreign() ? reword10(msg) : msg); };

  function fixForeignDom10() {
    if (!foreign()) return;
    const hn = homeName();
    const sub = document.querySelector("header .sub");
    if (sub) sub.textContent = homeC().name;
    const rl = document.getElementById("rulerLine");
    if (rl) {
      rl.textContent = axranDisplayCopy(S.ruler.name) + " · " + seatName() + " · age " + S.ruler.age + " · " + dateLabel();
    }
    document.querySelectorAll("#stats .stat").forEach(st => { const s = st.querySelector("span"); if (s && s.textContent === "Council favour") s.textContent = "Court favour"; });
    const port = document.querySelector("header .portrait");
    if (port) {
      const k = rulerKey5(homeC());
      const still = k && S.ruler.name && S.ruler.name.indexOf(k[1]) >= 0;
      if (still && RULERS5[k[0]]) port.style.backgroundImage = "url(" + RULERS5[k[0]] + ")";
      else port.style.backgroundImage = "url(" + (SQ[portraitKey5(Object.assign({}, S.ruler, { knight: false }))] || ART.council) + ")";
      port.title = axranDisplayCopy(S.ruler.name);
    }
    // council tab: the realm's own government and succession
    if (ui.tab === "council") {
      const m = document.getElementById("main");
      const c = homeC();
      const banner = m.querySelector(".axran-realm-banner,.tabart");
      if (banner?.classList.contains("tabart")) { const sp = banner.querySelector("span"); if (sp) sp.textContent = "The court and the succession"; }
      const ev = m.querySelector("section.card.event");
      const keepEvent = ev ? ev.outerHTML : "";
      const st = c.succession || {};
      m.innerHTML = (banner ? banner.outerHTML : "") + keepEvent
        + '<section class="card"><h2>Government</h2><p>' + esc(c.government || "The government of " + c.name + ".") + '</p>'
        + (c.notes ? '<p class="lore">' + esc(c.notes) + '</p>' : "") + '</section>'
        + '<section class="card"><h2>Succession</h2><p><b>' + esc(st.label || "Heir") + '.</b> ' + esc(st.desc || "") + '</p>'
        + '<p>Current ruler: <b>' + esc(S.ruler.name) + '</b>' + (S.ruler.collectiveOffice?', governing body':', age '+S.ruler.age) + '.</p>'
        + '<h3>Reigns so far</h3>' + S.reigns.map(r => '<div class="row"><span>' + esc(r.name) + '<br><span class="note">' + esc(r.how) + '</span></span><span>Year ' + r.from + (r.to ? " to " + r.to : " onward") + '</span></div>').join("")
        + '</section>';
    }
    // diplomacy must not list the player's own realm
    const h = HOME();
    document.querySelectorAll('main [data-envoy="' + h + '"], main [data-ally="' + h + '"], main [data-betroth="' + h + '"]').forEach(b => { const row = b.closest('.row'); if (row) row.remove(); });
    document.querySelectorAll('main select[data-target-for] option[value="' + h + '"]').forEach(o => o.remove());
    if (ui.tab === "diplomacy") {
      const note = [...document.querySelectorAll('main .filters .note')].find(n => /shown/.test(n.textContent));
      if (note) { const n = document.querySelectorAll('main [data-openrealm]').length; note.textContent = n + ' shown'; }
    }
    const tabBtn = document.querySelector('nav.tabs button[data-tab="council"]');
    if (tabBtn) tabBtn.textContent = "Court & Succession";
    // wording across the page
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.tagName)) return;
      if (n.parentNode && n.parentNode.closest && n.parentNode.closest("#menu10")) return;
      const v = n.nodeValue;
      if (n.parentNode && n.parentNode.closest && n.parentNode.closest('details.realm')) return;
      if (!/Bastion|Varian|Outrider|Council favour|Orders?\b|knight company|council of orders|citadel/i.test(v)) return;
      let t = reword10(v)
        .replace(/Every order's favour rises a little\./g, "The court's favour rises a little.")
        .replace(/More knights; Dragoons and Shield approve\./g, "More knights ready for the realm.")
        .replace(/Prestige rises; the Dragon approves\./g, "Prestige rises.")
        .replace(/Orders and allies approve\./g, "The court and allies approve.")
        .replace(/Outriders patrol; safety rises/g, "Patrols ride out; safety rises")
        .replace(/Known realms are those tied to the [^.]*?, plus any you contact\./g, "Known realms are those tied to " + hn + ", plus any you contact.")
        .replace(/Family customs of the Bastion/g, "")
        .replace(/Quiet a rumour that hurts the Bastion\./g, "")
        .replace(/\bThe orders drilled\./g, "The knights drilled.")
        .replace(/\bEnvoy-Captain of the Outriders\b/g, "Envoy-Captain")
        .replace(/, or about a council order\./g, ", or about a member of the court.")
        .replace(/\bthe citadel\b/g, "the castle")
        .replace(/\bThe citadel\b/g, "The castle")
        .replace(/\bcitadel\b/g, "castle");
      if (t !== v) n.nodeValue = t;
    });
    document.querySelectorAll('main .scheme').forEach(sc => { const b = sc.querySelector('b'); if (b && /Sway a council order/.test(b.textContent)) sc.remove(); });
    document.querySelectorAll('main optgroup[label="Council orders"]').forEach(o => o.remove());
    // hide Bastion-only customs and knighting into the orders
    document.querySelectorAll("main section.card").forEach(card => {
      const h = card.querySelector("h2");
      if (h && /Family customs of/.test(h.textContent)) card.remove();
    });
    document.querySelectorAll("main [data-knight], main [data-order-for], main [data-stand]").forEach(el => el.remove());
    document.querySelectorAll("main p.note").forEach(p => { if (/elected monarchy: the council of orders/.test(p.textContent)) p.remove(); });
    document.querySelectorAll("main .tabart span").forEach(sp => { if (/roads of the Bastion/i.test(sp.textContent)) sp.textContent = "The roads of " + hn; });
    // court actions
    if (ui.tab === "court") {
      const hc = document.querySelector('main [data-act="holdCouncil"]');
      if (hc) hc.childNodes[0].nodeValue = "Hold court";
      const sh = document.querySelector('main [data-act="sellHorses"]');
      const exp = String(homeC().export || "").split(/[,\n]/)[0].trim();
      if (sh && !/horse/i.test(exp)) { sh.childNodes[0].nodeValue = "Sell goods"; }
      const dk = document.querySelector('main [data-act="drill"] small');
      if (dk) dk.textContent = "15 gold. More troops ready for the realm.";
      const tt = document.querySelector('main [data-act="tournament"] small');
      if (tt) tt.textContent = "10 gold. Prestige rises.";
    }
  }
  const _houseSummary10 = houseSummary;
  houseSummary = function () {
    let h = _houseSummary10();
    if (!foreign()) return h;
    const c = homeC();
    const st = c.succession || {};
    return h.replace(/<p class="note">The Bastion is an elected monarchy:[\s\S]*?<\/p>/, '<p class="note">Succession in ' + esc(shortName(c)) + ': ' + esc(st.label || "Heir") + '. ' + esc(st.desc || "") + ' Marriage ties are with a realm\'s ruling house.</p>');
  };

  const _personLine10 = personLine;
  personLine = function (p) {
    let line = _personLine10(p);
    if (foreign() && p === S.ruler) {
      const k = rulerKey5(homeC());
      const still = k && S.ruler.name && S.ruler.name.indexOf(k[1]) >= 0;
      const src = still && RULERS5[k[0]] ? RULERS5[k[0]] : (SQ[portraitKey5(Object.assign({}, p, { knight: false }))] || ART.council);
      line = line.replace(/background-image:url\([^)]*\)/, "background-image:url(" + src + ")");
    }
    return line;
  };

  /* =====================================================================
     Menus
     ===================================================================== */
  let menuEl = null;
  let screen = null; // null = playing
  let menuFrom = "main";
  let chosen10 = KUL;
  let pickSearch = "", pickGroup = "", pickPage = 0;
  let msg10 = "";

  function ensureMenuEl() {
    if (menuEl) return menuEl;
    menuEl = document.createElement("div");
    menuEl.id = "menu10";
    menuEl.hidden = true;
    document.body.appendChild(menuEl);
    try { if (typeof ART !== "undefined" && ART.banner) menuEl.style.setProperty("--menu10-bg", "url(" + ART.banner + ")"); } catch (e) {}
    menuEl.addEventListener("click", async e => {if(archiveBusy10)return;const button=e.target.closest("[data-m10]");if(!button||button.disabled)return;archiveBusy10=true;try{await archives10.ready;await onMenuClick10(e);}finally{archiveBusy10=false;}});
    menuEl.addEventListener("input", e => {
      if (e.target.id === "m10search") { pickSearch = e.target.value; pickPage = 0; renderRealmList10(); }
    });
    menuEl.addEventListener("change", e => {
      if (e.target.id === "m10group") { pickGroup = e.target.value; pickPage = 0; renderRealmList10(); }
      if(e.target.id==="m10-import-file"&&!archiveBusy10){archiveBusy10=true;const file=e.target.files?.[0];archives10.ready.then(()=>importSaveFile10(file)).finally(()=>{archiveBusy10=false;});}
    });
    return menuEl;
  }
  function showMenu10(which, from) {
    ensureMenuEl();
    screen = which;
    if (from) menuFrom = from;
    msg10 = "";
    menuEl.hidden = false;
    document.body.classList.add("menu10open");
    drawMenu10();
    try { hideContributors10(); } catch (e) {}
    menuEl.scrollTop = 0;
  }
  function hideMenu10() {
    if (!menuEl) return;
    screen = null;
    menuEl.hidden = true;
    document.body.classList.remove("menu10open");
  }
  const soon = ' <span class="m10soon">Coming soon</span>';
  function titleBlock10() {
    return '<h1 class="m10title">Banners of Axran</h1><div class="m10rule"><i></i></div>';
  }
  function drawMenu10() {
    let inner = "";
    if (screen === "main") inner = mainMenuHtml10();
    else if (screen === "campaigns") inner = campaignSelectHtml10();
    else if (screen === "new") inner = newGameHtml10();
    else if (screen === "realm-map") inner = realmMapHtml10();
    else if (screen === "load") inner = loadHtml10();
    else if (screen === "pause") inner = pauseHtml10();
    else if (screen === "options") inner = optionsHtml10();
    else if (screen === "switch") inner = newGameHtml10(true);
    menuEl.innerHTML = '<div class="m10wrap' + (screen === "main" ? ' m10gift' : '') + '">' + (screen === "main" ? '<figure class="m10cover"><img src="assets/banners-cover.jpg" alt="Matilda the Radiant and the Constellation Cavalry in the Fractured Empire"><figcaption>A chronicle of the Fractured Empire</figcaption></figure>' : '') + inner + '</div>';
    if (screen === "new" || screen === "switch") renderRealmList10();
    const D=globalThis.AxranDifficulty;if(D&&(screen==="campaigns"||screen==="options")){const active=screen==="options"&&menuFrom==="pause"&&S?.world;D.bind(menuEl,active?D.read(S.world):D.selection(),value=>{if(active){D.apply(S.world,value);save();}});}
  }
  function mainMenuHtml10() {
    const has = !!readAuto10() || readSlots10().length > 0;
    return '<div class="m10panel">' + titleBlock10()
      + '<div class="m10list">'
      + '<button class="m10btn primary" data-m10="continue" ' + (readAuto10()&&!AxranScope.blocked(readAuto10()) ? "" : "disabled") + '>Continue</button>'
      + '<button class="m10btn" data-m10="new">New Game</button>'
      + '<button class="m10btn" data-m10="load" data-from="main">Load Game</button>'
      + '<button class="m10btn" data-m10="options" data-from="main">Options</button>'
      + '<hr class="m10sep">'
      + '<button class="m10btn" disabled aria-disabled="true">Multiplayer' + soon + '</button>'
      + '<button class="m10btn" disabled aria-disabled="true">Host Game' + soon + '</button>'
      + '<button class="m10btn" disabled aria-disabled="true">Join Game' + soon + '</button>'
      + '</div><p class="m10msg">' + esc(msg10) + '</p></div>';
  }
  function pauseHtml10() {
    const sm = saveSummary10(S);
    return '<div class="m10panel">'
      + '<h2 class="m10h">' + esc(sm.realm) + '</h2><p class="m10sub">' + esc(sm.ruler) + ' · ' + esc(sm.date) + '</p>'
      + '<div class="m10list">'
      + '<button class="m10btn primary" data-m10="resume">Resume</button>'
      + '<button class="m10btn" data-m10="save">Save Game</button>'
      + '<button class="m10btn" data-m10="download-current">Download save file</button>'
      + '<button class="m10btn" data-m10="load" data-from="pause">Load Game</button>'
      + '<button class="m10btn" disabled aria-disabled="true">Open for Multiplayer' + soon + '</button>'
      + '<button class="m10btn" data-m10="options" data-from="pause">Options</button>'
      + '<button class="m10btn" data-m10="switch">Switch Character</button>'
      + '<hr class="m10sep">'
      + '<button class="m10btn" data-m10="tomain">Main Menu</button>'
      + '</div><p class="m10msg">' + esc(msg10) + '</p></div>';
  }
  function loadHtml10() {
    const auto = readAuto10();
    const slots = readSlots10();
    let rows = "";
    if (auto) {
      const s = saveSummary10(auto);
      rows += '<div class="m10save"><div class="m10si"><b>Latest reign · ' + esc(s.realm) + '</b><small>' + esc(s.ruler) + ' · ' + esc(s.date) + (AxranScope.blocked(auto)?' · Outside Axran (download only)':'') + '</small></div>'
        + '<div class="m10sb"><button data-m10="loadauto"' + (AxranScope.blocked(auto)?' disabled title="Outside Axran; download only"':'') + '>Load</button><button class="secondary" data-m10="download-auto">Download</button></div></div>';
    }
    slots.forEach(sl => {
      const s = saveSummary10(sl.data || {});
      rows += '<div class="m10save"><div class="m10si"><b>' + esc(sl.name || s.realm) + '</b><small>' + esc(s.realm) + ' · ' + esc(s.ruler) + ' · ' + esc(s.date) + (sl.savedAt ? " · " + esc(fmtWhen10(sl.savedAt)) : "") + (AxranScope.blocked(sl.data)?' · Outside Axran (download only)':'') + '</small></div>'
        + '<div class="m10sb"><button data-m10="loadslot" data-id="' + esc(sl.id) + '"' + (AxranScope.blocked(sl.data)?' disabled title="Outside Axran; download only"':'') + '>Load</button><button class="secondary" data-m10="download-slot" data-id="' + esc(sl.id) + '">Download</button><button class="secondary" data-m10="delslot" data-id="' + esc(sl.id) + '">Delete</button></div></div>';
    });
    if (!rows) rows = '<p class="m10empty">No saved reigns yet.</p>';
    return '<div class="m10panel wide"><h2 class="m10h">Load Game</h2><div class="m10rule"><i></i></div>'
      + '<div class="m10list">' + rows + '</div>'
      + '<div class="m10row"><label class="m10-import">Import save file <input type="file" id="m10-import-file" accept=".json,application/json"></label><button class="m10btn" data-m10="back">Back</button></div>'
      + '<p class="m10msg">' + esc(msg10 || archives10.warning) + '</p></div>';
  }
  function optionsHtml10(){const D=globalThis.AxranDifficulty,active=menuFrom==="pause"&&S?.world;return '<div class="m10panel"><h2 class="m10h">Options</h2><p class="m10sub">'+(active?'Adjust this campaign’s costs, foreign activity and danger. Changes are saved immediately.':'Choose a preset or adjust its sliders for your next campaign.')+'</p>'+D.panel(active?D.read(S.world):D.selection())+'<button class="m10btn primary" data-m10="options-back">Back</button></div>';}
  function campaignSelectHtml10() {
    return '<div class="m10panel"><h2 class="m10h">Choose your campaign</h2><div class="m10rule"><i></i></div>'+globalThis.AxranDifficulty.panel(globalThis.AxranDifficulty.selection(),true)+'<div class="m10list">'
      + '<button class="m10btn primary" data-m10="realm-start">Rule a realm<small>Choose a nation and govern its court through successive reigns.</small></button>'
      + '<button class="m10btn" data-m10="cavalry">The Constellation Cavalry<small>Begin with Duvalie’s Road and follow the fellowship to Oprana, Sabral and the Crimson Peaks.</small></button>'
      + '<button class="m10btn" data-m10="third">The Third Party<small>Freelance historical, theological and arcane investigations.</small></button>'
      + '<button class="m10btn" data-m10="back">Back</button></div><p class="m10msg">' + esc(msg10) + '</p></div>';
  }
  let mapScale10=1;
  function realmMapHtml10() {
    const points=globalThis.AXRAN_MAP_INDEX||{},G=globalThis.AXRAN_POLITICAL_GEOMETRY||{},current=BY_ID[chosen10],marked=points[chosen10]||[];
    const political=Object.entries(G).filter(([id])=>BY_ID[id]).map(([id,g])=>'<path role="button" tabindex="0" aria-label="'+esc(BY_ID[id].name)+'" data-m10="map-territory" data-id="'+esc(id)+'" d="'+g.d+'" fill="'+g.color+'" fill-opacity=".74" fill-rule="evenodd" stroke="'+(chosen10===id?'#f6cf6e':'#eee5d5')+'" stroke-width="'+(chosen10===id?18:5)+'"><title>'+esc(BY_ID[id].name)+'</title></path>').join('');
    const labels=Object.entries(points).flatMap(([id,locs])=>locs.map(p=>'<g tabindex="0" role="button" aria-label="'+esc(BY_ID[id].name)+'" data-m10="map-region" data-id="'+esc(id)+'"><title>'+esc(BY_ID[id].name)+'</title><rect x="'+(p.x-Math.max(120,p.label.length*15))+'" y="'+(p.y-52)+'" width="'+(2*Math.max(120,p.label.length*15))+'" height="104" rx="18" fill="'+(chosen10===id?'rgba(250,213,106,.35)':'transparent')+'" stroke="'+(chosen10===id?'#ffd56b':'transparent')+'" stroke-width="16"/></g>')).join('');
    return '<div class="m10panel wide"><h2 class="m10h">Choose a realm on the map</h2><p class="m10sub">Click the territory or its label to choose a ruler. The Forgotten Principality is a wandering realm and is only in the list.</p>'
      + '<div class="btnrow"><button class="small secondary" data-m10="map-out">−</button><button class="small secondary" data-m10="map-in">+</button><button class="small secondary" data-m10="map-fit">Fit</button></div>'
      + '<div class="m10-map-scroll"><div class="m10-map-stage" style="width:'+Math.round(mapScale10*100)+'%"><img src="'+LAYER_TERRAIN+'" alt="Terrain map of Axran">'+(political?'<div class="m10-map-geometry"><svg viewBox="0 0 '+MW+' '+MH+'" xmlns="http://www.w3.org/2000/svg">'+political+'</svg></div>':'<img class="m10-map-political" src="'+LAYER_POLITICAL+'" alt="Political map">')+'<div class="m10-map-layer">'+LAYER_NAMES+'</div><div class="m10-map-hit"><svg viewBox="0 0 '+MW+' '+MH+'" xmlns="http://www.w3.org/2000/svg">'+labels+'</svg></div></div></div>'
      + '<div class="m10detail" id="m10detail">'+detailHtml10()+'</div>'
      + '<div class="m10startbar"><button class="m10btn" data-m10="back">Realm list</button><button class="m10btn primary" data-m10="start" id="m10start" '+(throneHolder10(current)?'':'disabled')+'>Begin reign</button></div></div>';
  }
  function newGameHtml10(switching) {
    const groups = [...new Set(COUNTRIES.map(c => c.group))];
    return '<div class="m10panel wide"><h2 class="m10h">' + (switching ? "Switch Character" : "New Game") + '</h2><div class="m10rule"><i></i></div>'
      + '<p class="m10sub">' + (switching ? "Choose a different playable ruler. Your current reign is archived before the switch; download a save file for a portable backup." : "Select a realm to review its ruler, succession and starting conditions, then choose Begin reign.") + '</p>'
      + '<div class="btnrow"><button class="small secondary" data-m10="realm-map">Choose on the map</button><button class="small secondary" data-m10="realm-roll">Roll a realm</button></div>'
      + '<div class="m10choose"><div>'
      + '<div class="m10filters"><input type="search" id="m10search" placeholder="Search realms or rulers" value="' + esc(pickSearch) + '">'
      + '<select id="m10group"><option value="">All regions</option>' + groups.map(g => '<option ' + (pickGroup === g ? "selected" : "") + '>' + esc(g) + '</option>').join("") + '</select></div>'
      + '<div class="m10realms" id="m10realms"></div></div>'
      + '<div class="m10detail" id="m10detail"></div></div>'
      + '<div class="m10startbar"><button class="m10btn" data-m10="back">' + (switching ? "Back" : "Back") + '</button><button class="m10btn primary" data-m10="start" id="m10start">Begin reign</button></div>'
      + '<p class="m10msg">' + esc(msg10) + '</p></div>';
  }
  function realmListHtml10() {
    const q = pickSearch.toLowerCase();
    let list = COUNTRIES.filter(c=>!!throneHolder10(c));
    if (pickGroup) list = list.filter(c => c.group === pickGroup);
    if (q) list = list.filter(c => (c.name + " " + (c.ruler || "") + " " + (c.capital || "")).toLowerCase().includes(q));
    const grouped = [...new Set(list.map(c => c.group))].sort((a,b)=>a===BY_ID[KUL].group?-1:b===BY_ID[KUL].group?1:a.localeCompare(b));
    const sorted = grouped.flatMap(g => list.filter(c => c.group === g).sort((a,b)=>(a.id===KUL?-1:b.id===KUL?1:a.name.localeCompare(b.name))));
    const pageSize = 8, pages = Math.max(1, Math.ceil(sorted.length / pageSize));
    pickPage = Math.min(pages - 1, Math.max(0,pickPage));
    list = sorted.slice(pickPage*pageSize, (pickPage+1)*pageSize);
    const groups = [...new Set(list.map(c => c.group))];
    let html = "";
    groups.forEach(g => {
      html += '<div class="m10grp">' + esc(g) + '</div>';
      const cs = list.filter(c => c.group === g).sort((a, b) => (a.id === KUL ? -1 : b.id === KUL ? 1 : a.name.localeCompare(b.name)));
      cs.forEach(c => {
        const who = throneHolder10(c);
        html += '<button class="m10realm' + (c.id === chosen10 ? " on" : "") + (who ? "" : " noruler") + '" data-m10="pick" data-id="' + c.id + '"><b>' + esc(c.name) + '</b><small>' + esc(who || "") + (who && c.capital ? " · " : "") + esc(c.capital && !/^none$/i.test(c.capital) ? c.capital : "") + '</small></button>';
      });
    });
    return sorted.length ? html + '<div class="m10pager"><button class="small secondary" data-m10="realm-prev" '+(pickPage===0?'disabled':'')+'>Previous</button><span>'+ (pickPage*pageSize+1)+'–'+Math.min(sorted.length,(pickPage+1)*pageSize)+' of '+sorted.length+'</span><button class="small secondary" data-m10="realm-next" '+(pickPage+1>=pages?'disabled':'')+'>Next</button></div>' : '<p class="m10empty">No realms match.</p>';
  }
  function detailHtml10() {
    const c = BY_ID[chosen10];
    const who = throneHolder10(c);
    const k = rulerKey5(c);
    let port = "";
    if (globalThis.AXRAN_ART?.manifest?.rulers[c.id]) port = '<span class="formalport10" style="background-image:url(' + esc(globalThis.AXRAN_ART.manifest.rulers[c.id].file) + ')"></span>';
    else if (c.id === KUL) port = '<span class="formalport10" style="background-image:url(' + ART.portrait + ')"></span>';
    else if (k && RULERS5[k[0]]) port = '<span class="formalport10" style="background-image:url(' + RULERS5[k[0]] + ')"></span>';
    const kv = [["Ruler", who || "No ruler"], ["Capital", c.capital && !/^none$/i.test(c.capital) ? c.capital : ""], ["Government", c.government && !/^none$/i.test(c.government) ? c.government : ""], ["Peoples", c.species], ["Succession", c.succession ? c.succession.label : ""]].filter(x => x[1]);
    const lore = String(c.notes || c.history || "").trim();
    return port + '<h3>' + esc(c.name) + '</h3>'
      + (c.id === KUL ? '<p class="note" style="margin:0">The traditional starting court.</p>' : "")
      + '<div class="m10kv">' + kv.map(([a, b]) => '<div>' + a + '</div><div>' + esc(b) + '</div>').join("") + '</div>'
      + (lore ? '<div class="m10lore">' + esc(lore.length > 700 ? lore.slice(0, 697).replace(/\s+\S*$/, "") + "…" : lore) + '</div>' : "")
      + (!who ? '<p class="note" style="margin-top:8px">'+esc(globalThis.AxranWorld?.territoryRule(c)?.kind||'No recognised sovereign')+'. '+esc(globalThis.AxranWorld?.territoryRule(c)?.note||'No throne to take here.')+'</p>' : "");
  }
  function renderRealmList10() {
    const l = document.getElementById("m10realms"), d = document.getElementById("m10detail");
    if (l) l.innerHTML = realmListHtml10();
    if (d) d.innerHTML = detailHtml10();
    const st = document.getElementById("m10start");
    if (st) st.disabled = !throneHolder10(BY_ID[chosen10]);
    try { hideContributors10(); } catch (e) {}
  }

  async function beginReign10(id) {
    if (!throneHolder10(BY_ID[id])) return;
    if (S && (!screenAtStart10 || readAuto10()) && await keepCurrent10("Earlier reign · " + saveSummary10(S).realm) === false) { msg10="Storage is full; export your reign before starting another.";drawMenu10();return; }
    newGame(id);
    globalThis.AxranDifficulty?.apply(S.world,globalThis.AxranDifficulty.selection());save();
    ui.tab = "court";
    hideMenu10();
    screenAtStart10 = false;
    render();
    window.scrollTo({ top: 0 });
  }
  let screenAtStart10 = true;

  async function onMenuClick10(e) {
    const b = e.target.closest("[data-m10]");
    if (!b || b.disabled) return;
    const a = b.dataset.m10;
    if ((a === "cavalry" || a === "company" || a === "duvalie" || a === "origin" || a === "third") && globalThis.startAxranCompany) { if (S && (!screenAtStart10 || readAuto10()) && await keepCurrent10("Earlier campaign · " + saveSummary10(S).realm) === false) { msg10="Storage is full; export your reign before starting another.";drawMenu10();return; } newGame(KUL);globalThis.startAxranCompany(a);globalThis.AxranDifficulty?.apply(S.world,globalThis.AxranDifficulty.selection());save();hideMenu10();screenAtStart10=false;render();return; }
    if (a === "continue") { const s = readAuto10(); if (!s||AxranScope.blocked(s)) return; if (screenAtStart10 || !S) { adoptSave10(s); } hideMenu10(); render(); return; }
    if(a==="options"){showMenu10("options",b.dataset.from||screen);return;}
    if(a==="options-back"){showMenu10(menuFrom==="pause"?"pause":"main");return;}
    if (a === "new") { showMenu10("campaigns", "main"); return; }
    if (a === "realm-start") { chosen10 = KUL; pickSearch = ""; pickGroup = ""; pickPage = 0; showMenu10("new", "campaigns"); return; }
    if(a==="realm-roll"){
      const eligible=COUNTRIES.filter(c=>!!throneHolder10(c));
      if(!eligible.length)return;
      const pool=eligible.length>1?eligible.filter(c=>c.id!==chosen10):eligible;
      chosen10=pool[Math.floor(Math.random()*pool.length)].id;pickSearch=BY_ID[chosen10].name;pickGroup="";pickPage=0;drawMenu10();return;
    }
    if(a==="realm-map"){mapScale10=1;showMenu10("realm-map","new");return;}
    if(a==="map-region"||a==="map-territory"){chosen10=b.dataset.id;drawMenu10();return;}
    if(a==="map-in"||a==="map-out"||a==="map-fit"){mapScale10=a==="map-fit"?1:Math.max(1,Math.min(4,mapScale10*(a==="map-in"?1.4:1/1.4)));drawMenu10();return;}
    if (a === "load") { showMenu10("load", b.dataset.from || screen); return; }
    if (a === "back") { showMenu10(screen === "load" ? menuFrom : (screen === "switch" ? "pause" : screen === "realm-map" ? "new" : screen === "new" ? "campaigns" : "main")); return; }
    if (a === "resume") { hideMenu10(); return; }
    if (a === "download-current") {downloadSave10(S);return;}
    if (a === "download-auto") {downloadSave10(readAuto10());return;}
    if (a === "download-slot") {const saved=readSlots10().find(x=>x.id===b.dataset.id);if(saved)downloadSave10(saved.data);return;}
    if (a === "save") {
      save();
      const sm = saveSummary10(S);
      msg10 = await archives10.add({ id: "s" + Date.now()+"-"+Math.random().toString(36).slice(2), name: sm.realm + " · " + sm.date, savedAt: Date.now(), auto: false, data: JSON.parse(JSON.stringify(S)) }) ? "Reign saved." : archives10.warning;
      drawMenu10();
      return;
    }
    if (a === "switch") { chosen10 = HOME(); pickSearch = ""; pickGroup = ""; pickPage = 0; showMenu10("switch", "pause"); return; }
    if (a === "tomain") { save(); screenAtStart10 = true; showMenu10("main"); return; }
    if (a === "realm-prev" || a === "realm-next") {pickPage += a==="realm-prev"?-1:1;renderRealmList10();return;}
    if (a === "pick") { chosen10 = b.dataset.id; renderRealmList10(); const d = document.getElementById("m10detail"); if (d && window.innerWidth <= 760 && screen) d.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    if (a === "start") { await beginReign10(chosen10); return; }
    if (a === "loadauto") { const s = readAuto10(); if (!validSave10(s)||AxranScope.blocked(s)) return; if (S && (!screenAtStart10 || readAuto10()) && !await keepCurrent10("Earlier reign · " + shortName(BY_ID[HOME()]))) { msg10="Could not archive the current reign. Download it or remove an old saved reign before loading another.";drawMenu10();return; } adoptSave10(s); screenAtStart10 = false; hideMenu10(); render(); return; }
    if (a === "loadslot") {
      const sl = readSlots10().find(x => x.id === b.dataset.id);
      if (!sl || !validSave10(sl.data)||AxranScope.blocked(sl.data)) return;
      if (S && (!screenAtStart10 || readAuto10()) && !await keepCurrent10("Earlier reign · " + shortName(BY_ID[HOME()]))) { msg10="Could not archive the current reign. Download it or remove an old saved reign before loading another.";drawMenu10();return; }
      adoptSave10(JSON.parse(JSON.stringify(sl.data))); screenAtStart10 = false; hideMenu10(); render(); return;
    }
    if (a === "delslot") { if(!await archives10.remove(b.dataset.id))msg10=archives10.warning; drawMenu10(); return; }
  }

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (screen === null) { if (S) showMenu10("pause"); }
    else if (screen === "pause") hideMenu10();
    else if (screen === "load") showMenu10(menuFrom);
    else if (screen === "new") showMenu10("main");
    else if (screen === "switch") showMenu10("pause");
  });

  /* menu button in the tab bar, and header / wording fixes after each render */
  const _renderMenu10 = render;
  render = function () {
    _renderMenu10.apply(this, arguments);
    const tabs = document.getElementById("tabs");
    if (tabs && !tabs.querySelector(".menu10btn")) {
      const b = document.createElement("button");
      b.className = "menu10btn";
      b.type = "button";
      b.textContent = "Game menu"; b.title = "Save, load, options, or return to title"; b.setAttribute("aria-label","Game menu");
      b.onclick = () => showMenu10("pause");
      tabs.appendChild(b);
    }
    try { fixForeignDom10(); } catch (e) { console.warn(e); }
  };

  /* chronicle: starting a new game returns to the realm choice */
  const _doAct10 = doAct;
  doAct = function (a) {
    if (a === "newGame") { chosen10 = HOME(); showMenu10("campaigns", "main"); return; }
    return _doAct10(a);
  };

  const _renderNotes10 = render;
  render = function () {
    const out = _renderNotes10.apply(this, arguments);
    try {
      document.querySelectorAll("svg text, svg tspan").forEach(t => { if (/Greimat/.test(t.textContent)) t.textContent = griemat10(t.textContent); });
      document.querySelectorAll("#menu10 *, main *").forEach(el => {
        if (el.children.length === 0 && el.childNodes.length === 1 && el.firstChild.nodeType === 3 && /Greimat/.test(el.firstChild.nodeValue)) el.firstChild.nodeValue = griemat10(el.firstChild.nodeValue);
      });
    } catch (e) {}
    return out;
  };

  /* contributor names are not shown: realm lists are grouped without their headings, and contributor filters are dropped */
  const CONTRIBUTOR10 = /^(Ian|Alistair|Chris|Kara|Ivan|Tepper)( \(\d+\))?$/;
  function hideContributors10() {
    document.querySelectorAll(".m10grp, main h3, main option, #menu10 option").forEach(el => {
      if (CONTRIBUTOR10.test(el.textContent.trim())) el.hidden = true;
    });
  }
  const _renderGb1 = render;
  render = function () {
    const out = _renderGb1.apply(this, arguments);
    try { hideContributors10(); } catch (e) {}
    return out;
  };
  document.addEventListener("click", () => setTimeout(() => { try { hideContributors10(); } catch (e) {} }, 0));
  document.addEventListener("input", () => setTimeout(() => { try { hideContributors10(); } catch (e) {} }, 0));

  /* boot: the game opens on the title screen */
  try { if (S) cleanSavedState10(S); } catch (e) { console.warn(e); }
  try { repairPendingEvent10(); } catch (e) { console.warn(e); }
  render();
  showMenu10("main");
  archives10.ready.then(()=>{if(screen==="main"||screen==="load")drawMenu10();});
})();
