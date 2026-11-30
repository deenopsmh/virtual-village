// Peter's "Roam changes to 2000s SIDEVIEWS list 29 November 2026.docx", applied to
// data/roam-content.csv. Mostly 2000s nesting: secondary views move under the view they belong to
// and leave the path's own "Things to do here". Where a 2000s view is the same place as a 2020s
// view, its ID is renamed to the 2020s ID (same ID = time-warp twin). New rows are appended.
// Photo IDs are copies in "VV3 site images/Roam 2000s" (Peter's own Drive files aren't public).
// Run once: node scripts/roam/import-peter-doc/apply-nov29.mjs   (then push the CSV to the Sheet)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsv, toCsv } from "../csv.mjs";
import { COLUMNS } from "../schema.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const FILE = path.join(ROOT, "data/roam-content.csv");
const rows = parseCsv(fs.readFileSync(FILE, "utf8"));
const log = [];
const NOTE = "Peter, 29 Nov 2026";

const find = (id, era = "2000s") => {
  const r = rows.find((x) => x.ID === id && x.Era === era);
  if (!r) throw new Error(`row not found: ${id} (${era})`);
  return r;
};
const set = (id, changes, era = "2000s") => {
  const r = find(id, era);
  for (const [k, v] of Object.entries(changes)) r[k] = v;
  log.push(`${id} (${era}): ${Object.keys(changes).join(", ")}`);
};
const photo = (driveId, title) => ({ "Image IIIF ID": "", "Image Local": "", "Image Drive ID": driveId, "Image Title": title, "Focus Point": "" });
// Move a view under another one; nested views are side views.
const nest = (id, parent, order, era = "2000s") => set(id, { "Parent ID": parent, Order: String(order), Type: "side-view" }, era);
const order = (id, n, era = "2000s") => set(id, { Order: String(n) }, era);
// Rename a 2000s ID (to its 2020s twin's ID); children follow.
const rename = (from, to, era = "2000s") => {
  if (rows.some((x) => x.ID === to && x.Era === era)) throw new Error(`already exists: ${to} (${era})`);
  find(from, era).ID = to;
  for (const r of rows) if (r.Era === era && r["Parent ID"] === from) r["Parent ID"] = to;
  log.push(`rename ${from} -> ${to} (${era})`);
};
const blank = Object.fromEntries(COLUMNS.map((c) => [c, ""]));
const add = (row) => {
  if (rows.some((x) => x.ID === row.ID && x.Era === "2000s")) throw new Error(`already exists: ${row.ID}`);
  rows.push({ ...blank, Era: "2000s", Path: row.ID.split("/")[0], Type: "side-view", Notes: NOTE, ...row });
  log.push(`+ ${row.ID}: ${row.Label}`);
};

// Photos (copies in "VV3 site images/Roam 2000s")
const P = {
  bike: photo("18FVjUttA-yLWCEKbY7msscqdd9L4ZRXq", "A to Bhabhua Malik Sharma and son at bike repair shop 2000s"),
  puja: photo("1gMkyYNWgNNznC7G9uGyq424nPMxyeRiG", "A to Bhabhua Malik Sharma does puja 2000s"),
  carpenter: photo("1wYRwlZgBBkNQMsYa6ZPMthcQiI7hnyhQ", "EE to FF carpenter 2000s"),
  bharataMata: photo("1BD3BywGvH21IJOA5-KIfU9x2t0xbKkJi", "AA to D Bharata Mata on cloth store's wall bw TEMP 2000s"),
  chaiEnter: photo("1vzmaE0tZLozHjZExvnhWor68ioHi74Ji", "AA to D chai shop enter TEMP 2000s"),
  chaiInterior: photo("1fxHIPAv90G8PyIHaUspiVxjyb4eNFfI7", "AA to D chai shop interior TEMP 2000s"),
  oxen: photo("17SWsUwa7EtihhliEqo12ELQMHMgA269a", "E to south two oxen teams 1990s"),
  harvest: photo("1nm2QG4jaQvmn2LJWL5gJtfkoTniWChi_", "E to south harvest 1990s"),
  aerial: photo("17QlAmx7yLTNDB410rcxZNYBkj1J2tE9H", "E to south aerial view 1990s"),
  yunaniSign: photo("16QN7ViUfOV3eN5kn2X7O1YyIgUfDbc2J", "D to G Yunani doctor sign 2000s"),
  pappu: photo("12yRjAs7VOtZ-lg370c2dvb42atWqZ9HW", "G to K Pappu's chai dukhan 2000s"),
  pappuEnter: photo("1B-c5YJa8U-smCKUw4HFrjO2O43bPlj-C", "G to K Pappu's chai dukhan enter 2000s"),
  pappuAltar: photo("1OqoCBXtfOs8mrq3ibrQ5Pn3VkZj8sKpA", "G to K Pappu's chai dukhan altar 2000s"),
  pappuPoster: photo("1HXoqGG7RwOAW32_TS4NbviNe05dW_QPE", "G to K Pappu's chai dukhan poster 2000s"),
  familyMasjid: photo("1xAczleY113lMR6O1-YYd49bxA7xBKdbR", "M to N family masjid exterior oblong 1990s"),
  familyMasjidEnter: photo("1Me7t8Y0SkoZfh9Rkam0B7a2V8ULgFbOx", "N family masjd enter 2000s"),
  cosmetics: photo("1gOhOK-SeFDXjg1eCmft-oWjNAZeJYD_o", "DD to N cosmetic vendor detail 1990s"),
};

