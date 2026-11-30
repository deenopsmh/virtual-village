// Peter's Roam change lists of 24-25 Nov 2026 ("Roam changes list 24 November 2026.docx"
// and "Roam navigation changes for 2000s list 25 November 2026.docx"), applied to
// data/roam-content.csv. Arrow changes live in src/pages/Roam/roamNetwork.js.
// Photo IDs are copies in "VV3 site images" (Peter's own Drive files aren't public).
// Run once: node scripts/roam/import-peter-doc/apply-nov25.mjs   (then push the CSV to the Sheet)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsv, toCsv } from "../csv.mjs";
import { COLUMNS } from "../schema.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const FILE = path.join(ROOT, "data/roam-content.csv");
let rows = parseCsv(fs.readFileSync(FILE, "utf8"));
const log = [];

const find = (id, era) => {
  const r = rows.find((x) => x.ID === id && x.Era === era);
  if (!r) throw new Error(`row not found: ${id} (${era})`);
  return r;
};
const IMAGE_COLS = ["Image IIIF ID", "Image Drive ID", "Image Local", "Image Title", "Focus Point"];
const setImage = (id, era, img, why) => {
  const r = find(id, era);
  for (const c of IMAGE_COLS) r[c] = img[c] ?? "";
  log.push(`${id} (${era}): photo -> ${img["Image Local"] || img["Image Title"] || img["Image Drive ID"]} — ${why}`);
};

// --- 2020s: reverse paths were borrowing the forward photo --------------------
const reversePhotos = {
  "B-to-A": "B to A",
  "FF-to-B": "FF to B",
  "C-to-EE": "C to EE",
  "EE-to-FF": "EE to FF",
  "GG-to-C": "GG to C",
  "AA-to-GG": "AA to GG",
  "D-to-AA": "D to AA",
  "D-to-E": "D to E actual",
  "G-to-D": "G to D right detail",
};
for (const [id, local] of Object.entries(reversePhotos)) setImage(id, "2020s", { "Image Local": local }, "own photo instead of the reverse view's");
setImage("K-to-G", "2020s", { "Image Drive ID": "1aHtNvE64brtiZNCbytVlMFMauEUmMnkw", "Image Title": "K to G" }, "Peter uploaded K to G");

// --- 2020s: A to Chand / A to Bhabhua -----------------------------------------
for (const era of ["2020s", "2000s"]) {
  find("A-to-Chand", era).Label = "A to Chand village road";
}
log.push('A-to-Chand: label "Thana to Chand village road" -> "A to Chand village road" (both eras)');

// Peter replaced "A to Chand Fashion Boy shop detail" in his Drive (24 Nov). The AM Quartex and local
// copies are the old photo, so drop them and use a fresh copy in "VV3 site images/Roam 2020s".
{
  const r = find("A-to-Chand/fashion-boy-shop/fashion-boy-sign", "2020s");
  r["Image IIIF ID"] = "";
  r["Image Local"] = "";
  r["Image Drive ID"] = "1M4Y0-Y2Nk0fvd26t0FM7sOxd-U_iUDae";
  r.Notes = [r.Notes, "Peter replaced this photo 24 Nov 2026: AM Quartex copy is the old one (re-upload)"].filter(Boolean).join("; ");
  log.push("Fashion Boy shop detail: new photo (copy in VV3 site images)");
}

// 2000s "Get your bike repaired" lost its photo
setImage("A-to-Bhabua/get-your-bike-repaired", "2000s",
  { "Image Drive ID": "1s0Id_0z4BmngbKTbiEsVkngvWrjkrSji", "Image Title": "Malik Sharma in new shop 2009" }, "photo was missing");

// --- 2020s: A to B (and its mirror B to A) ------------------------------------
for (const p of ["A-to-B", "B-to-A"]) {
  // e-scooters: already on A to Jagariya
  rows = rows.filter((r) => !(r.ID === `${p}/line-of-e-scooters` && r.Era === "2020s"));
  // swap the photos of "See entrance to the temple" and "See the door into the mandir"
  const a = find(`${p}/mahadev-mandir/mahadev-mandir-door`, "2020s");
  const b = find(`${p}/mahadev-mandir/mahadev-mandir-door-detail`, "2020s");
  for (const c of IMAGE_COLS) [a[c], b[c]] = [b[c], a[c]];
  const cem = find(`${p}/cemetery/cemetery-overview`, "2020s");
  cem.Description = cem.Description.replace("no enable", "not enable");
}
log.push("A to B + B to A: removed e-Scooter item; swapped temple entrance/door photos; 'no enable' -> 'not enable'");

// --- BB waypoint dropped (2000s list): M to BB -> M to AA, AA to BB -> AA to M -------
const rename = (from, to, label) => {
  for (const r of rows) {
    const re = new RegExp(`^${from}(?=/|$)`);
    if (re.test(r.ID)) r.ID = r.ID.replace(re, to);
    if (re.test(r["Parent ID"])) r["Parent ID"] = r["Parent ID"].replace(re, to);
    if (r.Path === from) r.Path = to;
    if (r.ID === to) r.Label = label;
  }
  log.push(`${from} -> ${to} (both eras)`);
};
rename("M-to-BB", "M-to-AA", "M to AA");
rename("AA-to-BB", "AA-to-M", "AA to M");
const before = rows.length;
rows = rows.filter((r) => !/^BB-to-(AA|M)(\/|$)/.test(r.ID));
log.push(`deleted BB to AA and BB to M (${before - rows.length} rows)`);

// M to AA 2000s gets every side view of AA to M 2000s
const sideViews = rows.filter((r) => r.Era === "2000s" && r["Parent ID"] === "AA-to-M");
rows.push(...sideViews.map((r) => ({ // appended, so the Sheet can be updated by appending too
  ...r,
  ID: r.ID.replace(/^AA-to-M/, "M-to-AA"),
  "Parent ID": "M-to-AA",
  Path: "M-to-AA",
})));
log.push(`M to AA 2000s: added ${sideViews.length} side views from AA to M`);

// --- New path DD to C (right turn from N to DD; left turn from DD to N) ------------
const blank = Object.fromEntries(COLUMNS.map((c) => [c, ""]));
rows.push(
  { ...blank, ID: "DD-to-C", Path: "DD-to-C", Type: "path", Era: "2020s", Label: "DD to C",
    "Image Local": "DD to C traffic", "Image Title": "DD to C traffic" },
  { ...blank, ID: "DD-to-C", Path: "DD-to-C", Type: "path", Era: "2000s", Label: "DD to C",
    "Image Drive ID": "1Qww4bv3WUibg1rlukwrl41jO3eDJUrjH", "Image Title": "DD to C DETAIL 2000s",
    Notes: "Peter, 25 Nov 2026: DD to C DETAIL 2000s; no plain DD to C 2000s photo found yet" },
);
log.push("added path DD to C (2020s: DD to C traffic; 2000s: DD to C DETAIL)");

fs.writeFileSync(FILE, toCsv(COLUMNS, rows));
console.log(log.join("\n"));
console.log(`${rows.length} rows written`);
