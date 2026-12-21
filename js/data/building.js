(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["building"] = [
  {
    "slug": "field-bases",
    "section": "building",
    "icon": "bunker",
    "title": "Field Bases",
    "searchDescription": "Build an Encampment, assign a forward spawn and count Soldier Supplies.",
    "seoTitle": "Foxhole Encampment Guide | Build a Forward Spawn and Stock It",
    "metaDescription": "Looking for a Field Base in Foxhole? Learn what to load into a Construction Vehicle, where to put an Encampment and why a forward spawn can stop working.",
    "tagline": "Forward footholds, placed with care.",
    "summary": "For a standalone forward spawn, build an Encampment with a Construction Vehicle and 300 Basic Materials. If an older guide says to upgrade it to a Field Base, skip that step. Foxhole removed that upgrade.",
    "sections": [
      {
        "heading": "Where can the driver unload?",
        "body": [
          "Rule out roads, beaches, bridges and rocks for the Encampment itself. Try a patch of land beside the road. Before placing the blueprint, ask a driver to pull off, face the way out and leave room for another truck to pass.",
          "Imagine a bend with space for the tent on the inside but no room to turn a truck. Walk the outside of the bend and look for a covered pullout. Pick the site where the driver can leave without reversing into the line of traffic."
        ]
      },
      {
        "heading": "Separate the build load from the spawn stock",
        "body": [
          "Put the Basic Materials in the Construction Vehicle. If it holds 225 and you have 75 in a truck, move those 75 into the vehicle to reach 300. That finishes the material count for construction only.",
          "At the finished base, submit Soldier Supplies to the stockpile. Every ordinary respawn there spends one. With 18 in stock and 12 respawns before the next delivery, six remain if nothing else changes. Ask for more before they run out."
        ]
      },
      {
        "heading": "Why can’t I respawn here?",
        "body": [
          {
            "list": [
              "Check your assignment. Open the base interface and choose Assign Spawn Point. You can have only one Forward Base assigned at a time.",
              "Check that the Encampment still stands. A destroyed base needs rebuilding.",
              "Check the Soldier Supplies count in the stockpile. A load of rifles or uniforms cannot pay for a respawn."
            ]
          },
          "If the squad needs connected bunker upgrades, compare a Bunker Base before committing the vehicle."
        ]
      }
    ],
    "mistake": "Counting the materials in a nearby truck as if the construction arm could spend them directly.",
    "tip": "Send the driver two separate requests. Give the builder the material shortfall and the resupply driver the current Soldier Supplies count.",
    "related": [
      "logistics/public-stockpiles",
      "building/maintenance-supplies",
      "building/bunkers",
      "building/common-mistakes"
    ],
    "scope": "Foxhole on PC. New Encampments and normal forward respawns. Example loads are hypothetical. No delivery time is assumed.",
    "lastUpdated": "2026-12-21",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Encampment",
        "label": "Placement, cost and the retired Field Base upgrade"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Construction_Vehicle",
        "label": "Where the construction arm takes materials from"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Base",
        "label": "Assign Spawn Point and stockpile requirements"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Respawning",
        "label": "Forward spawn choices and Soldier Supplies consumption"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Building",
        "label": "Construction cost table"
      }
    ]
  },
  {
    "slug": "trenches",
    "section": "building",
    "icon": "trench",
    "title": "Building Trenches",
    "seoTitle": "Foxhole Trench Guide | Where to Put Stairs, Berms and Bridges",
    "metaDescription": "Lay out a trench between a bunker and a road. Choose an infantry entrance, check the firing angle and leave a crossing for supply trucks.",
    "tagline": "Dig lines that defend, not betray.",
    "summary": "Before digging, mark the direction defenders need to shoot, their route back to the bunker and the road the supply truck needs. Keep the trench clear of that road if possible.",
    "sections": [
      {
        "heading": "A bunker to the south and an approach from the north",
        "body": [
          "Imagine a road running north along the east side of your bunker. Dig a short Tier 1 trench with a Shovel across the northern approach, ending west of the road. A trench can connect to a bunker or another trench, giving infantry a covered route.",
          "Try Stairs on the side facing your bunker for easier access. Stand where a defender would fire and check the view north. Then turn around and check what someone who takes the trench could see to the south."
        ]
      },
      {
        "heading": "Choose between a Berm and Barbed Wire",
        "body": [
          "A Berm obstructs sight out of the trench in one direction. If a captured position would overlook your bunker, test a Berm on that side. Check that your own defenders still have a way out and a clear view of the approach.",
          "Barbed Wire slows infantry trying to get in. Each piece covers only one third of a long side. Walk the length of the trench to find any exposed stretches."
        ]
      },
      {
        "heading": "When the trench must cross the road",
        "body": [
          "Use the Bridge modification at the crossing. Stairs help infantry enter and leave the trench. They do not give an ordinary supply truck a crossing. Ask the driver to test the approach in both directions before extending the line.",
          {
            "route": "/building/common-mistakes",
            "label": "Check whether an unwanted trench can be filled in"
          }
        ]
      }
    ],
    "mistake": "Treating a tank crossing as proof the supply route works. Many tanks can cross an intact trench without a Bridge, while an ordinary truck cannot.",
    "tip": "If you are unsure about a new connection, walk the return route from the exposed end first. Identify the point where a pursuer would get a view into the bunker approach.",
    "related": [
      "combat/trenches-and-cover",
      "building/maintenance-supplies",
      "building/bunkers"
    ],
    "scope": "Foxhole on PC. Standard intact trenches. The road layout is an example. Vehicle exceptions and destroyed trench husks need separate checks.",
    "lastUpdated": "2026-12-21",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Trench",
        "label": "Digging, connections, modifications and vehicle exceptions"
      }
    ]
  },
  {
    "slug": "bunkers",
    "section": "building",
    "icon": "bunker",
    "title": "Bunkers",
    "searchDescription": "Check the six-piece Bunker Base rule, trench links and diagonal garrisons.",
    "seoTitle": "Foxhole Bunker Base Guide | Why the Upgrade Is Missing",
    "metaDescription": "Check the six-piece rule, the core tile and nearby garrisons before bringing a Construction Vehicle to build a Foxhole Bunker Base.",
    "tagline": "Fortifications that hold regions.",
    "summary": "For a new Bunker Base, pick a full-health Tier 1 bunker in a network of at least six bunker pieces. Count directly joined pieces. A trench can link two groups without making them one Bunker Network.",
    "sections": [
      {
        "heading": "Why six pieces on the map can still fail",
        "body": [
          "Picture a row of four bunkers, a trench and a pair of bunkers on the far side. The first group counts four and the second counts two. Neither qualifies. The trench is a connection between networks, not a shared wall.",
          "If the first group has room, add two bunker pieces directly to it. Four plus two gives six in that network. Look for where the dividing walls disappear. Directly joined pieces share health, so consider which part of the position will take fire before you extend it."
        ]
      },
      {
        "heading": "Check the proposed core",
        "body": [
          {
            "list": [
              "Choose a plain Tier 1 bunker at full health. Other pieces in the same network can be higher tiers.",
              "Check the corners as well as the sides. A garrison upgrade diagonally next to the candidate also rules it out.",
              "Look for an existing Bunker Base in the network. Only one is allowed."
            ]
          },
          "For example, in a two-by-three block with a garrison at the top left, neither middle piece works. The upper middle touches it along an edge and the lower middle touches it diagonally. Check the rightmost column for a candidate."
        ]
      },
      {
        "heading": "Bring the vehicle after the layout check",
        "body": [
          "Load 300 Basic Materials into the Construction Vehicle for the Tier 1 base modification. This excludes the work of digging the pieces. Installing the base removes the normal demolish option on its piece.",
          "If you are looking at a destroyed Bunker Base, stop counting new pieces. Rebuilding its husk is a different job and does not require the six-piece minimum."
        ]
      }
    ],
    "mistake": "Treating every bunker reachable through a trench as part of the same health pool.",
    "tip": "Mark the proposed core for the crew before anyone installs garrisons. Keep the neighboring squares and diagonals clear of them.",
    "related": [
      "building/maintenance-supplies",
      "building/field-bases",
      "building/common-mistakes",
      "facilities/overview"
    ],
    "scope": "Foxhole on PC. New Tier 1 construction. The layout checks assume open terrain and no additional interfering upgrades.",
    "lastUpdated": "2026-12-21",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Bunker_Base",
        "label": "New construction, modification cost and husk exception"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Bunker_Modification",
        "label": "Shared health, trench links, tier, adjacency and full-health checks"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Construction_Vehicle",
        "label": "Vehicle inventory and bunker conversion"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Building",
        "label": "Tier 1 cost cross-check"
      }
    ]
  },
  {
    "slug": "maintenance-supplies",
    "section": "building",
    "icon": "wrench",
    "title": "Maintenance Supplies",
    "seoTitle": "Foxhole Maintenance Supplies | How Many Msupps to Deliver",
    "metaDescription": "Read the hourly Msupp rate, calculate a delivery for the next shift and check why a stocked Maintenance Tunnel can miss a trench.",
    "tagline": "The supplies that stop decay.",
    "summary": "Hover over the Maintenance Supplies icon at the top right of the Base or Maintenance Tunnel menu. Multiply the hourly rate by the hours until the next delivery. Subtract the stock already there. If the result is zero or less, that stock covers the interval at the current rate.",
    "sections": [
      {
        "heading": "Will the tunnel last until the next shift?",
        "body": [
          "Suppose a tunnel uses 37 supplies per hour, holds 145 and needs to last six hours. It needs 222 supplies in total. Deliver 77 to cover the gap, or 114 if you want an extra hour at the same rate.",
          "If you are making the 77 at a Materials Factory, each batch yields 20 Maintenance Supplies for 150 Salvage and requires 3 MW. Three batches give 60, leaving you 17 short. Four take 600 Salvage and yield 80. Delivering all 80 leaves three spare after six hours at that rate.",
          {
            "route": "/facilities/common-facility-mistakes",
            "label": "Check factory power and find a missing batch"
          }
        ]
      },
      {
        "heading": "The stock is full but one trench is decaying",
        "body": [
          "Use a Hammer in Upgrade Mode on that trench. Check which Base or Maintenance Tunnel protects it, if any. Look at the tunnel on the map to see its range and enabled categories. A trench needs the Bunkers category. The Facilities filter alone will miss it.",
          "A blueprint warning about rapid decay near a region border changes the decision. Maintenance Supplies cannot prevent that kind of decay. For a new position, move the blueprint clear of the warning before committing materials."
        ]
      }
    ],
    "mistake": "Using a zero hourly rate as proof that everything is covered. Check the On or Off indicator and inspect the structure itself.",
    "tip": "Record the time, stock and hourly rate together. After a range or filter change, read the rate again before promising the next delivery.",
    "related": [
      "building/trenches",
      "building/bunkers",
      "vehicles/logistics-trucks"
    ],
    "scope": "Foxhole on PC. Update 68. The shift, stock and hourly rate are examples. Production uses the standard Materials Factory recipe.",
    "lastUpdated": "2026-12-21",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Maintenance_Supplies",
        "label": "Stockpile, consumption indicator and supply recipe"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Materials_Factory",
        "label": "Materials Factory batch inputs and output"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Maintenance_Tunnel",
        "label": "Structure categories and supply settings"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Decay",
        "label": "Hammer inspection and rapid decay"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Update 68 map tooltip changes"
      }
    ]
  },
  {
    "slug": "common-mistakes",
    "section": "building",
    "icon": "wrench",
    "title": "Common Building Mistakes",
    "searchDescription": "Fix truck crossings, fill a trench and check Maintenance Tunnel filters.",
    "seoTitle": "Foxhole Building Mistakes | Fix Trench Crossings and Decay",
    "metaDescription": "A truck cannot cross a trench, or defenses keep decaying near a stocked tunnel. Find the cause and choose a fix before digging again.",
    "tagline": "What new builders get wrong.",
    "summary": "If a trench cuts a delivery route, decide whether the crew needs the trench or the open ground. If the problem is decay, check the affected piece itself before ordering another load of Maintenance Supplies.",
    "sections": [
      {
        "heading": "A trench cuts the truck route",
        "body": [
          "An ordinary supply truck cannot cross a normal unbridged trench. If the defenders want to keep the trench, check where the driver approaches and put the Bridge modification at that crossing. Test with the actual delivery truck. Seeing a tank get across is a poor test for a truck.",
          "If the crew agrees to close an unmodified Tier 1 trench, use the fill option in its upgrade menu and dig the resulting blueprint with a Shovel. If that option is missing, check the tier and installed modifications first. Do not assume the same shovel procedure applies at higher tiers."
        ]
      },
      {
        "heading": "The tunnel has supplies but the trench is decaying",
        "body": [
          "Use a Hammer in Upgrade Mode on the affected piece. Look for its maintenance source and direction. Check the tunnel menu for the selected range and enabled categories. Hover over the maintenance icon to inspect supply status.",
          "For example, a tunnel covering General can protect an Encampment while missing a trench beside it. Trenches belong to the Bunkers category. If the trench is in range, check that category before widening the range."
        ]
      },
      {
        "heading": "The next extension is still a blueprint",
        "body": [
          "Look at the maintenance coverage indicator while placing the blueprint. Walk back to the last covered position, then compare the proposed edge with the tunnel settings. If the crew cannot supply the extension, shorten the line before anyone starts digging."
        ]
      }
    ],
    "mistake": "Trying to fix a disabled maintenance category by delivering more supplies to the same tunnel.",
    "tip": "After changing a tunnel setting, recheck the farthest piece you want to protect and an existing piece on the opposite side.",
    "related": [
      "building/field-bases",
      "building/trenches",
      "building/bunkers",
      "building/maintenance-supplies"
    ],
    "scope": "Foxhole on PC. Normal trenches and Maintenance Tunnels. The fill procedure here covers only an unmodified Tier 1 trench.",
    "lastUpdated": "2026-12-21",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Trench",
        "label": "Vehicle access, Bridge modification and filling a trench"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Decay",
        "label": "Checking coverage on a blueprint or existing structure"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Maintenance_Tunnel",
        "label": "Range controls, General and Bunkers filters"
      }
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