// --- A to Bhabhua --------------------------------------------------------------
set("A-to-Bhabua/get-your-bike-repaired", P.bike);
set("A-to-Bhabua/see-malik-do-puja", P.puja);

// --- A to B and B to A ---------------------------------------------------------
for (const p of ["A-to-B", "B-to-A"]) {
  nest(`${p}/buy-some-tools`, `${p}/see-a-roadside-tool-maker-and-seller`, 1);
  rename(`${p}/see-sri-gauri-shankar-mahadev-mandir-temple`, `${p}/mahadev-mandir`); // same temple as 2020s
  nest(`${p}/see-the-mandir-and-an-open-well`, `${p}/mahadev-mandir`, 1);
  nest(`${p}/see-a-visual-expression-of-islamic-practice`, `${p}/cemetery`, 2);
  nest(`${p}/see-a-mark-of-devotion`, `${p}/see-the-construction-of-sufi-mazars-tombs`, 1);
  // path list: tool maker, temple, Sufi tombs (right below the temple), fields, construction
  order(`${p}/see-a-roadside-tool-maker-and-seller`, 1);
  order(`${p}/mahadev-mandir`, 2);
  order(`${p}/cemetery`, 3);
  order(`${p}/fields`, 4);
  order(`${p}/see-the-construction-of-sufi-mazars-tombs`, 5);
}

// --- FF to EE and EE to FF -----------------------------------------------------
for (const p of ["FF-to-EE", "EE-to-FF"]) {
  nest(`${p}/enter-agrawal-studio`, `${p}/agrawal-studio`, 2);
  nest(`${p}/use-the-stores-telecommunications`, `${p}/agrawal-studio`, 3);
  nest(`${p}/buy-a-devotional-item`, `${p}/agrawal-studio`, 4);
  set(`${p}/visit-a-carpentry-shop`, P.carpenter);
}

// --- EE to C and C to EE -------------------------------------------------------
for (const p of ["EE-to-C", "C-to-EE"]) {
  // Shiv mandir: same views as the 2020s ones, so time warp lands on the same view
  rename(`${p}/visit-the-shiv-mandir-temple`, `${p}/shiv-mandir`);
  rename(`${p}/view-the-front-of-the-mandir`, `${p}/shiv-mandir/mandir-oblique`);
  rename(`${p}/see-the-linga-and-yoni`, `${p}/shiv-mandir/mandir-garbagriha-detail`);
  nest(`${p}/shiv-mandir/mandir-oblique`, `${p}/shiv-mandir`, 1);
  nest(`${p}/shiv-mandir/mandir-garbagriha-detail`, `${p}/shiv-mandir`, 2);
  nest(`${p}/view-other-murtis-statues`, `${p}/shiv-mandir`, 3); // no 2020s view

  rename(`${p}/visit-the-masjid`, `${p}/masjid`);
  ["enter-the-prayer-space", "look-to-the-right", "view-the-length-of-the-prayer-area", "see-where-wuzu-was-done", "see-the-muezzin-make-the-call-to-prayer"]
    .forEach((id, i) => nest(`${p}/${id}`, `${p}/masjid`, i + 1));

  set(`${p}/a-great-deal-of-chainpurs-socializing-centers-on`, {
    Label: "Stop in for some chai",
    Description: "A great deal of Chainpur’s socializing centers on chai (tea).  Hosts – other than some who can’t afford it – welcoming visitors to their homes routinely serve chai.  In public spaces, chai dukhans (shops) prove central gathering places for communing, conversation, news, and gossip.  Balu keeps busy ensuring that the chai is piping hot and the snacks are freshly made.",
  });
  nest(`${p}/read-the-stores-sign`, `${p}/visit-a-medicine-shop`, 1);

  order(`${p}/shiv-mandir`, 1);
  order(`${p}/masjid`, 2);
  order(`${p}/buy-fruit-from-a-pushcart`, 3);
  order(`${p}/a-great-deal-of-chainpurs-socializing-centers-on`, 4);
  order(`${p}/visit-a-medicine-shop`, 5);
}

