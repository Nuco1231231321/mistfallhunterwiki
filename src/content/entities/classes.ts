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
    sections: [
      {
        heading: "Who Should Play Mercenary",
        body:
          "Mercenary is the right first pick when you want Mistfall Hunter to feel readable. The class gives you a clear job in every run: take space carefully, trade only when the route supports it, and protect the extraction objective. It is especially useful for players coming from action RPGs who understand melee timing but are new to extraction pressure. If you are still learning how quickly a profitable run can become a lost kit, Mercenary gives you the least confusing feedback loop."
      },
      {
        heading: "Early Run Plan",
        body:
          "Start Mercenary runs with a simple objective such as learning one route, practicing a boss approach, or extracting with a small resource target. Bring a defensive setup first, then add heavier pressure only after you know the route. Your first few minutes should be about reading sound, sightlines, and escape routes. If the run already has value, stop treating your armor as permission to chase another fight."
      },
      {
        heading: "Skills, Talents, and Gear Direction",
        body:
          "Official and Steam descriptions confirm Mistfall Hunter combines skills, talents, and gear for each class, but exact launch values remain patch-sensitive. For Mercenary, the practical direction is survivability first, then melee consistency, then punish power. Prioritize anything that helps you survive a mistake, recover stamina or tempo, and reset after a short trade. Avoid building around one unverified damage number before stable launch data exists."
      },
      {
        heading: "Matchups and Route Decisions",
        body:
          "Mercenary is comfortable when enemies must enter your space, but it becomes less comfortable when ranged pressure forces you to chase. Against Sorcerer or Blackarrow-style pressure, use cover and route discipline rather than walking across open ground. Against Shadowstrix-style burst, keep trades short and do not let mobility bait you away from extraction. In teams, ask your ranged or support partner to convert the space you create instead of trying to do every job alone."
      },
      {
        heading: "Upgrade Priorities",
        body:
          "Upgrade Mercenary only after you know which problem is costing runs. If you die while learning routes, spend on survivability and cheaper fallback kits. If you survive fights but fail to finish objectives, improve weapon consistency. If you win trades but lose the extraction, upgrade nothing until your route discipline improves. The safest Mercenary progression path is not the most expensive gear path; it is the path that makes repeated exits more reliable."
      }
    ],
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
      title: "Mercenary Guide — Best Beginner Class: 100% Block Build, Sword & Shield | Mistfall Hunter",
      description:
        "Complete Mercenary guide: the safest beginner class with Bulwark 100% block, Sword & Shield build, War Hammer options, affix priorities (Stoic + Valor), talent tree, matchup tips, and extraction strategy. June 2026 beta.",
      canonicalPath: "/classes/mercenary",
      keywords: ["Mistfall Hunter Mercenary", "Mistfall Hunter Mercenary guide", "Mercenary beginner build", "Mistfall Hunter best beginner class", "Mistfall Hunter Sword and Shield"]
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
    sections: [
      {
        heading: "Who Should Play Sorcerer",
        body:
          "Sorcerer is for players who want to win fights before they become messy melee trades. It fits users searching for best class, high damage, ranged control, and PvPvE flexibility. The class can feel powerful because it pressures monsters and players from safer space, but that power depends on positioning. If you panic when a fight collapses into close range, Sorcerer can lose value quickly."
      },
      {
        heading: "First Route Plan",
        body:
          "A Sorcerer route should begin with space. Choose paths where you can see danger early, break line of sight when needed, and avoid being trapped in a corner. Your goal is not to spend every spell as soon as possible; your goal is to start pressure from a position that lets you reset. If your route forces repeated close-range contact, lower the gear risk or switch to a class with more forgiving trades."
      },
      {
        heading: "Skill and Talent Priorities",
        body:
          "Sorcerer should be treated as a high-upside class for players who can keep fights at range, but current public rankings are not official balance proof. Build around range control, reliable pressure, and escape timing before chasing exact spell numbers. Talents and affixes should support uptime, survivability after a failed cast window, and the ability to punish grouped enemies without standing still too long."
      },
      {
        heading: "Solo and Team Decision Rules",
        body:
          "Solo Sorcerer players should avoid routes where every fight starts after an enemy has already closed distance. Team Sorcerer players should stay behind a frontline and let support or melee teammates create the time needed to cast safely. If the enemy team starts diving you first, your job changes from dealing damage to surviving the first collapse. A good Sorcerer run often comes from one controlled reset, not one perfect burst."
      },
      {
        heading: "Upgrade Priorities",
        body:
          "Sorcerer upgrades should support pressure windows and survival after those windows close. Prioritize gear that lets you keep distance, recover after a missed engage, or continue pressure without standing in unsafe space. Avoid spending resources on a pure damage setup if you still die whenever enemies reach melee range. The class has high upside, but that upside only matters when your route gives you time to use it."
      }
    ],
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
      title: "Sorcerer Guide — Best Ranged DPS: Elemental & Stardust Builds | Mistfall Hunter",
      description:
        "Complete Sorcerer guide: the highest-upside class with Elemental (AoE control) and Stardust (burst) specs, Valor + Eloquence affixes, spell combos, positioning tips, and matchup analysis. S-tier in June 2026 beta.",
      canonicalPath: "/classes/sorcerer",
      keywords: ["Mistfall Hunter Sorcerer", "Mistfall Hunter Sorcerer guide", "Sorcerer build", "Mistfall Hunter best class", "Mistfall Hunter Elemental build"]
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
    sections: [
      {
        heading: "Who Should Play Blackarrow",
        body:
          "Blackarrow is the best fit for players who think like scouts. If you want to know where danger is before committing, this class gives your decisions more time. Search results around solo classes and solo builds often highlight ranged pressure and scouting because solo players cannot rely on a teammate to recover bad positioning. Blackarrow should be chosen for information and route control, not only for damage."
      },
      {
        heading: "Solo Route Plan",
        body:
          "A solo Blackarrow route should prioritize open sightlines, early extraction choices, and the ability to avoid fights that do not serve the objective. Use range to identify enemies before they can force a close trade. If a fight begins in a tight space, the class loses part of its advantage. The safest Blackarrow player is not the one who shoots everything first; it is the one who knows which targets are not worth revealing position for."
      },
      {
        heading: "Weapon, Skill, and Affix Direction",
        body:
          "Longbow is the cleanest weapon direction because it matches Blackarrow's scouting role. Until launch values are stable, prioritize affixes and talents that support ranged consistency, movement, and recovery after a bad rotation. Avoid building only for maximum hit numbers if the build cannot leave after missing the opening. In an extraction game, range is valuable because it protects decisions, not because every shot becomes a duel."
      },
      {
        heading: "How To Play Around Teams",
        body:
          "In trio play, Blackarrow should help the group avoid walking into bad space. Scout ahead, mark danger through positioning, and pressure enemies who expose themselves while fighting your frontline. Do not split so far away that your team cannot help if another group collapses. Blackarrow becomes much weaker when the team treats it as a disconnected solo player instead of a route-control role."
      },
      {
        heading: "Upgrade Priorities",
        body:
          "Blackarrow should upgrade around safe information first. A stronger bow matters, but movement, route safety, and survival after being discovered often matter more in solo play. If your deaths happen in tight rooms, do not solve that with more damage; solve it by choosing better routes or adding tools that help you leave. The best Blackarrow gear is gear that protects the decision advantage range gives you."
      }
    ],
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
      title: "Blackarrow Guide — Best Solo Class: Longbow Build, Scouting & Extraction | Mistfall Hunter",
      description:
        "Complete Blackarrow guide: the strongest solo class with Ranged + Seeker affixes, Archer vs Hunter specs, Paralysis Arrow + Barbed Arrow combos, route safety rules, and solo extraction strategy. SS-tier solo in June 2026 beta.",
      canonicalPath: "/classes/blackarrow",
      keywords: ["Mistfall Hunter Blackarrow", "Mistfall Hunter Blackarrow guide", "Blackarrow solo build", "Mistfall Hunter best solo class", "Mistfall Hunter Longbow"]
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
    sections: [
      {
        heading: "Who Should Play Shadowstrix",
        body:
          "Shadowstrix is for players who want PvP agency and can accept high punishment for bad timing. It answers a very specific search intent: players want to know whether the assassin class can carry fights. The honest answer is that it can create pressure when it chooses isolated targets, but it can also throw away a run when mobility is used as an excuse to enter every fight."
      },
      {
        heading: "Engage and Disengage Rules",
        body:
          "Before engaging, identify the target, the escape route, and the reason the fight is worth starting. If one of those is missing, you are gambling with the kit. Shadowstrix should open when the target is isolated, distracted, or unable to reset cleanly. After burst pressure, reassess immediately. If the fight turns into a long brawl, you are probably giving up the class advantage."
      },
      {
        heading: "Skill, Weapon, and Gear Direction",
        body:
          "Dual Blades and Dagger-style recommendations should be treated as role directions until exact values stabilize. Look for talents and affixes that support burst windows, mobility, and recovery after a failed dive. Do not spend rare resources only to copy a PvP fantasy if you have not learned route safety. A Shadowstrix build that cannot leave a bad fight is not a high-skill build; it is a fragile one."
      },
      {
        heading: "PvE, PvP, and Team Use",
        body:
          "In PvE, Shadowstrix should avoid turning every monster pull into a full commitment. In PvP, it should attack the enemy plan rather than the nearest body. In teams, coordinate with frontline pressure so the target has fewer clean answers. If your team is extracting, do not chase one more pick unless it protects the exit. Extraction value beats highlight plays."
      },
      {
        heading: "Upgrade Priorities",
        body:
          "Shadowstrix upgrades should support clean engage, fast pressure, and recovery after the burst window. Do not invest rare resources until you know the routes where you can isolate targets without losing your exit. If you keep dying after the first engage, the problem is usually timing or escape planning, not a missing damage roll. Treat every upgrade as a way to make your chosen fight cleaner, not as permission to start worse fights."
      }
    ],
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
      title: "Shadowstrix Guide — Best PvP Assassin: Dagger & Dual Blades Builds | Mistfall Hunter",
      description:
        "Complete Shadowstrix guide: the strongest PvP assassin with Valor + Stoic + Fervor affixes, stealth burst combos, Dagger vs Dual Blades comparison, engage/disengage rules, and PvP matchup analysis. S-tier PvP in June 2026 beta.",
      canonicalPath: "/classes/shadowstrix",
      keywords: ["Mistfall Hunter Shadowstrix", "Mistfall Hunter Shadowstrix guide", "Shadowstrix build", "Mistfall Hunter best PvP class", "Mistfall Hunter assassin build"]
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
    sections: [
      {
        heading: "Who Should Play Seer",
        body:
          "Seer is for players who enjoy making a team harder to kill. Treat it as a support identity first: not as a raw solo damage race, but as a role that stabilizes coordinated fights. Pick Seer if you are willing to watch positioning, cooldown timing, and teammate risk instead of chasing the highest personal damage number."
      },
      {
        heading: "Support Timing",
        body:
          "Support value comes from timing. If you spend recovery tools before the enemy commits, the team may have nothing left when the real pressure arrives. If you hold tools too long, a teammate may drop before the fight can be reset. The practical rule is to support the moment that changes the fight: the enemy dive, the boss pressure spike, the extraction crossing, or the team reset."
      },
      {
        heading: "Solo Limits and Safe Routes",
        body:
          "Solo Seer should be played conservatively. Choose routes where survival and recovery matter more than fast kills, and avoid judging the class only by clear speed. If you want solo pressure above all else, Blackarrow, Sorcerer, or Shadowstrix may fit the search intent better. Seer solo play is about leaving safely and learning fight timing, not proving that support can out-damage every class."
      },
      {
        heading: "Team Build Direction",
        body:
          "In trios, Seer pairs naturally with a frontline class and a ranged pressure class. The frontline creates contact, the ranged player converts openings, and Seer keeps the team stable when pressure spikes. Talents, weapons, and affixes should support uptime, survivability, and utility windows until exact launch values can be verified. If the team splits constantly, Seer loses much of its value."
      },
      {
        heading: "Upgrade Priorities",
        body:
          "Seer upgrades should be judged by whether they improve team survival, recovery timing, and extraction stability. A personal damage increase may feel good, but it is not always the upgrade that wins the run. Prioritize gear and affixes that help you survive pressure, keep support windows available, and stay close enough to affect the fight. If your team cannot coordinate around support tools, fix communication before spending rare resources."
      }
    ],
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
      title: "Seer Guide — Best Support Class: Reverend Healer Build for Trios | Mistfall Hunter",
      description:
        "Complete Seer guide: the strongest support class with Reverend (shields + sustain) and Blasphemer (hybrid) specs, Eloquence + Valor affixes, support timing rules, and trio composition recommendations. A+ tier in trios.",
      canonicalPath: "/classes/seer",
      keywords: ["Mistfall Hunter Seer", "Mistfall Hunter Seer guide", "Seer support build", "Mistfall Hunter healer build", "Mistfall Hunter trio support"]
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
      "Withered Knight is tracked as a newly surfaced class with clear planning needs around solo builds, affixes, talents, and combos.",
    quickAnswer:
      "Use Withered Knight if you want a heavy defensive fighter direction and are ready to learn commitment timing. Treat solo and build recommendations as planning guidance until exact skill values have stable launch data.",
    wordTarget: "1200-1800 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This page uses public class visibility and source-tracked content planning. Exact skill values, combo timings, and affix numbers should be added only after stable in-game evidence exists.",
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
      "Withered Knight has a promising solo direction, but final solo ranking depends on launch-version balance. Treat it as a solo candidate only if you can manage fight commitment and extraction timing.",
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
      title: "Withered Knight Guide — New Greatsword Class: Sigil Build, Talents & Combos | Mistfall Hunter",
      description:
        "Complete Withered Knight guide: the new heavy defensive fighter with unique sigil-detonation mechanic (Withering Sigils → Reckoning), Tenacious + Fervid affixes, Parry timing, Thorn Guide grapple, and solo build direction. June 2026 beta.",
      canonicalPath: "/classes/withered-knight",
      keywords: ["Mistfall Hunter Withered Knight", "Withered Knight build", "Mistfall Hunter Withered Knight guide", "Withered Knight sigil build", "Mistfall Hunter new class"]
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
          "Yes. Public class visibility is strong enough to track it as a wiki page. Exact numbers still need stable in-game evidence."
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
