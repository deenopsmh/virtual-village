// Peter's "Roam changes to 2020s SIDEVIEWS list 26 November 2026.docx", applied to
// data/roam-content.csv (2020s only, as the list says). New rows are appended at the end so the
// Sheet can be updated by appending. Photo IDs are copies in "VV3 site images/Roam 2020s".
// Run once: node scripts/roam/import-peter-doc/apply-nov26.mjs   (then push the CSV to the Sheet)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsv, toCsv } from "../csv.mjs";
import { COLUMNS } from "../schema.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const FILE = path.join(ROOT, "data/roam-content.csv");
const rows = parseCsv(fs.readFileSync(FILE, "utf8"));
const ERA = "2020s";
const log = [];

const find = (id) => {
  const r = rows.find((x) => x.ID === id && x.Era === ERA);
  if (!r) throw new Error(`row not found: ${id} (${ERA})`);
  return r;
};
const set = (id, changes) => {
  const r = find(id);
  for (const [k, v] of Object.entries(changes)) r[k] = v;
  log.push(`${id}: ${Object.keys(changes).join(", ")}`);
};
const photo = (driveId, title) => ({ "Image IIIF ID": "", "Image Local": "", "Image Drive ID": driveId, "Image Title": title });
const blank = Object.fromEntries(COLUMNS.map((c) => [c, ""]));
const add = (row) => {
  if (rows.some((x) => x.ID === row.ID && x.Era === ERA)) throw new Error(`already exists: ${row.ID}`);
  rows.push({ ...blank, Era: ERA, Path: row.ID.split("/")[0], Type: "side-view", ...row });
  log.push(`+ ${row.ID} (${row.Type || "side-view"}): ${row.Label}`);
};

// --- D to E -------------------------------------------------------------------
set("D-to-E/midway-bazaar", { Label: "Buy religious items, or a toy" });
set("D-to-E/sufi-tomb/sufi-tomb-detail", { Label: "View the tomb and its adornments" });

// --- G to K (and the same on K to G) -------------------------------------------
for (const p of ["G-to-K", "K-to-G"]) {
  set(`${p}/jama-masjid`, photo("166KswOLvSgTK-aLqwpZ4WZ0hIiifjgZ8", "G to K and G to M Jama Masjid"));
  set(`${p}/jama-masjid/jama-masjid-expand`, { Label: "See the growth of the masjid" });

  const growth = `${p}/jama-masjid/jama-masjid-expand`;
  const m2010s = `${growth}/masjid-2010s`;
  add({
    ID: m2010s, "Parent ID": growth, Order: "1",
    Label: "See the masjid in the 2010s",
    Description: "In the 2010s, Chainpur’s Muslim community beautified the expansion they put on the mosque in the 1990s.",
    ...photo("1mp5V7nXyR8Zn-dKPhJ48jTFEjsSZJfx3", "Jama Masjid and dargah 2010s"),
    Notes: "Peter, 26 Nov 2026",
  });
  add({
    ID: `${m2010s}/jama-masjid-2020s`, "Parent ID": m2010s, Order: "1", Type: "link",
    Label: "See the Jama Masjid in the 2020s",
    Description: `${p}/jama-masjid`,
    Notes: "Peter, 26 Nov 2026: link (Description = the view it opens)",
  });
  add({
    ID: `${m2010s}/decoration-details`, "Parent ID": m2010s, Order: "2",
    Label: "See the details of the masjid’s 2010s decoration",
    Description: "Multicolor ceramic tiles and freshly painted cement walls add color and quality to this mosque, that serves as the ritual focus point for many of the men of Chainpur’s Muslim community during the most important holidays, if not also every Friday at noon.",
    ...photo("11XMtgE0GMutxDW4nNmNEZfO5SEhRIj9i", "Jama Masjid upper floor 2010s"),
    Notes: "Peter, 26 Nov 2026",
  });

  set(`${p}/hath-i-kua`, photo("1K2nZI0q3eWBNUDMlw560X1wzLQ9tsdbb", "G to K Hath-i Kua"));
  set(`${p}/nandlal-store`, photo("1ZJf8xFrzFV43CEkDtqpTJdIMbfccDv1j", "G to K Nandlal's store"));
  set(`${p}/pappu-chai-dukhan`, {
    Label: "Visit the best chai dukhan (“tea shop”) around",
    Description: "Govinda and his brother Krishna have managed this chai dukhan (“tea shop”) for decades. Some consider theirs the best tea and namkeen (“fried salty snacks”) in Chainpur, while they also sell sweets like jalebis.",
    ...photo("122binIJVJ-8oicYZgPBexYTxICF9T7cd", "G to K Pappu's chai dukhan"),
  });
  set(`${p}/pappu-chai-dukhan/have-pakora`, {
    Label: "Have some pakoras",
    Description: "Pakoras are fried vegetables while triangular samosas may be stuffed with peas or potato, then fried.",
  });
  set(`${p}/pappu-chai-dukhan/watch-dharmendra`, {
    Label: "Watch Krishna work",
    Description: "Krishna drops string beans into the fryer above an open flame.",
  });
  set(`${p}/pappu-chai-dukhan/try-namkeen`, { Description: "Namkeen come in various sorts but are all fried salty snacks." });
}

// --- M to N: "View a Quran" + "Check the calendar for prayer times" everywhere in the masjid ----
// N to M (the same masjid, walking the other way) gets the same, like G to K / K to G.
for (const p of ["M-to-N", "N-to-M"]) {
  const quran = find(`${p}/enter-the-inner-mosque/view-a-quran`);
  const calendar = find(`${p}/enter-the-inner-mosque/check-the-calendar-for-prayer-times`);
  quran.Description = "Sayyid Umar holds a Quran portion.  During the month of Ramzan (Ramadan) when Muslims celebrate the revelation of the Quran, many Muslims will read 1/30th of this Arabic-language text per day, completing it by Id (the day marking the end of the month).  This edition of the Quran divides it into thirty parts to facilitate this.";
  calendar.Description = "An Islamic prayer calendar indicates the prayer times each day as they shift with the timing of sunrise, high noon, and sunset.";
  const copyOf = (src, parent, order, type) => ({
    ...src, ID: `${parent}/${src.ID.split("/").pop()}`, "Parent ID": parent, Path: p, Order: String(order), Type: type,
    Hotspot: "", Notes: "Peter, 26 Nov 2026: same as under Enter the inner mosque",
  });
  for (const parent of [`${p}/visit-the-family-masjid`, `${p}/enter-the-family-masjid`, `${p}/enter-the-courtyard`]) {
    add(copyOf(quran, parent, 1, "side-view"));
    add(copyOf(calendar, parent, 2, "side-view"));
  }
  // on the path itself they sit after the existing four street views
  add(copyOf(quran, p, 5, "street-view"));
  add(copyOf(calendar, p, 6, "street-view"));
}

fs.writeFileSync(FILE, toCsv(COLUMNS, rows));
console.log(log.join("\n"));
console.log(`${rows.length} rows written`);