// --- C to GG and GG to C -------------------------------------------------------
for (const p of ["C-to-GG", "GG-to-C"]) {
  const r = find(`${p}/meet-a-temple-ritual-specialist`);
  const before = r.Description;
  r.Description = before.replace(/He wears a gamcha[^.]*slung over his shoulder\./, "He wears a gamcha – a scarf emblematic of rural Bihari men – slung over his shoulder.");
  if (r.Description === before) throw new Error(`${p}: gamcha sentence not found`);
  log.push(`${p}/meet-a-temple-ritual-specialist: gamcha sentence`);
}
// GG to C only: the photo is from the 1990s. The page shows the decade named in the photo's title.
set("GG-to-C", { "Image Title": "GG to C 1990s" });

// --- GG to AA and AA to GG -----------------------------------------------------
for (const p of ["GG-to-AA", "AA-to-GG"]) {
  nest(`${p}/get-a-haircut`, `${p}/enter-a-barber-shop`, 1);
  set(`${p}/daily-lacchan-das-sets-up-his-shoe-business-mend`, {
    Label: "Fix your sandal",
    Description: "Daily, Lacchan Das sets up his shoe business mending sandals and shoes of leather and plastic in the unused space adjacent to Faisal Yacqub’s barber shop with whom he commonly can be found in casual conversation when not tending to customers.",
  });
  nest(`${p}/vyas-folds-the-paan`, `${p}/visit-a-paan-shop`, 2);
  for (const id of [`${p}/visit-a-paan-shop`, `${p}/visit-a-paan-shop/learn-about-the-wonders-of-paan`, `${p}/vyas-folds-the-paan`]) {
    const row = find(id);
    for (const c of ["Label", "Description"]) row[c] = row[c].replace(/\s*NO LINK!?\s*/gi, " ").trim();
  }
}

// --- AA to D and D to AA -------------------------------------------------------
for (const p of ["AA-to-D", "D-to-AA"]) {
  order(`${p}/look-across-chainpur-from-above`, 1);
  order(`${p}/visit-a-woman-run-business`, 2);
  order(`${p}/shyam-babu-store`, 3);
  set(`${p}/visit-a-woman-run-business`, P.chaiEnter);
  set(`${p}/enter-sita-mas-chai-dukhan`, P.chaiInterior);
  nest(`${p}/enter-sita-mas-chai-dukhan`, `${p}/visit-a-woman-run-business`, 1);
  add({
    ID: `${p}/shyam-babu-store/see-bharata-mata`, "Parent ID": `${p}/shyam-babu-store`, Order: "6",
    Label: "See an image of Bharata Mata (“Mother India”)",
    Description: "On one of the store’s walls, Arvind has hung an image of Bharata Mata (“Mother India”) that is popular particularly among Hindu nationalists.  It depicts India as a goddess whose image is juxtaposed on a map of India, suggesting that the land of the nation is physically an expression of her.  Below is a Sanskrit sloka (stanza) from the Brahmanic text Vishnu Purana.",
    ...P.bharataMata,
    Notes: `${NOTE}: Peter gave no link name; label is ours`,
  });
}

