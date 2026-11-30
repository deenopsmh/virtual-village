# Virtual Village 3 — Master Checklist

Built 2026-11-08 from all client emails (Jul 4 – Nov 3, 2026) and Peter's docs in `client-notes/`.
Legend: `[x]` done · `[~]` partly done · `[ ]` not started · **(Peter)** = waiting on Peter · **(Charlie)** = waiting on Charlie

Decisions locked in (Nov 8):
- Roam navigation follows Peter's suggestions (relative arrows, turn-around, red/yellow active dashes, solid blue others).
- Spreadsheet = content (Google Sheet Peter edits); code = waypoint network.
- Sheet → JSON at **build time**, redeploy to publish edits.
- AM Quartex (IIIF) is home for images; local files are a temporary fallback.
- Order: commit → quick fixes → spreadsheet pipeline → navigation rework → 2000s level.

---

## 0. Housekeeping
- [x] Commit uncommitted local work (branch `vv3-client-updates`)
- [ ] Push branch / deploy so Peter can see the Sep 13 fixes (told him Oct 12 it'd go up "1–2 days before we meet")
- [ ] Reply to Peter — his Nov 1 & Nov 3 emails; book the meeting he asked for (you offered 3–4:30 pm EST)
- [x] ~~Remove dead header links~~ — **keep them** (decided Nov 8): they show Peter the planned structure; pages are in progress

## 1. Quick fixes (Sep 13 feedback + later)
- [x] Home hero: "…living history of **rural** Bihar"
- [x] About: delete "entirely", "twenty-five" → "thirty"
- [x] About: period after "…the actual name of the village, Chainpur." (also removed stray periods from heading "Version 3.0." and "Version 3.0. restores")
- [x] About: "most compelling feature…" sentence rewrite
- [x] About: remove "Co-Collaborator" for Mat
- [x] About: new acknowledgements paragraph
- [x] Institutional Anchors: Wesleyan first, Global South Asian Studies moved under Wes Religion — *verify on page*
- [x] Header: add Contexts link (Peter Sep 15: call it "Contexts", not "Start")
- [x] Roam: map button text → "Map" / "Hide map"
- [ ] "Things to do" labels in sentence case, per Peter's label list (Aug 8) — e.g. "Hindu deities on the facade" — *will come for free from the sheet migration (§2)*
- [x] "Farm tractor with grain" — superseded by Nov 1 callout "Watch out! Tractor!"; also fixed "trailors" → "trailers"
- [x] Time switch button labelled "time warp" (two lines: time / warp) — agreed Nov 3

## 2. Spreadsheet → site pipeline (replace hard-coded `RoamData.jsx` content)
- [x] Sheet columns defined (`scripts/roam/schema.mjs`): ID, Parent ID (by ID), Path, Type, Order, Era, Label, Description, Image IIIF ID / Drive ID / Local, Image Title, Focus Point, Hotspot, Notes. 2000s↔2020s link = same ID, different Era row
- [x] Migrated all hard-coded Roam content → `data/roam-content.csv` (240 rows, 32 paths); waypoint network → `src/pages/Roam/roamNetwork.js`. Round trip verified identical
- [x] Matched Charlie's 42 AM Quartex images by filename → 61 rows now load from AM Quartex (local file kept as fallback)
- [x] Build script `npm run roam:content`: CSV (or `ROAM_SHEET_CSV_URL`) → validate → `roamContent.generated.json`; build fails on errors. Runs automatically in `npm run dev` / `npm run build`
- [x] Roam content Google Sheet published; link saved in `data/roam-source.json` — every build downloads it (falls back to the CSV if offline; `ROAM_OFFLINE=1` skips the download)
- [ ] Share the Roam Sheet with Peter as Editor (when you're ready)
- [ ] Sentence-case pass on "Things to do" labels (e.g. "Mitai Wala" → "Mitai wala") — do in the sheet
- [ ] Note: `npm run build` still runs the interactive `optimize-images` prompt (pre-existing) — make it non-interactive or drop once images are on AM Quartex
- [x] `ResponsiveImage`: build IIIF URL straight from ID (no manifest fetch); accepts `{ iiif, drive, local }` and falls back in that order
- [ ] Preload images for neighbouring waypoints while user is at a point
- [ ] Store image width/height in sheet (prevents layout jump; AM Quartex blocks server-side fetches)
- [ ] Local-file fallback for rows with no IIIF ID yet
- [ ] Vercel deploy hook so Peter (or you) can publish sheet edits with one click
- [ ] **(Charlie)** Upload batch 02 to AM Quartex: `data/am-quartex/vv-am-quartex-batch-02.csv` (257 photos, 249 linked to Peter's originals; 8 not in his Drive, see the Note column). `npm run quartex:export` makes the next batch; `npm run quartex:import -- <his csv>` brings the IDs back
- [ ] Once everything is on AM Quartex: delete `src/assets/VV3 Images - Copy` (6.1 GB) and `public/images/optimized` (202 MB) + the optimize step in `npm run build`

## 3. 2020s content updates (Peter's Nov 1 docs)
Source: `Roam labels 2020s VV3 30Oct26.docx` + `Changes to Roam 2020s labels 30Oc26.docx`
- [x] Compared Peter's full 2020s list with the Sheet (`scripts/roam/import-peter-doc/diff2020s.py`): matched by photo name, then callout
- [x] Applied: 26 path descriptions (incl. "Bhabhua"), 197 item callouts ("See …", "Visit …") and 122 descriptions; "Things to do" now in Peter's order
- [x] 27 new items with photos (kingfisher, shikar, Choudhari Medical Hall, E to south tractor/harvest/egret, satellite dishes, family masjid series, bee eater, Babbler, Marai posters, butcher on M to BB); 5 share an ID with their 2000s twin
- [x] 2020s rows for D to Sherpur, K to Naughara, N to M, N to DD, DD to N, L to M; new path A to Jagariya + Jagariya waypoint; M to L / M to N use the proper path photos
- [x] 22 photos copied into "VV3 site images/Roam 2020s" (Peter's folder untouched); IDs in `data/roam-2020s-photos.json`
- [x] Roam Sheet replaced with the updated content (551 rows build from the Sheet; matches the local file)
- [ ] **(Peter)** DD to N has no 2020s photo
- [ ] **(Peter)** M to L poster had no callout; using "See posters on a home in Marai" — confirm
- [ ] **(Peter)** "DELETED: BB to AA, BB to M" — his full list still includes both (BB to M already uses the M to Marai photo); left in place until he confirms
- [ ] **(Peter)** Images marked "FIND IMAGE IN FILE": Sitaram & Raju Paswan, Shyam Babu's store, D to E Sufi tomb, G to M Sufi mazar (rows keep their current photos)
- [ ] Kept rows his list doesn't mention: Jama Masjid / Sufi mazar sub-views on G to M and M to G, butcher on BB to AA
- [ ] Check the Jagariya waypoint position on the mini-map

## 4. Roam navigation & map rework
- [x] Arrows **relative** to current view direction (left = turn 90° left), not fixed compass (Nov 1) — computed from map positions in `src/pages/Roam/roamNavigation.js`; hand-set `paths` now only used for single-point views (e.g. E)
- [x] Up = walk forward, down = step back (still facing the same way)
- [x] Turn-around button in the centre of the arrow pad, VV2 layout; each button's tooltip names where it goes
- [x] Mini-map: current direction = moving dashes (red in light mode, yellow in dark); directions the pad can reach = solid blue
- [ ] Default Roam map = cropped map (cut off above FF); switch to the large map for waypoints A & B
- [ ] Use Peter's new master maps (Oct 24, unused waypoints removed, names fixed) and re-plot waypoint positions
- [ ] ~~Bus stand master map~~ — **ignore for now** (decided Nov 8: reference only). FYI the file is a .psd renamed to .jpg if it's ever needed
- [ ] Fix: E waypoint off the bottom of the map (can't get E → D)
- [x] D → E now leads forward to the E (Harsu Brahm) view
- [ ] D-to-E's own photo is the "E to D" image — fix in the Sheet (Image Local column) once Peter confirms the right photo

## 5. 2000s level
Source: `Roam labels 2000s VV3 29Oct26.docx` (images in Drive: "labelled VV3 new images 2000s level")
- [x] Parsed Peter's doc into Sheet rows (`scripts/roam/import-peter-doc/`): 264 rows on 30 mapped paths; "Repeat all listings" copied to reverse paths; blue = view within a side view
- [x] 36 items share an ID with their 2020s twin (matched by photo name), so time warp lands on the same spot
- [x] Matched 141 of 145 photos in Peter's 2000s folder (14 by close spelling; checked by hand)
- [x] **Time warp** button (time / warp, shows "2020s → 2000s"); era kept in the URL (`?era=2000s`); keeps you on the twin view, else the nearest view that exists in that era
- [x] Copied the 141 2000s photos into "VV3 site images/Roam 2000s"; rows point at the copies (5 sample views checked in the browser)
- [x] 2000s rows imported into the Roam Sheet (504 rows build; time warp checked in the browser). Stray header row at Sheet row 242 is skipped by the build — delete it when convenient
- [x] 8 new 2000s-only paths live (D→Sherpur, K→Naughara, K→L, L→K, N→M, DD→N, N→DD, L→M); waypoints DD and Naughara placed; arrows, map and Locations list only show views that exist in the current era
- [ ] Check DD and Naughara positions on the mini-map (DD converted from the old labelled map; Naughara = "to Naugrah" edge)
- [ ] **(Peter)** Reverse photos for the new paths? (Sherpur→D, Naughara→K, M→N in 2000s); DD only connects to N, so DD→N has no turn-around
- [ ] **(Peter)** Typo in D→Sherpur text: "sox children" (six?)
- [ ] **(Peter)** 21 photos named in the doc aren't in his 2000s folder: Malik Sharma ×2, carpenter ×2, Sita Ma's chai shop ×2, D to E arch / midway / Sufi tomb enter / Sufi tomb detail, E to south aerial / oxen / paddy / harvest, Jama Masjid khutba, Pappu's chai dukhan ×4 + "K to G detail detail 2", DD to N cosmetic vendor, D to G Yunani doctor sign
- [ ] **(Peter)** "+++NEED REPLACEMENT+++" AA to GG photo; TEMP photos (AA to D chai shop, K to L, N to M, M to BB…)
- [ ] Review nesting in the Sheet: only blue lines were nested; e.g. "Buy some tools" (tool maker CLOSE) may belong under the tool maker
- [ ] Photos older than the 2000s (1990s/1995) are noted in the Notes column — decide whether to label them on the page
- [ ] **(Charlie)** Upload 2000s images to AM Quartex

## 6. New pages
- [x] **Contexts** page (`/contexts`): all 7 sections, sources and "Things to explore" from `VV3 Contexts texts and images.docx` — data in `src/pages/Contexts/contextsData.js`
- [x] Copied the 20 Contexts images into your Drive folder "VV3 site images" (Peter's folder untouched); `contextsData.js` points at the copies
- [x] "VV3 site images" shared by link — all 20 Contexts images load (checked Nov 8)
- [x] Contexts page widened to 80% of the window (full width with 16px gutters on phones)
- [ ] **(Peter)** 4 Contexts images not in the Drive folder: "Shiv & Ganga Ma images on towers", "umrah ad context, Benares", "umrah ad, Benares EDIT", "Chainpur and cell towers close"
- [ ] Banaras connections has no header image in Peter's doc — ask if he wants one
- [ ] **Resources** landing page + "Resources for teaching A Virtual Village" + "Primary and secondary sources about Chainpur" — ideally editable by Peter (sheet or Markdown)
- [ ] Topics / Maps / History pages — not specified yet; ask Peter

## 7. Nice-to-have / later (Peter's VV2 notes, Jul 4)
- [ ] Home page "changes" theme
- [ ] VV1 / VV2 homepage screenshots on About to show the site's history
- [ ] Glossary (rebuild from VV2 text files)
- [ ] Interviews / oral histories (data has `interview` field, unused)

## 8. Peter's Nov 24-26 files (done Nov 26)
Source: `Roam changes list 24 November 2026.docx`, `Roam navigation changes for 2000s list 25 November 2026.docx`, `VV3 Topics texts and images – Environment only.docx`, the two 24Oc26 master maps
- [x] "Sideways" photos: AM Quartex returns EXIF-rotated portrait photos sideways for width requests; `ResponsiveImage` now asks for heights
- [x] Reverse paths had the forward photo (cause of the "turn around shows X" and "memory" reports): B→A, FF→B, C→EE, EE→FF, GG→C, AA→GG, D→AA, D→E (actual), G→D (right detail), K→G
- [x] Arrows: hand-set overrides in `MOVE_OVERRIDES` (roamNetwork.js) — E, A→Jagariya back, G→M, M↔N/G turn-around, N→DD, DD→N, M→AA; 2000s B→A forward = A→Bhabhua
- [x] BB dropped: M→BB = M→AA, AA→BB = AA→M (both eras); BB→AA, BB→M deleted; 2000s M→AA got AA→M's side views; new path DD→C
- [x] A→B: e-Scooter item removed (A→B and B→A); temple entrance/door photos swapped; "not enable"; "A to Chand village road"
- [x] Time warp hidden unless the exact view has an other-era photo
- [x] Maps: full map at/north of B, south "wo borders" map elsewhere (`roamMaps.js`); waypoints re-plotted from Peter's dots and labelled
- [x] Very wide photos (Kripa shop sign) shown whole
- [x] Topics page (`/topics`) with Environment; Contexts note links to it
- [x] Sheet fully updated (all edits, incl. I53:K53); matches data/roam-content.csv
- [x] Copied into "VV3 site images" (Peter's files aren't public): K to G, Malik Sharma 2009, DD to C DETAIL 2000s, new Fashion Boy shop detail, Indian pond heron, gobar, waterpump, Hath(i) Kua well
- [ ] **(Charlie)** Re-upload the new "A to Chand Fashion Boy shop detail" to AM Quartex (the AM Quartex copy is the old photo)
- [ ] **(Peter)** B→A 2020s forward: his list says B→FF, but his 2000s list implies A→Jagariya is right — left as A→Jagariya
- [ ] **(Peter)** "flora Chainpur 2026" header image and the vulture image not supplied; "Svacch Sarvekhan Gramin" translation ("??") missing; typos fixed ("no such", "an Indian", "was Rs")

## 9. Peter's 2020s sideviews list (26 Nov, done Nov 27)
Script: `scripts/roam/import-peter-doc/apply-nov26.mjs`. Sheet updated (19 cells + 22 rows appended, verified identical, 572 rows).
- [x] Time warp portal shown greyed out ("not available here") when the view has no twin in the other era
- [x] Less space between "Things to do here" and "More at …"
- [x] Inner pages: "← Return to …" is first; with nothing deeper, the parent's list repeats there (current item marked) with Previous / Next
- [x] D to E: two renamed links
- [x] G to K + K to G: Jama Masjid, Hath-i Kua, Nandlal, chai dukhan photos; growth-of-the-masjid → 2010s page → decoration detail + link back to the 2020s mosque; chai dukhan renames (Govinda / Krishna, pakoras)
- [x] New row type `link` (Description = ID of the view it opens)
- [x] M to N (and N to M): View a Quran + prayer calendar on the path and all four masjid views
- [ ] Peter: should the 2010s masjid pages also hang off the 2000s Jama Masjid page? (list says "both the 2020s level and the 2000s level" but is headed "ONLY FOR 2020s")

## 10. Peter's 2000s sideviews list (29 Nov, done Nov 29)
Script: `scripts/roam/import-peter-doc/apply-nov29.mjs`. Sheet updated (cell ranges + 2 rows appended; published CSV verified identical, 574 rows).
- [x] Date more visible: red (2000s) / blue (2020s) pill "In the 2000s" in the side panel + tinted "2000s" stamp in the photo's upper right
- [x] Date = decade in the photo's title when it names one (GG to C → "In the 1990s"; also the new 1990s photos: E to south ×3, family masjid exterior, cosmetics vendor)
- [x] All the nesting on A↔B, FF↔EE, EE↔C, GG↔AA, AA↔D, D↔E, E, D↔G, G↔K (+ G↔M mosque/Sufi tomb), M↔N; path lists in Peter's order
- [x] "Things to do here" order is now per era (twins can sit in different places in each era)
- [x] Time warp now lands on the same view for: Mahadev mandir, Shiv mandir + 2 sub-views, EE↔C masjid, Sufi tomb detail, ritual-items shop, Harsu Brahm murti, ox-team plow ↔ tractor at work, Mubarak Shah tomb + inside, chai dukhan + Try some namkeen (2000s IDs renamed to the 2020s IDs)
- [x] Renames/texts: Stop in for some chai, Fix your sandal, View a sermon, Friday mosque, shop's shrine, Dham (Abode), gamcha sentence, Lakshmi & Ganesh, agricultural life, Krishna & Govinda; 2020s "fried vegetables"; 2020s View the harvest under the southern edge
- [x] 17 photos copied into "VV3 site images/Roam 2000s"
- [ ] **(Peter)** Photos not in his Drive yet: D to E arch 2000s, D to E Sufi tomb enter 2000s, D to E Sufi tomb detail 2000s, E to south moving paddy 1990s, G to K and G to M Jama Masjid khutba 1990s, K to G detail detail 2 2000s
- [ ] **(Peter)** Bharata Mata page had no link name — using "See an image of Bharata Mata (“Mother India”)"
- [ ] **(Peter)** M to N "Enter the family masjid" is nested only in the 2000s, so it lost its time warp to the 2020s "Enter" view (would need the 2020s nested too)
- [ ] **(Peter)** Confirm the other 1990s photos should say "In the 1990s" (he asked only for GG to C)
- [ ] "NO LINK!" text wasn't in the Sheet (already gone)

## Open questions for Peter
1. Missing images listed in §3 and §5.
2. What should Topics, Maps, History contain?
3. Is the 4th nesting level (details within views within side views) essential?
