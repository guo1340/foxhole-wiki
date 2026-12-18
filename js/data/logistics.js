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
        "heading": "Split the last run between drivers",
        "body": [
          "Read 3 × 4 + 2 on the sheet as three full orders of four crates followed by one order of two. The same notation on a truck leg gives the full loads first and any smaller load last.",
          "Suppose the second driver has just two free slots and the first has 14. Keep the sheet at 14 for the first truck. Its final leg reads 14 + 2. The second driver can take that last load. Agree on a message such as “North base, 14 crates with Red, 2 with Blue, 16 total.”",
          "If Blue can carry only one crate, those two trucks can move 150 shirts together on the first trip. The base still needs seven. Reserve the last crate for another trip. If Blue is delayed, ask whether that crate is already on the road before making a replacement."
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
    "lastUpdated": "2026-12-18",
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
    "seoTitle": "Foxhole Shipping Container Guide and Ironship Capacity",
    "metaDescription": "Fix a Shipping Container that will not package, count Ironship cargo spaces and transfer crates at a Foxhole Seaport or Storage Depot.",
    "tagline": "Pack a Shipping Container and plan an Ironship load.",
    "summary": "If the Package button will not work, check the 15 inventory slots. They must be empty. Your crates can stay in the separate stockpile, which holds up to 60 crates.",
    "sections": [
      {
        "heading": "Pack a shipment at the port",
        "body": [
          {
            "list": [
              "Open the unpackaged Shipping Container. Use Submit to Stockpile on the crates you intend to ship. Read the current and maximum crate counts in its stockpile.",
              "Clear any loose items from the inventory. Package the container before lifting it. Once it is on the vehicle you cannot open it to correct the load.",
              "Stop the BMS Ironship and open its cargo hold. Make sure the crane operator has access to the ship. Lift the packaged container into the hold, then close the hold before sailing."
            ]
          }
        ]
      },
      {
        "heading": "Will 236 crates fit?",
        "body": [
          "An Ironship can carry five standard Shipping Containers. At 60 crates each, that gives a ceiling of 300 crates when all five spaces are available.",
          "Suppose one space is already occupied by other cargo. Divide the 236 crates among four containers. Fill three with 60 each and put the remaining 56 in the fourth. Four crate spaces remain. A request for 241 crates would leave one crate behind with that same hold layout."
        ]
      },
      {
        "heading": "Unload without storing the container by accident",
        "body": [
          "At the receiving Seaport, stop the ship and open the hold. Lift the container onto a loading area with a crane. At a Storage Depot the same crate transfer works when the container is on its loading area.",
          "Open the building interface. Look at the container stockpile in the lower left, check the receiving stockpile and choose Submit to Stockpile for a partial transfer. Leave any crates intended for another destination in the container.",
          "For a complete transfer, Submit Loading Area Equipment moves all the crates. Pressing it again stores the empty container itself. Stop after the first press if the crew wants to reuse the container."
        ]
      }
    ],
    "tip": "When you hand off the shipment, report the crates that reached the receiving stockpile. A container still on the ship has yet to supply it.",
    "scope": "Foxhole 1.68 · Standard Shipping Containers with item crates. The example assumes an accessible Ironship and working cranes at both Seaports.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Shipping Container · inventory, stockpile and packaging",
        "url": "https://foxhole.wiki.gg/wiki/Shipping_Container"
      },
      {
        "label": "BMS Ironship · cargo hold and crane access",
        "url": "https://foxhole.wiki.gg/wiki/BMS_-_Ironship"
      },
      {
        "label": "Seaport · moving crates on the loading area",
        "url": "https://foxhole.wiki.gg/wiki/Seaport"
      },
      {
        "label": "Storage Depot · loading area and stockpile controls",
        "url": "https://foxhole.wiki.gg/wiki/Storage_Depot"
      }
    ],
    "related": [
      "logistics/public-stockpiles",
      "logistics/trains",
      "logistics/scrap-to-frontline"
    ]
  },
  {
    "slug": "trains",
    "section": "logistics",
    "icon": "truck",
    "title": "Trains and Bulk Transport",
    "seoTitle": "Foxhole Large Train Guide for Flatbed Cars and Crate Capacity",
    "metaDescription": "Count BMS Longrider flatbeds after reserving room for locomotives, load crates by crane and diagnose a wrong turn or a stalled large train in Foxhole.",
    "tagline": "Count BMS Longrider flatbeds and check the rail route.",
    "summary": "A large train has room for 15 cars including locomotives. If one BMS Black Bolt pulls only BMS Longrider flatbeds, you can fit 14 flatbeds. A second engine leaves room for 13 flatbeds.",
    "sections": [
      {
        "heading": "Can the train carry 785 crates?",
        "body": [
          "A Longrider takes one standard Shipping Container on its loading area. Each container holds up to 60 item crates. Count only the flatbeds available for this order.",
          {
            "list": [
              "One locomotive and 14 flatbeds give 840 crate spaces. For 785 crates, load 13 full containers and put five crates in the last one. That leaves 55 spaces.",
              "Two locomotives and 13 flatbeds give 780 spaces. Arrange a separate handoff for the extra five crates or revise the train before loading."
            ]
          },
          "If the return route calls for a second locomotive, place one at each end. Only one driver can operate a locomotive on the train at a time."
        ]
      },
      {
        "heading": "Load the cars and check the route",
        "body": [
          {
            "list": [
              "Trace the route on Railway Tracks. A large train cannot use Small Gauge Railway Tracks, even where the two lines cross.",
              "Bring the cars close together and use the coupling option between them. Check each flatbed before committing freight. Update 68 added coupling and decoupling entries to train car Action Logs.",
              "Package the containers and load each onto a flatbed with a crane. Confirm a crane at the other end can reach the cars and the receiving depot’s loading area.",
              "Put Coal in the Black Bolt’s inventory. From the driver’s seat, check the white route line at each fork."
            ]
          }
        ]
      },
      {
        "heading": "If a switch points the wrong way",
        "body": [
          "Stop before the fork and wait for every connected car to stop. The driver cannot dismount while any car is moving. Toggle the semaphore on foot, then check the line again from the locomotive.",
          "At the destination, unload with a crane. For a Storage Depot handoff, place the container on the loading area and transfer the crates to the agreed stockpile. Confirm how many crates the next driver can collect."
        ]
      }
    ],
    "tip": "If a flatbed stays behind when you start moving, check the coupling before loading more freight. If a second driver cannot enter the other locomotive, first check who is at the controls.",
    "scope": "Foxhole 1.68 · Large trains carrying standard Shipping Containers. Both capacity examples assume the listed flatbeds are free for crates. They do not predict travel time.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "BMS Black Bolt · fuel and locomotive limits",
        "url": "https://foxhole.wiki.gg/wiki/BMS_Black_Bolt"
      },
      {
        "label": "BMS Longrider · crane loading and flatbed capacity",
        "url": "https://foxhole.wiki.gg/wiki/BMS_Longrider"
      },
      {
        "label": "Trains · track types, signals and train length",
        "url": "https://foxhole.wiki.gg/wiki/Trains"
      },
      {
        "label": "Shipping Container · inventory, stockpile and packaging",
        "url": "https://foxhole.wiki.gg/wiki/Shipping_Container"
      },
      {
        "label": "Storage Depot · loading area and stockpile controls",
        "url": "https://foxhole.wiki.gg/wiki/Storage_Depot"
      }
    ],
    "related": [
      "logistics/shipping",
      "logistics/scrap-to-frontline",
      "logistics/public-stockpiles"
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
