// The two Roam mini-maps (Peter, 24 Oct 2026 master maps; choice of map per view: Nov 2026).
//
//   full:  "Virtual Village 3 to bus stand wo waypoints labelled master map" — the whole road
//          up to the bus stand. Used for views at or north of waypoint B.
//   south: "Virtual Village 3 wo borders master map" — the village itself, larger. Used for
//          every view south of A and B.
//
// Waypoint positions (POINT_DATA in RoamData.js) are % of the FULL map. `box` says which part
// of the full map each image shows, in the same %; the south map was measured against the
// full map's waypoint dots (12 dots, < 1 px error).
import fullMap from '/src/assets/roam-map-full.jpg';
import southMap from '/src/assets/roam-map-south.jpg';

export const ROAM_MAPS = {
  full: { src: fullMap, width: 1232, height: 1468, box: { top: 0, left: 0, width: 100, height: 100 } },
  south: { src: southMap, width: 1800, height: 1185, box: { top: 44.87, left: 0.2, width: 99.8, height: 55.05 } },
};

// Waypoints at or north of B (and the roads beyond A) need the full map.
const NORTH_POINTS = new Set(['A', 'B', 'Chand', 'Bhabua', 'Jagariya']);

export function mapForView(endpoints) {
  const north = [endpoints?.from, endpoints?.to].some((p) => NORTH_POINTS.has(p));
  return north ? ROAM_MAPS.full : ROAM_MAPS.south;
}

// Full-map % -> % of the given map image (may fall outside 0-100 if off that map).
export function toMapPercent(map, pos) {
  if (!pos) return null;
  const { box } = map;
  return {
    top: ((pos.top - box.top) / box.height) * 100,
    left: ((pos.left - box.left) / box.width) * 100,
  };
}