// --- D to E and E to D ---------------------------------------------------------
for (const p of ["D-to-E", "E-to-D"]) {
  rename(`${p}/see-marks-of-devotion`, `${p}/sufi-tomb/sufi-tomb-detail`); // same view as 2020s
  nest(`${p}/sufi-tomb/sufi-tomb-detail`, `${p}/sufi-tomb`, 1);
  rename(`${p}/view-of-shop-selling-ritual-items`, `${p}/midway-bazaar/chappal-and-coconuts`); // same photo text as 2020s
  ["midway-bazaar/chappal-and-coconuts", "buy-a-history-of-harsu-brahm", "buy-incense", "buy-a-devotional-pamphlet"]
    .forEach((id, i) => nest(`${p}/${id}`, `${p}/midway-bazaar`, i + 1));
  // photos "D to E arch 2000s", "D to E Sufi tomb enter 2000s", "D to E Sufi tomb detail 2000s" are not in Peter's Drive yet
}

// --- E -------------------------------------------------------------------------
set("E/harsu-brahm-dham", { Label: "Visit the Harsu Brahm Dham (Abode)" });
rename("E/see-harsu-brahms-murti", "E/harsu-brahm-dham/murti-sthan"); // same view as 2020s
["enter-the-dham", "see-devotees-doing-puja", "murti-sthan", "see-the-dhams-courtyard", "see-the-havan"].forEach((id, i) => {
  const full = id === "enter-the-dham" || id === "murti-sthan" ? `E/harsu-brahm-dham/${id}` : `E/${id}`;
  nest(full, "E/harsu-brahm-dham", i + 1);
});
// southern edge: the ox-team plough becomes the 2000s side of "See a tractor at work"
rename("E/see-an-ox-team-plow", "E/chainpur-southern-edge/see-a-tractor-at-work");
nest("E/view-agricultural-life", "E/chainpur-southern-edge", 1);
nest("E/view-a-village-and-it-fields", "E/chainpur-southern-edge", 2);
nest("E/chainpur-southern-edge/see-a-tractor-at-work", "E/chainpur-southern-edge", 3);
nest("E/watch-the-paddy-being-moved", "E/chainpur-southern-edge", 4);
nest("E/view-the-harvest", "E/chainpur-southern-edge", 5);
set("E/chainpur-southern-edge/see-a-tractor-at-work", P.oxen);
set("E/view-the-harvest", P.harvest);
set("E/view-agricultural-life", {
  ...P.aerial,
  Description: "The geography of Chainpur’s immediate environs has long been dominated by inhabited places, agricultural lands, and the hills of the Kaimur Plateau.  Farmers have separated fields with earthen embankments that also have served as trails between the crops.  Rain runoff from the Kaimur Hills has watered the fields, thus helping the area’s agricultural success.",
});
// what stays on E itself, in Peter's order
["harsu-brahm-dham", "visit-an-rss-school", "chainpur-southern-edge", "see-water-buffalo", "see-a-sap-tapper"].forEach((id, i) => order(`E/${id}`, i + 1));

// 2020s: "View the harvest" moves under the southern edge, before "See a tractor at work"
nest("E/view-the-harvest", "E/chainpur-southern-edge", 1, "2020s");
order("E/chainpur-southern-edge/see-a-tractor-at-work", 2, "2020s");
order("E/chainpur-southern-edge/water-tank-scheme", 3, "2020s");

// --- D to G and G to D ---------------------------------------------------------
for (const p of ["D-to-G", "G-to-D"]) {
  nest(`${p}/read-the-sign-for-a-yunani-doctor`, `${p}/visit-a-yunani-doctor`, 1);
  set(`${p}/read-the-sign-for-a-yunani-doctor`, P.yunaniSign);
}

// --- G to K and K to G (mosque and Sufi tomb also on G to M / M to G, the same views) ----
for (const p of ["G-to-K", "K-to-G", "G-to-M", "M-to-G"]) {
  set(`${p}/jama-masjid`, { Label: "See Chainpur’s Friday mosque" });
  const sermonOld = `${p}/after-id-prayers-which-occur-twice-a-year-a-spec`;
  const sermon = find(sermonOld);
  sermon.Description = sermon.Description || `${sermon.Label.replace(/\s+$/, "")}${/[.!?]$/.test(sermon.Label.trim()) ? "" : "."}`;
  sermon.Label = "View a sermon";
  rename(sermonOld, `${p}/view-a-sermon`);
  // photo "G to K and G to M Jama Masjid khutba 1990s" is not in Peter's Drive yet
  ["see-muslims-perform-wuzu", "see-a-namaz-position", "view-a-sermon"].forEach((id, i) => nest(`${p}/${id}`, `${p}/jama-masjid`, i + 1));

  rename(`${p}/visit-the-sufi-tomb-of-mubarak-shah`, `${p}/sufi-mazar`); // same tomb as 2020s
  rename(`${p}/see-inside-the-sufis-tomb`, `${p}/sufi-mazar/sufi-tomb-inside`);
  nest(`${p}/see-the-performance-of-dua`, `${p}/sufi-mazar`, 1);
  nest(`${p}/sufi-mazar/sufi-tomb-inside`, `${p}/sufi-mazar`, 2);
  order(`${p}/jama-masjid`, 1);
  order(`${p}/sufi-mazar`, 2);
}

