(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["naval"] = [
  {
    "slug": "overview",
    "section": "naval",
    "icon": "ship",
    "title": "Naval Overview",
    "seoTitle": "Foxhole Naval Overview | Pick a ship for your first trip",
    "metaDescription": "Choose a barge, freighter or gunboat in Foxhole. Count passengers, plan the crane handoff and compare sailing time with the complete road trip.",
    "tagline": "The war reaches across the water.",
    "summary": "Ask what has to come off the boat at the other end. For a group walking onto a beach, look for a BMS - Aquatipper. For a load of Shipping Containers between Seaports, look for a BMS - Ironship.",
    "sections": [
      {
        "heading": "Can everyone cross on one barge?",
        "body": [
          "An Aquatipper carries a driver and up to six passengers. If eight people are waiting and one will drive, seven need deck space. You are one place short. Arrange a second crossing or find another boat before anyone boards.",
          "If the ramp will not come up, count the passengers again. An overloaded barge cannot retract its ramp. For the landing, look for a beach or a Seaport dock. You cannot lower the ramp at every stretch of shoreline."
        ]
      },
      {
        "heading": "Where will you unload the freighter?",
        "body": [
          "The Ironship carries up to five eligible shippables in its hold. Ask for a crane at each end. At the receiving Seaport, find someone to move the Shipping Containers onto the loading area so the crew can transfer the crates. A crane on a remote shore could lift a container off your boat and still leave you without a way to retrieve the crates there.",
          "Time the handoff before deciding that sailing is quicker. Suppose the road trip takes 24 minutes. The boat needs 5 minutes to load, 12 to sail and 4 to unload at the same destination. That saves 3 minutes. A 3-minute wait for a crane erases the gain. If your real destination is inland, include the drive from the port as well."
        ]
      },
      {
        "heading": "What if the crew wants an escort?",
        "body": [
          "A gunboat has a mortar turret and mounts for tripod weapons. If a crew asks for a gunboat alongside the freighter, ask which position needs a player. You may be more useful staying at the dock to unload if the boat is already staffed.",
          "At the helm, use the mouse wheel to adjust the ship’s throttle and watch the speedometer. Try a small adjustment in open water to see how the vessel responds before approaching a busy dock."
        ]
      }
    ],
    "mistake": "Counting only the players on shore can leave an extra passenger stranded. Include anyone already standing on the barge.",
    "tip": "Before leaving, get a name for each job. Who is steering, who has the crane at the far end and who is taking the cargo inland?",
    "scope": "Foxhole on PC, Update 68. The barge example assumes a clear deck. Travel times are invented for comparison and include no onward drive.",
    "lastUpdated": "2026-12-26",
    "related": [
      "naval/logistics",
      "naval/landing-operations",
      "naval/large-ships",
      "maps/world-map"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/BMS_-_Aquatipper",
        "label": "Barge capacity, ramp limits and landing sites"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/BMS_-_Ironship",
        "label": "Freighter hold and crane access"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Shipping_Container",
        "label": "Transferring container contents at a loading area"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Seaport",
        "label": "Stationary cranes and loading areas"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Gunboat",
        "label": "Gunboat turret and mounts"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 ship throttle"
      },
      {
        "url": "https://www.foxholegame.com/post/devblog-update-68-engines-of-war",
        "label": "Siege Camp · Mouse wheel and speedometer"
      }
    ]
  },
  {
    "slug": "logistics",
    "section": "naval",
    "icon": "ship",
    "title": "Naval Logistics",
    "tagline": "Supply that travels by sea.",
    "seoTitle": "Foxhole Naval Logistics | Ferry trucks to a beach",
    "metaDescription": "Choose a Foxhole ferry route for a shore without a crane. Plan BMS Aquatipper crossings, check the ramp and find out why a loaded barge cannot leave.",
    "summary": "If the receiving crew needs a truck on a beach with no crane, take a BMS Aquatipper barge and drive the truck aboard. An Ironship can carry packaged cargo, but its hold needs a crane to unload.",
    "sections": [
      {
        "heading": "Choose the exit before you load",
        "body": [
          "Ask the receiving driver to pick a coastal beach with a clear route inland. Have the barge driver test the ramp there before you load if the shore is unfamiliar. A Seaport dock is another place the ramp can open.",
          "Use a standard truck such as the Colonial R-1 Hauler for this crossing. Flatbed Trucks and Heavy-Duty Trucks are too long to park on a barge. If the request is for a shipment of containers instead, arrange a crane at the receiving end and check the Shipping and Containers guide."
        ]
      },
      {
        "heading": "Two trucks and one barge",
        "body": [
          "Suppose both trucks need to stay on the far shore. Start with the barge and both trucks on the near side and carry one truck per crossing.",
          {
            "list": [
              "Take the first truck across. Have a driver move it off the beach.",
              "Bring the barge back empty to collect the second truck.",
              "Ferry the second truck across and unload it."
            ]
          },
          "That is three crossings for two deliveries. If the barge must finish at the original dock, plan a fourth crossing. Send the truck needed first on the first trip so its driver can start work during the return leg."
        ]
      },
      {
        "heading": "The truck is aboard but the barge will not move",
        "body": [
          "Check the deck before leaving. A parked vehicle and a shippable loaded by crane together will immobilize the barge. Leave one behind. Also check the passengers. More than six passengers prevent the barge from moving or raising its ramp.",
          "Raise the ramp to sail. At the destination, lower it before trying to enter the truck. If the driver’s door is hard to reach, use the interaction menu by the pole at the back of the barge and choose Enter Cargo Vehicle."
        ]
      }
    ],
    "mistake": "Promising a crane-free delivery after packaging the truck and putting it in an Ironship. Confirm how the driver will get the vehicle onto land before loading.",
    "tip": "Ask the receiving crew to report when the first truck is off the beach. If it cannot get inland, settle on a different drop point before committing the second truck.",
    "scope": "Foxhole on PC, Update 68. Single barge with two compatible standard trucks and drivers. The example counts crossings only. It assumes the ramp opens on both shores and excludes scouting trips.",
    "lastUpdated": "2026-12-30",
    "related": [
      "naval/overview",
      "logistics/shipping",
      "logistics/public-stockpiles",
      "naval/large-ships"
    ],
    "references": [
      {
        "label": "Barge vehicle limits, ramp controls and Enter Cargo Vehicle",
        "url": "https://foxhole.wiki.gg/wiki/BMS_-_Aquatipper"
      },
      {
        "label": "Beach landings for vehicles",
        "url": "https://foxhole.wiki.gg/wiki/Beaches"
      },
      {
        "label": "Colonial standard truck",
        "url": "https://foxhole.wiki.gg/wiki/R-1_Hauler"
      },
      {
        "label": "Freighter hold and crane requirements",
        "url": "https://foxhole.wiki.gg/wiki/BMS_-_Ironship"
      },
      {
        "label": "Siege Camp · Update 68 release notes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      }
    ]
  },
  {
    "slug": "landing-operations",
    "section": "naval",
    "icon": "ship",
    "title": "Landing Operations",
    "tagline": "Assaults from the sea.",
    "seoTitle": "Foxhole Landing Operations | From a Longhook to the beach",
    "metaDescription": "Prepare a Foxhole landing from a BMS Longhook. Check spawn supplies, build landing ships and diagnose a ramp that will not lower at the shore.",
    "summary": "Before your squad boards, check two things on the BMS Longhook. Can you build enough landing ships for the trip to shore? Can returning players respawn on the Longhook for the next trip?",
    "sections": [
      {
        "heading": "Check the spawn before the boats",
        "body": [
          "Open the map and hover over the anchored Longhook to see its stockpiles. Check for Soldier Supplies in the main stockpile. On board, use the ship’s menu to set it as your Forward spawn point. A player who selects it still needs Soldier Supplies there to respawn.",
          "If the squad has plenty of Basic Materials but no Soldier Supplies, send the shortage to the supply crew first. Building another boat will leave that spawn problem unsolved."
        ]
      },
      {
        "heading": "Can you build three boats with 27 Basic Materials?",
        "body": [
          "Anchor the Longhook to enable construction. At one of the four construction spots along its sides, bring up a landing ship blueprint. Use a Hammer and 10 Basic Materials to build it. Wardens get the MacConmara Shorerunner and Colonials get the Interceptor PA-12.",
          "Suppose three spots are free, three drivers are ready and you have 27 Basic Materials. Two boats cost 20, leaving 7. You need 3 more materials to complete the third. If the squad needs that third boat, ask for the missing materials before the drivers leave."
        ]
      },
      {
        "heading": "The ramp will not lower",
        "body": [
          "Have the driver check the shoreline. Both models can lower the ramp at a coastal beach. A stretch of rock at the water’s edge is a poor place to test it. Look for a beach nearby and tell the squad if the pickup point changes.",
          "Lowering the ramp holds the boat in place. Get everyone clear of the ramp before raising it for the return trip."
        ]
      }
    ],
    "mistake": "Assuming the crew can lower the ramp anywhere along the coast. Have the first driver confirm the ramp opens before the other boats approach.",
    "tip": "Ask one player to stay aboard the Longhook and report which boats are ready and whether the spawn still has supplies. Give returning players a specific beach to meet at.",
    "scope": "Foxhole on PC, Update 68. Existing Longhook, friendly crew and beach landing. The material budget covers only new landing ships.",
    "lastUpdated": "2026-12-30",
    "related": [
      "naval/logistics",
      "naval/large-ships",
      "building/field-bases",
      "guides/regiments-and-communication"
    ],
    "references": [
      {
        "label": "Longhook anchoring, construction spots and Forward spawn",
        "url": "https://foxhole.wiki.gg/wiki/BMS_-_Longhook"
      },
      {
        "label": "Landing ship role and faction variants",
        "url": "https://foxhole.wiki.gg/wiki/Landing_Ship"
      },
      {
        "label": "Warden construction cost and ramp controls",
        "url": "https://foxhole.wiki.gg/wiki/MacConmara_Shorerunner"
      },
      {
        "label": "Colonial construction cost and ramp controls",
        "url": "https://foxhole.wiki.gg/wiki/Interceptor_PA-12"
      },
      {
        "label": "Siege Camp · Update 68 release notes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      }
    ]
  },
  {
    "slug": "large-ships",
    "section": "naval",
    "icon": "ship",
    "title": "Large Ships",
    "seoTitle": "Foxhole Large Ships | Stop flooding and use a Dry Dock",
    "metaDescription": "Trace a flooded room, patch a leak and check a stalled Dry Dock repair. Learn why a Large Ship can stay damaged after the water is gone.",
    "tagline": "Capital vessels and their crews.",
    "summary": "If you find water below deck, tell the crew which room is filling. Close the bulkhead doors to limit the spread, check the hull and bring a Water Bucket. A dry room can still have a damaged hull.",
    "sections": [
      {
        "heading": "The next compartment is filling too",
        "body": [
          "A hole below the waterline lets water into the room beside it. An open bulkhead door lets the water reach the next room. Close it early. A large difference in water levels can keep a closed door from opening again.",
          "Before sealing a door, make sure the people inside know how to get back to the stairs. Have one player check the adjoining compartment. If it stays dry, that player can bring tools or help bail."
        ]
      },
      {
        "heading": "The water keeps coming back",
        "body": [
          "Reload a Water Bucket in the flooded room, carry it to the deck and throw the water overboard. If the level rises again, look for an unsealed hole or an open connection to another flooded room.",
          "Use a Hammer and Basic Materials on an ordinary hole. A large breach needs Metal Beams. Even after the flow stops, the large breach can reopen if the same compartment takes another hole. Plan to take the ship to a Dry Dock for a full repair."
        ]
      },
      {
        "heading": "The Dry Dock will not start",
        "body": [
          "Check that the ship is centered, its starboard side faces the dock and its anchor is raised. Close the dock, confirm it has power and check its supply of Naval Shell Plating.",
          "Starting a repair consumes 10 plating even for light damage. If two ships need a repair each and the crew has 16 plating, starting the first leaves 6. Ask for 4 more before promising the second crew a repair.",
          "Starting the repair clears the holes and water. Health recovers over time. Check the progress bar before telling the crew the ship is ready."
        ]
      }
    ],
    "mistake": "A Hammer can patch an ordinary hole. Using it on the ship will not restore the missing health on its own.",
    "tip": "Give the driver two separate reports. Say whether the leak is sealed and whether the room is still flooded.",
    "scope": "Foxhole on PC, Update 68. This guide covers Large Ships. The example counts one Dry Dock repair start per ship, excluding construction costs.",
    "lastUpdated": "2026-12-26",
    "related": [
      "naval/overview",
      "naval/landing-operations",
      "naval/logistics",
      "guides/how-to-not-waste-supplies"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Large_Ships",
        "label": "Floodable rooms, bulkhead doors, leak repairs and dock alignment"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Water_Bucket",
        "label": "Bailing water from a flooded room"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Dry_Dock",
        "label": "Repair conditions, plating and progress"
      }
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
