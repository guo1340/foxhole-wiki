(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["logistics"] = [
  {
    "slug": "scrap-to-frontline",
    "section": "logistics",
    "icon": "scrap",
    "title": "Scrap to Frontline",
    "seoTitle": "Foxhole Soldier Supplies Calculator and Truck Checklist",
    "metaDescription": "Plan a Soldier Supplies delivery in Foxhole. Calculate Salvage, Basic Materials, Medical orders and truck loads for each leg, then print a driver checklist.",
    "tagline": "Calculate production and truck loads for a Soldier Supplies delivery.",
    "summary": "Enter the shortage in shirts. If the base asks for crates, multiply by 10 first. Count ready crates at dispatch and loose Basic Materials (Bmats) at the Factory separately.",
    "delivery": true,
    "sections": [
      {
        "heading": "From the request to the truck",
        "body": [
          "Plan for the R-1 Hauler or Dunne Transport. Each has 15 slots. Deduct any occupied slots first. Salvage and loose Basic Materials (Bmats) each stack to 100 per slot. Every finished crate occupies a whole slot.",
          "Suppose a base requests 157 shirts. This example assumes two crates are ready and 120 Bmats are set aside.",
          {
            "list": [
              "Round 157 shirts up to 16 crates. That sends 160 shirts, three over the request. If you already have two crates, make 14.",
              "At 80 Bmats per crate, 14 crates cost 1,120 Bmats. Subtract the 120 loose Bmats already at the Factory. You need 1,000 more.",
              "The Refinery uses two Salvage per Bmat. Gather 2,000 Salvage. With 15 free slots, haul 1,500 and then 500. The 1,000 Bmats fit in one load.",
              "Produce the 14 new crates in four Medical orders of 4, 4, 4 and 2. Send 15 crates on one run and the final crate on another. If a second driver can take it, agree on the handoff before leaving."
            ]
          }
        ]
      },
      {
        "heading": "Where to collect each load",
        "body": [
          "Mine Salvage at a Salvage Field with a Hammer. At the Refinery choose the Basic Materials recipe. Use Personal output if you intend to collect the materials yourself. Retrieve them loose and bring them to the Factory.",
          "In the standard Factory, open Medical and select Soldier Supplies. Each click adds one crate, up to four per order. Start the order with the materials available. A player can have only one order in a category at this Factory. Collect the completed crates before placing another Medical order.",
          "The sheet gives minimum loads and orders independently. If the truck has fewer than four free slots, make sure you have room elsewhere to collect and stage an order, or queue smaller batches. For large jobs, collect materials as you go so the Refinery output has room."
        ]
      },
      {
        "heading": "Close the request",
        "body": [
          "At the agreed base, open its menu from the driver’s seat. Right-click the crate and use Submit to Stockpile. Select only the crates for this stop. Check the recent entries in the stockpile actions log before calling the delivery complete.",
          "If the request changes, enter the remaining shortage and count only the crates still available. For example, after the first 15 crates above, a seven-shirt shortage takes one more full crate. A fresh request for zero needs no run."
        ]
      }
    ],
    "tip": "Carrying one slot of other cargo? With 14 free slots, split the example’s 16 crates into 14 and two. The final leg still takes two runs, but the second truck has less spare room.",
    "scope": "Foxhole 1.68 · Standard Factory and loose material loads. The example assumes all finished crates are gathered at one dispatch point.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Update 68 release notes from Siege Camp",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Soldier Supplies · respawning, production and storage",
        "url": "https://foxhole.wiki.gg/wiki/Soldier_Supplies"
      },
      {
        "label": "Salvage · harvesting, conversion and stack size",
        "url": "https://foxhole.wiki.gg/wiki/Salvage"
      },
      {
        "label": "Basic Materials · conversion, recipes and slot size",
        "url": "https://foxhole.wiki.gg/wiki/Basic_Materials"
      },
      {
        "label": "Refinery · output options, capacity and collection",
        "url": "https://foxhole.wiki.gg/wiki/Refinery"
      },
      {
        "label": "Factory · Medical recipes, order limits and collection",
        "url": "https://foxhole.wiki.gg/wiki/Factory"
      },
      {
        "label": "Crate · one per inventory slot",
        "url": "https://foxhole.wiki.gg/wiki/Crate"
      },
      {
        "label": "R-1 Hauler · cargo capacity",
        "url": "https://foxhole.wiki.gg/wiki/R-1_Hauler"
      },
      {
        "label": "Dunne Transport · cargo capacity",
        "url": "https://foxhole.wiki.gg/wiki/Dunne_Transport"
      },
      {
        "label": "Stockpile · selection, submissions and logs",
        "url": "https://foxhole.wiki.gg/wiki/Stockpile"
      },
      {
        "label": "Base · inventory, stockpile and access from a truck",
        "url": "https://foxhole.wiki.gg/wiki/Base"
      }
    ],
    "related": [
      "logistics/refinery-factory-loop",
      "logistics/public-stockpiles"
    ]
  },
  {
    "slug": "refinery-factory-loop",
    "section": "logistics",
    "icon": "factory",
    "title": "Refinery and Factory Loop",
    "seoTitle": "Foxhole Refinery and Factory Guide for Medical Orders",
    "metaDescription": "Find missing Bmats, recover personal Refinery output and split an oversized Foxhole Medical order into batches you can collect.",
    "tagline": "Find missing Bmats and keep Medical orders moving.",
    "summary": "If a Factory order will not start, check three things first. Do you have the right loose material, is the order small enough, and is your previous Medical order still open?",
    "sections": [
      {
        "heading": "Find the output you made",
        "body": [
          "At the Refinery, follow the recipe arrow from input to output. Two Salvage produce one Basic Material. Components feed a different recipe for Refined Materials. Use the Basic Materials icon for a shirts order.",
          "If you chose Personal, select the output icon to retrieve loose materials into available inventory space. Public production goes to the Refinery stockpile. A driver looking only in public storage can miss a finished personal order.",
          "Check the order location as well. Hover over the Refinery icon on the map to see the status of your work there. At the building, inspect the remaining input and output before gathering more."
        ]
      },
      {
        "heading": "Fit the order to the materials",
        "body": [
          "Suppose a base asks for 41 shirts and you have 350 loose Bmats. The standard Factory produces Soldier Supplies in crates of 10, so five crates cover the request. Five cost 400 Bmats.",
          "Start four crates for 320 Bmats. You have 30 left. To pay 80 Bmats for the fifth crate, refine 100 Salvage into the missing 50 Bmats. If you already have one full crate of Soldier Supplies to send, skip that extra production.",
          "The example leaves nine surplus shirts if you send all five crates. Check that the destination wants the extra supply when another driver is also filling the same request."
        ]
      },
      {
        "heading": "Clear a blocked Medical order",
        "body": [
          "At the Factory, put the required materials in your inventory or the Factory inventory. In Medical, select Soldier Supplies and check the cost on screen before starting. A standard Factory order holds at most four crates.",
          "You can place only one order per category at that Factory. The category processes orders one at a time. Check the queue if the order has been accepted but production has not begun.",
          "Use the completed order’s green checkmark to collect the crates with enough free space. If you ordered Personal output, collect it yourself. Once you have the first four crates, place the last order."
        ]
      }
    ],
    "tip": "A four-crate order needs four clear slots at pickup. If the truck is carrying other cargo, count the empty slots before choosing a batch size.",
    "scope": "Foxhole 1.68 · Basic Materials and Soldier Supplies at a standard Factory. The worked order uses hypothetical stock and demand.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Update 68 release notes from Siege Camp",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Refinery · output options, capacity and collection",
        "url": "https://foxhole.wiki.gg/wiki/Refinery"
      },
      {
        "label": "Factory · Medical recipes, order limits and collection",
        "url": "https://foxhole.wiki.gg/wiki/Factory"
      },
      {
        "label": "Soldier Supplies · respawning, production and storage",
        "url": "https://foxhole.wiki.gg/wiki/Soldier_Supplies"
      },
      {
        "label": "Basic Materials · conversion, recipes and slot size",
        "url": "https://foxhole.wiki.gg/wiki/Basic_Materials"
      },
      {
        "label": "Crate · one per inventory slot",
        "url": "https://foxhole.wiki.gg/wiki/Crate"
      }
    ],
    "related": [
      "logistics/scrap-to-frontline",
      "logistics/public-stockpiles"
    ]
  },
  {
    "slug": "public-stockpiles",
    "section": "logistics",
    "icon": "crate",
    "title": "Public Stockpiles",
    "seoTitle": "Foxhole Public Stockpiles and Base Delivery Guide",
    "metaDescription": "Choose public depot storage or a frontline base in Foxhole. Split mixed cargo safely, check the actions log and confirm what a delivery supplied.",
    "tagline": "Decide whether to store crates or supply a base.",
    "summary": "For a base that needs shirts now, submit Soldier Supplies there. For another driver to collect sealed crates later, use the agreed Storage Depot stockpile. These two stops leave different things available.",
    "sections": [
      {
        "heading": "Identify the destination",
        "body": [
          "A Storage Depot keeps item crates intact. Its default storage is public. Check the selected stockpile before transferring anything, especially if you can also access a Reserve Stockpile.",
          "A base accepts ordinary Soldier Supplies crates into its stockpile as individual supplies. The base uses them for respawns. Leaving crates in the inventory skips the stockpile submission step.",
          "Ask where the next person needs to find the goods. If a driver is waiting at the depot, submitting the whole cargo to a base defeats the handoff."
        ]
      },
      {
        "heading": "Split a mixed truck safely",
        "body": [
          "Imagine a truck with eight crates of shirts. Three are for a base and five are promised to a second driver at the public depot.",
          {
            "list": [
              "Open the base menu from the driver’s seat. Right-click the Soldier Supplies crate and choose Submit to Stockpile. Select three crates.",
              "Check the stockpile actions log and the five crates left aboard. The three accepted crates supply 30 shirts. Respawns can change the visible stock while you unload.",
              "At the agreed Storage Depot, select the public stockpile and submit the remaining five crates. Tell the next driver which depot and how many crates to collect."
            ]
          },
          "Use Submit All to Stockpile only when every eligible item aboard belongs at this stop. In this example it could send all eight crates to the first base and leave none for the handoff."
        ]
      },
      {
        "heading": "When the count looks wrong",
        "body": [
          "Check the building and selected stockpile. Look at the icon and unit before comparing counts. Five crates in depot storage represent 50 shirts once submitted to a base.",
          "Read the recent actions for that stockpile. Compare what left your truck with what the destination accepted. If the two disagree, report only the amount you can verify.",
          "If the team needs a Reserve Stockpile, agree on it before unloading. A crate placed in public storage loses its eligibility for a Reserve Stockpile. Check the crate’s reservable label before relying on private storage."
        ]
      }
    ],
    "tip": "In a handoff message, include the building, selected stockpile, item and unit. “Five crates of Soldier Supplies in the public depot” is clearer than “five shirts.”",
    "scope": "Foxhole 1.68 · Ordinary Soldier Supplies crates at a friendly base or Storage Depot. The two-stop run is an example.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Update 68 release notes from Siege Camp",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Storage Depot · public storage and crate handling",
        "url": "https://foxhole.wiki.gg/wiki/Storage_Depot"
      },
      {
        "label": "Stockpile · selection, submissions and logs",
        "url": "https://foxhole.wiki.gg/wiki/Stockpile"
      },
      {
        "label": "Base · inventory, stockpile and access from a truck",
        "url": "https://foxhole.wiki.gg/wiki/Base"
      },
      {
        "label": "Soldier Supplies · respawning, production and storage",
        "url": "https://foxhole.wiki.gg/wiki/Soldier_Supplies"
      },
      {
        "label": "Reserve Stockpile · access and reservation rules",
        "url": "https://foxhole.wiki.gg/wiki/Reserve_Stockpile"
      }
    ],
    "related": [
      "logistics/scrap-to-frontline",
      "logistics/refinery-factory-loop"
    ]
  },
  {
    "slug": "shipping",
    "section": "logistics",
    "icon": "crate",
    "title": "Shipping and Containers",
    "seoTitle": "Foxhole Shipping and Containers Guide",
    "metaDescription": "Foxhole guide to shipping and containers: moving bulk crates and materials efficiently across regions.",
    "tagline": "Moving supply in bulk, not by hand.",
    "summary": "Carrying crates one at a time does not scale. Containers and dedicated shipping let logistics players move large volumes of supply efficiently — the difference between supplying a squad and supplying a front.",
    "teaches": [
      "What containers are for",
      "Bulk vs single-crate hauling",
      "Matching transport to distance",
      "How to ship without bottlenecks"
    ],
    "sections": [
      {
        "heading": "What shipping is",
        "body": [
          "Shipping is bulk logistics: using containers, large vehicles, trains, and ships to move many crates or large material volumes at once instead of hauling them individually.",
          "It is the scaling layer that lets a handful of players keep a whole region supplied."
        ]
      },
      {
        "heading": "Why bulk matters",
        "body": [
          "Single-crate hauling is fine for a quick top-up but collapses under the demand of an active front. Containers let one trip do the work of many.",
          "Efficient shipping frees players to fight, build, and gather instead of all of them driving."
        ]
      },
      {
        "heading": "Containers and how to use them",
        "body": [
          "Containers hold large quantities of crates or materials and are moved by suitable vehicles and cranes at depots and ports.",
          {
            "list": [
              "Pack containers with what a destination actually needs",
              "Use cranes at ports and depots to load and unload",
              "Stage containers near production so loading is quick",
              "Label your intent in chat so others do not duplicate the run"
            ]
          }
        ]
      },
      {
        "heading": "Matching transport to distance",
        "body": [
          "Short hops suit trucks; long backline hauls suit trains; cross-water moves suit ships. Picking the wrong tool wastes fuel and time.",
          "Plan the route before you load, including where you will refuel."
        ]
      },
      {
        "heading": "Common mistakes",
        "body": [
          "Shipping huge volumes to a base that is already full while a starving base nearby gets nothing. Confirm the need first.",
          "Leaving loaded containers stranded at a depot because the next leg was never arranged."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "Shipping connects the Refinery and Factory Loop to Public Stockpiles, and overlaps with Trains and Naval Logistics."
        ]
      }
    ],
    "mistake": "Hand-carrying crates one by one to supply an active front. It does not scale and burns time the war cannot spare.",
    "tip": "Before loading a container, decide its exact destination and the need it fills. Bulk delivered to the wrong base is bulk wasted.",
    "related": [
      "logistics/refinery-factory-loop",
      "logistics/trains",
      "logistics/public-stockpiles",
      "naval/logistics"
    ],
    "sources": [
      "official-wiki",
      "subreddit"
    ],
    "updateNotes": "Container, crane, and vehicle capacities are tuned between updates."
  },
  {
    "slug": "trains",
    "section": "logistics",
    "icon": "truck",
    "title": "Trains and Bulk Transport",
    "seoTitle": "Foxhole Trains Guide: Bulk Rail Transport",
    "metaDescription": "Foxhole trains guide: using rail for bulk transport of materials, crates, and equipment across long backline routes.",
    "tagline": "Rail moves the war by the ton.",
    "summary": "Trains are Foxhole's heavy-haul transport. Over rail networks they move enormous quantities of materials and crates across the backline far faster than any convoy of trucks.",
    "teaches": [
      "What rail transport is for",
      "Trains vs trucks vs ships",
      "How rail infrastructure works",
      "How to use trains responsibly"
    ],
    "sections": [
      {
        "heading": "What rail transport is",
        "body": [
          "Trains run on player-relevant rail networks and pull cars loaded with containers, materials, and equipment. One train can carry what would take a long line of trucks.",
          "Rail is the backbone of large-scale backline logistics."
        ]
      },
      {
        "heading": "Why trains matter",
        "body": [
          "When a front is consuming supply faster than trucks can deliver, rail is what keeps up. It concentrates huge throughput into a single coordinated run.",
          "A well-run rail line can supply multiple regions from a central production hub."
        ]
      },
      {
        "heading": "How rail works",
        "body": [
          "Rail requires track, stations, and the discipline to keep lines clear and trains moving.",
          {
            "list": [
              "Load cars and containers at production hubs and depots",
              "Run the train along established track to forward stations",
              "Unload near the front, then hand crates to trucks for the last leg",
              "Keep the line clear so trains are not blocked or abandoned"
            ]
          }
        ]
      },
      {
        "heading": "Trains vs trucks vs ships",
        "body": [
          "Trains win on long overland bulk hauls. Trucks win on flexible short-range delivery, especially the dangerous last stretch to the front. Ships win across water.",
          "Most efficient logistics chains the three together rather than relying on one."
        ]
      },
      {
        "heading": "Using trains responsibly",
        "body": [
          "Trains are shared, expensive infrastructure. Do not abandon one on the main line, do not block stations, and coordinate so two players are not running empty trains on the same route.",
          "A blocked rail line can choke a whole faction's logistics."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "Trains pair with Shipping and Containers for loading, Public Stockpiles for the destination, and Backline Regions for understanding routes."
        ]
      }
    ],
    "mistake": "Abandoning a train mid-line or blocking a station. One stuck train can stall every shipment behind it.",
    "tip": "Treat rail as shared infrastructure. Announce your route, keep moving, and clear the line when you are done.",
    "related": [
      "logistics/shipping",
      "logistics/public-stockpiles",
      "maps/backline-regions",
      "vehicles/logistics-trucks"
    ],
    "sources": [
      "official-wiki",
      "subreddit"
    ],
    "updateNotes": "Rail mechanics and train capacities are refined between updates."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
