import type {HubPage} from "@/lib/types";
import {siteFaqs} from "@/content/faq";
import {mediaRecords} from "@/content/media";

export const categoryHubs: Record<string, HubPage> = {
  classes: {
    slug: "classes",
    locale: "en",
    title: "Mistfall Hunter Classes",
    intro:
      "Compare every tracked Mistfall Hunter class by role, difficulty, recommended weapons, strengths, weaknesses, and build direction.",
    editorial: {
      quickAnswer:
        "Pick Mercenary if you want the safest beginner role, Blackarrow if you play solo and value scouting, Seer if your team needs support, Sorcerer if you prefer ranged magic pressure, and Shadowstrix if you want high-risk PvP burst.",
      wordTarget: "1000-1400 words",
      updatedAt: "2026-06-23",
      editorialOwner: "Mistfall Hunter Wiki",
      sourceNote:
        "Class pages use official class names and public game information. Exact skill values and matchup rankings should be revised after launch-version data is stable.",
      intentLinks: [
        {
          intent: "fast answer",
          label: "Best beginner class",
          href: "/classes/tier-list#which-class-should-you-pick",
          description: "Use the tier-list decision table if you only need a safe first pick."
        },
        {
          intent: "solo",
          label: "Best solo class",
          href: "/classes/blackarrow",
          description: "Start with Blackarrow if you value scouting, range, and safer disengage."
        },
        {
          intent: "team",
          label: "Best team support",
          href: "/classes/seer",
          description: "Start with Seer if your group needs sustain and recovery windows."
        },
        {
          intent: "PvP",
          label: "Best PvP pressure",
          href: "/classes/shadowstrix",
          description: "Check Shadowstrix if you want high-risk burst and isolated-target pressure."
        },
        {
          intent: "loadout",
          label: "I picked a class. Show builds",
          href: "/builds",
          description: "Move to build planning when your class role is clear."
        },
        {
          intent: "new class",
          label: "Where does Withered Knight fit?",
          href: "/classes/withered-knight",
          description: "Use this page for Withered Knight solo, affix, talent, and combo planning without assuming final launch numbers."
        }
      ],
      tables: [
        {
          title: "All Classes Comparison",
          description:
            "Use this table to choose a class by role and run type before reading an individual class guide.",
          columns: ["Class", "Role", "Difficulty", "Solo Value", "Team Value", "Recommended Weapon", "Best Next Page"],
          rows: [
            ["Mercenary", "Frontline fighter", "Beginner-friendly", "High", "High", "Sword and Shield / War Hammer", "Mercenary Guide"],
            ["Sorcerer", "Ranged spellcaster", "Intermediate", "Medium", "High", "Elemental Staff / Stardust Focus", "Sorcerer Guide"],
            ["Blackarrow", "Ranged scout", "Intermediate", "Very high", "Medium", "Longbow", "Blackarrow Guide"],
            ["Shadowstrix", "Mobile assassin", "Advanced", "Medium", "Medium", "Dual Blades / Dagger", "Shadowstrix Guide"],
            ["Seer", "Support caster", "Intermediate", "Medium", "Very high", "Stardust Focus / Elemental Staff", "Seer Guide"],
            ["Withered Knight", "Heavy defensive fighter", "Intermediate", "High", "Medium", "Launch data needed", "Withered Knight Guide"]
          ]
        },
        {
          title: "Best Class By Player Goal",
          columns: ["Goal", "Best Starting Class", "Why"],
          rows: [
            ["Learn the game", "Mercenary", "Defensive melee habits transfer well into boss prep and extraction fights."],
            ["Play solo", "Blackarrow", "Range and scouting help you choose fights before danger collapses."],
            ["Support a trio", "Seer", "Sustain and utility are more valuable when teammates can convert them."],
            ["Control fights at range", "Sorcerer", "Ranged pressure rewards players who manage spacing."],
            ["Force PvP picks", "Shadowstrix", "Burst and mobility threaten isolated targets."],
            ["Test the new heavy fighter", "Withered Knight", "Use it as a heavy-fighter planning page until exact skill and affix values have stable launch data."]
          ]
        }
      ],
      checklists: [
        {
          title: "Before Choosing a Class",
          items: [
            "Decide whether most runs will be solo or team-based.",
            "Choose a role you can play safely before choosing the highest ceiling.",
            "Check the weapon page that matches the class.",
            "Read at least one build page before risking upgraded gear."
          ]
        }
      ],
      commonMistakes: [
        "Choosing a class only because it ranks high for PvP.",
        "Ignoring whether the class has a clear escape or recovery plan.",
        "Playing a support class solo and judging it only by damage.",
        "Reading a build page before understanding the class role."
      ],
      imageSlots: [
        {
          title: "Class Artwork Overview",
          description:
            "Official character artwork gives the class hub a visual roster while individual class pages explain exact role, risk, and build direction.",
          image: mediaRecords.mercenaryArt
        },
        {
          title: "Ranged and Support Class Context",
          description:
            "Blackarrow and Seer imagery support the hub's split between solo scouting and team support decisions.",
          image: mediaRecords.blackarrowArt
        }
      ]
    },
    sections: [
      {
        heading: "How To Choose a Class",
        body:
          "The right class is the one that supports the type of run you actually take. A solo scout needs different tools from a team support player, and a beginner needs more forgiveness than a PvP specialist."
      },
      {
        heading: "Best Beginner Class",
        body:
          "Mercenary is the safest beginner recommendation because its frontline identity teaches core combat habits without requiring perfect spacing, stealth timing, or team coordination."
      },
      {
        heading: "Best Solo Class",
        body:
          "Blackarrow is the best solo candidate on paper because range and scouting reduce the number of forced engagements. A solo player should value information and exits more than raw damage."
      },
      {
        heading: "When To Switch Classes",
        body:
          "Switch classes when your current role no longer matches your route problem. If your issue is greed, route timing, or poor extraction decisions, a class swap will not solve it."
      }
    ],
    featuredLinks: [
      {label: "Mercenary", href: "/classes/mercenary", description: "Frontline fighter with defensive and heavy weapon options.", image: mediaRecords.mercenaryArt},
      {label: "Sorcerer", href: "/classes/sorcerer", description: "Ranged spellcaster built around magic pressure and spacing.", image: mediaRecords.sorcererArt},
      {label: "Blackarrow", href: "/classes/blackarrow", description: "Bow-focused ranger for traps, range, and solo scouting.", image: mediaRecords.blackarrowArt},
      {label: "Shadowstrix", href: "/classes/shadowstrix", description: "Mobile assassin role for burst windows and PvP pressure.", image: mediaRecords.shadowstrixArt},
      {label: "Seer", href: "/classes/seer", description: "Support-oriented caster with team utility and sustain.", image: mediaRecords.seerArt},
      {label: "Withered Knight", href: "/classes/withered-knight", description: "New heavy defensive fighter entry with solo build and affix demand.", image: mediaRecords.witheredKnightTrailer},
      {label: "Tier List", href: "/classes/tier-list", description: "Versioned recommendations for beginner, solo, PvE, and PvP play.", image: mediaRecords.steamLibraryHero}
    ],
    groups: [
      {
        title: "Class Guides",
        description: "Each class guide links to recommended weapons, builds, and best scenarios.",
        links: [
          {label: "Mercenary Guide", href: "/classes/mercenary", image: mediaRecords.mercenaryArt},
          {label: "Sorcerer Guide", href: "/classes/sorcerer", image: mediaRecords.sorcererArt},
          {label: "Blackarrow Guide", href: "/classes/blackarrow", image: mediaRecords.blackarrowArt},
          {label: "Shadowstrix Guide", href: "/classes/shadowstrix", image: mediaRecords.shadowstrixArt},
          {label: "Seer Guide", href: "/classes/seer", image: mediaRecords.seerArt},
          {label: "Withered Knight Guide", href: "/classes/withered-knight", image: mediaRecords.witheredKnightTrailer}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter Classes — All 6 Classes Compared: Roles, Difficulty & Best Picks (2026)",
      description:
        "Complete class comparison: Mercenary (best beginner), Sorcerer (highest DPS), Blackarrow (best solo), Shadowstrix (best PvP), Seer (best support), Withered Knight (new). Role, difficulty, solo/team value, and recommended weapons for every class.",
      canonicalPath: "/classes",
      keywords: ["Mistfall Hunter classes", "Mistfall Hunter best class", "Mistfall Hunter class guide", "Mistfall Hunter all classes", "Mistfall Hunter class comparison"]
    },
    faqs: siteFaqs.slice(3, 11)
  },
  weapons: {
    slug: "weapons",
    locale: "en",
    title: "Mistfall Hunter Weapons",
    intro:
      "Choose a weapon around the fight you want to take. Defensive melee weapons help you survive bad trades, heavy weapons punish openings, and ranged weapons let you scout before committing.",
    editorial: {
      quickAnswer:
        "Choose Sword and Shield if you need safer frontline learning, Longbow if you want scouting and solo control, and War Hammer if your build can afford slower commitment windows. Do not choose a weapon only by damage; choose it by route, class, and escape plan.",
      wordTarget: "900-1300 words",
      updatedAt: "2026-06-23",
      editorialOwner: "Mistfall Hunter Wiki",
      sourceNote:
        "Weapon recommendations use current class-role information and source-tracked media. Exact damage values, stagger values, and weapon scaling should be added only after stable launch-version data exists.",
      intentLinks: [
        {
          intent: "beginner",
          label: "What weapon is safest first?",
          href: "/weapons/sword-and-shield",
          description: "Start with a defensive weapon path if you are still learning melee trades."
        },
        {
          intent: "solo",
          label: "What weapon helps solo routes?",
          href: "/weapons/longbow",
          description: "Use range when scouting, choosing fights, and leaving safely matter most."
        },
        {
          intent: "heavy",
          label: "When should I use War Hammer?",
          href: "/weapons/war-hammer",
          description: "Use heavier weapons when your build can survive commitment and punish openings."
        },
        {
          intent: "builds",
          label: "Match weapons to builds",
          href: "/builds",
          description: "Open build pages before spending resources on a weapon path."
        }
      ],
      tables: [
        {
          title: "Weapon Decision Table",
          description:
            "Use this table before following a build. A weapon is good only when it solves the fight your class is actually taking.",
          columns: ["Weapon", "Best Fit", "Use It When", "Avoid When", "Related Class"],
          rows: [
            ["Sword and Shield", "Defensive frontline", "You need safer trades, boss timing practice, and beginner stability.", "You are trying to chase ranged targets without route control.", "Mercenary"],
            ["War Hammer", "Heavy punish windows", "You can read openings and accept slower commitment.", "You are still learning exits or fighting in cramped third-party routes.", "Mercenary / Withered Knight"],
            ["Longbow", "Solo scouting and ranged pressure", "You want to choose fights before danger reaches you.", "The route forces tight corners or repeated close-range collapse.", "Blackarrow"]
          ]
        }
      ],
      checklists: [
        {
          title: "Before Upgrading a Weapon",
          items: [
            "Confirm the weapon fits your class role.",
            "Check whether the build needs range, defense, or burst commitment.",
            "Test a cheaper version before risking upgraded gear.",
            "Avoid upgrading around unverified damage numbers."
          ]
        }
      ],
      commonMistakes: [
        "Choosing the weapon with the most exciting fantasy instead of the weapon that fits the route.",
        "Using a heavy weapon before learning when to stop committing.",
        "Taking a ranged weapon into routes where every fight starts close.",
        "Upgrading gear before checking affix and build priorities."
      ],
      imageSlots: [
        {
          title: "Frontline Weapon Context",
          description:
            "Official Mercenary artwork supports defensive melee planning for Sword and Shield and heavy weapon paths.",
          image: mediaRecords.mercenaryArt
        },
        {
          title: "Ranged Weapon Context",
          description:
            "Blackarrow artwork anchors ranged scouting and solo weapon decisions.",
          image: mediaRecords.blackarrowArt
        }
      ]
    },
    sections: [
      {
        heading: "How To Choose a Weapon",
        body:
          "Start with the fight shape. If the route creates close trades, defensive tools matter. If the route lets you scout and control distance, ranged pressure matters. If the build is built around punishing clear openings, a heavier weapon can make sense."
      },
      {
        heading: "Weapon Risk",
        body:
          "The risk of a weapon is not only its animation speed or damage. Risk also comes from the map, class, gear cost, and whether you have a way to leave after the first trade goes wrong."
      }
    ],
    featuredLinks: [
      {label: "Sword and Shield", href: "/weapons/sword-and-shield", description: "Defensive melee option for controlled frontline play.", image: mediaRecords.mercenaryArt},
      {label: "War Hammer", href: "/weapons/war-hammer", description: "Heavy pressure weapon for stagger and punishing openings.", image: mediaRecords.gameplayTrailerFrame},
      {label: "Longbow", href: "/weapons/longbow", description: "Ranged weapon path for Blackarrow and distance control.", image: mediaRecords.blackarrowArt}
    ],
    groups: [
      {
        title: "Weapon Planning",
        description: "Connect weapons to classes, builds, affixes, and farming goals.",
        links: [
          {label: "Best Builds", href: "/builds", image: mediaRecords.gameplayTrailerFrame},
          {label: "Classes", href: "/classes", image: mediaRecords.mercenaryArt},
          {label: "Affixes", href: "/resources/affixes", image: mediaRecords.steamLibraryHero}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter Weapons — All Weapons Compared: Sword & Shield, War Hammer, Longbow (2026)",
      description:
        "Complete weapon comparison: Sword and Shield (best defensive, beginner-friendly), War Hammer (heavy punish), Longbow (best solo scouting). Class compatibility, combat roles, use cases, and build links for every weapon.",
      canonicalPath: "/weapons",
      keywords: ["Mistfall Hunter weapons", "Mistfall Hunter best weapons", "Mistfall Hunter weapon guide", "Mistfall Hunter Sword and Shield", "Mistfall Hunter Longbow"]
    },
    faqs: siteFaqs.slice(7, 13)
  },
  builds: {
    slug: "builds",
    locale: "en",
    title: "Mistfall Hunter Builds",
    intro:
      "Pick a build by risk level first. Beginner builds help you survive extraction, solo builds value scouting and disengage tools, and team builds focus on coordinated fights.",
    editorial: {
      quickAnswer:
        "Use a beginner build if you are still learning extraction, a solo build if you need safer scouting and disengage tools, and a team build if your group can coordinate pressure, sustain, and boss prep.",
      wordTarget: "1200-1600 words",
      updatedAt: "2026-06-23",
      editorialOwner: "Mistfall Hunter Wiki",
      sourceNote:
        "Build pages use current class roles, official game information, and source-tracked guide structure. Exact skill values, affix rolls, and damage numbers should be added only after stable gameplay data exists.",
      intentLinks: [
        {
          intent: "beginner",
          label: "Safest first build",
          href: "/builds/mercenary-beginner-build",
          description: "Use this if you are still learning route safety, melee timing, and extraction."
        },
        {
          intent: "solo",
          label: "Best solo route build",
          href: "/builds/blackarrow-solo-build",
          description: "Use this if you play alone and need scouting, range, and disengage rules."
        },
        {
          intent: "team",
          label: "Team support build",
          href: "/builds/seer-trio-support-build",
          description: "Use this if your trio needs sustain, grouping, and boss-prep stability."
        },
        {
          intent: "risk",
          label: "Compare build risk",
          href: "#what-makes-a-build-risky",
          description: "Jump to risk factors before copying a PvP or high-cost loadout."
        },
        {
          intent: "affixes",
          label: "What affixes should I care about?",
          href: "/resources/affixes",
          description: "Use the affix page before spending resources on gear that may not fit."
        }
      ],
      tables: [
        {
          title: "Build Selector Matrix",
          description:
            "Choose the build that matches your run type. The safest build is usually the one that solves your current mistake, not the one with the highest damage ceiling.",
          columns: ["Build", "Class", "Role", "Difficulty", "Recommended For", "Risk Level"],
          rows: [
            ["Mercenary Beginner Build", "Mercenary", "Beginner / frontline", "Beginner-friendly", "Learning extraction, boss timing, safer melee trades", "Low"],
            ["Blackarrow Solo Build", "Blackarrow", "Solo scout", "Intermediate", "Solo route planning, safer openings, disengage play", "Medium"],
            ["Seer Trio Support Build", "Seer", "Team support", "Intermediate", "Trio sustain, boss prep, coordinated fights", "Medium"],
            ["Sorcerer Control Build", "Sorcerer", "Ranged pressure", "Intermediate", "Players comfortable with spacing and ability timing", "Medium-high"],
            ["Shadowstrix PvP Build", "Shadowstrix", "Burst pick", "Advanced", "PvP players who can isolate targets and escape", "High"],
            ["Withered Knight Solo Build", "Withered Knight", "Heavy solo pressure", "Intermediate", "Players testing heavy defensive solo routes and affix planning", "Medium-high"]
          ]
        },
        {
          title: "What Makes a Build Risky?",
          columns: ["Risk Factor", "Why It Matters", "How To Reduce It"],
          rows: [
            ["Expensive gear", "You may play scared or chase bad fights to protect the loadout.", "Use cheaper versions while learning the route."],
            ["No disengage plan", "A good opening does not matter if you cannot leave.", "Pick skills, weapons, or routes that preserve exits."],
            ["Late power spike", "Some builds need gear before they feel stable.", "Use a beginner route until the build has its core pieces."],
            ["PvP dependency", "A build that needs player kills can fail when the map gives bad matchups.", "Keep a farming or extraction fallback plan."]
          ]
        }
      ],
      checklists: [
        {
          title: "Build Planning Checklist",
          items: [
            "Choose the route first, then choose the build.",
            "Know the weapon priority before upgrading gear.",
            "Bring only the version of the build you can afford to lose.",
            "Check the class guide before judging the build.",
            "Update the build after patches that affect weapons, skills, or affixes."
          ]
        }
      ],
      commonMistakes: [
        "Copying a PvP build for early farming routes.",
        "Ignoring resource cost when choosing gear upgrades.",
        "Treating damage as the only build value.",
        "Changing every gear slot after one failed run instead of identifying the failed decision."
      ],
      imageSlots: [
        {
          title: "Build Planning Visual",
          description:
            "Steam gameplay imagery gives build pages combat context while detailed loadout screenshots can be added after stable launch data exists.",
          image: mediaRecords.gameplayTrailerFrame
        },
        {
          title: "Team and Route Context",
          description:
            "Dungeon route imagery reinforces that builds should be chosen for a route, not only for damage.",
          image: mediaRecords.undergroundRoute
        }
      ]
    },
    sections: [
      {
        heading: "How To Pick a Build",
        body:
          "Start with the question the build needs to answer. If you need to survive early runs, choose a beginner build. If you need to move through maps alone, choose a solo scouting build. If you are preparing for bosses or team fights, choose a build that supports coordination instead of only personal damage."
      },
      {
        heading: "Beginner Builds",
        body:
          "Beginner builds should reduce decision pressure. They value survivability, simple weapon priorities, and clear extraction habits over perfect late-game optimization."
      },
      {
        heading: "Solo Builds",
        body:
          "Solo builds should protect information and exits. A solo player needs to choose when a fight starts and when it ends, because there is no teammate to recover a bad collapse."
      },
      {
        heading: "Team Builds",
        body:
          "Team builds are strongest when each player understands their role. A support build, frontline build, and ranged pressure build can all be useful if the group coordinates timing."
      }
    ],
    featuredLinks: [
      {label: "Mercenary Beginner Build", href: "/builds/mercenary-beginner-build", description: "Stable defensive build path for early extraction runs.", image: mediaRecords.mercenaryArt},
      {label: "Blackarrow Solo Build", href: "/builds/blackarrow-solo-build", description: "Range-first solo route for scouting and safer exits.", image: mediaRecords.blackarrowArt},
      {label: "Seer Trio Support Build", href: "/builds/seer-trio-support-build", description: "Team utility build for sustain and coordinated fights.", image: mediaRecords.seerArt},
      {label: "Withered Knight Solo Build", href: "/builds/withered-knight-solo-build", description: "Heavy defensive solo route direction with affix planning.", image: mediaRecords.witheredKnightTrailer}
    ],
    groups: [
      {
        title: "Choose Your Build",
        description: "Start with the situation you are preparing for, then choose the class and weapon path that supports it.",
        links: [
          {label: "Class Tier List", href: "/classes/tier-list", image: mediaRecords.steamLibraryHero},
          {label: "Weapons", href: "/weapons", image: mediaRecords.gameplayTrailerFrame},
          {label: "Resources", href: "/resources", image: mediaRecords.corruptedCavern}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter Builds — Best Solo, PvP, Beginner & Team Builds with Specific Affixes (2026)",
      description:
        "Complete build collection: Mercenary 100% Block (Bulwark), Blackarrow Solo (Ranged + Seeker), Seer Trio Support (Eloquence + Valor), Withered Knight Sigil (Tenacious + Fervid). Each build includes specific affix names, talent trees, combat rotations, and gear thresholds.",
      canonicalPath: "/builds",
      keywords: ["Mistfall Hunter builds", "Mistfall Hunter best build", "Mistfall Hunter solo build", "Mistfall Hunter affix build", "Mistfall Hunter beginner build"]
    },
    faqs: siteFaqs.slice(4, 12)
  },
  maps: {
    slug: "maps",
    locale: "en",
    title: "Mistfall Hunter Maps",
    intro:
      "Use map guides to plan where you enter, what you are trying to collect, which fights are worth taking, and when to leave before another team collapses on your route.",
    editorial: {
      quickAnswer:
        "Enter each map with one route goal: learn exits, farm a resource, scout a boss path, or test a build. The best route is not the longest route; it is the route you can finish and extract from.",
      wordTarget: "900-1300 words",
      updatedAt: "2026-06-23",
      editorialOwner: "Mistfall Hunter Wiki",
      sourceNote:
        "Map pages use official environment artwork and public map names where available. Exact extraction points, spawn routes, resource nodes, and boss paths should be added only after stable in-game evidence exists.",
      intentLinks: [
        {
          intent: "start",
          label: "Which map should beginners learn?",
          href: "/maps/hallowgrove",
          description: "Use Hallowgrove as the safer route-learning entry when starting out."
        },
        {
          intent: "risk",
          label: "Which route is higher risk?",
          href: "/maps/brandrgarde",
          description: "Use fortress-style routes when you are ready for more contested objectives."
        },
        {
          intent: "resources",
          label: "Where do resources fit?",
          href: "/resources",
          description: "Plan farming around extraction, not full-map clearing."
        },
        {
          intent: "bosses",
          label: "How do bosses connect to maps?",
          href: "/bosses",
          description: "Open boss prep before committing a route to a fight."
        }
      ],
      tables: [
        {
          title: "Map Planning Table",
          description:
            "Use this as a route-planning layer until exact spawn and extraction data can be verified in-game.",
          columns: ["Map", "Primary Use", "Risk Direction", "Bring", "Related Page"],
          rows: [
            ["Hallowgrove", "Learning routes and safer resource exits", "Lower relative risk", "Low-cost gear and a simple objective", "Hallowgrove Guide"],
            ["Brandrgarde", "Fortress routes, bosses, and contested objectives", "Higher relative risk", "A build with a clear fight and exit plan", "Brandrgarde Guide"],
            ["Solemn Needles", "Route reading and extraction planning", "Medium to high", "Scouting tools and conservative extraction timing", "Solemn Needles Guide"]
          ]
        }
      ],
      checklists: [
        {
          title: "Before Entering a Map",
          items: [
            "Choose one objective before entering.",
            "Know what makes the run profitable enough to leave.",
            "Avoid turning a scouting route into a boss route mid-run.",
            "Review the class or build page if the route keeps forcing bad fights."
          ]
        }
      ],
      commonMistakes: [
        "Trying to learn every route, boss, and resource on the same run.",
        "Staying after the map objective is already complete.",
        "Taking a PvP build into a route meant for safe farming.",
        "Following map advice that includes unverified coordinates or fake spawn claims."
      ],
      imageSlots: [
        {
          title: "Hallowgrove Route Context",
          description:
            "Official environment imagery anchors beginner route planning and safer extraction decisions.",
          image: mediaRecords.hallowgroveEnvironment
        },
        {
          title: "High-Risk Route Context",
          description:
            "Fortress and cavern imagery supports higher-risk route planning without inventing exact spawn locations.",
          image: mediaRecords.brandrgardeEnvironment
        }
      ]
    },
    sections: [
      {
        heading: "How To Read a Map Guide",
        body:
          "A good map guide should answer what the route is for, where risk increases, what build fits the path, and when to extract. Exact coordinates should wait for verified screenshots or stable gameplay data."
      },
      {
        heading: "Extraction First",
        body:
          "Map knowledge matters because it helps you leave. Once a route has value, the player problem changes from exploration to extraction."
      }
    ],
    featuredLinks: [
      {label: "Hallowgrove", href: "/maps/hallowgrove", description: "Forest route guide for safer scouting, resources, and extraction planning.", image: mediaRecords.hallowgroveEnvironment},
      {label: "Brandrgarde", href: "/maps/brandrgarde", description: "Castle-region hub for bosses, routes, and loot planning.", image: mediaRecords.brandrgardeEnvironment},
      {label: "Solemn Needles", href: "/maps/solemn-needles", description: "Route notes for reading risk, planning exits, and avoiding bad rotations.", image: mediaRecords.solemnNeedlesEnvironment}
    ],
    groups: [
      {
        title: "Route Planning",
        description: "Map pages connect resources, bosses, extraction, and solo routes.",
        links: [
          {label: "Bosses", href: "/bosses", image: mediaRecords.corruptedCavern},
          {label: "Resources", href: "/resources", image: mediaRecords.undergroundRoute},
          {label: "Beginner Guide", href: "/beginner-guide", image: mediaRecords.hallowgroveEnvironment}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter Maps — Hallowgrove, Brandrgarde & Solemn Needles: Routes, Exits & Bosses (2026)",
      description:
        "Complete map guides: Hallowgrove (best beginner map, safe routes), Brandrgarde (high-risk fortress, boss routes), Solemn Needles (route reading, extraction planning). Route tables, risk levels, recommended classes, and exit strategies.",
      canonicalPath: "/maps",
      keywords: ["Mistfall Hunter maps", "Mistfall Hunter map guide", "Mistfall Hunter extraction points", "Mistfall Hunter Hallowgrove", "Mistfall Hunter Brandrgarde"]
    },
    faqs: siteFaqs.slice(9, 14)
  },
  bosses: {
    slug: "bosses",
    locale: "en",
    title: "Mistfall Hunter Bosses",
    intro:
      "Track Mistfall Hunter bosses, locations, rewards, fight preparation, and build recommendations with version-aware notes.",
    editorial: {
      quickAnswer:
        "Do not fight a boss just because you found it. Bring a build with a clear role, decide whether the run is for learning or rewards, and extract after the objective instead of forcing a second high-risk fight.",
      wordTarget: "900-1300 words",
      updatedAt: "2026-06-23",
      editorialOwner: "Mistfall Hunter Wiki",
      sourceNote:
        "Boss pages use tracked guide structure and public boss names where available. Exact phase names, attack timings, damage values, and drop rates should be added only after stable in-game evidence exists.",
      intentLinks: [
        {
          intent: "first boss",
          label: "What should I prepare first?",
          href: "/beginner-guide",
          description: "Learn extraction discipline before risking upgraded gear on bosses."
        },
        {
          intent: "build",
          label: "Which build should I bring?",
          href: "/builds",
          description: "Match the boss attempt to a frontline, ranged, solo, or support build."
        },
        {
          intent: "map",
          label: "Where does the boss route start?",
          href: "/maps",
          description: "Use map pages to plan the approach and exit before the fight."
        },
        {
          intent: "resources",
          label: "Are rewards worth the risk?",
          href: "/resources",
          description: "Connect boss rewards to build and resource priorities."
        }
      ],
      tables: [
        {
          title: "Boss Prep Table",
          description:
            "Use this table before turning a route into a boss attempt. Exact mechanics should be filled only when verified.",
          columns: ["Boss", "Prep Focus", "Recommended Role", "Risk", "Related Page"],
          rows: [
            ["General Harald", "Frontline timing and safe recovery", "Mercenary or team frontline", "Medium", "General Harald Guide"],
            ["Otto the Flesheater", "Positioning, recovery, and group discipline", "Coordinated team or cautious solo", "High", "Otto Guide"],
            ["Returner Woodling", "Extraction-related objective planning", "Beginner-safe route planning", "Medium", "Returner Woodling Guide"]
          ]
        }
      ],
      checklists: [
        {
          title: "Before Starting a Boss Fight",
          items: [
            "Decide whether this is a learning attempt or reward attempt.",
            "Bring gear you can afford to lose on the route.",
            "Know the extraction plan before the fight starts.",
            "Stop the run after the boss objective if the inventory is already valuable."
          ]
        }
      ],
      commonMistakes: [
        "Starting a boss fight without knowing how to leave afterward.",
        "Using a solo build that has no recovery plan.",
        "Treating unverified attack names or phase timings as stable facts.",
        "Staying for extra loot after a successful boss objective."
      ],
      imageSlots: [
        {
          title: "Dungeon Fight Context",
          description:
            "Official dungeon imagery supports boss prep pages while exact fight screenshots should be added after launch verification.",
          image: mediaRecords.undergroundRoute
        },
        {
          title: "High-Risk Encounter Context",
          description:
            "Corrupted cavern imagery anchors higher-risk boss route planning without claiming unverified mechanics.",
          image: mediaRecords.corruptedCavern
        }
      ]
    },
    sections: [
      {
        heading: "How To Use Boss Guides",
        body:
          "Start with preparation, not mechanics. A useful boss page should tell you what role to bring, how to recover if the fight goes wrong, what rewards matter, and which map or build page to read next."
      },
      {
        heading: "Boss Risk and Extraction",
        body:
          "Boss rewards only matter if you leave with them. After a successful fight, reassess the run as an extraction problem rather than continuing as if the map is reset."
      }
    ],
    featuredLinks: [
      {label: "General Harald", href: "/bosses/general-harald", description: "Boss guide entry for mechanics, rewards, and recommended builds.", image: mediaRecords.undergroundRoute},
      {label: "Otto the Flesheater", href: "/bosses/otto-the-flesheater", description: "Fight prep for positioning, damage windows, rewards, and safer group attempts.", image: mediaRecords.corruptedCavern},
      {label: "Returner Woodling", href: "/bosses/returner-woodling", description: "Key extraction-related encounter tied to Soul of Return.", image: mediaRecords.hallowgroveEnvironment}
    ],
    groups: [
      {
        title: "Fight Prep",
        description: "Boss pages should link to maps, builds, weapons, and resource rewards.",
        links: [
          {label: "Builds", href: "/builds", image: mediaRecords.gameplayTrailerFrame},
          {label: "Maps", href: "/maps", image: mediaRecords.solemnNeedlesEnvironment},
          {label: "Weapons", href: "/weapons", image: mediaRecords.blackarrowArt}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter Bosses — General Harald, Otto & Returner Woodling: Mechanics & Rewards (2026)",
      description:
        "Complete boss guides: General Harald (frontline timing, safe recovery), Otto the Flesheater (positioning, team discipline), Returner Woodling (extraction-linked, Soul of Return). Prep tables, recommended builds, and recovery strategies.",
      canonicalPath: "/bosses",
      keywords: ["Mistfall Hunter bosses", "Mistfall Hunter boss guide", "Mistfall Hunter boss rewards", "Mistfall Hunter General Harald", "Mistfall Hunter Returner Woodling"]
    },
    faqs: siteFaqs.slice(12, 16)
  },
  resources: {
    slug: "resources",
    locale: "en",
    title: "Mistfall Hunter Resources",
    intro:
      "Track Mistfall Hunter resources, materials, Gyldenblod, affixes, gear rarity, crafting, and farming routes.",
    editorial: {
      quickAnswer:
        "Treat resources as extraction decisions, not inventory clutter. Pick up what supports your build, leave when the run has value, and avoid turning a successful farming route into a lost kit.",
      wordTarget: "900-1300 words",
      updatedAt: "2026-06-23",
      editorialOwner: "Mistfall Hunter Wiki",
      sourceNote:
        "Resource pages use official game information and guide-intent research. Exact resource quantities, drop rates, and spawn locations should be added only after stable route data exists.",
      tables: [
        {
          title: "Resource Decision Table",
          columns: ["Resource Type", "Use", "When To Prioritize", "Related Page"],
          rows: [
            ["Gyldenblod", "Progression and farming value", "When the run objective is resource growth", "Gyldenblod Guide"],
            ["Materials", "Crafting and upgrades", "When your build needs gear progression", "Materials Guide"],
            ["Affixes", "Gear evaluation", "When deciding what gear is worth risking", "Affixes Guide"],
            ["Gear rarity", "Power and risk control", "When choosing what to bring or extract with", "Builds"],
            ["Boss rewards", "High-value progression", "When the group is prepared for fight risk", "Bosses"]
          ]
        }
      ],
      checklists: [
        {
          title: "When To Extract With Resources",
          items: [
            "Extract once the resource objective is complete.",
            "Leave earlier if your build cannot survive another forced fight.",
            "Do not chase one more pickup after collecting upgrade-critical materials.",
            "Use map pages to plan the exit before your inventory is valuable."
          ]
        }
      ],
      commonMistakes: [
        "Farming without knowing which build needs the resource.",
        "Staying after collecting the item that justified the run.",
        "Risking upgraded gear on an unplanned farming route.",
        "Treating every resource as equally important."
      ]
    },
    sections: [
      {
        heading: "Resources Are Route Decisions",
        body:
          "A resource has value only if you extract with it and use it toward a build or upgrade. New players should decide what they are farming before entering the map, then leave when that objective is complete."
      },
      {
        heading: "Gyldenblod, Materials, and Affixes",
        body:
          "Gyldenblod is the clearest farming target for many players. Materials support crafting and upgrades. Affixes help you decide whether a gear piece actually fits a build or only looks valuable."
      },
      {
        heading: "Resource Risk",
        body:
          "The more your inventory matters, the less every extra fight is worth. When your route becomes profitable, your job changes from farming to extraction."
      }
    ],
    featuredLinks: [
      {label: "Gyldenblod", href: "/resources/gyldenblod", description: "Main resource guide for use cases and farming routes.", image: mediaRecords.corruptedCavern},
      {label: "Materials", href: "/resources/materials", description: "Material database entry for crafting and upgrades.", image: mediaRecords.hallowgroveEnvironment},
      {label: "Affixes", href: "/resources/affixes", description: "Affix database entry for build planning and gear evaluation.", image: mediaRecords.gameplayTrailerFrame}
    ],
    groups: [
      {
        title: "Farming Links",
        description: "Resource pages connect maps, bosses, builds, and crafting choices.",
        links: [
          {label: "Maps", href: "/maps", image: mediaRecords.solemnNeedlesEnvironment},
          {label: "Bosses", href: "/bosses", image: mediaRecords.corruptedCavern},
          {label: "Builds", href: "/builds", image: mediaRecords.gameplayTrailerFrame}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter Resources — Gyldenblod Farming, Materials, Affix Guide & Gear System (2026)",
      description:
        "Complete resource guides: Gyldenblod farming routes and spending priority, Materials for crafting/upgrades, Affix system explained (Bulwark, Valor, Stoic, etc.), gear rarity tier list, and extraction-first farming strategy.",
      canonicalPath: "/resources",
      keywords: ["Mistfall Hunter resources", "Mistfall Hunter Gyldenblod", "Mistfall Hunter materials", "Mistfall Hunter affix guide", "Mistfall Hunter farming"]
    },
    faqs: siteFaqs.slice(9, 15)
  },
  news: {
    slug: "news",
    locale: "en",
    title: "Mistfall Hunter News, Updates & Quest Guides",
    intro:
      "Follow Mistfall Hunter patch notes, beta updates, release information, guide-impacting balance changes, and step-by-step quest walkthroughs.",
    featuredLinks: [
      {label: "Tracing the Trail Quest", href: "/news/tracing-the-trail", description: "Step-by-step walkthrough: find Pip, investigate the Hallowgrove designated location, and complete the quest.", image: mediaRecords.hallowgroveEnvironment},
      {label: "The Way Out Quest", href: "/news/the-way-out", description: "Complete extraction quest guide: find Return Chime, defeat Returner Woodling, and extract safely.", image: mediaRecords.hallowgroveEnvironment},
      {label: "Digging Deeper Quest", href: "/news/digging-deeper", description: "Follow-up investigation quest with stronger enemies and dig mechanics.", image: mediaRecords.hallowgroveEnvironment},
      {label: "Launch Tracking", href: "/news/launch-tracking", description: "Release and launch-window notes collected in one update page.", image: mediaRecords.steamLibraryHero},
      {label: "Patch Notes", href: "/news/patch-notes", description: "Balance changes that affect classes, builds, weapons, routes, and resource farming.", image: mediaRecords.gameplayTrailerFrame}
    ],
    groups: [
      {
        title: "Update Impact",
        description: "News pages link back to affected class, build, weapon, and resource pages.",
        links: [
          {label: "Class Tier List", href: "/classes/tier-list", image: mediaRecords.mercenaryArt},
          {label: "Builds", href: "/builds", image: mediaRecords.gameplayTrailerFrame},
          {label: "FAQ", href: "/faq", image: mediaRecords.steamHero}
        ]
      }
    ],
    seo: {
      title: "Mistfall Hunter News — Quest Guides, Patch Notes & Updates (2026)",
      description:
        "Mistfall Hunter news hub: step-by-step quest walkthroughs (Tracing the Trail, The Way Out, Digging Deeper), patch notes, launch tracking, and balance changes that affect class guides, builds, and farming routes.",
      canonicalPath: "/news",
      keywords: ["Mistfall Hunter news", "Mistfall Hunter quest guide", "Mistfall Hunter patch notes", "Mistfall Hunter updates", "Mistfall Hunter walkthrough"]
    },
    faqs: siteFaqs.slice(10, 16)
  }
};
