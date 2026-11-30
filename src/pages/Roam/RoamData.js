import ROAM_CONTENT from "./roamContent.generated.json";

// Waypoint positions in % of Peter's full master map (client-notes/"Virtual Village 3 to bus
// stand wo waypoints labelled master map 24Oc26.jpg", 1232 x 1468), measured from its yellow
// waypoint dots. The south map is the same drawing enlarged, so these work for both maps
// (see roamMaps.js). N, DD and V have no dot on Peter's map; they keep their earlier spots.
export const POINT_DATA = {
  // off-map destinations at the ends of the roads
  "Chand": { mapPosition: { top: 6.5, left: 50.0 } },
  "Jagariya": { mapPosition: { top: 2.0, left: 71.3 } },
  "Bhabua": { mapPosition: { top: 6.8, left: 82.0 } },
  "Sherpur": { mapPosition: { top: 82.0, left: 70.5 } },
  "Naughara": { mapPosition: { top: 94.0, left: 1.5 } },

  "A": { mapPosition: { top: 7.56, left: 66.68 } },
  "B": { mapPosition: { top: 40.36, left: 66.23 } },
  "FF": { mapPosition: { top: 51.46, left: 61.85 } },
  "EE": { mapPosition: { top: 61.38, left: 61.85 } },
  "C": { mapPosition: { top: 63.56, left: 61.89 } },
  "GG": { mapPosition: { top: 70.40, left: 62.01 } },
  "AA": { mapPosition: { top: 73.30, left: 62.18 } },
  "D": { mapPosition: { top: 78.10, left: 61.93 } },
  "E": { mapPosition: { top: 82.77, left: 60.27 } },
  "V": { mapPosition: { top: 63.5, left: 73.1 } },
  "DD": { mapPosition: { top: 63.6, left: 58.0 } },
  "N": { mapPosition: { top: 69.4, left: 49.0 } },
  "M": { mapPosition: { top: 74.32, left: 51.66 } },
  "L": { mapPosition: { top: 74.25, left: 42.94 } },
  "G": { mapPosition: { top: 79.63, left: 51.70 } },
  "K": { mapPosition: { top: 81.20, left: 42.05 } },
};

export const HOTSPOT_TYPE_ICONS = {
  "street-view": "🚶",
  "side-view": "🍮",
};

export const DEFAULT_HOTSPOT_ICON = "📍";

// Roam content is generated from the content sheet (data/roam-content.csv or the
// Google Sheet) by `npm run roam:content`, merged with the waypoint network in
// roamNetwork.js. Don't edit roamContent.generated.json by hand.

export const ROAM_DATA = ROAM_CONTENT;
