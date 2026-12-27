(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["facilities"] = [
  {
    "slug": "overview",
    "section": "facilities",
    "icon": "factory",
    "title": "Facilities Overview",
    "seoTitle": "Foxhole Facilities Overview | Where to take Salvage",
    "metaDescription": "Choose between a Refinery and a Materials Factory in Foxhole. Split one load of Salvage between two requests and check where the finished materials go.",
    "tagline": "Advanced industry, not a beginner toy.",
    "summary": "Ask the builder for the full item name before you leave the Salvage field. A request for Basic Materials sends you to a Refinery. A request for Construction Materials can take you to a player-built Materials Factory. Both start with Salvage.",
    "sections": [
      {
        "heading": "What does a facility do?",
        "body": [
          "Players build facilities to make materials, structures and vehicles. The easiest way to learn how one works is to follow a single request. Ask a crew which building takes your load and who will pick up the output.",
          "If a builder asks for “bmats” for a repair, they mean Basic Materials. At a Refinery, two Salvage make one Basic Material. If they ask for “cmats” for a facility upgrade, the basic Materials Factory recipe takes ten Salvage and 2 MW of power for one unit of Construction Materials."
        ]
      },
      {
        "heading": "Split a load between two builders",
        "body": [
          "Suppose you have 300 Salvage. One builder needs 100 bmats and another wants ten cmats. Set aside 200 Salvage for the Refinery. The other 100 go to the Materials Factory. That fills both requests exactly.",
          "Now suppose you only have 240 Salvage and the repair comes first. After you set aside 200, the factory can make four cmats. Tell the second builder that six are still missing. Another 60 Salvage would cover them."
        ]
      },
      {
        "heading": "Check the handoff",
        "body": [
          "At the Materials Factory, hover over Facility Recipe to confirm the inputs and output. If the crew asks you to run an order, agree on the quantity first. Production repeats while the requirements are met. Watch the count and switch off your order when you have enough.",
          "Before moving the goods, check whether the crew wants them delivered to a builder or kept for another recipe. Construction Materials can go straight into a facility upgrade or become an ingredient at the next building."
        ]
      }
    ],
    "mistake": "Refining the entire load into Basic Materials leaves no Salvage for the Construction Materials order.",
    "tip": "Repeat the two pickup points back to the drivers. “One hundred bmats at the Refinery, ten cmats at the Materials Factory” gives each driver a destination and a count.",
    "scope": "Foxhole on PC, Update 68. This example uses existing buildings and the standard Salvage recipes. The factory has power and both orders start with no finished stock.",
    "lastUpdated": "2026-12-27",
    "related": [
      "facilities/power-and-pipelines",
      "facilities/production-chains",
      "facilities/facility-etiquette",
      "logistics/refinery-factory-loop"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Facilities",
        "label": "Player-built production sites and technology requirements"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Basic_Materials",
        "label": "Bmats, repair uses and the Refinery recipe"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Refinery",
        "label": "Salvage conversion at the Refinery"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Construction_Materials",
        "label": "Cmats, upgrades and standard recipe"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Materials_Factory",
        "label": "Power requirement, recipe display and repeating orders"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 release notes"
      }
    ]
  },
  {
    "slug": "power-and-pipelines",
    "section": "facilities",
    "icon": "wrench",
    "title": "Power and Pipelines",
    "seoTitle": "Foxhole Power and Pipelines | Trace a stalled factory",
    "metaDescription": "Check a Foxhole diesel supply, compare power demand with generation and find the right inlet when a pipeline has liquid but a plant runs dry.",
    "tagline": "Keeping the lights on and the resources moving.",
    "summary": "Follow two routes when a factory slows down. Trace the Power Line from the building to the generator through the Power Poles. Then follow the fuel supply to the generator’s inlet. A full pipeline tells you little about the power reaching a factory.",
    "sections": [
      {
        "heading": "Can the plant cover both jobs?",
        "body": [
          "Suppose one Diesel Power Plant supplies a Metalworks Factory making Pipes. The plant supplies 5 MW and the recipe needs all 5 MW. Now start a standard Construction Materials order in a separate Materials Factory on the same network. It needs another 2 MW.",
          "The two buildings now need 7 MW between them. With only 5 MW available, production slows. Check the power figures at a Power Pole. If the Pipes are urgent, ask the other operator to wait until the Pipes are ready, or arrange more generation."
        ]
      },
      {
        "heading": "How long will the diesel last?",
        "body": [
          "At full demand, the standard plant burns 25 litres of Diesel in 45 seconds. With exactly 100 litres in the tank and no refills, four cycles give you 180 seconds, or three minutes.",
          "If the factories finish early, the same fuel can last longer. The plant uses less when supply exceeds demand and stops consuming fuel at zero demand. Check the active orders before using that three-minute estimate to schedule a delivery."
        ]
      },
      {
        "heading": "The pipe is full but the tank is empty",
        "body": [
          "Open a pipeline segment and check which liquid it contains. A full line of the wrong liquid is no help to a plant expecting Diesel. Follow the connection to the plant’s inlet. Check the filter before filling an empty network.",
          "Connected pipeline segments share their liquid. Three ordinary segments at 100 litres each can hold 300 litres in total. That is storage capacity. Check the tank at the plant itself to see whether fuel is arriving. Solid goods such as Construction Materials need a separate delivery."
        ]
      }
    ],
    "mistake": "Building a longer pipeline adds storage space. It cannot increase the generator’s 5 MW output.",
    "tip": "When asking for help, report the liquid in the line, the fuel in the tank and the supply and demand at the pole. That gives the next player three separate readings to check.",
    "scope": "Foxhole on PC, Update 68. The examples use an unmodified Diesel Power Plant, one order per factory and no other loads. The storage example excludes silos and facility tanks.",
    "lastUpdated": "2026-12-27",
    "related": [
      "facilities/overview",
      "facilities/production-chains",
      "facilities/facility-etiquette",
      "logistics/refinery-factory-loop"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Facilities",
        "label": "Power distribution, pole readings and liquid networks"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Diesel_Power_Plant",
        "label": "Diesel consumption, inlet and reduced demand"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Facility_Power",
        "label": "Power output and cycle duration"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Materials_Factory",
        "label": "Standard Construction Materials load"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Metalworks_Factory",
        "label": "Pipe production load"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Pipeline",
        "label": "Liquid gauge, filters, connections and segment storage"
      },
      {
        "url": "https://www.foxholegame.com/post/update-56-release-notes",
        "label": "Siege Camp · Production under limited power"
      },
      {
        "url": "https://www.foxholegame.com/post/update-61-release-notes",
        "label": "Siege Camp · Shared pipe systems"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 release notes"
      }
    ]
  },
  {
    "slug": "production-chains",
    "section": "facilities",
    "icon": "factory",
    "title": "Production Chains",
    "seoTitle": "Foxhole Production Chains | Materials for two Pipes",
    "metaDescription": "Work backwards from two Pipes in Foxhole. Count the processed materials, Components and Salvage to bring, then adjust the order for supplies already on site.",
    "tagline": "Multi-stage industry, planned end to end.",
    "summary": "For two Pipes from scratch, bring 180 Salvage to a Materials Factory and 120 Components to a Metalworks Factory. The two loads meet at the Metalworks Factory after the first crew turns the Salvage into Construction Materials.",
    "sections": [
      {
        "heading": "Start with the construction plan",
        "body": [
          "Check that your faction has unlocked Tier 2 Facilities and the crew has both factories available. An ordinary Pipeline segment costs one Pipe. For two new segments, ask for two individual Pipes.",
          "At the Metalworks Factory, hover over Facility Recipe on the Pipe line. Each Pipe takes three Processed Construction Materials, often called pcons. Two Pipes need six pcons. Check the word “Processed” before counting anything in storage."
        ]
      },
      {
        "heading": "Work back to the two deliveries",
        "body": [
          "Each pcon takes three Construction Materials and 20 Components on the standard recipe. Six pcons therefore need 18 Construction Materials and 120 Components.",
          "The basic Materials Factory recipe uses ten Salvage per unit of Construction Materials. Run it 18 times using 180 Salvage. Bring those 18 units to the Metalworks Factory. Make the six pcons there, then switch to the Pipe recipe.",
          "Both Metalworks recipes need 5 MW. If you only have 5 MW available, finish the 2 MW Materials Factory job before you start the Metalworks run on that network."
        ]
      },
      {
        "heading": "What if some parts are already there?",
        "body": [
          "Suppose the crew has one spare pcon and four ordinary Construction Materials. You need five more pcons. That cuts the Components order to 100 and the Construction Materials requirement to 15.",
          "Subtract the four ordinary units already on hand. The Materials Factory now needs to make 11, so send 110 Salvage. Check the result with the driver before they set out. Compared with starting from scratch, the two loads are lighter by 70 Salvage and 20 Components."
        ]
      }
    ],
    "mistake": "Counting a spare pcon as one ordinary Construction Material misses the Components it already contains.",
    "tip": "Ask for stock counts in the order you will use them for planning. Count finished Pipes first, then pcons, then ordinary Construction Materials.",
    "scope": "Foxhole on PC, Update 68. Standard recipes at existing powered facilities. Totals exclude building costs, fuel and insulation. The stock example assumes the crew can use the spare materials.",
    "lastUpdated": "2026-12-27",
    "related": [
      "facilities/overview",
      "facilities/power-and-pipelines",
      "logistics/refinery-factory-loop",
      "facilities/facility-etiquette"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Pipe",
        "label": "Tier 2 requirement, recipe and use"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Pipeline",
        "label": "One Pipe for each standard segment"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Processed_Construction_Materials",
        "label": "Standard pcon recipe and upgrade alternatives"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Metalworks_Factory",
        "label": "Recipe display, inputs and power for both steps"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Construction_Materials",
        "label": "Standard Salvage conversion"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Materials_Factory",
        "label": "Power for standard Construction Materials"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 release notes"
      }
    ]
  },
  {
    "slug": "facility-etiquette",
    "section": "facilities",
    "icon": "wrench",
    "title": "Facility Etiquette",
    "seoTitle": "Foxhole Facility Etiquette | Sharing a Materials Factory",
    "metaDescription": "Read a Materials Factory queue, check who supplies an order and find out why a line paused before changing anything at a shared Foxhole facility.",
    "tagline": "Shared industry, shared responsibility.",
    "summary": "At a busy Materials Factory, ask the crew what they need before starting an order. A squad reservation can prevent changes to the building while leaving its stockpile accessible. The menu can tell you what you can take. Only the crew can tell you what they promised to deliver.",
    "sections": [
      {
        "heading": "Who is supplying this order?",
        "body": [
          "Suppose a driver asks you to make Construction Materials. If the crew wants everyone to draw from a common supply, check the Public setting. A public order takes solid inputs from the shared stockpile and puts the finished items back there. Ask how much of that stock the driver can collect.",
          "If you brought your own solid inputs and want to collect your batch separately, choose Personal and transfer the inputs yourself. Pick up the output when you finish. Anything left in the private output slot goes to the public stockpile 28 hours after the order finishes. That timer starts at completion, so writing down your arrival time will not tell you the collection deadline."
        ]
      },
      {
        "heading": "Two volunteers arrive and four orders are running",
        "body": [
          "Check the active count at the top of the factory panel. Five players can run one order each at this building. If all four keep running and nobody else is waiting, only one of the two newcomers can start immediately. The sixth order joins a queue that the panel does not display.",
          "If a truck is waiting for one batch, agree who should take the last opening. The other volunteer could bring the next load of inputs. A queue at this building tells you nothing about space at the factory next door."
        ]
      },
      {
        "heading": "Why is the switch yellow?",
        "body": [
          "Yellow means paused. Hover over the switch to read the cause. If a public order lacks an input, ask whether the crew wants it replenished. The order can resume once its requirements are met. For a recent change, open View Actions Log to see who placed orders or modified the building.",
          "Leaving the wiring alone and asking before drawing stock are courtesies we recommend. Siege Camp’s Code of Conduct prohibits griefing and deliberate harm to teammates. A paused order or a full queue alone tells you nothing about anyone’s intent."
        ]
      }
    ],
    "mistake": "Choosing Public for a private pickup can use materials another player already brought for a different delivery.",
    "tip": "Try a specific request. “I brought my own inputs and see four orders running. Is anyone waiting for the last spot?”",
    "scope": "Foxhole on PC, Update 68. This example covers solid inputs at a Materials Factory. Power plants have different order limits.",
    "lastUpdated": "2026-12-26",
    "related": [
      "facilities/overview",
      "facilities/production-chains",
      "guides/how-to-not-waste-supplies",
      "logistics/public-stockpiles"
    ],
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Materials_Factory",
        "label": "Reservation, stockpile access, order controls and log"
      },
      {
        "url": "https://www.foxholegame.com/post/update-56-release-notes",
        "label": "Siege Camp · Production orders and public release timer"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Facilities",
        "label": "Order limits by facility type"
      },
      {
        "url": "https://www.foxholegame.com/codeofconduct",
        "label": "Siege Camp · Code of Conduct"
      },
      {
        "url": "https://www.foxholegame.com/post/update-68-release-notes",
        "label": "Siege Camp · Update 68 release notes"
      }
    ]
  },
  {
    "slug": "common-facility-mistakes",
    "section": "facilities",
    "icon": "factory",
    "title": "Common Facility Mistakes",
    "seoTitle": "Foxhole Facility Troubleshooting | Power, Orders and Missing Output",
    "metaDescription": "Diagnose an idle Materials Factory, compare power demand across buildings and find supplies missing from the public stockpile.",
    "tagline": "Check factory power, orders and missing output.",
    "summary": "If a Materials Factory stops, check the active order, its inputs and the power display before building another generator. If the order finished but a driver cannot find the goods, check who placed it and whether it was personal.",
    "sections": [
      {
        "heading": "Count power by building",
        "body": [
          "Suppose two players run different orders at one Materials Factory. Construction Materials require 2 MW and Maintenance Supplies require 3 MW. The factory draws the larger requirement, 3 MW, while both run.",
          "Move one order to a second factory on the same network and the two factories now need 5 MW together. If the network can supply only 4 MW and has no other loads, the original setup has 1 MW to spare. The split setup is 1 MW short."
        ]
      },
      {
        "heading": "The factory has power but the queue has stopped",
        "body": [
          "Hover over the Facility Recipe button and compare the inputs with the stock on hand. A public Maintenance Supplies order needs 150 Salvage per batch. At 130 Salvage, bring 20 more before investigating a production delay.",
          "An active queue can still draw power while waiting for materials. Check the display at the factory and follow the Power Line back to its Power Pole. A power reading alone cannot tell you that a batch is underway."
        ]
      },
      {
        "heading": "The driver cannot find the output",
        "body": [
          "A public order deposits its output in the stockpile. A personal order sends it to a private output slot. Ask the player who placed a personal order to retrieve the goods and arrange a handoff before starting another batch.",
          {
            "route": "/building/maintenance-supplies",
            "label": "Work out how many supplies the receiving tunnel needs"
          }
        ]
      }
    ],
    "mistake": "Adding the power costs of orders inside a single Materials Factory, then buying enough generation for that inflated total.",
    "tip": "For the next pickup, agree on the product, quantity, order type and collector. Have the collector confirm where the first batch appears.",
    "related": [
      "facilities/power-and-pipelines",
      "facilities/production-chains",
      "facilities/facility-etiquette"
    ],
    "scope": "Foxhole on PC. Standard Materials Factory recipes. The network capacity and stock levels are examples.",
    "lastUpdated": "2026-12-21",
    "references": [
      {
        "url": "https://foxhole.wiki.gg/wiki/Facility",
        "label": "Power networks, highest active load and stalled queues"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Materials_Factory",
        "label": "Recipes, order types and retrieval"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Power_Pole",
        "label": "Reading power at a connected pole"
      },
      {
        "url": "https://foxhole.wiki.gg/wiki/Maintenance_Supplies",
        "label": "Salvage and power for a supply batch"
      }
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
