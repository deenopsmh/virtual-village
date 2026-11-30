// Roam waypoint network: which path each arrow leads to, and where each path sits on the map.
// Content (labels, descriptions, images) lives in the sheet — see data/roam-content.csv.
export const ROAM_NETWORK = {
  "A-to-Bhabua": {
    "mapEndpoints": {
      "from": "A",
      "to": "Bhabua"
    },
    "paths": {
      "down": "A-to-B",
      "left": "A-to-Chand"
    }
  },
  "A-to-Chand": {
    "mapEndpoints": {
      "from": "A",
      "to": "Chand"
    },
    "paths": {
      "down": "A-to-B",
      "right": "A-to-Bhabua"
    }
  },
  "A-to-B": {
    "mapEndpoints": {
      "from": "A",
      "to": "B"
    },
    "paths": {
      "up": "B-to-A",
      "down": "B-to-FF"
    }
  },
  "B-to-A": {
    "mapEndpoints": {
      "from": "B",
      "to": "A"
    },
    "paths": {
      "right": "A-to-Bhabua",
      "down": "B-to-FF",
      "left": "A-to-Chand"
    }
  },
  "B-to-FF": {
    "mapEndpoints": {
      "from": "B",
      "to": "FF"
    },
    "paths": {
      "down": "FF-to-EE",
      "up": "FF-to-B"
    }
  },
  "FF-to-B": {
    "mapEndpoints": {
      "from": "FF",
      "to": "B"
    },
    "paths": {
      "down": "FF-to-EE",
      "up": "B-to-A"
    }
  },
  "FF-to-EE": {
    "mapEndpoints": {
      "from": "FF",
      "to": "EE"
    },
    "paths": {
      "up": "FF-to-B",
      "down": "EE-to-C"
    }
  },
  "EE-to-FF": {
    "mapEndpoints": {
      "from": "EE",
      "to": "FF"
    },
    "paths": {
      "up": "FF-to-B",
      "down": "EE-to-C"
    }
  },
  "EE-to-C": {
    "mapEndpoints": {
      "from": "EE",
      "to": "C"
    },
    "paths": {
      "up": "C-to-EE",
      "down": "C-to-GG",
      "right": "C-to-V"
    }
  },
  "C-to-EE": {
    "mapEndpoints": {
      "from": "C",
      "to": "EE"
    },
    "paths": {
      "up": "EE-to-FF",
      "down": "C-to-GG",
      "right": "C-to-V"
    }
  },
  "C-to-V": {
    "mapEndpoints": {
      "from": "C",
      "to": "V"
    },
    "paths": {
      "down": "C-to-GG",
      "up": "C-to-EE"
    }
  },
  "C-to-GG": {
    "mapEndpoints": {
      "from": "C",
      "to": "GG"
    },
    "paths": {
      "up": "GG-to-C",
      "down": "GG-to-AA"
    }
  },
  "GG-to-C": {
    "mapEndpoints": {
      "from": "GG",
      "to": "C"
    },
    "paths": {
      "right": "C-to-V",
      "up": "C-to-EE",
      "down": "C-to-GG"
    }
  },
  "GG-to-AA": {
    "mapEndpoints": {
      "from": "GG",
      "to": "AA"
    },
    "paths": {
      "up": "AA-to-GG",
      "down": "AA-to-D",
      "left": "AA-to-M"
    }
  },
  "AA-to-GG": {
    "mapEndpoints": {
      "from": "AA",
      "to": "GG"
    },
    "paths": {
      "up": "GG-to-C",
      "down": "GG-to-AA"
    }
  },
  "AA-to-D": {
    "mapEndpoints": {
      "from": "AA",
      "to": "D"
    },
    "paths": {
      "up": "D-to-AA",
      "left": "D-to-G",
      "down": "D-to-E"
    }
  },
  "D-to-AA": {
    "mapEndpoints": {
      "from": "D",
      "to": "AA"
    },
    "paths": {
      "left": "AA-to-M",
      "up": "AA-to-GG",
      "down": "AA-to-D"
    }
  },
  "D-to-E": {
    "mapEndpoints": {
      "from": "D",
      "to": "E"
    },
    "paths": {
      "up": "E-to-D",
      "down": "E"
    }
  },
  "E-to-D": {
    "mapEndpoints": {
      "from": "E",
      "to": "D"
    },
    "paths": {
      "down": "D-to-E",
      "up": "D-to-AA",
      "left": "D-to-G"
    }
  },
  // Peter, 24-25 Nov 2026: no forward arrow at E; turn around faces D, back steps to D-to-E
  "E": {
    "mapEndpoints": {},
    "paths": {
      "around": "E-to-D",
      "down": "D-to-E"
    }
  },
  "D-to-G": {
    "mapEndpoints": {
      "from": "D",
      "to": "G"
    },
    "paths": {
      "right": "G-to-D",
      "left": "G-to-K"
    }
  },
  "G-to-D": {
    "mapEndpoints": {
      "from": "G",
      "to": "D"
    },
    "paths": {
      "up": "D-to-AA",
      "down": "D-to-E",
      "left": "D-to-G"
    }
  },
  "G-to-K": {
    "mapEndpoints": {
      "from": "G",
      "to": "K"
    },
    "paths": {
      "right": "K-to-G"
    }
  },
  "K-to-G": {
    "mapEndpoints": {
      "from": "K",
      "to": "G"
    },
    "paths": {
      "right": "G-to-D",
      "left": "G-to-K",
      "up": "G-to-M"
    }
  },
  "G-to-M": {
    "mapEndpoints": {
      "from": "G",
      "to": "M"
    },
    "paths": {
      "up": "M-to-N",
      "down": "M-to-G",
      "left": "M-to-L"
    }
  },
  "M-to-G": {
    "mapEndpoints": {
      "from": "M",
      "to": "G"
    },
    "paths": {
      "down": "G-to-D",
      "left": "G-to-K",
      "up": "G-to-M"
    }
  },
  "M-to-N": {
    "mapEndpoints": {
      "from": "M",
      "to": "N"
    },
    "paths": {}
  },
  "M-to-L": {
    "mapEndpoints": {
      "from": "M",
      "to": "L"
    },
    "paths": {}
  },
  "AA-to-M": {
    "mapEndpoints": {
      "from": "AA",
      "to": "M"
    },
    "paths": {
      "left": "M-to-AA",
      "right": "AA-to-M"
    }
  },
  "M-to-AA": {
    "mapEndpoints": {
      "from": "M",
      "to": "AA"
    },
    "paths": {
      "left": "M-to-AA",
      "right": "AA-to-M"
    }
  },
  // 2000s-only paths (Peter's 2000s list, Oct 29 2026); arrows come from roamNavigation.js
  "D-to-Sherpur": {
    "mapEndpoints": {
      "from": "D",
      "to": "Sherpur"
    }
  },
  "K-to-Naughara": {
    "mapEndpoints": {
      "from": "K",
      "to": "Naughara"
    }
  },
  "K-to-L": {
    "mapEndpoints": {
      "from": "K",
      "to": "L"
    }
  },
  "L-to-K": {
    "mapEndpoints": {
      "from": "L",
      "to": "K"
    }
  },
  "L-to-M": {
    "mapEndpoints": {
      "from": "L",
      "to": "M"
    }
  },
  "N-to-M": {
    "mapEndpoints": {
      "from": "N",
      "to": "M"
    }
  },
  "N-to-DD": {
    "mapEndpoints": {
      "from": "N",
      "to": "DD"
    }
  },
  "DD-to-N": {
    "mapEndpoints": {
      "from": "DD",
      "to": "N"
    }
  },
  // Peter's Nov 1 2020s list: road north from A to the village of Jagariya
  "A-to-Jagariya": {
    "mapEndpoints": {
      "from": "A",
      "to": "Jagariya"
    }
  },
  // Peter, 25 Nov 2026: right turn from N to DD / left turn from DD to N
  "DD-to-C": {
    "mapEndpoints": {
      "from": "DD",
      "to": "C"
    }
  }
};

// Arrows Peter set by hand (24-25 Nov 2026 lists). These win over the arrows worked out
// from the map in roamNavigation.js. A view ID means "go there"; null means "no arrow".
// `all` applies to both eras; an era key applies to that era only (and wins over `all`).
export const MOVE_OVERRIDES = {
  all: {
    "A-to-Jagariya": { back: "A-to-Bhabua" },
    "G-to-M": { back: null },
    "M-to-G": { around: "M-to-N" },
    "M-to-N": { around: "M-to-G" },
    "N-to-DD": { right: "DD-to-C", around: "N-to-M", forward: null },
    "DD-to-N": { left: "DD-to-C" },
    "DD-to-C": { around: "DD-to-N", right: null },
    "M-to-AA": { forward: "AA-to-GG" },
  },
  "2000s": {
    // the bus stand matters more than the sheep (no A to Jagariya photo in the 2000s yet)
    "B-to-A": { forward: "A-to-Bhabua" },
  },
};
