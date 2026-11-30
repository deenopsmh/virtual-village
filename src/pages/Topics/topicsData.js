// Topics page content — from Peter's "VV3 Topics texts and images – Environment only.docx"
// (26 Nov 2026). Same shape as contextsData.js. Images: `drive` = Google Drive file ID of the
// copy in your "VV3 site images" folder (Peter's own files aren't public); `local` = file under
// src/assets/VV3 Images - Copy. Add `iiif` when Charlie uploads them.
// Items with no image show an "Image coming soon" placeholder.

export const TOPIC_SECTIONS = [
  {
    id: "environment",
    title: "Environment",
    header: [
      {
        // Peter: "[FIND IMAGE IN FILE flora Chainpur 2026] unknown leaves diagonal" — not in the Drive yet
        file: "flora Chainpur 2026 (unknown leaves diagonal)",
      },
    ],
    note: "See also",
    noteLink: { to: "/contexts#natural", label: "The natural context" },
    noteAfter: "under Contexts.",
    paragraphs: [
      "Human and natural environments blend far more seamlessly in Chainpur than in the cities or suburbs of India.  Agriculture requires most residents to leave their homes, walk through Chainpur's streets, and work in the fields of that or another village.  Most residents closely follow the weather, the position of the sun, and the phases of the moon in concern for their impact on agriculture or in expectation of religious practices or holidays.  Homes have few amenities in terms of climate control: air conditioning for the wealthy, ceiling fans and electric heaters for the middle class.  For those many without their own petrol-powered generators, the frequent loss of electricity means no such amenities.",
      "Because precipitation runs off the nearby mountains onto the surrounding flood-enriched plain, the Chainpur nexus has particularly good water resources. These primarily rely on the rains which the annual monsoon dumps from July to September. Farming commences in earnest then and lasts throughout the dry season from September to March. The hot season brings devastatingly high temperatures that parch the earth, scorch vegetation, and winnow weak wildlife while occasionally killing very young and elderly residents. The pace of life for most people slows dramatically at this time.  As elsewhere in India and much of the world, these temperatures have been rising, to the consternation of all.",
      "Human activity profoundly impacts the natural environment.  Agriculture has cleared most of the landscape surrounding Chainpur, leaving only small groves of trees interspersed among the expansive fields that are divided by earthen embankments.  Foxes, rabbits, snakes, and other small animals inhabit the fields whereas larger animals still range through the mountains.  However, the numbers of these have declined due to extensive hunting for food, treasure, and pleasure.  Tigers, elephants, and sloth bears that once roamed the forests have all but disappeared from this part of India although monkeys, boar, and deer can still be found in relative abundance.  In both hill- and field-country a wide variety of birds thrive, ranging in size from the kingfisher which perches patiently above a pond on a telephone wire to Black Kites which make thermal vortices visible as they orbit as a group on the rising air.",
      "The story of the Black Vulture, once ubiquitous, offers its own cautionary tale.  These large vultures, with their impressive wing spans, have been driven to near extinction throughout much of India, along with other vulture species (at least three of which declined 91-98%). A painkiller that had been widely administered to cattle was ingested by vultures feeding on carcasses.  The drug, Diclofenac, was outlawed for veterinary use in 2006.  A scientific study suggests that this has led to 500,000 human deaths due to greater infections.  Beyond the loss of lives among vultures and humans, a study has suggested the economic cost just between 2000 and 2005 was Rs 58,621 crore per year (USD $69.4 billion).",
      "The environmental impact of the Green Revolution that began in the 1950s and allowed India to become a grain exporter due to the widespread application of new farming technologies has yet to be assessed. No one knows what long-term side effects the reliance on chemical fertilizers, increased use of pumped water for irrigation, and other innovations may engender, although they have guaranteed in the near term the ability of India to feed itself.",
    ],
    sources: [
      {
        text: "“Explained: How did the decline in vulture population lead to the death of human beings,” Times of India, August 4, 2024.",
        url: "https://timesofindia.indiatimes.com/etimes/trending/explained-how-did-the-decline-in-vulture-population-lead-to-the-death-of-human-beings/articleshow/112233029.cms",
      },
      {
        text: "Salim, R., Kapur, S., Schervish, M. et al. “Plastic burning particulate matter as a source of environmentally persistent free radicals and reactive oxygen and chlorine species.” npj Clean Air 1, 14 (2025).",
        url: "https://doi.org/10.1038/s44407-025-00015-8",
      },
    ],
    explore: [
      {
        file: "burning trash Mujavir Tola chickens.JPG",
        local: "burning trash Mujavir Tola_/burning trash Mujavir Tola chickens",
        era: "2020s",
        callout: "See residents burn trash",
        description: "In some places around Chainpur, residents attempt to dispose of trash by burning.  This potentially releases toxic materials into the air, especially from plastic refuse.",
      },
      {
        // Peter: image to be added later — placeholder for now
        file: "butcher shop with Black Vultures",
        era: "1990s & 2000s",
        callout: "See vultures disappear",
        description: "In the 1990s, Black Vultures lined the walls of this butcher shop.  By the 2000s, they had disappeared entirely.",
      },
      {
        file: "recycling godown road to Malik Sarai",
        era: "2020s",
        callout: "See a recycling business",
        description: "",
        images: [
          { file: "recycling godown 1 road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown 1 road to Malik Sarai" },
          { file: "recycling godown 2 road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown 2 road to Malik Sarai" },
          { file: "recycling godown inside road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown inside road to Malik Sarai" },
          { file: "recycling godown outside collection 1 road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown outside collection 1 road to Malik Sarai" },
          { file: "recycling godown outside collection 2 road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown outside collection 2 road to Malik Sarai" },
          { file: "recycling godown outside collection 3 road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown outside collection 3 road to Malik Sarai" },
          { file: "recycling godown outside collection different road to Malik Sarai.JPG", local: "recycling godown road to Malik Sarai/recycling godown outside collection different road to Malik Sarai" },
        ],
      },
      {
        file: "Svacch Sarvekhan Gramin 2025 sign.JPG",
        local: "Svacch Sarvekhan Gramin 2025 sign",
        era: "2020s",
        callout: "See efforts for waste management",
        // Peter's doc has a placeholder translation ("??") after the name — left out until he supplies it
        description: "The  Svacch Sarvekhan Gramin represents a national effort to provide toilets for all Indians and provide proper waste management.  The round eyeglasses invoke Mohandas (Mahatma) Gandhi and his work to improve Indian life.",
      },
      {
        file: "stack of dried gobar north of Malik Sarai.JPG",
        drive: "1-F09RBZmp8Ue46C9YZqq3STgahfX31i3",
        era: "2020s",
        callout: "See the use of dry dung",
        description: "Some Chainpur residents collect and dry the dung of bovine in order to burn it later.  They might be burnt in home fires by those who cannot afford any other fuel or to keep warm those who guard fields at night as harvesting season nears.",
      },
      {
        file: "Indian pond heron.JPG",
        drive: "1RToJMbrvqGj0V_bkCisNvF9z5twCsku2",
        era: "2010s",
        callout: "See an Indian pond heron on the wing",
        description: "For all of their negative impacts on natural environments, agricultural fields and artificial ponds provide ample feeding for birds such as this Indian pond heron.",
      },
      {
        file: "waterpump in Marai?.JPG",
        drive: "1oRCtdwNxn2TUoXyj2AjvOH9q_M4RMrPx",
        era: "2020s",
        callout: "See tube well infrastructure",
        description: "In the 1990s, the Bihar state government sought to introduce many more tube wells to Chainpur and other areas in order to ensure better access to clean water than open wells could provide.  Tube wells were sunk throughout the village.",
      },
      {
        file: "Hath(i) Kua well.JPG",
        drive: "1FIIe-D0RMwfkVZsMEArtwEOLnZSREUxN",
        era: "2020s",
        callout: "See archaeological futures",
        description: "The stepwell, perhaps dug and built five centuries ago, slowly fills with the plastic waste ubiquitous to Chainpur.  When they unearth this site in the future, what will archaeologists discern about the respective accomplishments of the 16th and 21st centuries?",
      },
    ],
  },
];
