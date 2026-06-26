import {mediaRecords} from "@/content/media";
import type {EntityPage} from "@/lib/types";

const baseEntityPages: EntityPage[] = [
  {
    slug: "sword-and-shield",
    locale: "en",
    type: "weapon",
    name: "Sword and Shield",
    role: "Defensive melee weapon",
    difficulty: "Beginner-friendly",
    summary: "A defensive melee weapon path for controlled trades and stable early fights.",
    quickAnswer:
      "Use Sword and Shield when survival, timing, and controlled trades matter more than burst. It is the safest weapon direction for learning Mercenary and early extraction fights.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1400 words",
    combatRole: "Defensive melee weapon for holding space, reading attacks, and surviving short trades.",
    bestUseCases: ["Beginner Mercenary runs", "Boss timing practice", "Frontline team play"],
    avoidWhen: ["You need long-range scouting", "You are chasing mobile ranged targets", "The route requires fast disengage more than defense"],
    tables: [
      {
        title: "Sword and Shield Fit",
        columns: ["Class", "Role", "Risk", "Recommended Build"],
        rows: [["Mercenary", "Defensive frontline", "Low", "Mercenary Beginner Build"]]
      }
    ],
    commonMistakes: ["Blocking as an excuse to overstay", "Chasing ranged enemies through unsafe space", "Ignoring route objective after surviving a trade"],
    sourceNote: "This weapon guide uses current class and weapon role information. Exact block values and damage numbers should be added after stable gameplay data exists.",
    recommendedFor: ["Mercenary", "Beginner builds", "Frontline teams"],
    strengths: ["Defensive identity", "Simple role", "Good learning tool"],
    weaknesses: ["Lower reach than ranged weapons", "Can lose tempo to kiting"],
    recommendedBuilds: ["Mercenary Beginner Build"],
    seo: {
      title: "Sword and Shield Guide — Best Defensive Weapon for Mercenary Beginners | Mistfall Hunter",
      description:
        "Complete Sword and Shield guide: the safest beginner weapon with 70% base block (100% with Bulwark), class fit (Mercenary), upgrade path, decision tables, and affix recommendations. Best defensive learning tool.",
      canonicalPath: "/weapons/sword-and-shield"
    },
    image: mediaRecords.mercenaryArt,
    imageSlots: [
      {
        title: "Defensive Melee Context",
        description:
          "This official frontline artwork supports Sword and Shield guidance without claiming a separate weapon render is available.",
        image: mediaRecords.mercenaryArt
      },
      {
        title: "Route Safety Context",
        description:
          "Use route imagery to connect defensive weapon choices to extraction timing and boss-prep movement.",
        image: mediaRecords.undergroundRoute
      }
    ],
    relatedLinks: [
      {label: "Mercenary", href: "/classes/mercenary"},
      {label: "Builds", href: "/builds"}
    ]
  },
  {
    slug: "war-hammer",
    locale: "en",
    type: "weapon",
    name: "War Hammer",
    role: "Heavy melee weapon",
    difficulty: "Intermediate",
    summary: "A heavy melee option for players who want punishing hits and committed pressure windows.",
    quickAnswer:
      "Use War Hammer when you can wait for a real opening and punish it. Avoid it if you are still learning when to disengage, because heavy commitment can turn one mistake into a lost run.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1400 words",
    combatRole: "Heavy melee pressure weapon for punishing openings and boss windows.",
    bestUseCases: ["Mercenary pressure builds", "Boss openings", "Frontline punish windows"],
    avoidWhen: ["You are fighting mobile ranged pressure", "You do not know the enemy timing", "Your route needs fast resets"],
    tables: [
      {
        title: "War Hammer Fit",
        columns: ["Class", "Role", "Risk", "Recommended Build"],
        rows: [["Mercenary", "Heavy frontline pressure", "Medium", "Mercenary Beginner Build"]]
      }
    ],
    commonMistakes: ["Swinging before confirming the opening", "Using heavy pressure in bad terrain", "Continuing a trade after the punish window ends"],
    sourceNote: "This weapon guide uses role-based planning and avoids unsupported damage numbers until launch-version data is stable.",
    recommendedFor: ["Mercenary", "Boss fights", "Frontline pressure"],
    strengths: ["Heavy pressure", "Punishes openings", "Threatens close-range enemies"],
    weaknesses: ["Committed swings", "Needs timing", "Can be punished by mobility"],
    seo: {
      title: "War Hammer Guide — Heavy Punish Weapon for Mercenary & Withered Knight | Mistfall Hunter",
      description:
        "Complete War Hammer guide: heavy melee option for punishing openings, class compatibility (Mercenary, Withered Knight), commitment timing, strengths/weaknesses, and build links.",
      canonicalPath: "/weapons/war-hammer"
    },
    image: mediaRecords.gameplayTrailerFrame,
    imageSlots: [
      {
        title: "Heavy Melee Fight Context",
        description:
          "Steam gameplay imagery is used here for combat context because a standalone official War Hammer render is not currently available in the source set.",
        image: mediaRecords.gameplayTrailerFrame
      },
      {
        title: "Frontline Class Context",
        description:
          "Mercenary artwork supports the War Hammer recommendation for committed melee pressure.",
        image: mediaRecords.mercenaryArt
      }
    ],
    relatedLinks: [
      {label: "Mercenary", href: "/classes/mercenary"},
      {label: "Bosses", href: "/bosses"}
    ]
  },
  {
    slug: "longbow",
    locale: "en",
    type: "weapon",
    name: "Longbow",
    role: "Ranged weapon",
    difficulty: "Intermediate",
    summary: "A ranged weapon path for scouting, opening pressure, and safer solo routes.",
    quickAnswer:
      "Use Longbow when you need information before commitment. It is the best current weapon direction for Blackarrow solo routes because range helps you choose which fights never need to happen.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1400 words",
    combatRole: "Ranged scouting weapon for opening pressure, route safety, and controlled disengage.",
    bestUseCases: ["Blackarrow solo runs", "Scouting routes", "Opening damage before a team commits"],
    avoidWhen: ["You are forced into tight rooms", "Enemies have already collapsed into melee", "You have no exit path after the first shot"],
    tables: [
      {
        title: "Longbow Fit",
        columns: ["Class", "Role", "Risk", "Recommended Build"],
        rows: [["Blackarrow", "Ranged solo scout", "Medium", "Blackarrow Solo Build"]]
      }
    ],
    commonMistakes: ["Fighting in tight spaces", "Opening from range without checking an exit", "Building only damage and ignoring movement"],
    sourceNote: "This weapon guide uses current class role information and avoids unsupported bow values until stable gameplay data exists.",
    recommendedFor: ["Blackarrow", "Solo routes", "Scouting"],
    strengths: ["Range control", "Safer scouting", "Good opener"],
    weaknesses: ["Vulnerable when collapsed on", "Requires spacing"],
    recommendedBuilds: ["Blackarrow Solo Build"],
    seo: {
      title: "Longbow Guide — Best Ranged Weapon for Blackarrow Solo Scouting | Mistfall Hunter",
      description:
        "Complete Longbow guide: the definitive solo scouting weapon with Ranged affix, Blackarrow synergy (SS-tier solo), Archer vs Hunter specs, route decision tables, and disengage strategy.",
      canonicalPath: "/weapons/longbow"
    },
    image: mediaRecords.blackarrowArt,
    imageSlots: [
      {
        title: "Longbow Class Context",
        description:
          "Blackarrow artwork is used for longbow guidance because the class is the clearest ranged scouting fit.",
        image: mediaRecords.blackarrowArt
      },
      {
        title: "Open Route Context",
        description:
          "Environment imagery supports the Longbow focus on scouting, sightlines, and early disengage.",
        image: mediaRecords.hallowgroveEnvironment
      }
    ],
    relatedLinks: [
      {label: "Blackarrow", href: "/classes/blackarrow"},
      {label: "Blackarrow Solo Build", href: "/builds/blackarrow-solo-build"}
    ]
  },
  {
    slug: "hallowgrove",
    locale: "en",
    type: "map",
    name: "Hallowgrove",
    role: "Map hub",
    difficulty: "Route risk varies",
    summary: "Hallowgrove is a scouting-focused map page for planning safer paths, resource stops, and extraction decisions.",
    quickAnswer:
      "Use Hallowgrove as a route-planning page: enter with one goal, scout before fighting, and leave once the resource or learning objective is complete.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1300 words",
    routePlan: "Plan Hallowgrove around short scouting loops and early exit decisions. Until exact launch-version resource positions are stable, treat the page as a route discipline guide rather than a coordinate map.",
    tables: [
      {
        title: "Hallowgrove Route Planning",
        columns: ["Goal", "Path Type", "Risk", "What To Watch For"],
        rows: [
          ["Learn the map", "Short scout loop", "Low", "Do not turn scouting into full farming."],
          ["Farm resources", "Resource-focused loop", "Medium", "Leave once the key resource objective is complete."],
          ["Test a build", "Controlled fight route", "Medium", "Avoid taking multiple fights without an exit path."]
        ]
      }
    ],
    commonMistakes: ["Scouting too long after route value is gained", "Fighting before checking exits", "Bringing expensive gear to a learning route"],
    sourceNote: "This map guide uses official and public map context. Exact resource points and extraction positions should be updated with launch-version screenshots.",
    recommendedFor: ["Route planning", "Resource tracking", "Solo testing"],
    strengths: ["Good route-planning focus", "Connects resources and boss decisions"],
    weaknesses: ["Exact launch-version extraction points should be checked before committing rare gear"],
    seo: {
      title: "Hallowgrove Map Guide — Best Beginner Map: Routes, Resources & Extraction | Mistfall Hunter",
      description:
        "Complete Hallowgrove map guide: the safest beginner map for learning routes, resource farming, boss approaches, and extraction timing. Route decision tables, recommended classes, risk levels, and farming strategy.",
      canonicalPath: "/maps/hallowgrove"
    },
    image: mediaRecords.hallowgroveEnvironment,
    imageSlots: [
      {
        title: "Hallowgrove Environment",
        description:
          "Official environment artwork is used for route planning context while exact resource points wait for launch-version screenshots.",
        image: mediaRecords.hallowgroveEnvironment
      },
      {
        title: "Extraction Route Context",
        description:
          "Route imagery helps explain why Hallowgrove planning should prioritize exits before extended farming.",
        image: mediaRecords.undergroundRoute
      }
    ],
    relatedLinks: [
      {label: "Maps", href: "/maps"},
      {label: "Resources", href: "/resources"}
    ]
  },
  {
    slug: "brandrgarde",
    locale: "en",
    type: "map",
    name: "Brandrgarde",
    role: "Map hub",
    difficulty: "Higher commitment routes",
    summary: "Brandrgarde is a castle-region route page for boss prep, team movement, and deciding when loot is worth the risk.",
    quickAnswer:
      "Use Brandrgarde when you are preparing for higher-commitment routes. Decide whether the run is for boss prep, team movement, or loot before entering.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1300 words",
    routePlan: "Brandrgarde should be approached with a clear commitment threshold. Castle-style routes are easier to overextend in because players often chase loot deeper after the run is already profitable.",
    tables: [
      {
        title: "Brandrgarde Route Planning",
        columns: ["Goal", "Path Type", "Risk", "What To Watch For"],
        rows: [
          ["Boss prep", "Team route", "Medium-high", "Enter only with a build that can survive resets."],
          ["Loot route", "Deeper path", "High", "Decide extraction timing before greed takes over."],
          ["Class testing", "Controlled encounter route", "Medium", "Do not test new gear and unknown route depth together."]
        ]
      }
    ],
    commonMistakes: ["Taking deep routes without a reset plan", "Combining boss prep with greedy farming", "Splitting from the team before extraction"],
    sourceNote: "This map guide uses public map context and should be updated with launch-version screenshots and route checks.",
    recommendedFor: ["Boss routing", "Team planning", "Resource routes"],
    strengths: ["Strong boss-guide connection", "Good candidate for route diagrams"],
    weaknesses: ["Exact routes should be rechecked after launch patches"],
    seo: {
      title: "Brandrgarde Map Guide — High-Risk Fortress: Boss Routes, Loot & Team Play | Mistfall Hunter",
      description:
        "Complete Brandrgarde map guide: high-commitment castle-region routes for boss preparation, team movement, and contested loot. Risk tables, class recommendations, and extraction discipline.",
      canonicalPath: "/maps/brandrgarde"
    },
    image: mediaRecords.brandrgardeEnvironment,
    imageSlots: [
      {
        title: "Brandrgarde Environment",
        description:
          "Official red-lit fortress imagery anchors the Brandrgarde route and boss-prep page.",
        image: mediaRecords.brandrgardeEnvironment
      },
      {
        title: "High-Commitment Route Context",
        description:
          "Dungeon imagery supports the advice to set extraction thresholds before deeper route commitments.",
        image: mediaRecords.corruptedCavern
      }
    ],
    relatedLinks: [
      {label: "Bosses", href: "/bosses"},
      {label: "Builds", href: "/builds"}
    ]
  },
  {
    slug: "solemn-needles",
    locale: "en",
    type: "map",
    name: "Solemn Needles",
    role: "Map hub",
    difficulty: "Route risk varies",
    summary: "Solemn Needles focuses on reading route risk, avoiding bad rotations, and planning exits before a run turns into a forced fight.",
    quickAnswer:
      "Use Solemn Needles as a risk-reading page. The route should be planned around exits and bad rotations before you commit to resource or boss objectives.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1300 words",
    routePlan: "Solemn Needles should teach players to ask where the fight moves next. If a route gives poor escape options, lower the gear risk or choose a build with stronger disengage tools.",
    tables: [
      {
        title: "Solemn Needles Route Planning",
        columns: ["Goal", "Path Type", "Risk", "What To Watch For"],
        rows: [
          ["Read risk", "Observation route", "Low-medium", "Identify where forced fights happen."],
          ["Extract safely", "Exit-first route", "Medium", "Keep the exit plan visible before farming."],
          ["Team movement", "Coordinated route", "Medium-high", "Avoid splitting across unclear rotations."]
        ]
      }
    ],
    commonMistakes: ["Ignoring exit routes", "Testing fragile builds in risky rotations", "Following loot deeper after the exit plan is gone"],
    sourceNote: "This map guide uses public map information and should be updated when launch-version route screenshots are available.",
    recommendedFor: ["Route testing", "Resource tracking"],
    strengths: ["Useful for route discipline", "Connects map decisions to class and build choices"],
    weaknesses: ["Exact route notes should be updated with launch-version screenshots"],
    seo: {
      title: "Solemn Needles Map Guide — Route Reading & Extraction Planning | Mistfall Hunter",
      description:
        "Complete Solemn Needles map guide: learn route reading, identify bad rotations, plan safe exits, and manage risk before committing. Route decision tables, class fit, and extraction-first strategy.",
      canonicalPath: "/maps/solemn-needles"
    },
    image: mediaRecords.solemnNeedlesEnvironment,
    imageSlots: [
      {
        title: "Solemn Needles Environment",
        description:
          "Official blue cave environment artwork anchors the Solemn Needles map page and route-risk advice.",
        image: mediaRecords.solemnNeedlesEnvironment
      },
      {
        title: "Route Rotation Context",
        description:
          "Underground route imagery supports exit-first planning and team movement decisions.",
        image: mediaRecords.undergroundRoute
      }
    ],
    relatedLinks: [
      {label: "Maps", href: "/maps"},
      {label: "Beginner Guide", href: "/beginner-guide"}
    ]
  },
  {
    slug: "general-harald",
    locale: "en",
    type: "boss",
    name: "General Harald",
    role: "Boss encounter",
    difficulty: "Boss prep required",
    summary: "General Harald is a boss-prep page focused on safe approach, recommended build direction, and avoiding greedy fight extensions.",
    quickAnswer:
      "Prepare for General Harald by choosing a build that can survive mistakes, entering with a clear fight goal, and leaving if the fight stops being controlled.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1400 words",
    rewardNotes: "Boss rewards should be treated as high-risk progression. If the fight objective is complete, extraction planning matters more than proving the build can keep fighting.",
    tables: [
      {
        title: "General Harald Prep Table",
        columns: ["Class or Build", "Role", "Why", "Risk"],
        rows: [
          ["Mercenary Beginner Build", "Frontline survival", "Good for learning boss timing and safer trades.", "Low-medium"],
          ["Seer Trio Support Build", "Team recovery", "Helps stabilize coordinated boss attempts.", "Medium"],
          ["Blackarrow Solo Build", "Ranged scouting", "Useful if route safety matters before the fight.", "Medium"]
        ]
      }
    ],
    commonMistakes: ["Starting boss attempts without extraction plan", "Continuing after recovery tools are gone", "Changing builds before learning the boss route"],
    sourceNote: "This boss guide uses public boss context and should be updated with launch-version mechanics and screenshots when available.",
    recommendedFor: ["Boss prep", "Build testing", "Reward tracking"],
    strengths: ["Good build test", "Connects boss prep to map routes"],
    weaknesses: ["Exact attack timings should be confirmed against launch-version gameplay"],
    recommendedBuilds: ["Mercenary Beginner Build"],
    seo: {
      title: "General Harald Boss Guide — Mechanics, Best Builds & Rewards | Mistfall Hunter",
      description:
        "Complete General Harald boss guide: preparation strategies, recommended builds (Mercenary Beginner, Seer Support), fight planning tables, recovery rules, and extraction after the boss objective.",
      canonicalPath: "/bosses/general-harald"
    },
    image: mediaRecords.undergroundRoute,
    imageSlots: [
      {
        title: "Boss Route Context",
        description:
          "Official underground route imagery is used for General Harald preparation until a more specific boss screenshot is available.",
        image: mediaRecords.undergroundRoute
      },
      {
        title: "Team Prep Context",
        description:
          "Steam hero artwork gives broader gameplay context for boss route, build, and extraction planning.",
        image: mediaRecords.steamLibraryHero
      }
    ],
    relatedLinks: [
      {label: "Bosses", href: "/bosses"},
      {label: "Builds", href: "/builds"},
      {label: "Maps", href: "/maps"}
    ]
  },
  {
    slug: "otto-the-flesheater",
    locale: "en",
    type: "boss",
    name: "Otto the Flesheater",
    role: "Boss encounter",
    difficulty: "Boss prep required",
    summary: "Otto the Flesheater is a fight-prep page for players deciding whether to commit, reset, or return with a safer build.",
    quickAnswer:
      "Treat Otto the Flesheater as a commitment check: if your build cannot recover from a bad exchange, reset the route and return with safer gear or team support.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1400 words",
    rewardNotes: "Use this page to decide whether the fight reward is worth the route risk. Exact reward details should be updated after launch-version data is stable.",
    tables: [
      {
        title: "Otto the Flesheater Prep Table",
        columns: ["Class or Build", "Role", "Why", "Risk"],
        rows: [
          ["Mercenary Beginner Build", "Safe melee learning", "Forgives some timing errors while learning boss pressure.", "Medium"],
          ["Seer Trio Support Build", "Recovery and sustain", "Useful if the team needs reset windows.", "Medium"],
          ["Blackarrow Solo Build", "Cautious route scouting", "Helps decide whether the fight is safe to approach.", "Medium-high"]
        ]
      }
    ],
    commonMistakes: ["Committing after route conditions get worse", "Ignoring team positioning", "Trying to force a boss attempt with an untested build"],
    sourceNote: "This boss guide uses public boss context and should be updated with launch-version mechanics, rewards, and screenshots.",
    recommendedFor: ["Boss prep", "Reward tracking"],
    strengths: ["Clear boss-prep intent", "Useful for comparing build readiness"],
    weaknesses: ["Mechanics should be updated after launch-version testing"],
    seo: {
      title: "Otto the Flesheater Boss Guide — Mechanics, Team Comp & Rewards | Mistfall Hunter",
      description:
        "Complete Otto the Flesheater boss guide: commitment check strategies, recommended roles (Mercenary, Seer, Blackarrow), fight readiness assessment, team positioning, and when to reset vs extract.",
      canonicalPath: "/bosses/otto-the-flesheater"
    },
    image: mediaRecords.corruptedCavern,
    imageSlots: [
      {
        title: "High-Risk Boss Context",
        description:
          "Official corrupted cavern imagery supports Otto the Flesheater prep without inventing unverified attack details.",
        image: mediaRecords.corruptedCavern
      },
      {
        title: "Route Recovery Context",
        description:
          "Route imagery supports the guidance to reset if the fight stops being controlled.",
        image: mediaRecords.undergroundRoute
      }
    ],
    relatedLinks: [
      {label: "Bosses", href: "/bosses"},
      {label: "Weapons", href: "/weapons"}
    ]
  },
  {
    slug: "returner-woodling",
    locale: "en",
    type: "boss",
    name: "Returner Woodling",
    role: "Extraction-linked encounter",
    difficulty: "Core mechanic",
    summary:
      "Returner Woodling is tracked as a key extraction-related encounter because official descriptions connect it to Soul of Return.",
    quickAnswer:
      "Returner Woodling matters because it connects to extraction planning. Treat the encounter as part of leaving with value, not as a random fight to chase without a route plan.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "900-1400 words",
    rewardNotes: "Soul of Return is the key concept tied to this encounter in official descriptions. Exact spawn behavior and route details should be updated with launch-version evidence.",
    tables: [
      {
        title: "Returner Woodling Extraction Prep",
        columns: ["Need", "Recommended Page", "Why"],
        rows: [
          ["Understand extraction", "Beginner Guide", "Explains when to leave and why route value matters."],
          ["Plan the map", "Maps", "Helps connect the encounter to exits and route risk."],
          ["Choose a safe build", "Mercenary Beginner Build", "Gives a forgiving setup while learning extraction pressure."]
        ]
      }
    ],
    commonMistakes: ["Treating extraction-linked encounters as optional loot fights", "Approaching without knowing the exit plan", "Staying after the extraction objective is complete"],
    sourceNote: "This guide uses official extraction-related descriptions and should be updated with launch-version route screenshots.",
    recommendedFor: ["Extraction learning", "Beginner guide readers", "Solo routes"],
    strengths: ["Directly tied to extraction intent", "Strong beginner-guide connection"],
    weaknesses: ["Exact spawn and fight details need verified route data"],
    seo: {
      title: "Returner Woodling Guide — Soul of Return, Extraction Mechanics & Strategy | Mistfall Hunter",
      description:
        "Complete Returner Woodling guide: the key extraction-linked encounter, Soul of Return mechanics, how to summon and defeat, safe build recommendations, and extraction planning to leave with value.",
      canonicalPath: "/bosses/returner-woodling"
    },
    image: mediaRecords.hallowgroveEnvironment,
    imageSlots: [
      {
        title: "Extraction Environment Context",
        description:
          "Official environment imagery supports Returner Woodling extraction planning while exact spawn behavior waits for stable route data.",
        image: mediaRecords.hallowgroveEnvironment
      },
      {
        title: "Soul of Return Route Context",
        description:
          "Route imagery reinforces that this encounter should be handled as part of leaving with value.",
        image: mediaRecords.undergroundRoute
      }
    ],
    relatedLinks: [
      {label: "Beginner Guide", href: "/beginner-guide#extraction-basics"},
      {label: "Resources", href: "/resources"}
    ]
  },
  {
    slug: "gyldenblod",
    locale: "en",
    type: "resource",
    name: "Gyldenblod",
    role: "Resource",
    difficulty: "Route-sensitive",
    summary: "Gyldenblod is tracked as a resource guide target for farming routes, spending choices, and map links.",
    quickAnswer:
      "Farm Gyldenblod with a clear route goal, then extract once the run has paid off. The safest farming run is the one that turns resource value into progression instead of losing it to one more fight.",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    wordTarget: "1200-1800 words",
    routePlan: "Plan Gyldenblod farming around short, repeatable routes. Choose the map and build that let you leave consistently rather than chasing the highest possible ceiling.",
    rewardNotes: "Use Gyldenblod to support build progression and resource planning. Exact spending values should be updated only after launch-version data is stable.",
    tables: [
      {
        title: "Gyldenblod Farming Route Table",
        columns: ["Route Goal", "Best Build Type", "Risk", "When To Extract"],
        rows: [
          ["Learn farming flow", "Mercenary Beginner Build", "Low", "After the first successful resource objective."],
          ["Solo resource run", "Blackarrow Solo Build", "Medium", "When the route becomes profitable or another team appears."],
          ["Team farming", "Seer Trio Support Build", "Medium", "After the group completes the planned resource loop."],
          ["Boss-linked value", "Prepared team build", "High", "Immediately after the reward objective is secured."]
        ]
      },
      {
        title: "Gyldenblod Spending Priority",
        columns: ["Priority", "Use", "Reason"],
        rows: [
          ["1", "Core build upgrades", "Upgrades that make your main route safer have the highest practical value."],
          ["2", "Weapon consistency", "A reliable weapon path helps turn resources into better extraction odds."],
          ["3", "Gear risk control", "Do not spend everything on a kit you are afraid to use."],
          ["4", "Experimental builds", "Test new ideas after your main route is stable."]
        ]
      }
    ],
    checklists: [
      {
        title: "Gyldenblod Farming Checklist",
        items: [
          "Choose the route before entering.",
          "Bring a build that can leave safely.",
          "Extract once the farming objective is complete.",
          "Do not combine farming, boss attempts, and PvP hunting unless the team planned for it."
        ]
      }
    ],
    commonMistakes: [
      "Staying after the resource objective is complete.",
      "Taking a PvP fight that does not improve the farming route.",
      "Spending Gyldenblod on gear you cannot afford to risk.",
      "Changing farming routes before learning one repeatable path."
    ],
    sourceNote: "This resource guide uses public resource-guide intent and official game context. Exact drop rates and route yields should be added only after stable gameplay data exists.",
    recommendedFor: ["Resource farming", "Build upgrades", "Route planning"],
    strengths: ["Strong farming-guide intent", "Connects maps and builds"],
    weaknesses: ["Exact drop rates and routes need launch verification"],
    seo: {
      title: "Gyldenblod Guide — Best Farming Routes, Spending Priority & Uses | Mistfall Hunter",
      description:
        "Complete Gyldenblod guide: farming route tables, spending priority (Core Build → Weapon → Gear Risk → Experiments), build upgrade priorities, map links, and extraction-first farming strategy.",
      canonicalPath: "/resources/gyldenblod"
    },
    image: mediaRecords.corruptedCavern,
    imageSlots: [
      {
        title: "Gyldenblod Farming Context",
        description:
          "Official high-risk environment imagery is used for resource farming context while exact drop locations wait for launch-version data.",
        image: mediaRecords.corruptedCavern
      },
      {
        title: "Resource Route Context",
        description:
          "Route imagery supports the guide's focus on farming objective, extraction timing, and spending discipline.",
        image: mediaRecords.undergroundRoute
      }
    ],
    relatedLinks: [
      {label: "Resources", href: "/resources"},
      {label: "Maps", href: "/maps"},
      {label: "Builds", href: "/builds"}
    ]
  },
  {
    slug: "materials",
    locale: "en",
    type: "resource",
    name: "Materials",
    role: "Resource category",
    difficulty: "Route-sensitive",
    summary: "Materials matter when you decide whether a run is for upgrades, crafting, or safe extraction value.",
    recommendedFor: ["Crafting", "Gear upgrades", "Resource tracking"],
    strengths: ["Connects farming to build planning", "Helps decide what to extract with"],
    weaknesses: ["Exact material locations and quantities should be checked against launch data"],
    seo: {
      title: "Materials Guide — Farming Routes, Crafting & Upgrade Planning | Mistfall Hunter",
      description:
        "Complete Materials guide: farming decision tables, material priority for upgrades, safe solo and team farming routes, extraction timing, and crafting links. Learn what to farm and when to extract.",
      canonicalPath: "/resources/materials"
    },
    image: mediaRecords.hallowgroveEnvironment,
    imageSlots: [
      {
        title: "Material Route Context",
        description:
          "Official environment imagery is used for material route planning while exact material nodes wait for stable launch screenshots.",
        image: mediaRecords.hallowgroveEnvironment
      }
    ],
    relatedLinks: [
      {label: "Resources", href: "/resources"},
      {label: "Maps", href: "/maps"}
    ]
  },
  {
    slug: "affixes",
    locale: "en",
    type: "resource",
    name: "Affixes",
    role: "Gear system",
    difficulty: "Patch-sensitive",
    summary: "Affixes decide whether a piece of gear actually supports your build or only looks valuable at first glance.",
    recommendedFor: ["Build crafting", "Gear comparison", "Patch review"],
    strengths: ["High build relevance", "Useful for deciding what gear to risk"],
    weaknesses: ["Exact affix values are patch-sensitive"],
    seo: {
      title: "Affix Guide — Complete Gear Stat System: Best Affixes Per Class & Build | Mistfall Hunter",
      description:
        "Complete Affix guide: every affix explained (Bulwark, Valor, Stoic, Ranged, Eloquence, Tenacious, etc.), class-based affix priorities, spending and risk rules, gear evaluation framework, and patch-sensitive update notes.",
      canonicalPath: "/resources/affixes"
    },
    image: mediaRecords.gameplayTrailerFrame,
    imageSlots: [
      {
        title: "Affix and Gear Context",
        description:
          "Steam gameplay imagery is used for gear decision context without claiming unsupported affix values.",
        image: mediaRecords.gameplayTrailerFrame
      }
    ],
    relatedLinks: [
      {label: "Builds", href: "/builds"},
      {label: "Weapons", href: "/weapons"}
    ]
  }
];