for (const p of ["G-to-K", "K-to-G"]) {
  // Choose your medicine: everything about Prabunath's shop sits under it
  nest(`${p}/see-prabunath-get-interviewed`, `${p}/nandlal-store`, 2);
  nest(`${p}/see-prabunath-get-interviewed/read-the-stores-sign`, `${p}/nandlal-store`, 3);

  // the chai dukhan = the 2020s "Visit the best chai dukhan" (time warp both ways)
  const chaiOld = `${p}/dhamendra-and-his-brother-pappu-ran-this-chai-du`;
  const chai = `${p}/pappu-chai-dukhan`;
  rename(chaiOld, chai);
  rename(`${chaiOld}/enter-the-chai-dukhan`, `${chai}/enter-the-chai-dukhan`);
  set(chai, {
    Label: "Visit the best chai dukhan (“tea shop”) around",
    Description: "Krishna and his brother Govinda ran this chai dukhan (“tea shop”) as a tag team even as the former went to school.  Some consider theirs the best tea and namkeen (fried, salty snacks) in Chainpur, while they also sell sweets like jalebis.",
    ...P.pappu,
  });
  set(`${chai}/enter-the-chai-dukhan`, P.pappuEnter);
  rename(`${p}/try-some-namkeen`, `${chai}/try-namkeen`); // twin of the 2020s page
  // "K to G detail detail 2 2000s" (for Try some namkeen) is not in Peter's Drive yet
  rename(`${p}/try-some-namkeen/view-the-shops-shine`, `${chai}/view-the-shops-shrine`);
  set(`${chai}/view-the-shops-shrine`, { Label: "View the shop’s shrine", ...P.pappuAltar });
  set(`${p}/view-lakshmi-and-ganesh`, {
    Description: "The poster of the deities of Lakshmi and Ganesh – commonly depicted together and venerated by Hindu businesspeople – reflected Govinda and Krishna’s devotion.",
    ...P.pappuPoster,
  });
  nest(`${chai}/enter-the-chai-dukhan`, chai, 1);
  nest(`${chai}/try-namkeen`, chai, 2);
  nest(`${chai}/view-the-shops-shrine`, chai, 3);
  nest(`${p}/view-lakshmi-and-ganesh`, chai, 4);

  // G to K / K to G list, in Peter's order
  order(`${p}/hath-i-kua`, 3);
  order(`${p}/nandlal-store`, 4);
  order(chai, 5);
}

// --- M to N and N to M ---------------------------------------------------------
for (const p of ["M-to-N", "N-to-M"]) {
  set(`${p}/visit-the-family-masjid`, P.familyMasjid);
  // nested in the 2000s only, so it needs its own ID (the 2020s "Enter" stays on the path)
  rename(`${p}/enter-the-family-masjid`, `${p}/visit-the-family-masjid/enter-the-family-masjid`);
  nest(`${p}/visit-the-family-masjid/enter-the-family-masjid`, `${p}/visit-the-family-masjid`, 1);
  set(`${p}/visit-the-family-masjid/enter-the-family-masjid`, P.familyMasjidEnter);
}

// --- DD to N -------------------------------------------------------------------
set("DD-to-N/buy-cosmetics-from-a-traveling-salesman", P.cosmetics);

// --- 2020s bits ------------------------------------------------------------------
for (const p of ["AA-to-D", "D-to-AA"]) {
  const r = find(`${p}/benarsi-bari-chai-dukhan/benarsi-bari-sign`, "2020s");
  r.Description = r.Description.replace("friend vegetables", "fried vegetables");
  log.push(`${p}/benarsi-bari-chai-dukhan/benarsi-bari-sign (2020s): "fried vegetables"`);
}

// rows we touched get a note (kept short; Notes is free text)
fs.writeFileSync(FILE, toCsv(COLUMNS, rows));
console.log(log.join("\n"));
console.log(`${rows.length} rows written`);
