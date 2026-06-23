import {mediaRecords} from "@/content/media";
import type {EntityPage} from "@/lib/types";

export const classPages: EntityPage[] = [
  {
    slug: "mercenary",
    locale: "en",
    type: "class",
    name: "Mercenary",
    role: "Frontline fighter",
    difficulty: "Beginner-friendly",
    summary:
      "Mercenary is positioned as the stable frontline class for players who want controlled melee pressure, defensive play, and straightforward extraction runs.",
    quickAnswer:
      "Pick Mercenary if you want the safest first class: it teaches melee spacing, defensive trades, and boss timing without asking you to master fragile burst or support positioning first.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This class guide uses official class information and source-tracked guide structure. Exact skill values should be added only when launch-version data is stable.",
    playstyle:
      "Mercenary plays like the class that turns chaos into readable fights. Your job is not to chase every target; it is to hold space, take short trades, survive the counterattack, and create enough safety for extraction or boss pressure.",
    soloValue:
      "Mercenary is strong for learning solo runs because mistakes are easier to understand. If you die, the cause is often route greed, bad timing, or overcommitting rather than a complex class mechanic.",
    teamValue:
      "In teams, Mercenary gives the group a frontline anchor. A Mercenary can hold attention, open safe melee pressure, and create space for ranged or support teammates.",
    tables: [
      {
        title: "Mercenary Weapon and Build Fit",
        columns: ["Option", "Use It For", "Risk", "Next Page"],
        rows: [
          ["Sword and Shield", "Learning defensive trades and safer boss timing", "Low", "Sword and Shield Guide"],
          ["War Hammer", "Punishing openings and committing to heavier melee pressure", "Medium", "War Hammer Guide"],
          ["Mercenary Beginner Build", "Early extraction and learning routes", "Low", "Mercenary Beginner Build"]
        ]
      }
    ],
    checklists: [
      {
        title: "Mercenary Run Checklist",
        items: [
          "Enter with one route objective.",
          "Use defensive tools before trading aggressively.",
          "Do not chase ranged targets without route control.",
          "Extract after the objective is complete instead of testing every fight."
        ]
      }
    ],
    commonMistakes: [
      "Playing frontline as if it means chasing every enemy.",
      "Taking heavy swings without knowing the escape route.",
      "Using defensive gear as permission to overstay.",
      "Ignoring ranged pressure until it has already forced a bad position."
    ],
    recommendedFor: ["Beginner players", "Solo learning runs", "Frontline team play"],
    strengths: ["Clear melee role", "Defensive weapon synergy", "Forgiving early decision-making"],
    weaknesses: ["Can be kited by ranged pressure", "Needs timing knowledge for aggressive fights", "May depend on gear quality in extended PvP"],
    recommendedWeapons: ["Sword and Shield", "War Hammer"],
    recommendedBuilds: ["Mercenary Beginner Build"],
    bestScenarios: ["First class choice", "Learning boss timings", "Holding space for a team"],
    seo: {
      title: "Mistfall Hunter Mercenary Guide - Skills, Weapons, Builds and Tips",
      description:
        "Learn how to play Mercenary in Mistfall Hunter with role notes, recommended weapons, beginner build links, strengths, weaknesses, and FAQ.",
      canonicalPath: "/classes/mercenary",
      keywords: ["Mistfall Hunter Mercenary", "Mistfall Hunter Mercenary guide", "Mercenary build"]
    },
    image: mediaRecords.mercenaryArt,
    imageSlots: [
      {
        title: "Mercenary Official Artwork",
        description:
          "Use this image as the visual anchor for frontline, defensive melee, and beginner build decisions.",
        image: mediaRecords.mercenaryArt
      },
      {
        title: "Frontline Route Context",
        description:
          "Route visuals help connect Mercenary recommendations to boss prep, extraction timing, and safe melee commitments.",
        image: mediaRecords.undergroundRoute
      }
    ],
    faqs: [
      {
        question: "Is Mercenary a good beginner class in Mistfall Hunter?",
        answer:
          "Mercenary is a reasonable beginner recommendation because the role is clear and defensive melee tools are easier to understand than more fragile playstyles."
      }
    ],
    relatedLinks: [
      {label: "Mercenary Beginner Build", href: "/builds/mercenary-beginner-build"},
      {label: "Weapons", href: "/weapons"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  },
  {
    slug: "sorcerer",
    locale: "en",
    type: "class",
    name: "Sorcerer",
    role: "Ranged spellcaster",
    difficulty: "Intermediate",
    summary:
      "Sorcerer is a ranged magic class for players who want spell pressure, spacing, and high-impact ability windows.",
    quickAnswer:
      "Pick Sorcerer if you already like ranged pressure and can manage spacing. It can punish enemies from safer positions, but it becomes risky when you let a fight collapse into close range.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This guide avoids unsupported damage numbers and focuses on role, positioning, and build decisions until launch-version skill data is stable.",
    playstyle:
      "Sorcerer should play around distance, timing, and line control. You want to start fights from a position where your spells matter before the enemy can force a close-range trade.",
    soloValue:
      "Sorcerer can work solo when the route gives enough space to scout and reset. It becomes harder when the map forces tight corners or repeated close-range pressure.",
    teamValue:
      "In teams, Sorcerer works best behind a frontline or alongside support. The class can add ranged pressure while another player controls space.",
    tables: [
      {
        title: "Sorcerer Weapon and Build Fit",
        columns: ["Option", "Use It For", "Risk", "Next Page"],
        rows: [
          ["Elemental Staff", "Ranged spell pressure and fight control", "Medium", "Weapons"],
          ["Stardust Focus", "Magic utility and team pressure", "Medium", "Weapons"],
          ["Sorcerer Control Build", "Spacing-focused PvE or team fights", "Medium-high", "Builds"]
        ]
      }
    ],
    commonMistakes: [
      "Holding ground after enemies close distance.",
      "Starting fights without a reset path.",
      "Judging Sorcerer only by damage before learning positioning.",
      "Using ranged pressure to overstay instead of extract."
    ],
    recommendedFor: ["Players comfortable with positioning", "Ranged damage roles", "Team damage support"],
    strengths: ["Strong ranged pressure", "Flexible magic identity", "Can punish grouped enemies"],
    weaknesses: ["Less forgiving when caught", "Requires spacing discipline", "Patch balance may strongly affect damage builds"],
    recommendedWeapons: ["Elemental Staff", "Stardust Focus"],
    recommendedBuilds: ["Sorcerer Control Build"],
    bestScenarios: ["Team fights", "Boss windows", "Mid-range control"],
    seo: {
      title: "Mistfall Hunter Sorcerer Guide - Skills, Weapons, Builds and Tips",
      description:
        "Learn Mistfall Hunter Sorcerer roles, recommended weapons, build direction, strengths, weaknesses, positioning tips, and FAQ.",
      canonicalPath: "/classes/sorcerer",
      keywords: ["Mistfall Hunter Sorcerer", "Mistfall Hunter Sorcerer guide", "Sorcerer build"]
    },
    image: mediaRecords.sorcererArt,
    imageSlots: [
      {
        title: "Sorcerer Official Artwork",
        description:
          "Use this image to anchor ranged magic, spacing, and spell-pressure recommendations.",
        image: mediaRecords.sorcererArt
      },
      {
        title: "Ranged Fight Space",
        description:
          "Environment visuals help explain why Sorcerer needs space, line control, and reset paths.",
        image: mediaRecords.solemnNeedlesEnvironment
      }
    ],
    faqs: [
      {
        question: "Is Sorcerer good for solo play?",
        answer:
          "Sorcerer may work solo for players who can maintain range, but exact solo strength should be treated as patch-sensitive until launch data is available."
      }
    ],
    relatedLinks: [
      {label: "Builds", href: "/builds"},
      {label: "Weapons", href: "/weapons"},
      {label: "Beginner Guide", href: "/beginner-guide"}
    ]
  },
  {
    slug: "blackarrow",
    locale: "en",
    type: "class",
    name: "Blackarrow",
    role: "Ranged scout",
    difficulty: "Intermediate",
    summary:
      "Blackarrow is a bow-focused class for players who value range, scouting, trap pressure, and safer solo routing.",
    quickAnswer:
      "Pick Blackarrow if you play solo and want to see danger before it reaches you. The class is strongest when you scout routes, open from range, and leave before a fight becomes forced.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This class guide uses current role information and avoids unsupported exact bow values until launch-version testing is available.",
    playstyle:
      "Blackarrow is about information. Range gives you time to decide whether a fight is worth taking. The best Blackarrow runs are not always the highest-damage runs; they are the ones where you choose the safest fight and the right extraction moment.",
    soloValue:
      "Blackarrow has the clearest solo identity because scouting and range reduce forced mistakes. A solo Blackarrow should treat map knowledge as part of the build.",
    teamValue:
      "In teams, Blackarrow can scout ahead, pressure from distance, and help the group avoid walking blind into a bad fight.",
    tables: [
      {
        title: "Blackarrow Weapon and Build Fit",
        columns: ["Option", "Use It For", "Risk", "Next Page"],
        rows: [
          ["Longbow", "Scouting, ranged pressure, safer openings", "Medium", "Longbow Guide"],
          ["Blackarrow Solo Build", "Solo route safety and disengage planning", "Medium", "Blackarrow Solo Build"],
          ["Map Guides", "Learning sightlines and exit routes", "Low", "Maps"]
        ]
      }
    ],
    commonMistakes: [
      "Fighting in tight spaces where range has no value.",
      "Opening a fight without checking the exit path.",
      "Staying after the route becomes profitable.",
      "Treating Blackarrow as a pure damage class instead of a route-control class."
    ],
    recommendedFor: ["Solo players", "Ranged players", "Scouts and route planners"],
    strengths: ["Range control", "Good scouting identity", "Potentially strong solo safety"],
    weaknesses: ["Punished by close-range pressure", "Needs route awareness", "May struggle if extraction fights become forced"],
    recommendedWeapons: ["Longbow"],
    recommendedBuilds: ["Blackarrow Solo Build"],
    bestScenarios: ["Solo extraction", "Map scouting", "Opening damage before melee commits"],
    seo: {
      title: "Mistfall Hunter Blackarrow Guide - Skills, Weapons, Builds and Solo Tips",
      description:
        "Learn Mistfall Hunter Blackarrow with ranged playstyle notes, solo build links, weapon recommendations, strengths, weaknesses, and FAQ.",
      canonicalPath: "/classes/blackarrow",
      keywords: ["Mistfall Hunter Blackarrow", "Mistfall Hunter Blackarrow guide", "Blackarrow solo build"]
    },
    image: mediaRecords.blackarrowArt,
    imageSlots: [
      {
        title: "Blackarrow Official Artwork",
        description:
          "Use this image as the visual anchor for scouting, longbow pressure, and solo route planning.",
        image: mediaRecords.blackarrowArt
      },
      {
        title: "Solo Route Context",
        description:
          "Open environment imagery supports the Blackarrow advice to scout, choose fights carefully, and leave before risk collapses.",
        image: mediaRecords.hallowgroveEnvironment
      }
    ],
    faqs: [
      {
        question: "Is Blackarrow the best solo class?",
        answer:
          "Blackarrow has a strong solo profile on paper because range helps scouting and disengaging. Final ranking depends on launch balance and map pressure."
      }
    ],
    relatedLinks: [
      {label: "Blackarrow Solo Build", href: "/builds/blackarrow-solo-build"},
      {label: "Maps", href: "/maps"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  },
  {
    slug: "shadowstrix",
    locale: "en",
    type: "class",
    name: "Shadowstrix",
    role: "Mobile assassin",
    difficulty: "Advanced",
    summary:
      "Shadowstrix is an assassin-style class for players who want mobility, burst windows, risky engagements, and PvP pressure.",
    quickAnswer:
      "Pick Shadowstrix if you want high-risk PvP pressure and can accept that bad timing will cost runs. It is not the safest beginner class; it rewards players who already understand routes and escape windows.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This guide focuses on public role information and decision-making. Exact burst values, combo timings, and skill numbers should be added only after launch-version data exists.",
    playstyle:
      "Shadowstrix should not play like a frontline. You want to identify isolated targets, commit during a real opening, and leave before the fight turns into an extended brawl.",
    soloValue:
      "Solo Shadowstrix can be powerful in the hands of a player who knows routes and avoids fair fights. It becomes risky if you use mobility to enter fights without a second plan.",
    teamValue:
      "In teams, Shadowstrix can threaten backline targets or punish enemies who split away from support. The team must understand when the assassin is creating pressure and when to disengage.",
    tables: [
      {
        title: "Shadowstrix Weapon and Build Fit",
        columns: ["Option", "Use It For", "Risk", "Next Page"],
        rows: [
          ["Dual Blades", "Fast pressure and committed burst windows", "High", "Weapons"],
          ["Dagger", "Pick-focused ambush play", "High", "Weapons"],
          ["Shadowstrix PvP Build", "Player pressure and isolated target punishes", "High", "Builds"]
        ]
      }
    ],
    commonMistakes: [
      "Starting a fight just because mobility is available.",
      "Trying to win long trades against frontline classes.",
      "Using burst before confirming the target cannot reset.",
      "Entering PvP routes with gear you cannot afford to lose."
    ],
    recommendedFor: ["PvP-focused players", "High mobility play", "Players comfortable with risk"],
    strengths: ["Burst pressure", "Mobility identity", "Threatens isolated targets"],
    weaknesses: ["Less forgiving for beginners", "Can fail hard if burst windows miss", "Needs strong matchup knowledge"],
    recommendedWeapons: ["Dual Blades", "Dagger"],
    recommendedBuilds: ["Shadowstrix PvP Build"],
    bestScenarios: ["PvP picks", "Ambush routes", "Punishing isolated enemies"],
    seo: {
      title: "Mistfall Hunter Shadowstrix Guide - Skills, Weapons, Builds and PvP Tips",
      description:
        "Learn Mistfall Hunter Shadowstrix with assassin playstyle notes, recommended weapons, build links, strengths, weaknesses, and FAQ.",
      canonicalPath: "/classes/shadowstrix",
      keywords: ["Mistfall Hunter Shadowstrix", "Mistfall Hunter Shadowstrix guide", "Shadowstrix build"]
    },
    image: mediaRecords.shadowstrixArt,
    imageSlots: [
      {
        title: "Shadowstrix Official Artwork",
        description:
          "Use this image as the visual anchor for assassin pressure, burst windows, and PvP risk.",
        image: mediaRecords.shadowstrixArt
      },
      {
        title: "High-Risk Route Context",
        description:
          "Darker route imagery supports the Shadowstrix focus on commitment, isolation, and escape planning.",
        image: mediaRecords.corruptedCavern
      }
    ],
    faqs: [
      {
        question: "Should beginners start with Shadowstrix?",
        answer:
          "Shadowstrix is better treated as an advanced class because burst and mobility roles usually punish timing mistakes more heavily."
      }
    ],
    relatedLinks: [
      {label: "Builds", href: "/builds"},
      {label: "Weapons", href: "/weapons"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  },
  {
    slug: "seer",
    locale: "en",
    type: "class",
    name: "Seer",
    role: "Support caster",
    difficulty: "Intermediate",
    summary:
      "Seer is a support-oriented class for players who want sustain, team utility, and safer coordinated fights.",
    quickAnswer:
      "Pick Seer if you play with a team and want to turn dangerous fights into recoverable fights. It is strongest when teammates can use your support windows instead of leaving you isolated.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This guide focuses on role and team decision-making. Exact healing, shield, and utility values should be added only after stable launch data exists.",
    playstyle:
      "Seer should play behind the point of contact, not ahead of it. The class is about timing support when pressure spikes, preserving recovery tools, and keeping the team stable long enough to extract or finish an objective.",
    soloValue:
      "Seer can be used solo, but its clearest value is not raw solo pressure. Solo Seer players should choose safer routes and avoid judging the class only by damage.",
    teamValue:
      "Seer has strong team value because sustain and utility become more meaningful when coordinated players can turn them into boss progress, reset windows, or controlled PvP pressure.",
    tables: [
      {
        title: "Seer Weapon and Build Fit",
        columns: ["Option", "Use It For", "Risk", "Next Page"],
        rows: [
          ["Stardust Focus", "Support utility and magic pressure", "Medium", "Weapons"],
          ["Elemental Staff", "Ranged support damage and safer spacing", "Medium", "Weapons"],
          ["Seer Trio Support Build", "Team sustain and boss preparation", "Medium", "Seer Trio Support Build"]
        ]
      }
    ],
    commonMistakes: [
      "Standing where a frontline should stand.",
      "Spending recovery tools before the enemy commits.",
      "Splitting from the team during extraction.",
      "Judging Seer only by solo damage."
    ],
    recommendedFor: ["Team players", "Support roles", "Trio compositions"],
    strengths: ["Team utility", "Sustain identity", "Valuable in coordinated fights"],
    weaknesses: ["Solo output may be lower", "Depends on team coordination", "Can be targeted in PvP fights"],
    recommendedWeapons: ["Stardust Focus", "Elemental Staff"],
    recommendedBuilds: ["Seer Trio Support Build"],
    bestScenarios: ["Trio fights", "Boss preparation", "Team recovery windows"],
    seo: {
      title: "Mistfall Hunter Seer Guide - Skills, Weapons, Builds and Support Tips",
      description:
        "Learn Mistfall Hunter Seer with support playstyle notes, recommended weapons, trio build links, strengths, weaknesses, and FAQ.",
      canonicalPath: "/classes/seer",
      keywords: ["Mistfall Hunter Seer", "Mistfall Hunter Seer guide", "Seer support build"]
    },
    image: mediaRecords.seerArt,
    imageSlots: [
      {
        title: "Seer Official Artwork",
        description:
          "Use this image as the visual anchor for support timing, sustain, and coordinated team play.",
        image: mediaRecords.seerArt
      },
      {
        title: "Team Fight Route Context",
        description:
          "Dungeon route imagery supports Seer recommendations around grouping, recovery windows, and extraction together.",
        image: mediaRecords.undergroundRoute
      }
    ],
    faqs: [
      {
        question: "Is Seer only useful in teams?",
        answer:
          "Seer is most naturally positioned as a team support class. Solo use should be evaluated by launch balance and personal comfort with lower-risk routes."
      }
    ],
    relatedLinks: [
      {label: "Seer Trio Support Build", href: "/builds/seer-trio-support-build"},
      {label: "Bosses", href: "/bosses"},
      {label: "Classes", href: "/classes"}
    ]
  },
  {
    slug: "withered-knight",
    locale: "en",
    type: "class",
    name: "Withered Knight",
    role: "Heavy defensive fighter",
    difficulty: "Intermediate",
    summary:
      "Withered Knight is tracked as a newly surfaced class with strong SERP demand around solo builds, affixes, talents, and combos.",
    quickAnswer:
      "Use Withered Knight if you want a heavy defensive fighter direction and are ready to learn commitment timing. SERP results show strong demand for solo and build guides, but exact skill values should wait for stable launch data.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This page is based on public SERP evidence for the Withered Knight class trailer and guide demand. Exact skill values, combo timings, and affix numbers should be added only after stable in-game evidence exists.",
    intentLinks: [
      {
        intent: "solo",
        label: "Is Withered Knight good solo?",
        href: "/builds/withered-knight-solo-build",
        description: "Jump to the solo build direction and route-risk notes."
      },
      {
        intent: "comparison",
        label: "Compare it with Mercenary",
        href: "/classes/mercenary",
        description: "Both are frontline-leaning choices, but the decision depends on role clarity and commitment risk."
      },
      {
        intent: "gear",
        label: "Which affixes matter?",
        href: "/resources/affixes",
        description: "Use affix guidance before committing resources to a new class setup."
      }
    ],
    playstyle:
      "Withered Knight should be approached as a commitment class until more stable data is available. Heavy defensive fighters usually reward planned engages, route discipline, and careful reset decisions more than constant chasing.",
    soloValue:
      "SERP demand around Withered Knight solo builds is high, but final solo ranking depends on launch-version balance. Treat it as a promising solo candidate only if you can manage fight commitment and extraction timing.",
    teamValue:
      "In teams, Withered Knight can be evaluated as a second frontline or pressure anchor. It should not replace route planning, support timing, or exit discipline.",
    tables: [
      {
        title: "Withered Knight Build Fit",
        columns: ["Option", "Use It For", "Risk", "Next Page"],
        rows: [
          ["Withered Knight Solo Build", "Solo pressure and commitment timing", "Medium-high", "Withered Knight Solo Build"],
          ["Affix planning", "Choosing gear that supports the class role", "Medium", "Affixes"],
          ["Mercenary comparison", "Choosing between stable frontline and heavier commitment", "Low", "Mercenary Guide"]
        ]
      }
    ],
    commonMistakes: [
      "Treating trailer visibility as proof of final tier-list strength.",
      "Copying a high-risk solo build before learning extraction routes.",
      "Assuming heavy defense removes the need for disengage planning.",
      "Spending rare affixes before launch-version class data is stable."
    ],
    recommendedFor: ["Players interested in heavy defensive roles", "Solo build testers", "Frontline comparison readers"],
    strengths: ["Strong current search demand", "Clear heavy-fighter appeal", "Good candidate for affix and combo guides"],
    weaknesses: ["Exact launch balance is not stable", "Can become risky if commitment windows are misread", "Needs verified skill and weapon data"],
    recommendedWeapons: ["Launch-version weapon data needed"],
    recommendedBuilds: ["Withered Knight Solo Build"],
    bestScenarios: ["Solo build testing", "Frontline role comparison", "Affix planning"],
    seo: {
      title: "Mistfall Hunter Withered Knight Guide - Build, Affixes and Solo Tips",
      description:
        "Track Mistfall Hunter Withered Knight with role notes, solo build direction, affix planning, strengths, weaknesses, and evidence-aware updates.",
      canonicalPath: "/classes/withered-knight",
      keywords: ["Mistfall Hunter Withered Knight", "Withered Knight build", "Mistfall Hunter Withered Knight guide"]
    },
    image: mediaRecords.witheredKnightTrailer,
    imageSlots: [
      {
        title: "Withered Knight Trailer Context",
        description:
          "Trailer thumbnail is used as sourced class context while exact launch-version skill data still needs confirmation.",
        image: mediaRecords.witheredKnightTrailer
      },
      {
        title: "Heavy Route Context",
        description:
          "Dungeon route imagery supports the need for commitment timing, reset planning, and extraction discipline.",
        image: mediaRecords.undergroundRoute
      }
    ],
    faqs: [
      {
        question: "Is Withered Knight confirmed enough to add to the wiki?",
        answer:
          "Yes. SERP results include a PlayStation class trailer and multiple guide/build results. Exact numbers still need stable in-game evidence."
      },
      {
        question: "Is Withered Knight the best solo class?",
        answer:
          "Current search demand is strong, but final solo ranking should wait for launch-version balance, skill data, and route testing."
      }
    ],
    relatedLinks: [
      {label: "Withered Knight Solo Build", href: "/builds/withered-knight-solo-build"},
      {label: "Affixes", href: "/resources/affixes"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  }
];