const entityEnhancements: Record<string, Partial<EntityPage>> = {
  "sword-and-shield": {
    quickAnswer:
      "Use Sword and Shield when you need a stable weapon for learning fights, surviving short trades, and protecting extraction value. It is the safest weapon direction for Mercenary-style frontline play, but it is not a license to stand in bad routes or chase ranged targets.",
    tables: [
      {
        title: "Sword and Shield Decision Table",
        description:
          "Use this table to decide whether Sword and Shield solves your current run problem.",
        columns: ["Situation", "Use Sword and Shield?", "Reason", "Next Step"],
        rows: [
          ["Learning melee timing", "Yes", "Defensive tools make mistakes easier to diagnose.", "Read Mercenary Beginner Build"],
          ["Boss prep", "Yes", "Short trades and recovery habits transfer well into boss attempts.", "Check Bosses"],
          ["Open solo scouting", "Maybe", "It can survive mistakes, but it does not create range information.", "Compare Longbow"],
          ["Chasing ranged classes", "No", "The weapon loses value if you cross unsafe space without route control.", "Use cover or disengage"]
        ]
      },
      {
        title: "Sword and Shield Build Fit",
        columns: ["Class", "Build Fit", "Risk", "Why"],
        rows: [
          ["Mercenary", "Best fit", "Low", "The class and weapon share a defensive frontline identity."],
          ["Withered Knight", "Possible fit", "Medium", "Heavy defensive play may benefit, but launch weapon data needs confirmation."],
          ["Blackarrow", "Poor fit", "High", "Blackarrow wants range and scouting rather than frontline trades."],
          ["Seer", "Situational", "Medium", "Support roles usually gain more from safer spacing and team utility."]
        ]
      }
    ],
    checklists: [
      {
        title: "Sword and Shield Run Checklist",
        items: [
          "Enter with a route objective, not a plan to block every fight.",
          "Use defense to create a reset, then decide whether the fight still matters.",
          "Do not chase ranged enemies through unknown space.",
          "Extract when the objective is complete, even if the kit still feels safe."
        ]
      }
    ],
    sections: [
      {
        heading: "How Sword and Shield Plays",
        body:
          "Sword and Shield is a control weapon. It helps you slow the fight down, read enemy pressure, and survive the first mistake while learning Mistfall Hunter's extraction loop. That makes it valuable for players who are new to PvPvE risk because the weapon teaches a clear rule: defend first, trade second, and leave when the route is paid for."
      },
      {
        heading: "Best Classes and Builds",
        body:
          "Mercenary is the cleanest class fit because it already wants to hold space and learn short melee trades. Withered Knight may also become a defensive fit, but final weapon priority needs launch-version testing. Sword and Shield is less suitable for Blackarrow-style scouting or Shadowstrix-style burst, because those classes win by controlling when the fight starts rather than by absorbing pressure."
      },
      {
        heading: "When To Avoid It",
        body:
          "Avoid Sword and Shield when the route demands fast scouting, long sightlines, or repeated disengage from ranged pressure. A defensive weapon cannot fix greed. If your inventory already has value and you keep blocking your way into another fight, the weapon is encouraging the wrong habit."
      },
      {
        heading: "Upgrade and Affix Direction",
        body:
          "Until official launch values are stable, do not chase exact block or damage numbers. Prioritize survival, stamina support, recovery after trades, and consistency. Affixes should make the weapon better at its job: surviving contact and giving you time to choose extraction, not turning every route into a duel."
      }
    ],
    faqs: [
      {
        question: "Is Sword and Shield the best beginner weapon?",
        answer:
          "It is the safest current recommendation for melee beginners because it supports defensive learning, but the best weapon still depends on class, route, and build."
      },
      {
        question: "Should I use Sword and Shield for solo farming?",
        answer:
          "It can work for safer learning routes, but solo farming often benefits from scouting and disengage tools. Compare it with Longbow before committing resources."
      }
    ]
  },
  "war-hammer": {
    quickAnswer:
      "Use War Hammer when you can identify real openings and accept slower commitment. It is a punish weapon, not a panic button; if you are still learning extraction routes, use a cheaper setup before upgrading it.",
    tables: [
      {
        title: "War Hammer Decision Table",
        description: "War Hammer is strongest when the route gives you time to commit safely.",
        columns: ["Situation", "Use War Hammer?", "Reason", "Risk"],
        rows: [
          ["Boss opening is clear", "Yes", "Heavy pressure can reward patient timing.", "Medium"],
          ["Enemy is already fleeing through unknown space", "No", "Chasing turns commitment into route risk.", "High"],
          ["Team frontline needs burst punish", "Yes", "A coordinated team can create safer openings.", "Medium"],
          ["Learning a new map", "Maybe", "Use a cheap version until exits are familiar.", "Medium-high"]
        ]
      },
      {
        title: "War Hammer Class Fit",
        columns: ["Class", "Fit", "Use Case", "Watch For"],
        rows: [
          ["Mercenary", "Strong", "Frontline punish windows and boss practice.", "Do not overcommit after blocking."],
          ["Withered Knight", "Promising", "Heavy defensive pressure if launch data supports it.", "Needs verified weapon data."],
          ["Shadowstrix", "Poor", "Assassin pressure prefers faster engage and exit windows.", "Heavy swings fight the class identity."],
          ["Sorcerer", "Poor", "Ranged magic usually wants distance, not heavy melee commitment.", "Use spacing instead."]
        ]
      }
    ],
    checklists: [
      {
        title: "Before Equipping War Hammer",
        items: [
          "Know the route exit before committing to heavy trades.",
          "Use it to punish openings, not to start every fight.",
          "Keep a cheaper fallback kit for map learning.",
          "Do not upgrade around unverified stagger or damage claims."
        ]
      }
    ],
    sections: [
      {
        heading: "How War Hammer Plays",
        body:
          "War Hammer is about commitment. It asks you to wait for a real opening, then punish hard enough to change the fight. That makes it attractive for players who enjoy heavy melee, but it also means mistakes are expensive. In an extraction game, a slow commitment is not just a combat decision; it is a route decision."
      },
      {
        heading: "Best Use Cases",
        body:
          "Use War Hammer for boss windows, team-frontline pressure, and moments where the enemy must respect your space. It is weaker when enemies can kite, reset, or drag you away from extraction. A good War Hammer player measures success by completed objectives, not by how many heavy swings they attempted."
      },
      {
        heading: "Gear and Affix Direction",
        body:
          "Build toward survivability, stamina economy, and consistency after commitment. Exact stagger, poise, and damage values need launch verification, so early recommendations should stay role-based. If an affix helps you survive the recovery window or reach the next safe reset, it is more valuable than a flashy stat that only works in perfect fights."
      },
      {
        heading: "Common Route Mistake",
        body:
          "The common War Hammer mistake is winning the first exchange and then chasing the second one into a worse route. If the enemy retreats into unknown space, the weapon has already done its job by creating room. Use that room to loot, reset, or extract."
      }
    ],
    faqs: [
      {
        question: "Is War Hammer good for beginners?",
        answer:
          "It is understandable but less forgiving than Sword and Shield because slow commitment punishes bad timing. Beginners should test it cheaply."
      },
      {
        question: "Does War Hammer need exact damage values before it can be recommended?",
        answer:
          "Exact values are needed for final optimization, but the role is clear enough to recommend it as a heavy punish weapon."
      }
    ]
  },
  longbow: {
    quickAnswer:
      "Use Longbow when information is more valuable than brawling. It is the clearest weapon direction for Blackarrow solo routes because it lets you scout, open safely, and avoid fights that do not protect the objective.",
    tables: [
      {
        title: "Longbow Route Decision Table",
        columns: ["Situation", "Best Action", "Reason", "Related Page"],
        rows: [
          ["You spot a team first", "Reposition or avoid", "Information is the solo player's advantage.", "Blackarrow Solo Build"],
          ["A target is isolated", "Open only with an exit path", "The first shot is not enough if the route collapses.", "Maps"],
          ["The route enters tight interiors", "Slow down or disengage", "Longbow loses value when spacing disappears.", "Beginner Guide"],
          ["Inventory has farming value", "Extract", "Range should protect progress, not invite more fights.", "Resources"]
        ]
      },
      {
        title: "Longbow Class Fit",
        columns: ["Class", "Fit", "Why", "Risk"],
        rows: [
          ["Blackarrow", "Best", "Range and scouting match the class identity.", "Medium"],
          ["Mercenary", "Low", "Mercenary usually wants controlled frontline trades.", "Medium"],
          ["Sorcerer", "Low", "Sorcerer already fills ranged pressure through magic identity.", "Medium"],
          ["Seer", "Situational", "Support play usually values team utility and safer spacing.", "Medium"]
        ]
      }
    ],
    checklists: [
      {
        title: "Longbow Solo Checklist",
        items: [
          "Check the exit path before opening from range.",
          "Avoid tight spaces unless the route objective demands them.",
          "Extract after the scouting or farming objective pays off.",
          "Do not build only for damage if movement and survival are weak."
        ]
      }
    ],
    sections: [
      {
        heading: "How Longbow Plays",
        body:
          "Longbow turns distance into decisions. You see enemies earlier, pressure from safer space, and choose whether a fight is worth starting. That is why it is a strong solo recommendation: the weapon reduces forced mistakes. It does not make you safe if you ignore exits, reveal your position without a plan, or enter spaces where range no longer matters."
      },
      {
        heading: "Best Classes and Builds",
        body:
          "Blackarrow is the natural fit because the class already values scouting and controlled route decisions. The Blackarrow Solo Build should use Longbow to protect information, not to chase every target. In team play, Longbow can scout and pressure, but the player must stay close enough that the group can capitalize on the information."
      },
      {
        heading: "Affixes and Gear Direction",
        body:
          "Until exact bow values are stable, build around ranged consistency, movement support, and survival after a failed opening. A stat that helps you reposition can be more valuable than a damage increase that only works in an ideal sightline. Longbow should make extraction safer, not turn every route into a fragile duel."
      },
      {
        heading: "When To Avoid It",
        body:
          "Avoid Longbow when the route repeatedly forces close contact or when the objective requires sustained frontline pressure. If you are fighting in corridors, being collapsed on by melee classes, or split too far from your team, the weapon's advantage disappears."
      }
    ],
    faqs: [
      {
        question: "Is Longbow the best solo weapon?",
        answer:
          "It is the clearest solo-scout recommendation because range protects information, but final weapon strength depends on launch balance and map pressure."
      },
      {
        question: "Should Longbow users take every fight from range?",
        answer:
          "No. Range is useful because it lets you choose fights. If the objective is complete, extraction is often stronger than another shot."
      }
    ]
  },
  hallowgrove: {
    quickAnswer:
      "Use Hallowgrove as the first map to learn route discipline: enter with one goal, scout carefully, farm only what supports that goal, and extract once the run has value.",
    tables: [
      {
        title: "Hallowgrove Route Decision Table",
        columns: ["Player Goal", "Route Style", "Recommended Class", "Exit Rule"],
        rows: [
          ["Learn the map", "Short scout loop", "Mercenary or Blackarrow", "Leave after confirming landmarks and exits."],
          ["Farm materials", "Resource loop", "Blackarrow or Mercenary", "Extract after the resource objective is complete."],
          ["Test a build", "Controlled encounter route", "Mercenary", "Stop after one useful fight review."],
          ["Practice solo play", "Low-commitment loop", "Blackarrow", "Leave before tight fights remove range value."]
        ]
      },
      {
        title: "Hallowgrove Risk Table",
        columns: ["Risk", "Why It Matters", "How To Reduce It"],
        rows: [
          ["Over-farming", "A good route becomes a lost run when greed replaces the objective.", "Set the extraction trigger before entering."],
          ["Unknown exits", "You cannot protect loot if you do not know how to leave.", "Use early runs for scouting."],
          ["Unplanned PvP", "Another player can turn a farming route into a fight route.", "Avoid chasing if the objective is already done."],
          ["Wrong build", "Fragile or slow builds make route learning harder.", "Use a forgiving setup first."]
        ]
      }
    ],
    checklists: [
      {
        title: "Before Entering Hallowgrove",
        items: [
          "Choose one objective: scout, farm, test, or extract.",
          "Bring gear that matches the objective.",
          "Identify the moment that makes the run worth leaving.",
          "Do not add a boss or PvP objective mid-route."
        ]
      }
    ],
    sections: [
      {
        heading: "What Hallowgrove Is For",
        body:
          "Hallowgrove should function as the beginner-friendly route-planning page in the wiki. That does not mean the map is always safe; it means the page's job is to teach the player how to plan a route without pretending exact spawn points are already verified. Use it to learn how resource value, class choice, and extraction timing connect."
      },
      {
        heading: "Best Classes for Hallowgrove",
        body:
          "Mercenary works when you want forgiving melee trades and clear route feedback. Blackarrow works when you want to scout from range and avoid unnecessary fights. Seer is better with a group, especially if the route is being used for coordinated farming or boss preparation. Shadowstrix and Sorcerer can work, but they punish positioning mistakes more sharply."
      },
      {
        heading: "Resource and Extraction Planning",
        body:
          "Do not treat Hallowgrove as a full-clear checklist. The player problem is deciding when the route has produced enough value. If you came for materials, leave after the material objective. If you came to learn exits, leave after you have confirmed the route. A longer run is not automatically a better run."
      },
      {
        heading: "Update Policy",
        body:
          "Exact extraction points, resource nodes, and boss path screenshots should be added only after stable in-game evidence exists. Until then, this page intentionally focuses on route logic, class fit, and safe extraction habits."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "After learning Hallowgrove, move into a class page and one build page instead of jumping directly into every map. If you survived because Mercenary forgave mistakes, read the Mercenary Beginner Build. If you survived because range kept you safe, read Blackarrow Solo Build. If the route failed because you stayed too long, return to the Beginner Guide and review extraction timing before upgrading gear."
      }
    ],
    faqs: [
      {
        question: "Is Hallowgrove the best beginner map?",
        answer:
          "It is the safest current learning recommendation in this wiki because the page focuses on scouting, simple objectives, and extraction discipline rather than deep route commitments."
      },
      {
        question: "Should Hallowgrove include exact resource nodes?",
        answer:
          "Yes, but only after launch-version screenshots or stable route data confirm them."
      }
    ]
  },
  brandrgarde: {
    quickAnswer:
      "Use Brandrgarde when you are ready for higher-commitment routes. Decide whether the run is for boss prep, loot, or team movement before entering, because mixing all three creates unnecessary risk.",
    tables: [
      {
        title: "Brandrgarde Route Decision Table",
        columns: ["Objective", "Best Team Shape", "Risk", "Exit Rule"],
        rows: [
          ["Boss preparation", "Frontline plus support", "Medium-high", "Leave after the boss objective or failed setup."],
          ["Loot route", "Defensive or ranged scouting", "High", "Extract when the inventory has build value."],
          ["Class test", "Low-cost build", "Medium", "Stop after one useful route sample."],
          ["Team movement", "Grouped trio", "Medium-high", "Do not split after the route becomes valuable."]
        ]
      },
      {
        title: "Brandrgarde Class Fit",
        columns: ["Class", "Use Case", "Risk", "Notes"],
        rows: [
          ["Mercenary", "Frontline approach and safer boss prep", "Medium", "Good for learning commitment thresholds."],
          ["Seer", "Team sustain and recovery windows", "Medium", "Best when the group stays together."],
          ["Sorcerer", "Ranged pressure from controlled space", "Medium-high", "Needs room to reset."],
          ["Shadowstrix", "Punishing isolated targets", "High", "Do not chase into deeper routes without exit control."]
        ]
      }
    ],
    checklists: [
      {
        title: "Brandrgarde Entry Checklist",
        items: [
          "Choose boss prep, loot, or scouting before entering.",
          "Bring a build that can survive route collapse.",
          "Set a clear extraction threshold.",
          "Keep the team grouped if the route becomes valuable."
        ]
      }
    ],
    sections: [
      {
        heading: "What Brandrgarde Is For",
        body:
          "Brandrgarde is the page for higher-commitment route planning. Castle-region and fortress-style routes encourage players to push deeper after the run is already profitable. The guide should help players decide what the route is for before they risk upgraded gear."
      },
      {
        heading: "Boss and Team Planning",
        body:
          "Brandrgarde connects naturally to boss pages because a route can turn into a fight-prep problem. If the group is entering for a boss, bring roles that support that plan: frontline space, ranged pressure, and recovery windows. If the group is entering for loot, do not turn the route into a boss attempt unless that was planned before entry."
      },
      {
        heading: "Solo Risk",
        body:
          "Solo players should treat Brandrgarde as a commitment test. Blackarrow can scout parts of the route, Mercenary can survive some mistakes, and Withered Knight may become a strong heavy option, but none of those solve greed. If the route has produced value and the exit is available, leaving is the correct play."
      },
      {
        heading: "What Still Needs Verification",
        body:
          "Exact boss paths, room names, resource nodes, and extraction points should be added only with launch-version evidence. This page should not invent coordinates or guaranteed farming loops before that evidence exists."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "Before using Brandrgarde for boss prep, read the relevant boss page and choose a build that matches the attempt. For a safer first route, use Mercenary or Seer team support. For scouting, use Blackarrow and keep the exit plan simple. If your goal is resource value, read Materials or Gyldenblod first so the route has a clear extraction trigger."
      }
    ],
    faqs: [
      {
        question: "Is Brandrgarde a high-risk map?",
        answer:
          "This wiki treats it as a higher-commitment route because its guide intent connects to bosses, deeper loot paths, and team movement."
      },
      {
        question: "Should solo players avoid Brandrgarde?",
        answer:
          "Not necessarily, but solo players should enter with lower gear risk and a stricter extraction rule."
      }
    ]
  },
  "solemn-needles": {
    quickAnswer:
      "Use Solemn Needles to practice route reading. The main player problem is not only where to go, but when a rotation becomes too risky to continue.",
    tables: [
      {
        title: "Solemn Needles Route Decision Table",
        columns: ["Goal", "Route Style", "Best Fit", "Leave When"],
        rows: [
          ["Read risk", "Observation route", "Blackarrow", "You identify the dangerous rotation."],
          ["Extract safely", "Exit-first path", "Mercenary", "The inventory has route value."],
          ["Team movement", "Grouped route", "Seer team", "The group loses formation or recovery tools."],
          ["Build test", "Short encounter loop", "Any low-cost build", "One useful fight sample is complete."]
        ]
      },
      {
        title: "Solemn Needles Risk Table",
        columns: ["Risk", "What It Means", "Counter"],
        rows: [
          ["Bad rotations", "The next path removes your reset options.", "Turn back before the route collapses."],
          ["Split teams", "Support and frontline cannot help each other.", "Regroup before fighting."],
          ["Fragile builds", "Positioning mistakes become unrecoverable.", "Use lower-cost test kits."],
          ["Resource greed", "Loot pushes you away from extraction.", "Set the exit trigger before entry."]
        ]
      }
    ],
    checklists: [
      {
        title: "Solemn Needles Planning Checklist",
        items: [
          "Choose whether the run is for scouting, farming, or team movement.",
          "Keep the exit route visible before looting deeper.",
          "Use classes that can reset if the route gets tight.",
          "Do not test expensive gear on an unverified route."
        ]
      }
    ],
    sections: [
      {
        heading: "What Solemn Needles Teaches",
        body:
          "Solemn Needles should teach players to read the next movement decision. A route can look profitable and still be wrong if it removes your exit or forces a fight your build cannot handle. This makes the page useful for solo players and teams that need to understand when to turn around."
      },
      {
        heading: "Class and Build Fit",
        body:
          "Blackarrow is useful when sightlines and scouting matter. Mercenary is useful when the route may force controlled trades. Seer becomes valuable when a team needs to cross danger together. Sorcerer and Shadowstrix should be played carefully because positioning mistakes can become expensive if the route tightens."
      },
      {
        heading: "Resource Planning",
        body:
          "Do not farm Solemn Needles as if every pickup is equally valuable. Decide which material, boss path, or route sample matters before entry. If the objective is complete, extraction has priority over one more room."
      },
      {
        heading: "Verification Notes",
        body:
          "Precise map diagrams, extraction locations, and resource nodes should be added after launch-version evidence. Until then, this page focuses on route logic and risk decisions."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "Use Solemn Needles after you already understand basic extraction. If the route feels confusing, lower gear risk and run it as a scouting loop. If the problem is repeated close-range collapse, compare class pages before changing weapons. If the problem is resource greed, read the resource pages and decide what counts as enough value before entering."
      }
    ],
    faqs: [
      {
        question: "What is the main purpose of Solemn Needles?",
        answer:
          "In this wiki, it is treated as a route-risk and extraction-planning map until exact resource and extraction data is verified."
      },
      {
        question: "Which class is best for Solemn Needles?",
        answer:
          "Blackarrow is useful for scouting, Mercenary for safer trades, and Seer for team movement. The best choice depends on the route objective."
      }
    ]
  },
  "general-harald": {
    quickAnswer:
      "Fight General Harald only when the route, build, and exit plan are aligned. A successful boss attempt is not finished when the boss drops; it is finished when the reward leaves the map.",
    tables: [
      {
        title: "General Harald Fight Planning",
        columns: ["Need", "Recommended Choice", "Why", "Failure Signal"],
        rows: [
          ["Learning attempt", "Mercenary Beginner Build", "Forgiving melee feedback helps timing practice.", "You lose recovery before understanding the pattern."],
          ["Team attempt", "Seer Trio Support Build", "Recovery windows stabilize mistakes.", "The team splits or support tools are gone."],
          ["Route scouting", "Blackarrow Solo Build", "Range helps decide whether to approach.", "The route collapses into close pressure."],
          ["Reward attempt", "Prepared team", "Boss reward value justifies more risk.", "Exit plan is no longer safe."]
        ]
      },
      {
        title: "General Harald Prep Checklist Table",
        columns: ["Prep Item", "Question To Ask", "If The Answer Is No"],
        rows: [
          ["Build", "Can it survive one mistake?", "Use a cheaper learning kit."],
          ["Route", "Do you know how to leave?", "Scout before fighting."],
          ["Team", "Does everyone know their role?", "Do not start the attempt."],
          ["Inventory", "Is the reward worth the risk?", "Skip or reset the run."]
        ]
      }
    ],
    checklists: [
      {
        title: "Before Fighting General Harald",
        items: [
          "Decide whether this is a learning attempt or reward attempt.",
          "Check that the route out is still available.",
          "Bring recovery tools or team support if the attempt is serious.",
          "Extract after the fight objective instead of chaining another risk."
        ]
      }
    ],
    sections: [
      {
        heading: "How To Approach General Harald",
        body:
          "General Harald should be treated as a boss-prep page rather than a fake mechanics page. Current evidence supports the boss name and guide demand, but exact attack names and timings need launch-version confirmation. Until then, players need preparation rules: choose the build, plan the route, set a failure signal, and leave with value."
      },
      {
        heading: "Recommended Classes",
        body:
          "Mercenary is the cleanest learning recommendation because it gives defensive melee feedback. Seer is valuable in teams because recovery windows can save a boss attempt after one mistake. Blackarrow can scout the approach but should avoid turning route information into a forced close fight."
      },
      {
        heading: "Recovery Plan",
        body:
          "A boss attempt is going wrong when recovery tools are gone, the team is split, or the exit route is no longer safe. At that point the right decision may be to reset rather than prove the build can survive one more exchange. Boss rewards are only progression if extracted."
      },
      {
        heading: "What To Update Later",
        body:
          "This page should later add verified phase names, screenshots, reward tables, and route diagrams. Those details should come from official notes or stable in-game testing, not invented launch guesses."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "If you are using General Harald as a learning boss, start with a cheaper Mercenary setup and focus on recognizing failure signals. If you are using it for rewards, prepare the map route and exit before the fight starts. If your team fails because support arrives late, read Seer Trio Support Build and define who calls the reset."
      }
    ],
    faqs: [
      {
        question: "What build should I use for General Harald?",
        answer:
          "Mercenary Beginner Build is the safest learning recommendation, while Seer support is useful for coordinated teams."
      },
      {
        question: "Does this page list exact General Harald attacks?",
        answer:
          "No. Exact attack names and timings should be added only after launch-version evidence exists."
      }
    ]
  },
  "otto-the-flesheater": {
    quickAnswer:
      "Treat Otto the Flesheater as a commitment check. If your build cannot recover from a bad exchange or your route has already become unsafe, reset instead of forcing the boss.",
    tables: [
      {
        title: "Otto Fight Readiness Table",
        columns: ["Readiness Check", "Ready If", "Not Ready If", "Recommended Page"],
        rows: [
          ["Build durability", "You can survive one mistake.", "A single bad trade ends the run.", "Builds"],
          ["Team support", "Recovery tools are available.", "The team is split before contact.", "Seer Trio Support Build"],
          ["Route safety", "Exit plan is known.", "The route is already contested.", "Maps"],
          ["Reward goal", "The reward supports progression.", "You are fighting only because you found the boss.", "Resources"]
        ]
      },
      {
        title: "Otto Recommended Roles",
        columns: ["Role", "Class or Build", "Job", "Risk"],
        rows: [
          ["Frontline", "Mercenary", "Create safe contact and read pressure.", "Medium"],
          ["Support", "Seer", "Hold recovery for pressure spikes.", "Medium"],
          ["Scout", "Blackarrow", "Check approach risk before commitment.", "Medium-high"],
          ["Burst pressure", "Shadowstrix", "Punish openings only if exit is clear.", "High"]
        ]
      }
    ],
    checklists: [
      {
        title: "Before Fighting Otto",
        items: [
          "Confirm whether the run is for learning or rewards.",
          "Check that team recovery is still available.",
          "Do not start if the route is already collapsing.",
          "Extract after the objective if the reward is secured."
        ]
      }
    ],
    sections: [
      {
        heading: "How To Approach Otto",
        body:
          "Otto the Flesheater should be framed around readiness and recovery. Current public information is not enough to publish exact attack strings or drop rates as facts. A high-quality guide should still help the player decide whether to fight, which role to bring, and when to reset."
      },
      {
        heading: "Class and Build Fit",
        body:
          "Mercenary gives a stable frontline learning option. Seer helps teams recover when pressure spikes. Blackarrow can evaluate approach risk but should not be trapped in close quarters. Shadowstrix may punish openings, but the player must avoid turning a boss route into a PvP-style chase."
      },
      {
        heading: "When To Reset",
        body:
          "Reset if the approach becomes contested, if recovery tools are spent before the main attempt, or if the team loses formation. The point of a boss guide is not to encourage every fight; it is to protect valuable attempts from avoidable failure."
      },
      {
        heading: "Future Data Needs",
        body:
          "After stable gameplay evidence exists, this page should add screenshots, verified phase behavior, reward notes, and build-specific fight plans. Until then, it should remain evidence-aware and decision-focused."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "Before returning to Otto, identify why the last attempt failed. If the route was unsafe, read Maps. If the build could not recover, read Builds. If the group split, read Seer Trio Support Build. Do not solve every failed boss attempt by spending more resources; sometimes the correct upgrade is a clearer reset rule."
      }
    ],
    faqs: [
      {
        question: "Should solo players fight Otto the Flesheater?",
        answer:
          "Solo attempts should be treated as high risk until route and mechanics data are verified. Use cheaper gear and a strict reset rule."
      },
      {
        question: "Does this guide include drop rates?",
        answer:
          "No. Drop rates should not be published until official or stable in-game evidence exists."
      }
    ]
  },
  "returner-woodling": {
    quickAnswer:
      "Returner Woodling matters because it is tied to extraction planning. Treat the encounter as part of leaving with value, not as a random fight to chase after the route is already profitable.",
    tables: [
      {
        title: "Returner Woodling Decision Table",
        columns: ["Player Need", "Recommended Action", "Why", "Related Page"],
        rows: [
          ["Learn extraction", "Read Beginner Guide first", "The encounter only matters if you understand when to leave.", "Beginner Guide"],
          ["Plan route", "Check map objective", "Route value determines whether the fight is worth it.", "Maps"],
          ["Choose safe build", "Use Mercenary Beginner Build", "Forgiving gear helps learn the encounter safely.", "Mercenary Beginner Build"],
          ["Farm value", "Extract after objective", "Do not turn extraction value into extra risk.", "Resources"]
        ]
      },
      {
        title: "Returner Woodling Prep Table",
        columns: ["Prep Area", "What To Check", "Mistake To Avoid"],
        rows: [
          ["Route", "Exit path after objective", "Approaching without a way out."],
          ["Build", "Survival and recovery", "Using an untested fragile setup."],
          ["Inventory", "Current resource value", "Staying after the run has paid off."],
          ["Team", "Shared extraction plan", "Splitting after the encounter."]
        ]
      }
    ],
    checklists: [
      {
        title: "Returner Woodling Checklist",
        items: [
          "Know why you are engaging before starting.",
          "Confirm the extraction route first.",
          "Use a forgiving build while learning.",
          "Leave after the extraction objective is complete."
        ]
      }
    ],
    sections: [
      {
        heading: "Why Returner Woodling Matters",
        body:
          "Returner Woodling is important because it connects to extraction behavior and the Soul of Return concept. For players, the practical question is not only how to fight it. The question is whether the encounter helps the run leave with value."
      },
      {
        heading: "Best Preparation",
        body:
          "Use a build that can survive mistakes while learning. Mercenary is the safest starting recommendation because the role is easy to understand. Blackarrow can help scout the approach, while Seer is useful if the group is coordinating around recovery and extraction."
      },
      {
        heading: "Route and Reward Logic",
        body:
          "If the encounter supports the route objective, engage with a plan. If the route is already profitable and the encounter adds unnecessary risk, extract. This is the core rule of every extraction-focused page on the site: value is only real after it leaves the map."
      },
      {
        heading: "What To Verify Later",
        body:
          "Exact spawn behavior, fight details, and reward values should be added after launch-version evidence exists. Until then, this page should focus on extraction decisions and safe preparation."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "Use Returner Woodling as a bridge between beginner extraction and route planning. Read the Beginner Guide first, then map pages, then resource pages. If the encounter keeps pulling you into extra fights, lower gear risk and treat the next run as a scouting objective instead of a farming objective."
      }
    ],
    faqs: [
      {
        question: "Why is Returner Woodling linked to extraction?",
        answer:
          "Official descriptions connect it to Soul of Return and extraction context, so this wiki treats it as an extraction-linked encounter."
      },
      {
        question: "Should beginners chase Returner Woodling?",
        answer:
          "Beginners should first learn extraction basics. Engage only when the route and exit plan make sense."
      }
    ]
  },
  materials: {
    quickAnswer:
      "Farm materials only when you know which build or upgrade needs them. A material run is successful when the resource leaves the map, not when the inventory looks full.",
    tables: [
      {
        title: "Materials Farming Decision Table",
        columns: ["Goal", "Best Route Type", "Recommended Build", "Extract When"],
        rows: [
          ["Basic upgrades", "Short resource loop", "Mercenary Beginner Build", "After the needed material objective is complete."],
          ["Solo farming", "Scout-first route", "Blackarrow Solo Build", "When another team appears or the route has value."],
          ["Team crafting prep", "Grouped farming route", "Seer Trio Support Build", "After the team finishes the planned loop."],
          ["Experimental gear", "Low-cost test route", "Any cheap build", "Before rare gear becomes exposed to extra fights."]
        ]
      },
      {
        title: "Material Priority Table",
        columns: ["Priority", "Use", "Why It Matters", "Avoid"],
        rows: [
          ["1", "Main build upgrades", "Improves the route you actually run most.", "Spending on classes you do not play."],
          ["2", "Weapon consistency", "A reliable weapon path improves extraction odds.", "Upgrading before choosing a class role."],
          ["3", "Fallback kits", "Cheap kits let you keep learning after deaths.", "Putting every resource into one expensive setup."],
          ["4", "Experiments", "Testing is useful after the core route is stable.", "Experimenting with your only valuable kit."]
        ]
      }
    ],
    checklists: [
      {
        title: "Materials Run Checklist",
        items: [
          "Choose the build or upgrade before entering.",
          "Pick a route that matches the material goal.",
          "Bring gear you can afford to lose.",
          "Extract once the material objective is complete."
        ]
      }
    ],
    sections: [
      {
        heading: "What Materials Are For",
        body:
          "Materials connect farming to progression. They should not be treated as random inventory clutter. Before entering a run, decide whether the material goal supports a class, a weapon, a build, or a fallback kit. If you cannot explain what the material will upgrade, the route may not be worth risking better gear."
      },
      {
        heading: "How To Farm Materials Safely",
        body:
          "The safest material routes are repeatable and short. Use Mercenary if you want forgiving trades, Blackarrow if you want scouting and early exits, and Seer if a team is coordinating a farming loop. Do not combine material farming with boss attempts and PvP hunting unless the entire run was planned for that risk."
      },
      {
        heading: "When To Extract",
        body:
          "Extract when the material objective is complete, when a better-equipped team appears, or when the route no longer supports your build. Materials become progression only after extraction. A half-full inventory that leaves the map is better than a full inventory lost to greed."
      },
      {
        heading: "What Still Needs Data",
        body:
          "Exact material names, node locations, quantities, and crafting recipes should be added after official or stable in-game evidence exists. Until then, this page should guide farming decisions and link to route pages."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "After choosing a material goal, read the map page that best supports the route and the build page that will use the upgrade. If you do not know which upgrade needs the material, do not farm it with expensive gear. Use a cheaper kit, confirm the route, and only then invest in a more efficient farming setup."
      }
    ],
    commonMistakes: [
      "Entering a material route without knowing what upgrade needs the material.",
      "Farming with gear that is too expensive for the route.",
      "Turning a resource run into a boss or PvP run mid-map.",
      "Staying after the material objective is complete."
    ],
    sourceNote:
      "This materials guide uses official resource and gear-system context plus search intent for farming pages. Exact nodes, quantities, and recipes need launch-version verification.",
    faqs: [
      {
        question: "Should materials pages list exact node locations?",
        answer:
          "Yes, but only after launch-version screenshots or stable route data confirm those locations."
      },
      {
        question: "What is the safest way to farm materials?",
        answer:
          "Use short repeatable routes, bring affordable gear, and extract once the target material objective is complete."
      }
    ]
  },
  affixes: {
    quickAnswer:
      "Affixes decide whether a piece of gear supports your build. Prioritize affixes that solve your route problem before chasing rare-looking stats or unsupported damage claims.",
    tables: [
      {
        title: "Affix Decision Table",
        columns: ["Build Problem", "Affix Direction", "Why", "Example Page"],
        rows: [
          ["Dying during trades", "Mitigation and recovery", "Survival keeps the route alive.", "Mercenary Beginner Build"],
          ["Running out of tempo", "Stamina or cooldown support", "More uptime helps reset and re-engage.", "Withered Knight Solo Build"],
          ["Losing range control", "Movement and ranged consistency", "Solo routes need space and exits.", "Blackarrow Solo Build"],
          ["Team collapsing under pressure", "Support uptime and defensive utility", "Seer value depends on recovery timing.", "Seer Trio Support Build"]
        ]
      },
      {
        title: "Affix Spending Priority",
        columns: ["Priority", "Spend On", "Reason", "Avoid"],
        rows: [
          ["1", "Main build consistency", "Improves the route you already run.", "Random upgrades for unused classes."],
          ["2", "Survival breakpoints", "Prevents one mistake from ending the run.", "Only chasing damage."],
          ["3", "Weapon role support", "Keeps the weapon aligned with class identity.", "Affixes that fight the weapon's job."],
          ["4", "Experimental rolls", "Useful after the core kit is stable.", "Risking rare rolls on unknown maps."]
        ]
      }
    ],
    checklists: [
      {
        title: "Before Keeping an Affix",
        items: [
          "Ask which class or build uses it.",
          "Check whether it solves a real route problem.",
          "Compare it with survival and extraction value.",
          "Do not treat unverified damage numbers as final."
        ]
      }
    ],
    sections: [
      {
        heading: "How Affixes Should Be Evaluated",
        body:
          "Affixes are not valuable just because they look rare. They are valuable when they support the role your build is trying to play. A Mercenary wants different affix value from a Blackarrow, and a Seer support build wants different value from a Shadowstrix PvP build. The first question is always: what problem does this affix solve?"
      },
      {
        heading: "Class-Based Affix Logic",
        body:
          "Mercenary and Withered Knight usually care about surviving commitment and resetting after trades. Blackarrow cares about ranged consistency, movement, and safe disengage. Sorcerer cares about spacing, uptime, and not being punished after pressure windows. Seer cares about support uptime and survival. Shadowstrix cares about burst windows and escape after commitment."
      },
      {
        heading: "Spending and Risk",
        body:
          "Do not spend rare resources on affixes for a route you have not learned. If a gear piece makes you afraid to take normal fights, it is too expensive for that stage of progression. Upgrade the kit that helps you extract more consistently before optimizing a theoretical best-in-slot setup."
      },
      {
        heading: "Patch Sensitivity",
        body:
          "Affix values are patch-sensitive by nature. Exact rolls, ranges, and best-in-slot lists should be updated after stable launch data. Until then, this page should teach decision rules and link players to builds where affix priorities can be refined."
      },
      {
        heading: "Recommended Next Steps",
        body:
          "Start from the build page before judging an affix. If the build says survival is the priority, do not chase a damage roll first. If the build is for scouting, value movement and reset safety. If the build is for team support, value uptime and positioning. Affixes should make a route more reliable, not simply make a stat sheet look stronger."
      }
    ],
    commonMistakes: [
      "Keeping affixes because they look rare instead of because they solve a build problem.",
      "Spending resources on gear for a class you are not actively playing.",
      "Chasing damage before survivability and extraction consistency.",
      "Treating pre-launch affix assumptions as final values."
    ],
    sourceNote:
      "This affix guide uses official gear-system context and build-planning search intent. Exact affix rolls and best-in-slot values require launch-version verification.",
    faqs: [
      {
        question: "What affixes are best in Mistfall Hunter?",
        answer:
          "The best affixes depend on class, build, route, and patch balance. Start with affixes that solve survival, uptime, movement, or role consistency."
      },
      {
        question: "Should I save rare affixes?",
        answer:
          "Save rare affix investment until you know which class and route you will play often. Avoid spending on untested builds."
      }
    ]
  }
};

export const entityPages: EntityPage[] = baseEntityPages.map((page) => ({
  ...page,
  ...entityEnhancements[page.slug]
}));
