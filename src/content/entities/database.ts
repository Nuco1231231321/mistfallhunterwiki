import {mediaRecords} from "@/content/media";
import type {EntityPage} from "@/lib/types";

export const entityPages: EntityPage[] = [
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
      title: "Mistfall Hunter Sword and Shield Guide - Weapon Role and Builds",
      description:
        "Learn how Sword and Shield fits Mistfall Hunter builds, classes, defensive play, strengths, weaknesses, and related guides.",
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
      title: "Mistfall Hunter War Hammer Guide - Weapon Role and Builds",
      description:
        "Learn War Hammer roles, recommended classes, strengths, weaknesses, and build links for Mistfall Hunter.",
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
      title: "Mistfall Hunter Longbow Guide - Weapon Role and Builds",
      description:
        "Learn Longbow roles, Blackarrow synergy, solo route value, strengths, weaknesses, and related builds in Mistfall Hunter.",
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
      title: "Mistfall Hunter Hallowgrove Map - Routes, Resources and Extraction",
      description:
        "Plan Hallowgrove routes, resources, bosses, and extraction notes for Mistfall Hunter as verified map data becomes available.",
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
      title: "Mistfall Hunter Brandrgarde Map - Routes, Bosses and Resources",
      description:
        "Track Brandrgarde routes, bosses, resources, and extraction planning in Mistfall Hunter with source-aware updates.",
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
      title: "Mistfall Hunter Solemn Needles Map - Routes and Extraction Notes",
      description:
        "Explore Solemn Needles map notes, routes, resources, and extraction planning for Mistfall Hunter.",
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
      title: "Mistfall Hunter General Harald Guide - Boss Mechanics and Rewards",
      description:
        "Prepare for General Harald in Mistfall Hunter with boss notes, recommended builds, route links, rewards, and version-aware updates.",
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
      title: "Mistfall Hunter Otto the Flesheater Guide - Boss Mechanics and Rewards",
      description:
        "Track Otto the Flesheater boss mechanics, rewards, recommended builds, and route links for Mistfall Hunter.",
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
      title: "Mistfall Hunter Returner Woodling Guide - Soul of Return and Extraction",
      description:
        "Learn how Returner Woodling connects to Soul of Return and extraction planning in Mistfall Hunter, with verified route details added over time.",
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
      title: "Mistfall Hunter Gyldenblod Guide - Farming, Uses and Routes",
      description:
        "Track Gyldenblod farming, uses, spending choices, map routes, and resource planning in Mistfall Hunter.",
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
      title: "Mistfall Hunter Materials Guide - Farming and Crafting Resources",
      description:
        "Browse Mistfall Hunter materials, farming notes, crafting links, and upgrade planning.",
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
      title: "Mistfall Hunter Affixes Guide - Gear Stats and Build Priorities",
      description:
        "Track Mistfall Hunter affixes, gear stats, build priorities, and patch-sensitive notes for gear decisions.",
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
