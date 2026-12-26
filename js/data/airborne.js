(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["airborne"] = [
  {
    "slug": "overview",
    "section": "airborne",
    "icon": "aircraft",
    "title": "Airborne Overview",
    "seoTitle": "Foxhole Airborne Overview | Crew, Passenger or Ground Support?",
    "metaDescription": "Choose a role in Foxhole Airborne, check what each seat requires, and distinguish a Colonial Siren run from a Warden Wyvern attack in Update 68.",
    "tagline": "The war gained a third dimension.",
    "summary": "A call for another player at an airfield could mean a gunner, a passenger for a drop or someone to rearm the aircraft. Find out which job is waiting. A pilot and a paratrooper can arrive at the same plane and need different uniforms.",
    "sections": [
      {
        "heading": "Why can’t I board?",
        "body": [
          "Check the size of the aircraft and the seat you are trying to take.",
          {
            "list": [
              "Tiny Aircraft. Empty your inventory first. An equipped Flight Mask is the exception. Do this before walking out to the aircraft so you have somewhere to leave your gear.",
              "Small or Large Aircraft. Wear a Pilot Uniform for a crew seat. That includes a gunner joining a pilot.",
              "Passenger seat. Wear a Paratrooper Uniform. If you were asked to jump with the squad, confirm the landing area and where to meet after the drop."
            ]
          },
          {
            "route": "/airborne/paratroopers",
            "label": "Prepare for a squad drop"
          }
        ]
      },
      {
        "heading": "What should I report from the ground?",
        "body": [
          "Give the aircraft name if you recognize it, what you saw it doing and its last direction of travel. If you only saw the attack, describe that first. Two aircraft from Update 68 illustrate why the distinction matters.",
          "The Colonial Daimon eO-1 “Siren” is a torpedo bomber built to attack ships. If you see torpedoes entering the water near a friendly ship, warn the ship crew immediately. They can use the location even if you missed the silhouette.",
          "The Warden Tulka S2 Wyvern fires rockets and is designed to strike armoured convoys. If you see a rocket attack on the road, tell the next drivers which stretch was hit and whether the aircraft turned back.",
          {
            "route": "/airborne/anti-air",
            "label": "Choose a response to an air attack"
          }
        ]
      },
      {
        "heading": "What if the crew is full?",
        "body": [
          "Ask the returning pilot whether the aircraft needs repairs or rearming. Those are different requests. Get the model and the airfield before you offer to make a delivery.",
          "For example, a scout pilot asks for help at the hangar while a squad asks for a ride. Ask the pilot what the scout needs. Ask the squad separately who has agreed to carry them. Keep the drop off the departure plan until someone confirms passenger seats.",
          {
            "route": "/airborne/aircraft-logistics",
            "label": "Check a build or repair order"
          }
        ]
      }
    ],
    "mistake": "A request for a gunner can sound like a request for a passenger. Repeat the seat name back to the pilot before taking a uniform.",
    "scope": "PC, Update 68. The boarding rules come from the community aircraft reference. The callouts and handoff example are suggestions for your squad.",
    "lastUpdated": "2026-12-21",
    "related": [
      "airborne/aircraft-logistics",
      "airborne/paratroopers",
      "airborne/anti-air",
      "updates"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Aircraft",
        "label": "Aircraft sizes, inventory restrictions and crew seats"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Siren and Wyvern roles in Update 68"
      },
      {
        "url": "https://www.foxholegame.com/airborne",
        "label": "Siege Camp · Pilots, gunners, paratroopers and ground crews"
      }
    ]
  },
  {
    "slug": "aircraft-logistics",
    "section": "airborne",
    "icon": "aircraft",
    "title": "Aircraft Logistics",
    "seoTitle": "Foxhole Aircraft Logistics Guide",
    "metaDescription": "Choose a Foxhole aircraft delivery by size. Calculate Refined Materials for new scouts, reserve Basic Materials for repairs and match parts to a larger aircraft.",
    "tagline": "Ask for the aircraft model and the job before loading a truck.",
    "summary": "A new scout needs Refined Materials at an Aircraft Hangar. A damaged scout needs Basic Materials there instead. For a fighter or heavy bomber, arrange a crate delivery to the Aircraft Depot and confirm the parts and fuel separately.",
    "sections": [
      {
        "heading": "Build or repair a scout",
        "body": [
          "Scout Aircraft and Amphibious Scout Aircraft are Tiny Aircraft. For a new one, check that your faction has researched the model. Clear the centre of the hangar and have a builder ready with a Hammer and 100 Refined Materials. Select the model and start building within 10 seconds or the blueprint disappears.",
          "For a repair, park the scout inside the hangar, put 100 Basic Materials in the hangar inventory and use the repair button. The hangar can only repair models your faction can produce. Check that before hauling materials to a captured scout."
        ]
      },
      {
        "heading": "Pack for two builds and one repair",
        "body": [
          "Suppose the ground crew requests two new scouts and one eligible repair. The total is 200 Refined Materials and 100 Basic Materials. Count the two stocks separately.",
          "If the crew already has 130 Refined and 120 Basic, bring 70 more Refined. After the three jobs, 20 Basic will remain. The surplus Basic cannot cover any of the Refined shortage.",
          "A newly built scout starts with 5% Diesel. Check fuel before handing it over. Tiny Aircraft accept Diesel or Petrol."
        ]
      },
      {
        "heading": "Route a fighter or heavy bomber",
        "body": [
          {
            "list": [
              "Confirm that the Large Assembly Station has the Aircraft Assembly upgrade. Package the resulting aircraft crate for transport to an Aircraft Depot.",
              "Submit the crate to the depot. Right-click it in the stockpile to unpack it, then retrieve the aircraft. Check the parts list in the aircraft interface.",
              "Request Small Aircraft Parts for a fighter or Large Aircraft Parts for a heavy bomber from an Aircraft Maintenance Factory. Confirm the faction as well as the size. Warden and Colonial parts are incompatible.",
              "Bring the parts on a Material Pallet and submit them to the aircraft. Arrange Heavy Oil for both of these aircraft classes."
            ]
          }
        ]
      },
      {
        "heading": "Hand the aircraft to the pilot",
        "body": [
          "If the pilot cannot board a Tiny Aircraft, check for carried items. Only an equipped Flight Mask is allowed. For crew seats on Small and Large Aircraft, check for a Pilot Uniform. Confirm the fuel gauge and ammunition with the pilot before departure.",
          {
            "route": "/airborne/overview",
            "label": "Review the Airborne overview"
          }
        ]
      }
    ],
    "mistake": "A depot pickup alone does not confirm that the correct parts and fuel have arrived. Ask the receiving crew to read back the size, faction and fuel before dispatch.",
    "scope": "Foxhole Update 68 on PC. This example assumes a usable airfield and unlocked models. Counts exclude fuel, ammunition and infrastructure.",
    "lastUpdated": "2026-12-18",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Aircraft_Hangar",
        "label": "Scout construction, starting fuel and repair costs"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Aircraft",
        "label": "Aircraft size, fuel, parts and boarding rules"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Aircraft_Depot",
        "label": "Unpacking a stored crate"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Large_Assembly_Station",
        "label": "Aircraft Assembly upgrade"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Aircraft_Maintenance_Factory",
        "label": "Parts production"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp Update 68 notes"
      }
    ]
  },
  {
    "slug": "paratroopers",
    "section": "airborne",
    "icon": "aircraft",
    "title": "Paratroopers",
    "seoTitle": "Foxhole Paratroopers Guide to Boarding and Jumping",
    "metaDescription": "Find your faction’s paratrooper uniform, equip the Ruck and check why a transport door stays shut near a region border in Foxhole.",
    "tagline": "Troops delivered behind the line.",
    "summary": "For a passenger seat, wear a Paratrooper Uniform. For the jump, equip a Paratrooper’s Ruck as well. Check both while you can still change gear at the airfield.",
    "sections": [
      {
        "heading": "Which uniform should I take?",
        "body": [
          "Colonials use Auster’s Harness. Wardens use Cloudrunner’s Vesture. If the pilot asked you to take a crew seat on the transport instead, you need a Pilot Uniform. Clarify that job before you collect your kit.",
          "Open your equipment panel and look for the Ruck in the Extra Equipment slot. A Ruck sitting loose in your inventory will not open a parachute. Check that your character is below the overencumbrance limit after taking the last item."
        ]
      },
      {
        "heading": "Why are the doors still closed?",
        "body": [
          "Ask the pilot whether the transport has cleared the No Drop Zone near the region border. Inside that zone the plane cannot open its doors for paratroopers. Wait for the pilot to confirm the new drop point before following the rest of the squad.",
          "With the Ruck equipped and your character free of overencumbrance, the parachute opens automatically when you jump from above 30 metres. Exactly 30 metres is too low."
        ]
      },
      {
        "heading": "What if the squad lands apart?",
        "body": [
          "Wind can carry you sideways and you cannot steer the descent. Pick a landmark everyone can identify on the map before boarding. If a teammate lands across a river, have them report their bank before anyone starts moving.",
          "For a second flight, agree on a meeting point and name the player checking supplies. If nobody has confirmed a return trip, choose a task the first group can finish with what it carries."
        ]
      }
    ],
    "mistake": "Changing from passenger to crew at the last minute can leave you wearing the wrong uniform for your seat.",
    "tip": "Ask each passenger to read back their uniform, the equipped Ruck and the meeting point.",
    "scope": "Foxhole on PC, Update 68. The border and parachute rules are game mechanics. The river crossing and follow-up flight are planning examples.",
    "lastUpdated": "2026-12-26",
    "related": [
      "airborne/overview",
      "airborne/aircraft-logistics",
      "combat/recon-and-partisans",
      "naval/landing-operations"
    ],
    "references": [
      {
        "url": "https://www.foxholegame.com/airborne",
        "label": "Siege Camp · Squad paradrops"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Aircraft",
        "label": "Passenger and crew seats, transport roles and the No Drop Zone"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Auster%27s_Harness",
        "label": "Auster’s Harness for Colonial passengers"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Cloudrunner%27s_Vesture",
        "label": "Cloudrunner’s Vesture for Warden passengers"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Paratrooper%27s_Ruck",
        "label": "Ruck slot, encumbrance, height condition and wind drift"
      }
    ]
  },
  {
    "slug": "anti-air",
    "section": "airborne",
    "icon": "crosshair",
    "title": "Anti-Air",
    "seoTitle": "Foxhole Anti-Air | Why the gun stays quiet in Update 68",
    "metaDescription": "Compare the Air Raid Siren, Radar Bunker and automated Anti-Air Gun in Foxhole. Check the garrison flag and the 90-second warning reset.",
    "tagline": "Answering the threat from above.",
    "summary": "In Foxhole, a siren can sound while the Anti-Air Gun stays quiet. Check the large flag on the gun first. An active garrison fires automatically.",
    "teaches": [
      "What the flag tells you",
      "Why the siren and map can disagree",
      "When warning shots return"
    ],
    "sections": [
      {
        "heading": "Which object are you looking at?",
        "body": [
          "Find the world structure named Anti-Air Gun. The large flag above it indicates an active garrison. With that flag up, the game fires the gun for your faction. If you see no large flag, report the inactive garrison instead of asking another player to sit at the controls.",
          "The Air Raid Siren is a different item mounted on a tripod. It warns of enemy aircraft within 500 in-game meters, with an exception for scout aircraft. A silent siren cannot rule out a scout."
        ]
      },
      {
        "heading": "Why did the alert sound without gunfire?",
        "body": [
          "Suppose a siren and a garrisoned gun are side by side. An enemy bomber appears 300 meters from both in the same region. That is inside the siren’s 500-meter radius but still 75 meters beyond the gun’s listed 225-meter range. The two objects can both be working.",
          "If you are checking the air intel map, look at the Radar Bunker separately. It needs power and covers a cone in its own region. A marker outside that cone or across the region border is a poor test of that bunker."
        ]
      },
      {
        "heading": "Will the next aircraft get warning shots?",
        "body": [
          "A fresh warning sequence starts with three warning shots before accurate fire. Once accurate fire has begun, Update 68 requires 90 seconds without firing to return to the warning sequence.",
          "Start the clock at the last shot. If the gun has been quiet for 70 seconds, it still needs 20 more. Suppose it fires again then. At the original 90-second mark, the new quiet period is only 20 seconds old. The reset now falls at second 160 if this gun does not fire again.",
          "Use 2.5 seconds as the Update 68 interval between shots. The older three-second interval still appears in the wiki entry. Siege Camp’s release notes explicitly replace that value."
        ]
      }
    ],
    "mistake": "Assuming any warning sound means the gun is already shooting. Check which game object produced the alert.",
    "tip": "Tell your faction what you checked. For example, “Siren sounding, large flag up, no shots heard.” Keep guesses about the cause separate.",
    "related": [
      "airborne/overview",
      "airborne/aircraft-logistics",
      "guides/map-intel-radio",
      "building/bunkers"
    ],
    "sources": [],
    "updateNotes": "Foxhole Update 68 changed the interval between shots and the time needed to return to warning fire.",
    "references": [
      {
        "label": "Siege Camp · Update 68 balance changes",
        "url": "https://www.foxholegame.com/post/update-68-release-notes"
      },
      {
        "label": "Foxhole Wiki · Anti-Air Gun garrison and warning shots",
        "url": "https://foxhole.wiki.gg/wiki/Anti-Air_Gun"
      },
      {
        "label": "Foxhole Wiki · Air Raid Siren and scout exception",
        "url": "https://foxhole.wiki.gg/wiki/Air_Raid_Siren"
      },
      {
        "label": "Foxhole Wiki · Radar Bunker power and map coverage",
        "url": "https://foxhole.wiki.gg/wiki/Radar"
      }
    ],
    "scope": "Foxhole on PC, Update 68. This guide covers the automated Anti-Air Gun world structure. Other weapons with anti-air modes have separate controls.",
    "lastUpdated": "2026-12-18"
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
