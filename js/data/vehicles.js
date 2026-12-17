(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["vehicles"] = [
  {
    "slug": "logistics-trucks",
    "section": "vehicles",
    "icon": "truck",
    "title": "Logistics Trucks",
    "seoTitle": "Foxhole Logistics Trucks and Crate Capacity",
    "metaDescription": "Count free slots in a Dunne Transport or R-1 Hauler, split a Soldier Supplies request into truckloads and deliver crates to the right Foxhole stockpile.",
    "tagline": "Count free slots in a Dunne Transport or R-1 Hauler.",
    "summary": "An empty standard truck holds 15 item crates. Check the inventory before promising a single run. Even one occupied slot can turn the last crate into a separate delivery.",
    "sections": [
      {
        "heading": "Which truck are you driving?",
        "body": [
          "The Colonial R-1 Hauler and Warden Dunne Transport each have 15 inventory slots. An item crate takes one slot, even beside another crate of the same type. Count only the slots available for this request.",
          "The driver can check the remaining fuel. Both trucks take Diesel or Petrol. Mud and cargo weight slow them down, and neither truck can cross a trench. Confirm the road still reaches the base before leaving."
        ]
      },
      {
        "heading": "Can you deliver 141 shirts in one run?",
        "body": [
          "Suppose a base needs 141 Soldier Supplies, also called shirts. You have enough full crates ready, each containing 10 shirts.",
          {
            "list": [
              "With one slot occupied, 14 crates fit. They deliver 140 shirts. That leaves the base one short.",
              "With all 15 slots free, the truck can deliver 150 shirts. That covers the request with nine extra."
            ]
          },
          "If the other cargo has to stay aboard, arrange a second load for the last crate. In the Scrap to Frontline dispatch sheet, enter 141 shirts, 15 ready crates and 14 free slots per leg. Change the slots to 15 to compare the delivery count."
        ]
      },
      {
        "heading": "Unload a mixed shipment",
        "body": [
          "Check the label first. A crate marked Disassembled needs to go through storage such as a Storage Depot or Seaport before you can deliver its contents to a Bunker Base.",
          "For ordinary crates, open the receiving base’s stockpile from the truck. Choose Submit to Stockpile on the intended cargo and confirm the quantity if prompted. Save Submit All to Stockpile for a load meant entirely for this stop.",
          "Check what the base accepted before telling the next driver how much is still missing."
        ]
      }
    ],
    "tip": "If the request changes from 141 to 140 shirts before departure, the truck with 14 free slots can now cover it in one load.",
    "scope": "Foxhole 1.68 · Standard trucks carrying ordinary item crates. The example counts loaded trips to one base with no other deliveries.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "R-1 Hauler · inventory, crew and fuel",
        "url": "https://foxhole.wiki.gg/wiki/R-1_Hauler"
      },
      {
        "label": "Dunne Transport · fuel, terrain and capacity",
        "url": "https://foxhole.wiki.gg/wiki/Dunne_Transport"
      },
      {
        "label": "Item crates · slots, labels and delivery restrictions",
        "url": "https://foxhole.wiki.gg/wiki/Crate"
      },
      {
        "label": "Soldier Supplies · shirts in a crate",
        "url": "https://foxhole.wiki.gg/wiki/Soldier_Supplies"
      },
      {
        "label": "Stockpiles · selected crates and full loads",
        "url": "https://foxhole.wiki.gg/wiki/Stockpile"
      }
    ],
    "related": [
      "logistics/scrap-to-frontline",
      "logistics/public-stockpiles",
      "logistics/shipping"
    ]
  },
  {
    "slug": "armored-cars",
    "section": "vehicles",
    "icon": "truck",
    "title": "Armored Cars",
    "seoTitle": "Foxhole Armored Cars Guide for the Xiphos and O’Brien V.110",
    "metaDescription": "Crew a T3 Xiphos or O’Brien V.110, identify the right ammunition and split a 7.92mm crate between two armored cars in Foxhole.",
    "tagline": "Share 7.92mm between two Xiphos or O'Brien V.110 cars.",
    "summary": "Ask for the model before bringing ammunition. The Colonial T3 Xiphos and Warden O’Brien V.110 both use 7.92mm. An O’Brien V.101 Freeman needs 40mm shells.",
    "sections": [
      {
        "heading": "Assign the two seats",
        "body": [
          "In the Xiphos and V.110, seat 1 is the driver. Seat 2 controls the twin-barrel machine gun, including aiming, firing and reloading. The turret can turn through a full circle.",
          "Before leaving, have the gunner check the ammunition slot while the driver checks fuel and picks a way back. A third player needs another ride."
        ]
      },
      {
        "heading": "Share one crate between two cars",
        "body": [
          "One crate of 7.92mm supplies 30 magazines. Submit it to a friendly base that accepts the ammunition, then draw the magazines. Each of these cars can store 30 magazines in its dedicated slot.",
          "Suppose one car already has 18 magazines in that slot and the second has none. To fill the first car, take 12 from the new supply. Give the remaining 18 to the second car.",
          "For an even split instead, give six to the first car and 24 to the second. Both slots now hold 24. This count covers stored magazines only. Leave any ammunition already in the guns out of it."
        ]
      },
      {
        "heading": "Pick a route the driver can use",
        "body": [
          "Both cars lose speed off road and cannot cross trenches. If a trench cuts the direct route, find a path around it before committing the car. The turret lets the gunner watch a side road while the driver keeps the car pointed toward the exit.",
          "The 7.92mm ammunition does no damage to structures. If the task is to destroy a building, save those magazines. Anti-tank weapons threaten both lightly armored cars. Pull back if you spot one covering your route."
        ]
      }
    ],
    "tip": "Give the resupply driver a magazine count as well as a caliber. A request for 12 magazines leaves room to share the rest of a full crate.",
    "scope": "Foxhole 1.68 · Standard Xiphos and V.110 armored cars. The Freeman is included only to distinguish ammunition types.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "T3 Xiphos · turret, crew and ammo storage",
        "url": "https://foxhole.wiki.gg/wiki/T3_%E2%80%9CXiphos%E2%80%9D"
      },
      {
        "label": "O’Brien V.110 · crew, magazine capacity and movement",
        "url": "https://foxhole.wiki.gg/wiki/O%27Brien_V.110"
      },
      {
        "label": "7.92mm · compatible vehicles and crate contents",
        "url": "https://foxhole.wiki.gg/wiki/7.92mm"
      },
      {
        "label": "Item crates · slots, labels and delivery restrictions",
        "url": "https://foxhole.wiki.gg/wiki/Crate"
      },
      {
        "label": "O’Brien V.101 Freeman · 40mm cannon",
        "url": "https://foxhole.wiki.gg/wiki/O%27Brien_V.101_Freeman"
      }
    ],
    "related": [
      "vehicles/half-tracks",
      "vehicles/logistics-trucks",
      "logistics/public-stockpiles"
    ]
  },
  {
    "slug": "tanks",
    "section": "vehicles",
    "icon": "tank",
    "title": "Tanks",
    "seoTitle": "Foxhole Tank Guide for the Devitt Mk. III and Falchion",
    "metaDescription": "Assign three tank seats and calculate how many 40mm shells fit a Warden Devitt Mk. III or Colonial Falchion before requesting another crate.",
    "tagline": "Count 40mm shells for a Devitt Mk. III or Falchion.",
    "summary": "Check the dedicated ammo slot before calling for two crates. The Warden Devitt Mk. III light tank holds 35 shells there. The Colonial 85K-b Falchion assault tank holds 45.",
    "sections": [
      {
        "heading": "Who checks fuel and who counts shells?",
        "body": [
          "Both tanks have three seats. Give each player a check to complete while the tank is still at the supply point.",
          {
            "list": [
              "Seat 1 drives and can see the fuel level. Both models take Diesel or Petrol. Tell the commander whether you need to refuel.",
              "Seat 2 controls the 40mm turret and handles firing and reloading. Report the shell count in the ammo slot separately from any round in the cannon.",
              "Seat 3 commands. The commander can open the hatch to use binoculars. Pick a landmark for the driver to return to and confirm the gunner knows it."
            ]
          }
        ]
      },
      {
        "heading": "How much of the second crate do you need?",
        "body": [
          "Imagine your tank has 12 shells in its dedicated slot. You want to fill that slot and have two ordinary 40mm crates available. Each holds 20 shells. Nothing gets fired or reloaded during this check.",
          {
            "list": [
              "Devitt Mk. III. There is room for 23 more shells. One crate brings the slot to 32. Take three more shells to reach 35, leaving 17 at the supply point.",
              "Falchion. There is room for 33 more. After the first 20, take another 13 to reach 45, leaving seven at the supply point."
            ]
          },
          "These are separate examples. In either case, submit the crates to an item stockpile that accepts 40mm before retrieving the individual shells. You cannot open the crates directly."
        ]
      },
      {
        "heading": "What should you tell the next driver?",
        "body": [
          "If the Devitt now has 35 in its slot, tell logistics the tank is full and the stockpile has 17 left from your order. A driver who hears only that two crates arrived could count all 40 as spare ammunition.",
          "If the next request is for a Wolfhound, the same 40mm shells fit its cannon. Confirm the vehicle name before using either tank capacity for another crew."
        ]
      }
    ],
    "tip": "A Devitt with 15 shells in the slot has room for exactly one full crate of 20. At 16, leave one shell in the stockpile.",
    "scope": "Foxhole 1.68 · Standard Devitt Mk. III and 85K-b Falchion. Counts cover the dedicated ammo slot only, with no rounds moved to the gun.",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Devitt Mk. III · Warden crew and 40mm slot",
        "url": "https://foxhole.wiki.gg/wiki/Devitt_Mk._III"
      },
      {
        "label": "85K-b Falchion · Colonial crew and 40mm slot",
        "url": "https://foxhole.wiki.gg/wiki/85K-b_%E2%80%9CFalchion%E2%80%9D"
      },
      {
        "label": "40mm · guns and shells per crate",
        "url": "https://foxhole.wiki.gg/wiki/40mm"
      },
      {
        "label": "Item crates · inventory slots and opening crates",
        "url": "https://foxhole.wiki.gg/wiki/Crate"
      },
      {
        "label": "Balfour Wolfhound 40mm · pushing, reloading and towing",
        "url": "https://foxhole.wiki.gg/wiki/Balfour_Wolfhound_40mm"
      }
    ],
    "lastUpdated": "2026-12-18",
    "related": [
      "vehicles/field-guns",
      "vehicles/logistics-trucks",
      "logistics/public-stockpiles"
    ]
  },
  {
    "slug": "half-tracks",
    "section": "vehicles",
    "icon": "truck",
    "title": "Half-Tracks",
    "seoTitle": "Foxhole Half-Tracks Guide for the Javelin and Niska Mk. I",
    "metaDescription": "Find the gunner seat, mount a tripod weapon and check passenger space and ammunition on the Foxhole Javelin and Niska Mk. I half-tracks.",
    "tagline": "Fit a tripod weapon on a Javelin or Niska Mk. I.",
    "summary": "If nobody can use seat 3, check the mount first. The Colonial HH-a Javelin and Warden Niska Mk. I Gun Motor Carriage start with an empty mount. The gunner seat only opens once a weapon is installed.",
    "sections": [
      {
        "heading": "Install the weapon",
        "body": [
          "Carry the mounted weapon to the half-track. With default controls, press B to enter placement mode. Aim at the vehicle’s mount until the weapon preview appears on it, then left-click to install.",
          "For a swap, open the vehicle menu and select Detach Tripod Weapon. Check the replacement weapon’s ammunition before loading up."
        ]
      },
      {
        "heading": "Board from the correct end",
        "body": [
          "Front and rear seats are separate. You cannot switch between the two groups from inside the vehicle.",
          {
            "list": [
              "Front seats 1 and 2 hold the driver and one passenger.",
              "Rear seat 3 belongs to the gunner, who aims, fires and reloads the mounted weapon.",
              "Rear seats 4 through 7 hold four passengers who can use secondary equipment."
            ]
          },
          "If the intended gunner is in the front passenger seat, stop and let them get out and board at the rear."
        ]
      },
      {
        "heading": "Check the passenger count",
        "body": [
          "Suppose the driver and gunner are already aboard and six more players arrive. One passenger can sit up front and four can sit in back. Five can ride, so arrange another lift for the sixth. Leaving the mount empty does not create another passenger seat."
        ]
      },
      {
        "heading": "Match the dedicated slot to the weapon",
        "body": [
          "Both models have one general inventory slot. Installing a weapon adds a dedicated slot for its ammunition. A Daucus isg.III lets that slot hold 14 rounds of 30mm. With a Cutler Foebreaker it holds 10 RPG rounds.",
          "If you have 16 rounds of 30mm ready for a Daucus and the dedicated slot is empty, 14 fit there. Account separately for the two left over."
        ]
      }
    ],
    "tip": "If the gunner can sit down but cannot cover a side road, check which way the half-track faces. Its mount points forward with 90 degrees of traverse.",
    "scope": "Foxhole 1.68 · Standard HH-a Javelin and Niska Mk. I half-tracks on PC with default controls. Ammo counts cover the dedicated slot only.",
    "lastUpdated": "2026-12-17",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "HH-a Javelin · seats and weapon options",
        "url": "https://foxhole.wiki.gg/wiki/HH-a_%E2%80%9CJavelin%E2%80%9D"
      },
      {
        "label": "Niska Mk. I · crew, mount and ammunition limits",
        "url": "https://foxhole.wiki.gg/wiki/Niska_Mk._I_Gun_Motor_Carriage"
      },
      {
        "label": "Vehicle seats · entrances and seat switching",
        "url": "https://foxhole.wiki.gg/wiki/Vehicles"
      },
      {
        "label": "Mounted weapons · placement and removal controls",
        "url": "https://foxhole.wiki.gg/wiki/Mounted_Weapons"
      },
      {
        "label": "Daucus isg.III · 30mm ammunition",
        "url": "https://foxhole.wiki.gg/wiki/Daucus_isg.III"
      },
      {
        "label": "Cutler Foebreaker · RPG ammunition",
        "url": "https://foxhole.wiki.gg/wiki/Cutler_Foebreaker"
      }
    ],
    "related": [
      "vehicles/armored-cars",
      "vehicles/logistics-trucks"
    ]
  },
  {
    "slug": "field-guns",
    "section": "vehicles",
    "icon": "shell",
    "title": "Field Guns",
    "seoTitle": "Foxhole Field Gun Guide for the Balfour Wolfhound 40mm",
    "metaDescription": "Find out why a Wolfhound will not move. Check both crew positions, the reload and the tow connection before bringing a field gun forward.",
    "tagline": "Push or tow a Balfour Wolfhound 40mm.",
    "summary": "If the Wolfhound stops after a shot, ask whether the gunner is reloading. A reload holds the gun in place even with both players present. The gun itself needs no fuel.",
    "sections": [
      {
        "heading": "Which side should you take?",
        "body": [
          "On this Warden field cannon the driver stands on the left, the gunner on the right. The driver moves the gun. The gunner fires and reloads its 40mm cannon.",
          "Both positions must be occupied to push. To swap jobs, get off the gun and take the other position. Someone standing on the metal spade at the back can ride along, but that leaves any empty crew position unfilled."
        ]
      },
      {
        "heading": "Can three players move two guns?",
        "body": [
          "Suppose you need to push two Wolfhounds at the same time. Each needs a driver and a gunner. Three players can move one gun and leave one player free. Wait for a fourth player before committing both.",
          "If a gunner leaves to collect ammunition, call a halt or put the spare player on the right. Ask the replacement to confirm that the reload has finished before ordering movement."
        ]
      },
      {
        "heading": "When should the truck take over?",
        "body": [
          "Check the towing rating before choosing a truck. The Wolfhound has a Light towed weight. A Dunne Leatherback 2a has Light towing power. A regular Dunne Transport has only Very Light towing power and will move very slowly with this gun.",
          "Back the truck up until the rear hitch overlaps the coupler on the gun. Stand close to the joint and open the interaction menu to hitch them together. If that option is missing, check the alignment and your distance from the joint. An overencumbered truck cannot tow.",
          "At the drop point, unhitch the gun and put the pair back on the gun. Check the approach for an open trench without a crossing. The Wolfhound cannot push straight across it. Choose the return path before the crew advances."
        ]
      },
      {
        "heading": "What can you load before leaving?",
        "body": [
          "The dedicated slot holds 40 shells. If it is empty, two ordinary crates of 20 supply exactly that many. Submit both to a stockpile that accepts 40mm, then retrieve the rounds. Count what is already in the slot before requesting another crate."
        ]
      }
    ],
    "tip": "Have the gunner call out the reload before it starts. If the crew needs to move first, agree on a stopping point for the reload.",
    "scope": "Foxhole 1.68 · Warden Balfour Wolfhound 40mm on foot or behind a Warden truck. The crew example counts simultaneous pushes only.",
    "lastUpdated": "2026-12-18",
    "references": [
      {
        "label": "Siege Camp · Update 68 and hotfixes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Balfour Wolfhound 40mm · pushing, reloading and towing",
        "url": "https://foxhole.wiki.gg/wiki/Balfour_Wolfhound_40mm"
      },
      {
        "label": "Dunne Transport · Warden truck inventory and hitching",
        "url": "https://foxhole.wiki.gg/wiki/Dunne_Transport"
      },
      {
        "label": "Dunne Leatherback 2a · Light towing power",
        "url": "https://foxhole.wiki.gg/wiki/Dunne_Leatherback_2a"
      },
      {
        "label": "Towing · vehicle alignment and weight limits",
        "url": "https://foxhole.wiki.gg/wiki/Towing"
      },
      {
        "label": "Field weapons · crew movement and reloads",
        "url": "https://foxhole.wiki.gg/wiki/Field_Weapons"
      },
      {
        "label": "40mm · guns and shells per crate",
        "url": "https://foxhole.wiki.gg/wiki/40mm"
      },
      {
        "label": "Item crates · inventory slots and opening crates",
        "url": "https://foxhole.wiki.gg/wiki/Crate"
      }
    ],
    "related": [
      "vehicles/logistics-trucks",
      "vehicles/tanks",
      "logistics/public-stockpiles"
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
