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
    "seoTitle": "Foxhole Tank Guide: Crew Discipline and Armour Use",
    "metaDescription": "Foxhole tank guide: crewing armour, fuel and ammo, repair and retreat, and why you should never solo a tank.",
    "tagline": "Powerful, expensive, and easily lost.",
    "summary": "Tanks can dominate a frontline, but they are among the most expensive things logistics produces. A tank lost carelessly is hours of someone's work gone. Crew discipline is everything.",
    "teaches": [
      "What tanks bring to a fight",
      "Why tanks need a crew",
      "Fuel, ammo, and repair",
      "When not to bring a tank"
    ],
    "sections": [
      {
        "heading": "What tanks do",
        "body": [
          "Tanks bring heavy armour and firepower that can break infantry lines and duel other armour. A well-used tank can shift a frontline.",
          "But that power comes with a cost the war pays whether the tank performs or not."
        ]
      },
      {
        "heading": "Why tanks need a crew",
        "body": [
          "Tanks are crew vehicles. A solo tank cannot drive, aim, spot, and manage repairs at once, and it is far easier to flank and kill.",
          "Bring a proper crew, or do not bring the tank."
        ]
      },
      {
        "heading": "Fuel, ammo, and repair",
        "body": [
          "A tank is a logistics commitment that continues after it leaves the base.",
          {
            "list": [
              "It needs fuel to operate and ammo to fight",
              "It needs repair materials and somewhere to use them",
              "It needs map awareness so it is not ambushed",
              "It needs a planned retreat before it is committed"
            ]
          }
        ]
      },
      {
        "heading": "When not to bring a tank",
        "body": [
          "Do not pull a tank to 'try it', do not solo one into the front, and do not commit armour without knowing where it will repair and retreat.",
          "A tank you cannot crew or protect is better left in the stockpile."
        ]
      },
      {
        "heading": "Retreat and repair",
        "body": [
          "The best crews retreat damaged tanks to repair rather than fighting to destruction. A recovered tank fights again; a destroyed one is pure loss.",
          "Know your fallback before you advance."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "Tanks tie to How to Not Waste Supplies, Anti-Tank Basics for the threats they face, and Field Guns and Half-Tracks for combined armour play."
        ]
      }
    ],
    "mistake": "Pulling an expensive tank, soloing it to the front, and losing it in minutes. That is hours of faction logistics destroyed.",
    "tip": "Never commit a tank without a crew, a repair plan, and a retreat route. If you cannot answer all three, leave it.",
    "related": [
      "guides/how-to-not-waste-supplies",
      "combat/anti-tank",
      "vehicles/field-guns",
      "vehicles/half-tracks"
    ],
    "sources": [
      "official-wiki",
      "subreddit"
    ],
    "updateNotes": "Tank armour, weapons, and faction balance are actively tuned, including around Update 64."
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
    "seoTitle": "Foxhole Field Guns Guide",
    "metaDescription": "Foxhole field guns guide: towed and emplaced direct-fire guns, crew roles, and defensive use against armour.",
    "tagline": "Towed firepower for the line.",
    "summary": "Field guns are towed or emplaced direct-fire weapons that anchor defences and threaten armour. They hit hard but are slow to relocate, so positioning and crew coordination decide their value.",
    "teaches": [
      "What field guns are for",
      "Towing and positioning",
      "Crewing a field gun",
      "Strengths and vulnerabilities"
    ],
    "sections": [
      {
        "heading": "What field guns do",
        "body": [
          "Field guns deliver heavy direct fire, particularly against vehicles and fortifications. They are a powerful answer to armour and a strong anchor for a defensive position.",
          "They are less about mobility and more about controlling an approach."
        ]
      },
      {
        "heading": "Towing and positioning",
        "body": [
          "Field guns are moved by towing them with a suitable vehicle. Because relocating is slow, the position you choose matters enormously.",
          "Place them with good fields of fire over likely armour routes, with cover and a way to withdraw the gun if needed."
        ]
      },
      {
        "heading": "Crewing a field gun",
        "body": [
          "A field gun works best with a crew handling aiming, loading, and ammo supply, plus spotting and protection from nearby infantry.",
          "An unsupported gun is easily flanked and lost."
        ]
      },
      {
        "heading": "Strengths and vulnerabilities",
        "body": [
          "Field guns punch hard but are exposed: they have little protection for the crew and cannot reposition quickly under pressure.",
          "Protect them with infantry and terrain, and do not leave them stranded forward when a line falls back."
        ]
      },
      {
        "heading": "When to use one",
        "body": [
          "Deploy field guns to defend an approach against armour or to add heavy fire to a static line. Avoid using them where the front is too fluid to keep them supported.",
          "They reward prepared, deliberate defence."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "Field guns connect to Anti-Tank Weapons, Anti-Tank Basics, and the Building section for the positions that protect them."
        ]
      }
    ],
    "mistake": "Placing a field gun forward with no infantry support, then losing it when the position is flanked.",
    "tip": "Choose the field gun's position as carefully as a builder chooses a bunker's. It cannot reposition quickly, so the first placement must be right.",
    "related": [
      "weapons/anti-tank-weapons",
      "combat/anti-tank",
      "building/field-bases",
      "artillery/howitzers"
    ],
    "sources": [
      "official-wiki"
    ],
    "updateNotes": "Field gun types and balance are tuned between updates and vary by faction."
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
