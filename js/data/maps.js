(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["maps"] = [
  {
    "slug": "world-map",
    "section": "maps",
    "icon": "mappin",
    "title": "World Map Basics",
    "tagline": "Learn to read the whole war.",
    "seoTitle": "Foxhole World Map | Region control, victory towns and grids",
    "metaDescription": "Read Foxhole’s world map, distinguish zone ownership from victory progress and send a precise grid reference to a squadmate in the same region.",
    "summary": "Your squad takes a base. The map changes color, but the war score stays put. Check which base changed hands, whether it carries the victory marker and which upgrades it has.",
    "sections": [
      {
        "heading": "Find the right hex",
        "body": [
          "Type the town or region name into the search box at the top right of the map. Turn on Locations, Bases and Region Zones in the legend. Each named hex is a region. The smaller areas outlined inside it are zones.",
          "Check the region name at the bottom left before giving anyone a grid reference. The orange arrow marks your position. If you searched for a town in a different hex, your local grid will not locate it."
        ]
      },
      {
        "heading": "Read the color change",
        "body": [
          "Each zone belongs to the faction holding its World Base, either a Town Base or a Relic Base. With the default colors, blue means Wardens and green means Colonials. An unclaimed zone has no faction color.",
          "Suppose your squad takes a Relic Base in a zone that still says Friendly Starting Territory when you hover over it. That label records who started with the territory. It stays fixed even if the enemy takes the base and your squad later recaptures it."
        ]
      },
      {
        "heading": "Check the victory marker",
        "body": [
          "In World Conquest, look for the marked Town Base in each active region. Your faction needs to hold that base with Provisional Garrison unlocked for it to count. A Relic Base can change a zone’s color without adding a victory town.",
          "Use the target shown at the upper left of the map for this war. Suppose it reads 30 and your faction has 28. Taking a Relic Base leaves the gap at two. If you then secure a new marked town and finish Provisional Garrison, the gap drops to one, assuming nothing else changes."
        ]
      },
      {
        "heading": "Give a teammate a grid reference",
        "body": [
          "Inside your current region, hold Ctrl and left-click the location on the map to insert its coordinates into chat. Add the region name and explain what you want your teammate to do.",
          "For practice, read H8k5 as column H, row 8, keypad square 5. Each large square measures 125 meters per side and contains nine smaller squares. If two trucks are waiting in H8, include the keypad number and a visible landmark.",
          "Try this fictional pickup request. “Umbral Wildwood H8k5, pick up the driver beside the truck with its lights on.” The recipient can narrow the search from an entire hex to one small square and still has a way to tell the trucks apart."
        ]
      }
    ],
    "mistake": "Counting every newly friendly zone toward victory. Check the marker and the upgrade before reporting a change in the score.",
    "tip": "If two teammates disagree on a color, compare the faction names first. Players can change the map palette in their graphics settings.",
    "scope": "Foxhole on PC, Update 68. The score and pickup are practice examples. Check your current World Conquest map for the active regions and target.",
    "lastUpdated": "2026-12-30",
    "related": [
      "maps/frontline-regions",
      "maps/backline-regions",
      "maps/supply-lines",
      "guides/map-intel-radio"
    ],
    "references": [
      {
        "label": "Foxhole Wiki · Map controls, legend and coordinates",
        "url": "https://foxhole.wiki.gg/wiki/Map_Screen"
      },
      {
        "label": "Foxhole Wiki · Regions and hexes",
        "url": "https://foxhole.wiki.gg/wiki/Regions"
      },
      {
        "label": "Foxhole Wiki · Ownership and starting territory",
        "url": "https://foxhole.wiki.gg/wiki/Region_Zone"
      },
      {
        "label": "Foxhole Wiki · Victory requirements",
        "url": "https://foxhole.wiki.gg/wiki/World_Conquest"
      },
      {
        "label": "Siege Camp · Update 68 release notes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      }
    ]
  },
  {
    "slug": "frontline-regions",
    "section": "maps",
    "icon": "mappin",
    "title": "Frontline Regions",
    "tagline": "Where the war is actively fought.",
    "seoTitle": "Foxhole Frontline Regions | Deployment diamonds and queues",
    "metaDescription": "Read Foxhole’s reinforcement circles and deployment diamonds. Find out why a quiet region can have a queue and how a group crosses a border together.",
    "summary": "To find a front that needs help, open the deployment screen in the Home Region. Look for a blinking circle around a black diamond. Red signals an urgent call for reinforcements. Hover over the diamond to check the region before committing.",
    "sections": [
      {
        "heading": "What the three signals tell you",
        "body": [
          {
            "list": [
              "Contested means the enemy holds at least one zone in the region. Ask your squad which town needs help before assuming there is fighting at the selected base.",
              "The friendly population rating shows a recent average for the region. Even a quiet front can have a queue if the game limits how many players your side can bring in to balance the two factions.",
              "The size of the diamond reflects Garrison Size at that particular point. A larger diamond gives you more deployments there, even if a smaller one sits closer to the fighting."
            ]
          }
        ]
      },
      {
        "heading": "Can three friends take the same point?",
        "body": [
          "Each deployment uses one point of Garrison Size. Suppose a base has exactly two left. With no other arrivals or changes, the first two friends can deploy there. The third cannot. The diamond only shows relative size. Agree on a fallback before anyone clicks.",
          "If that point runs out, check another diamond in the same region and agree where to meet. If the delay is a region queue, switching bases within it can still leave you waiting. For a quicker start, look for a reinforcement call in another region."
        ]
      },
      {
        "heading": "When the queue clears",
        "body": [
          "If you queued from home, stay in the Home Region. You can leave the deployment area and the game will send you to your destination automatically when you get a spot.",
          "At a land crossing, wait by the border and follow the travel prompt when your spot opens. A driver can queue everyone in a vehicle together. Wait until all passengers have spots. If one passenger wants to leave the queue alone, they should get out first and then exit the queue."
        ]
      }
    ],
    "mistake": "Treating a failed crossing as proof the region is full. An obstacle on the far side can also block travel. Check the game’s message before moving the vehicle.",
    "tip": "Give your squad both the region name and a fallback base. If you split up, nearby members of your active squad are highlighted on the map.",
    "scope": "Foxhole on PC, Update 68. Home Region deployment and land crossings. The three-player example isolates Garrison Size and assumes the region can admit everyone.",
    "lastUpdated": "2026-12-28",
    "related": [
      "maps/world-map",
      "maps/backline-regions",
      "guides/frontline-basics",
      "maps/supply-lines"
    ],
    "references": [
      {
        "label": "Deployment screen, reinforcement signals and Garrison Size",
        "url": "https://foxhole.wiki.gg/wiki/Deployment"
      },
      {
        "label": "Finding the deployment area and reading urgent requests",
        "url": "https://foxhole.wiki.gg/wiki/Home_Region"
      },
      {
        "label": "Border travel, obstacles and faction balance",
        "url": "https://foxhole.wiki.gg/wiki/Regions"
      },
      {
        "label": "Siege Camp · vehicle group queues and individual exits",
        "url": "https://www.foxholegame.com/post/update-63-release-notes"
      },
      {
        "label": "Siege Camp · Update 68 release notes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      }
    ]
  },
  {
    "slug": "backline-regions",
    "section": "maps",
    "icon": "mappin",
    "title": "Backline Regions",
    "tagline": "Where the war is supplied.",
    "seoTitle": "Foxhole Backline Regions | Choose a town for a supply run",
    "metaDescription": "Choose a Foxhole backline town for a Basic Materials order. Read the map, calculate Salvage per crate and deliver to the right Storage Depot reserve.",
    "summary": "Choose a backline region by the job you can finish there. For a request for crates of Basic Materials, find the receiving Storage Depot first. Then look for a working Refinery and a nearby Salvage Field. You can fill this order without a Factory.",
    "sections": [
      {
        "heading": "Compare two towns on the map",
        "body": [
          "Use the Resources filter to find fields and the Structures filter to find buildings. Hover over a Salvage Field in a friendly zone to check how many nodes remain. Field locations can change between wars, so check this war’s map before setting off.",
          "Imagine one town has a Factory beside the depot but the nearest Refinery is across the border. A second town has a Refinery and a field with Salvage left, both on the depot side of the border. For this order I would start in the second town. A Factory is useful for turning materials into equipment, while the Refinery itself can supply the crates you need."
        ]
      },
      {
        "heading": "How much Salvage for three crates?",
        "body": [
          "The Refinery makes one Basic Material from two Salvage. A crate holds 100 Basic Materials, so budget 200 Salvage per crate. Three full crates need 600 Salvage.",
          "Suppose you return with 450 Salvage and start with no finished materials. That makes 225 Basic Materials. You can send two full crates now and keep 25 materials toward the third. You still need 75 materials, so ask the next collector for 150 Salvage."
        ]
      },
      {
        "heading": "Keep the crates eligible for the reserve",
        "body": [
          "If the order is for a Reserve Stockpile, choose Personal at the Refinery before submitting the Salvage. Use Retrieve All as Crates on the finished output. This gives you reservable crates. Public refining sends the output to the Refinery’s public stockpile.",
          "At the Storage Depot, select the agreed reserve from the stockpile list before submitting. Ask the receiving driver to confirm they can access that reserve. A reserve belongs to a specific depot, so include the town in your pickup message."
        ]
      }
    ],
    "mistake": "Counting 225 materials as three crates because the last one has been started. The driver can collect only two full crates from that batch.",
    "tip": "Send a short handoff message such as “Two crates of bmats ready at the west depot in our reserve. Still need 150 Salvage for the third.” Replace the example location with the actual depot and check the road with a recent driver.",
    "scope": "Foxhole on PC, Update 68. Example towns and quantities. The order uses Personal refining with enough room for the output and access to the destination reserve.",
    "lastUpdated": "2026-12-28",
    "related": [
      "maps/world-map",
      "logistics/scrap-to-frontline",
      "logistics/trains",
      "maps/supply-lines"
    ],
    "references": [
      {
        "label": "Map filters and field tooltips",
        "url": "https://foxhole.wiki.gg/wiki/Map_Screen"
      },
      {
        "label": "Field locations and gathering Salvage",
        "url": "https://foxhole.wiki.gg/wiki/Salvage_Field"
      },
      {
        "label": "Equipment production at a Factory",
        "url": "https://foxhole.wiki.gg/wiki/Factory"
      },
      {
        "label": "Refining modes, recipe and reservable crates",
        "url": "https://foxhole.wiki.gg/wiki/Refinery"
      },
      {
        "label": "Salvage conversion and crate size",
        "url": "https://foxhole.wiki.gg/wiki/Basic_Materials"
      },
      {
        "label": "Crate storage and pickup",
        "url": "https://foxhole.wiki.gg/wiki/Storage_Depot"
      },
      {
        "label": "Depot-specific reserves, selection and access",
        "url": "https://foxhole.wiki.gg/wiki/Reserve_Stockpile"
      },
      {
        "label": "Siege Camp · Update 68 release notes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      }
    ]
  },
  {
    "slug": "supply-lines",
    "section": "maps",
    "icon": "mappin",
    "title": "Supply Lines",
    "seoTitle": "Foxhole Supply Lines | Check stockpiles and map coverage",
    "metaDescription": "Trace a Foxhole delivery from a Depot to a friendly base. Check the stockpile, spot a coverage gap at a border and avoid duplicating an incoming load.",
    "tagline": "The routes that feed the war.",
    "summary": "Start at the friendly base that needs supplies. Hover over it on the map to see what it holds. Work back to a Storage Depot or Seaport, then check the road between them for gaps in your faction’s map intelligence.",
    "sections": [
      {
        "heading": "Is the request still open?",
        "body": [
          "A text Map Post can outlast the player who wrote it. Read the comments and ask what has already arrived. At the source, cycle through the stockpiles you can access. Confirm which one you plan to use before telling a second driver to meet you there.",
          "Suppose a player requested 12 crates of one item. A driver confirms 5 arrived after the request, and another has 4 on the way. That leaves 3 crates to assign. If the second driver turns back with the load, the amount still needed rises to 7. Keep the 4 separate from the delivered count until someone confirms they arrived."
        ]
      },
      {
        "heading": "Why does the road look empty?",
        "body": [
          "Check the last intelligence update in the lower left of the map. Interact with a base to refresh it, or equip a Radio for repeated updates. The Radio receives your faction’s reports. A fresh timestamp cannot tell you what is happening beyond their coverage.",
          "Turn on Intel Coverage in the map legend. Look for the white circle around a Watch Tower. Even if the tower stands next to a region border, it can gather information only in its own region. Inspect the far side separately."
        ]
      },
      {
        "heading": "Two routes share the same crossing",
        "body": [
          "Imagine the main road and a longer track merge at a bridge. If the problem is on the main road before the junction, the track may help. If the problem is at the bridge, both routes lead straight to it.",
          "Ask a recent driver when they crossed and which side they reached. Check for a different crossing or a source already on the receiving side before taking the longer road."
        ]
      }
    ],
    "mistake": "An old request for crates and a current stockpile count can refer to different units. Confirm the unit with the requester before subtracting anything.",
    "tip": "When you leave, comment on the request with the item, quantity and destination. Update it again once the load arrives.",
    "scope": "Foxhole on PC, Update 68. The request and road layout are examples. All quantities refer to crates of the same item.",
    "lastUpdated": "2026-12-26",
    "related": [
      "maps/world-map",
      "combat/recon-and-partisans",
      "logistics/trains",
      "maps/backline-regions"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Map_Screen",
        "label": "Stockpile tooltips, accessible reserves and map legend"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Map_Post",
        "label": "Player comments and persistence after logout"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Map_Intelligence",
        "label": "Intel timestamps, updates and region boundaries"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Watch_Tower",
        "label": "Watch Tower coverage and regional limits"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Radio",
        "label": "Receiving intelligence while equipped"
      }
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
