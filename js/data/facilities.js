(function(root){
  root.WikiData = root.WikiData || {};
  root.WikiData["facilities"] = [
  {
    "slug": "overview",
    "section": "facilities",
    "icon": "factory",
    "title": "Facilities Overview",
    "seoTitle": "Foxhole Facilities Guide: An Overview",
    "metaDescription": "Foxhole facilities guide: what player-built facilities are, why they are advanced logistics, and why beginners should not overbuild.",
    "tagline": "Advanced industry, not a beginner toy.",
    "summary": "Facilities are large player-built industrial sites that produce the war's advanced equipment. They are powerful and important — and they are an advanced project, not something a new player should start solo.",
    "teaches": [
      "What facilities are",
      "Why they are advanced logistics",
      "Why beginners should not overbuild",
      "How to get involved safely"
    ],
    "sections": [
      {
        "heading": "What facilities are",
        "body": [
          "Facilities are player-constructed industrial complexes that process resources and produce advanced materials and equipment beyond what standard refineries and factories make.",
          "They are infrastructure projects: large, ongoing, and central to a faction's high-end production."
        ]
      },
      {
        "heading": "Why they are advanced logistics",
        "body": [
          "A facility is not a single building. It is a system of connected production, power, and resource flow that has to be planned, maintained, and supplied continuously.",
          "Running one well requires understanding the whole logistics chain it sits inside."
        ]
      },
      {
        "heading": "Why beginners should not overbuild",
        "body": [
          "New players sometimes start ambitious facilities they cannot finish, supply, or maintain. The result is a half-built site that consumes resources and produces nothing.",
          "Facilities you cannot sustain are a drain, not an asset."
        ]
      },
      {
        "heading": "How to get involved safely",
        "body": [
          {
            "list": [
              "Join an existing facility run by experienced players first",
              "Learn power, pipelines, and production flow before building",
              "Contribute resources and labour to a working facility",
              "Only start your own once you understand the full system"
            ]
          }
        ]
      },
      {
        "heading": "Why facilities matter",
        "body": [
          "Despite the caution, facilities are vital. They produce advanced equipment that decides late-war fights. The point is to respect their complexity, not avoid them.",
          "Learn them properly and facility work becomes one of the most rewarding logistics roles."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "Continue with Power and Pipelines, Production Chains, and Facility Etiquette."
        ]
      }
    ],
    "mistake": "Starting a large solo facility as a new player. You will most likely leave behind a half-built, resource-draining site.",
    "tip": "Join a working facility before building your own. Contributing to an established one teaches the whole system safely.",
    "related": [
      "facilities/power-and-pipelines",
      "facilities/production-chains",
      "facilities/facility-etiquette",
      "logistics/refinery-factory-loop"
    ],
    "sources": [
      "official-wiki",
      "subreddit"
    ],
    "updateNotes": "Facility mechanics are complex and frequently adjusted between updates."
  },
  {
    "slug": "power-and-pipelines",
    "section": "facilities",
    "icon": "wrench",
    "title": "Power and Pipelines",
    "seoTitle": "Foxhole Facility Power and Pipelines Guide",
    "metaDescription": "Foxhole guide to facility power and pipelines: keeping advanced production running with energy and resource flow.",
    "tagline": "Keeping the lights on and the resources moving.",
    "summary": "Facilities do not run on their own. Power keeps production buildings working, and pipelines move resources between them. Get either wrong and the whole facility stalls.",
    "teaches": [
      "Why facilities need power",
      "How pipelines move resources",
      "Planning facility layout",
      "Avoiding bottlenecks"
    ],
    "sections": [
      {
        "heading": "Why facilities need power",
        "body": [
          "Many facility buildings require power to operate. Without an adequate, steady supply, production slows or stops regardless of how much raw material is on hand.",
          "Power generation and fuel for it are part of the facility's ongoing logistics."
        ]
      },
      {
        "heading": "How pipelines work",
        "body": [
          "Pipelines carry resources — such as liquids and processed materials — between facility buildings, replacing the need to haul everything by hand inside the site.",
          "A facility laid out with sensible pipeline runs is far more efficient than one that is not."
        ]
      },
      {
        "heading": "Planning layout",
        "body": [
          "Facility layout should be planned before construction: where power is generated, how pipelines connect production, and how trucks and trains reach the site to deliver and collect.",
          "Retrofitting a badly planned facility is painful, so plan first."
        ]
      },
      {
        "heading": "Avoiding bottlenecks",
        "body": [
          {
            "list": [
              "Ensure power keeps up with the buildings that need it",
              "Route pipelines so no production stage starves",
              "Keep fuel and inputs flowing, not just stockpiled once",
              "Leave access for vehicles to load and unload"
            ]
          }
        ]
      },
      {
        "heading": "When this matters",
        "body": [
          "Power and pipeline planning matters the moment a facility grows beyond a couple of buildings. Small additions can be informal; real facilities need design.",
          "Treat it as engineering, because that is what it is."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "This connects to the Facilities Overview, Production Chains, and the broader Logistics section."
        ]
      }
    ],
    "mistake": "Adding production buildings without scaling power and pipelines. The new buildings sit idle and the materials are wasted.",
    "tip": "Plan power and pipeline routes before you build. A facility is an engineering project, so design it like one.",
    "related": [
      "facilities/overview",
      "facilities/production-chains",
      "facilities/facility-etiquette",
      "logistics/refinery-factory-loop"
    ],
    "sources": [
      "official-wiki",
      "subreddit"
    ],
    "updateNotes": "Power and pipeline mechanics are complex and adjusted between updates."
  },
  {
    "slug": "production-chains",
    "section": "facilities",
    "icon": "factory",
    "title": "Production Chains",
    "seoTitle": "Foxhole Facility Production Chains Guide",
    "metaDescription": "Foxhole production chains guide: how facility output is built from multi-stage processing of resources.",
    "tagline": "Multi-stage industry, planned end to end.",
    "summary": "Facility output comes from production chains: resources processed through several stages into advanced materials and equipment. Understanding the chain is what lets a facility actually produce something useful.",
    "teaches": [
      "What a production chain is",
      "Why each stage depends on the last",
      "Planning output around need",
      "Keeping a chain flowing"
    ],
    "sections": [
      {
        "heading": "What a production chain is",
        "body": [
          "A production chain is a sequence of processing steps. Raw and refined resources pass through multiple facility buildings, each adding a stage, until the final advanced product emerges.",
          "Nothing high-end appears in one step; it is the end of a chain."
        ]
      },
      {
        "heading": "Why stages depend on each other",
        "body": [
          "Each stage consumes the output of the previous one. If any stage stalls — from missing inputs, no power, or no labour — everything downstream stops with it.",
          "A chain is only as fast as its slowest or most-starved stage."
        ]
      },
      {
        "heading": "Planning output around need",
        "body": [
          "Decide what the war actually needs before committing a facility's chain to producing it. Producing advanced equipment nobody is using wastes enormous upstream effort.",
          "Coordinate facility output with frontline demand."
        ]
      },
      {
        "heading": "Keeping a chain flowing",
        "body": [
          {
            "list": [
              "Keep every stage supplied with its inputs",
              "Watch for the bottleneck stage and reinforce it",
              "Maintain power and pipelines feeding the chain",
              "Move finished output forward instead of letting it pile up"
            ]
          }
        ]
      },
      {
        "heading": "When chains matter",
        "body": [
          "Production chains matter most for advanced equipment that frontline factories cannot make. For everyday gear, the standard refinery-factory loop is simpler and sufficient.",
          "Use facilities for what only facilities can produce."
        ]
      },
      {
        "heading": "Related systems",
        "body": [
          "This builds on the Facilities Overview and Power and Pipelines, and connects back to the Refinery and Factory Loop."
        ]
      }
    ],
    "mistake": "Running a full production chain to make advanced equipment that no one at the front is asking for. The whole chain's effort is wasted.",
    "tip": "Identify the bottleneck stage and feed it first. A chain only moves as fast as its most-starved step.",
    "related": [
      "facilities/overview",
      "facilities/power-and-pipelines",
      "logistics/refinery-factory-loop",
      "facilities/facility-etiquette"
    ],
    "sources": [
      "official-wiki",
      "subreddit"
    ],
    "updateNotes": "Production recipes and chain stages are complex and frequently adjusted."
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
