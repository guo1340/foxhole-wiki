(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["combat"] = [
  {
    "slug": "infantry-basics",
    "section": "combat",
    "icon": "rifle",
    "title": "Infantry Basics",
    "seoTitle": "Foxhole Infantry Basics | Cover, Suppression and Respawns",
    "metaDescription": "Read the shield and crosshair, choose when to move from cover and work out how many Soldier Supplies a Foxhole base will spend.",
    "tagline": "Hold ground without burning shirts.",
    "summary": "Check the shield before you shoot. If it disappears when you turn, adjust your position. If it flashes red, enemy fire is suppressing you and your aim takes longer to settle.",
    "sections": [
      {
        "heading": "What to take from the base",
        "body": [
          "For your first rifle run, try a Colonial Argenti r.II or a Warden No.2 Loughcaster, matching 7.62mm ammunition and a bandage. Leave the shirt icon in the stockpile. It represents Soldier Supplies for respawning. Wearable uniforms are separate items.",
          {
            "route": "/guides/first-deployment",
            "label": "Load your rifle and set a spawn point"
          }
        ]
      },
      {
        "heading": "A gap in the sandbags",
        "body": [
          "Imagine a low sandbag wall with a gap on your right. Your partner wants to cross it while you watch the road. Try these checks before you call them forward.",
          {
            "list": [
              "No shield. Crouch close to the low wall and face it. Pause for the shield to appear. Stepping back or turning away to look through the gap can cost you cover.",
              "Steady shield, wide crosshair. Stop moving and let the crosshair narrow before taking a careful shot. Movement and recoil reduce stability. Cover helps it recover, and the crosshair gives only a rough estimate of accuracy.",
              "Shield flashing red. Even near misses can suppress you, weakening the benefits of cover. Tell your partner to wait. If you need to turn away from the wall to watch the road, pick a different firing position."
            ]
          },
          "Once you can watch the road, agree on where your partner will stop. A full shield can help against incoming shots, but it cannot guarantee a safe crossing."
        ]
      },
      {
        "heading": "If you see a blood drop",
        "body": [
          "Get behind an obstacle before you bandage yourself. You cannot move or cancel the four-second action. Finishing it stops the bleeding. Ask a teammate with a First Aid Kit to restore lost health.",
          {
            "route": "/combat/medic-guide",
            "label": "See which kit a teammate needs when you go down"
          }
        ]
      },
      {
        "heading": "How many shirts will the base spend?",
        "body": [
          "Each respawn at a base uses one Soldier Supply there. Deploying from the Home Region costs none. A player revived on the ground skips that respawn.",
          "Suppose your base has five shirts. Two players respawn there, a third gets revived and a fourth deploys from the Home Region. With no other stock changes, the base has three shirts left. If the third player instead dies and respawns there too, two remain."
        ]
      }
    ],
    "mistake": "Calling the road clear because your shield stopped flashing. It tells you about suppression at your own position. Your partner may still be exposed in the gap.",
    "tip": "Try saying “I can watch the road, but I lose cover if I turn right.” That tells your partner which angle still needs attention.",
    "related": [
      "combat/trenches-and-cover",
      "combat/medic-guide",
      "combat/anti-tank",
      "weapons/rifles"
    ],
    "lastUpdated": "2026-12-21",
    "scope": "Foxhole 1.68 on PC. The scenarios are examples for World Conquest.",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Soldier_Supplies",
        "label": "Soldier Supplies · Base respawns and the Home Region exception"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Cover_%26_Suppression",
        "label": "Cover and suppression · Shield levels, stance and incoming fire"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Weapon_Accuracy",
        "label": "Weapon accuracy · Crosshair limits and stability recovery"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Health",
        "label": "Health · Bleeding, treatment and revives"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Bandages",
        "label": "Bandages · Self-treatment and action time"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Argenti_r.II_Rifle",
        "label": "Argenti r.II · Colonial rifle ammunition"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/No.2_Loughcaster",
        "label": "No.2 Loughcaster · Warden rifle ammunition"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 and hotfixes"
      }
    ]
  },
  {
    "slug": "trenches-and-cover",
    "section": "combat",
    "icon": "trench",
    "title": "Trenches and Cover",
    "seoTitle": "Foxhole Trenches and Cover | Why the shield disappears",
    "metaDescription": "Check why your Foxhole cover shield drops or flashes red. Read a trench layout, spot an unwired approach and see how a berm changes the view after capture.",
    "tagline": "Fighting positions, used correctly.",
    "summary": "Look for the shield before you settle into a trench. If it disappears when you turn, check which edge you are facing. If it flashes red while you hold still, check for suppression. Those signals call for different responses.",
    "sections": [
      {
        "heading": "The shield never appeared",
        "body": [
          "Move close to the obstacle and face it. Crouch if you are behind a low wall. Standing beside a crouch-height obstacle gives no cover bonus. Allow about a second for the shield and the bonus to appear.",
          "Cover has three levels. It helps aim stability recover and can absorb some shots. A full shield still leaves you vulnerable, so choose a place where you can step back from the edge."
        ]
      },
      {
        "heading": "The shield changed while I was watching a flank",
        "body": [
          "Suppose your trench faces a road and a teammate calls out movement behind you. Turning your back to the edge removes the cover benefit from that edge. Move to the opposite side, face the new approach and check the shield again.",
          "A red flash on the shield means you are being suppressed. Incoming rounds from an enemy player can cause this even when they miss. If the shield flashes while you hold the same angle, try moving along the trench to another opening."
        ]
      },
      {
        "heading": "Read a trench before you commit to it",
        "body": [
          "Imagine a trench with a long side facing the road. Each barbed wire modification covers one third of that side and slows enemy infantry. Two sections on different thirds still leave one third unwired. Check which stretch is open before telling teammates the approach is covered.",
          "Now picture the enemy taking the trench. A berm limits the view out in one direction, so check whether someone inside could see your fallback position. Look for stairs to get out and a connected trench you could use to move back. If neither route works for your group, tell the builder what you need before extending the line."
        ]
      }
    ],
    "mistake": "A soldier can turn away from cover while still standing in the same spot. Check the shield again after changing direction.",
    "tip": "If a truck needs to cross, look for a Bridge modification. A Trench Roof and a Bridge serve different purposes. The roof does not provide a vehicle crossing.",
    "scope": "Foxhole on PC, Update 68. The layout example uses one long side of a regular trench. Wire slows infantry and can leave gaps.",
    "lastUpdated": "2026-12-27",
    "related": [
      "combat/infantry-basics",
      "building/trenches",
      "building/common-mistakes",
      "combat/medic-guide"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Cover_%26_Suppression",
        "label": "Shield levels, posture, timing, aim stability and suppression"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Trench",
        "label": "Connected trenches, wire coverage, berm, stairs, roof and bridge"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 release notes"
      }
    ]
  },
  {
    "slug": "anti-tank",
    "section": "combat",
    "icon": "crosshair",
    "title": "Anti-Tank Basics",
    "seoTitle": "Foxhole Anti-Tank Basics | When to Flank and How to Read a Hit",
    "metaDescription": "Compare Venom and Bonesaw shots in Foxhole. Check when a flank helps penetration, spot a bounce and tell your squad when a tank has track damage.",
    "tagline": "How infantry answer armour.",
    "summary": "With a Venom, a direct shot into the side of a tank can improve your chance of penetrating. With a Bonesaw, moving closer or going around the tank gives no penetration bonus. Check which launcher you have before you leave cover.",
    "sections": [
      {
        "heading": "A tank is turning at the junction. Do you wait?",
        "body": [
          "Suppose you have a clear view of the road from behind a wall. A tank is approaching head on, then turning across your view. A teammate can watch the infantry while you take the shot.",
          {
            "list": [
              "Venom c.II 35. The AP/RPG flies straight. If the turn gives you a clear side hit from the same position, wait for it. A closer direct hit can also help penetration, but crossing the road to get closer could cost you your cover.",
              "Bonesaw MK.3. The ARC/RPG follows a curve. Check whether the rocket can clear the wall and land on the tank. A different position may help you clear an obstacle, but the round gets neither the angle nor the range bonus."
            ]
          },
          {
            "route": "/weapons/anti-tank-weapons",
            "label": "Check launcher ammunition and crate orders"
          }
        ]
      },
      {
        "heading": "How much does the turn help a Venom?",
        "body": [
          "Compare two possible direct hits on the side of the same tank at the same distance and armour condition. Measure the angle between the incoming shot and the direction the hull faces.",
          "At 30 degrees the angle bonus adds 20 percentage points to penetration chance. A square side hit at 90 degrees adds 40 points. Waiting for the turn can therefore add another 20 points, provided the total chance stays at or below 100%.",
          "Only side and rear hits get the angle bonus. If you clip a track while facing the tank head on, check where the rocket struck the hull. A hit on the front still counts as frontal."
        ]
      },
      {
        "heading": "What did the spotter see?",
        "body": [
          {
            "list": [
              "Sparks and a hiss. Call a bounce. The round dealt no damage, removed no armour and could not disable the tracks.",
              "Fragments at the impact point. Call a penetration. Even if the shot hit a track, wait for evidence of a disabled track before calling it.",
              "Tracks wobbling as the tank tries to move. Report a tracked tank and its direction. Being tracked usually reduces speed and turning ability. Leave room for the tank to keep moving."
            ]
          },
          "Track damage depends on the vehicle. Update 68 changed the track disable chance on the Silverhand Mk. IV. Be wary of a guide that promises a track disable after a fixed number of hits.",
          {
            "route": "/vehicles/tanks",
            "label": "Identify the tank and its crew needs"
          }
        ]
      },
      {
        "heading": "Make the next call useful",
        "body": [
          "For example, if the first rocket bounces and the tank turns out of sight, say “Bounce at the junction, last seen heading east.” If another player sees it again, ask them to call the direction of travel before you step out to try another shot."
        ]
      }
    ],
    "mistake": "Counting a nearby explosion as a direct hit. The angle and range bonuses require the projectile to hit the vehicle.",
    "scope": "Foxhole PC, Update 68. The examples compare Venom and Bonesaw shots against tanks with Tank Armour. The junction and squad calls are practice scenarios.",
    "lastUpdated": "2026-12-21",
    "related": [
      "weapons/anti-tank-weapons",
      "vehicles/tanks",
      "combat/infantry-basics",
      "building/trenches"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Tank_Armour",
        "label": "Tank Armour · Deflection effects, direct hits and angle bonuses"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Vehicle_Subsystems",
        "label": "Vehicle Subsystems · Track damage, movement and visual cues"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Venom_c.II_35",
        "label": "Venom c.II 35 · Straight AP/RPG flight"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Bonesaw_MK.3",
        "label": "Bonesaw MK.3 · Curved ARC/RPG flight"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/ARC%E2%A7%B8RPG",
        "label": "ARC/RPG · Penetration bonus exception"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 changes to the Silverhand Mk. IV"
      }
    ]
  },
  {
    "slug": "medic-guide",
    "section": "combat",
    "icon": "medic",
    "title": "Medic Guide",
    "seoTitle": "Foxhole Medic Guide | Revives, Healing and Kit Charges",
    "metaDescription": "Choose between a Trauma Kit and a First Aid Kit in Foxhole. Check what to carry, when to move a casualty and how far one refill will go.",
    "tagline": "Medics save players and supplies at once.",
    "summary": "Use the Trauma Kit on a wounded player lying on the ground. Switch to the First Aid Kit after the revive, or use it directly on a teammate who is still up and bleeding.",
    "sections": [
      {
        "heading": "Pack for two different jobs",
        "body": [
          {
            "list": [
              "Trauma Kit goes in the primary slot. One Blood Plasma restores its single charge. The kit spends that charge as soon as you start a revive.",
              "First Aid Kit goes in the tertiary slot. One bandage refills an empty kit to ten charges. Treating another player stops their bleeding and restores up to 12 health per charge.",
              "Keep a spare bandage for yourself. You can stop your own bleeding with it, but you need another player to heal your injuries."
            ]
          },
          "Check both kits after equipping them. An empty kit can automatically draw a refill from your inventory. Count the loaded charge and the remaining supplies separately."
        ]
      },
      {
        "heading": "A teammate falls outside a trench",
        "body": [
          "Suppose two medics reach the same wounded player. Call out who will revive and who will watch the approach. Starting a revive locks you in place for three seconds. If someone else gets there first after you start, you lose the charge.",
          "If the spot is still exposed and you can reach the player, consider carrying them behind the trench wall. Carrying pauses their death timer. It resumes when you put them down, so have the Trauma Kit ready before the handoff.",
          "A successful revive avoids an immediate respawn. If that player had respawned at the base, it would have spent one Soldier Supply from its stockpile. A revive adds nothing to that stockpile."
        ]
      },
      {
        "heading": "Can one full First Aid Kit heal two revived players to full health?",
        "body": [
          "Assume both players have just been revived and take no further damage. Each starts at 20 of 100 health. Each needs 80 more. Six charges restore 72, leaving eight health to restore with a seventh charge.",
          "You need 14 charges to bring both players to full health. A full kit starts with ten. If you finish the first patient, three charges remain. Those bring the second patient to 56 health. One spare bandage can refill the empty kit for the four more charges you need.",
          "There is no health bar to read those numbers from. Use this calculation to pack supplies before you leave the base."
        ]
      }
    ],
    "mistake": "Counting two Trauma Kit charges as two guaranteed rescues. A patient who dies during the attempt still costs you the charge.",
    "tip": "If you have one loaded Trauma Kit and no spare plasma, tell your partner before starting the revive. They can bring plasma or take the next call.",
    "related": [
      "combat/infantry-basics",
      "combat/trenches-and-cover",
      "guides/how-to-not-waste-supplies",
      "guides/frontline-basics"
    ],
    "lastUpdated": "2026-12-21",
    "scope": "Foxhole 1.68 on PC. The scenarios are examples for World Conquest.",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Trauma_Kit",
        "label": "Trauma Kit · Revival time, charge loss and starting health"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/First_Aid_Kit",
        "label": "First Aid Kit · Healing per charge and refills"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Health",
        "label": "Health · Maximum health, carrying and base respawns"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Blood_Plasma",
        "label": "Blood Plasma · Reloading a Trauma Kit"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Bandages",
        "label": "Bandages · Self-treatment and First Aid Kit charges"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Soldier_Supplies",
        "label": "Soldier Supplies · What a base spends on a respawn"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 and hotfixes"
      }
    ]
  },
  {
    "slug": "recon-and-partisans",
    "section": "combat",
    "icon": "crosshair",
    "title": "Recon and Partisans",
    "seoTitle": "Foxhole Recon and Partisans | How to report a sighting",
    "metaDescription": "Turn a map icon into a useful Foxhole scout report. Choose a Radio or Radio Backpack, check a sighting with binoculars and avoid counting one truck twice.",
    "tagline": "Win the war the enemy cannot see.",
    "summary": "Before leaving the front, ask which question your teammates need answered. A scout can check whether a road is in use. A partisan tries to interrupt enemy deliveries behind the line. If your group needs a traffic count, keep watching long enough to give them one.",
    "sections": [
      {
        "heading": "What did the icon actually tell you?",
        "body": [
          "The Logistics Vehicle symbol covers several vehicle types, including engineering vehicles and locomotives. If all you have is the symbol, report the category and location. Calling it a loaded supply truck adds two guesses about the vehicle and its cargo.",
          "Use binoculars for a closer look. They extend your view and show distance and bearing at the cursor. If a hill hides the road beyond the junction, give the last place you saw the vehicle. A map icon can linger after the vehicle drops out of detection."
        ]
      },
      {
        "heading": "One truck or two?",
        "body": [
          "Imagine you see an enemy truck heading east past a fork in H7. Two minutes later you see a truck heading west at the same fork. You have two sightings. The number of different trucks you saw could be one or two.",
          "Try this report to your group, adding the region name first. “H7 fork, truck east two minutes ago, truck west just now. Could be the same truck. Cargo unknown.” If you switch to partisan work, tell the group when you stop counting so they know when your watch ended."
        ]
      },
      {
        "heading": "Choose the radio for the job",
        "body": [
          "Equip a Radio to keep receiving map updates while away from a base. If you need to gather local ground intel for your faction, choose the Radio Backpack instead. Look under the stamina bar for the broadcasting icon. If it turns grey while you are riding in a vehicle, get out when safe and check it again.",
          "A working receiver still needs a source watching the road. A Watch Tower only gathers intel in its own region, and Update 68 added vehicles that can jam enemy intel gathering. A blank stretch across the border deserves another look before you send an all-clear."
        ]
      }
    ],
    "mistake": "Counting a fading map icon and a binocular sighting as separate vehicles can double your estimate.",
    "tip": "Agree on a landmark before you start. Two scouts reporting the same truck from opposite ends of a bridge can sound like a convoy.",
    "scope": "Foxhole on PC, Update 68. This example covers ground vehicles. The Radio Backpack does not gather air intel.",
    "lastUpdated": "2026-12-27",
    "related": [
      "guides/map-intel-radio",
      "maps/supply-lines",
      "guides/regiments-and-communication",
      "vehicles/armored-cars"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Slang",
        "label": "Partisan role in Foxhole"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Map_Screen",
        "label": "Map grid and Logistics Vehicle symbol"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Binoculars",
        "label": "View, distance and bearing"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Radio",
        "label": "Receiving intel updates"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Radio_Backpack",
        "label": "Ground intel and the broadcasting icon"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Watch_Tower",
        "label": "Region boundary for detection"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Map_Intelligence",
        "label": "Fading icons and intel disruption"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Jamming vehicles and Radio Backpack air intel"
      }
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
