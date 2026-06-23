import {siteFaqs} from "@/content/faq";
import {mediaRecords} from "@/content/media";
import type {GuidePage} from "@/lib/types";

export const guidePages: Record<string, GuidePage> = {
  "beginner-guide": {
    slug: "beginner-guide",
    locale: "en",
    title: "Mistfall Hunter Beginner Guide",
    summary:
      "Learn the core Mistfall Hunter extraction loop, first class choices, risk rules, and early progression priorities.",
    quickAnswer:
      "Start with a forgiving class, enter each run with one clear objective, carry only gear you can afford to lose, and extract once the route has paid off. A good beginner run is not the one with the most fights; it is the one where you leave with progress.",
    wordTarget: "1500-2200 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This guide uses official game information, Steam store details, official site descriptions, and launch-window search intent. Exact skill values, drop rates, and map resource positions should be updated only after stable gameplay data exists.",
    firstScreenAnswer:
      "Start by learning extraction rules, choosing a forgiving class, carrying only gear you can afford to lose, and leaving once your route objective is complete.",
    heroImage: mediaRecords.hallowgroveEnvironment,
    intentLinks: [
      {
        intent: "first choice",
        label: "Which class should I start with?",
        href: "#best-first-class-direction",
        description: "Jump to the beginner class table before reading the full guide."
      },
      {
        intent: "first hour",
        label: "What should I do first?",
        href: "#first-hour-plan",
        description: "Follow the first-hour checklist for route, gear, and extraction discipline."
      },
      {
        intent: "systems",
        label: "Where are skills, talents, and affixes explained?",
        href: "#skills-talents-and-affixes",
        description: "Use the systems section to understand build customization without fake numbers."
      },
      {
        intent: "combat",
        label: "How do combat and PvP work?",
        href: "#combat-pvp-and-risk",
        description: "Read the practical combat rules before chasing every fight."
      },
      {
        intent: "loot",
        label: "When should I loot or extract?",
        href: "#looting-hazards-mist-and-extraction",
        description: "Learn how loot, hazards, Mist pressure, and extraction timing connect."
      },
      {
        intent: "next page",
        label: "I already know the basics. What next?",
        href: "/builds",
        description: "Move into builds once you know the route problem you are solving."
      }
    ],
    tables: [
      {
        title: "Beginner Priority Table",
        description:
          "Use this table to decide what matters during your first sessions. New players usually lose more progress from greed and unclear goals than from choosing the wrong class.",
        columns: ["Priority", "What To Do", "Why It Matters", "Mistake To Avoid"],
        rows: [
          ["Class choice", "Start with Mercenary or another role you can understand quickly.", "A clear role makes every fight easier to read.", "Picking a fragile or high-risk class before learning extraction pressure."],
          ["Run objective", "Choose one goal before entering: learn route, farm resource, test weapon, or fight boss.", "One objective tells you when to leave.", "Changing goals mid-run because you found extra loot."],
          ["Gear risk", "Bring gear that helps the route but will not ruin your account if lost.", "Extraction games punish emotional gear choices.", "Taking your best gear into a route you do not know."],
          ["Fight selection", "Fight only when it protects your route or creates a clear reward.", "Unnecessary fights pull attention, time, and third-party risk.", "Chasing every enemy or player you see."],
          ["Extraction timing", "Leave when the route has paid off, not when the map feels empty.", "Your inventory only matters if it leaves with you.", "Staying for one more chest after already completing the objective."]
        ]
      },
      {
        title: "Best First Class Direction",
        columns: ["Class", "Beginner Fit", "Why", "Read Next"],
        rows: [
          ["Mercenary", "Best safe start", "Frontline role, defensive weapon synergy, and clear fight identity.", "Mercenary Guide"],
          ["Blackarrow", "Good cautious solo option", "Range helps scouting and lets you avoid some bad melee trades.", "Blackarrow Solo Build"],
          ["Seer", "Better in teams", "Support value is clearer when teammates can benefit from utility.", "Seer Trio Support Build"],
          ["Sorcerer", "Intermediate", "Strong ranged identity but positioning mistakes are more punishing.", "Sorcerer Guide"],
          ["Shadowstrix", "Advanced", "Burst and mobility can be powerful, but bad timing creates high-risk deaths.", "Shadowstrix Guide"]
        ]
      }
    ],
    checklists: [
      {
        title: "First-Hour Plan",
        items: [
          "Open the Classes page and choose one role to learn instead of swapping every run.",
          "Run a low-risk route with a simple objective: survive, scout, extract.",
          "Use cheap gear until you understand how fights escalate.",
          "Stop fighting once the route objective is done.",
          "After extracting, review what actually caused danger: class, route, greed, or fight choice."
        ]
      }
    ],
    commonMistakes: [
      "Entering a run without a goal and then treating every enemy as required content.",
      "Using a tier list as a substitute for learning route safety.",
      "Bringing expensive gear into unknown maps before learning extraction timing.",
      "Staying after completing the route objective because the inventory is not full.",
      "Switching class after every death instead of identifying the actual mistake."
    ],
    imageSlots: [
      {
        title: "Beginner Route Context",
        description:
          "Official environment imagery supports the beginner advice to scout first, avoid unnecessary fights, and extract after the route pays off.",
        image: mediaRecords.hallowgroveEnvironment
      },
      {
        title: "Safe First Class Context",
        description:
          "Mercenary artwork supports the safe first-class recommendation without inventing unverified skill values.",
        image: mediaRecords.mercenaryArt
      }
    ],
    sections: [
      {
        heading: "Core Gameplay Loop",
        body:
          "Mistfall Hunter should be approached as a run-based extraction game first and an action RPG second. You enter a map with gear, search for value, deal with monsters and other players, and then decide whether the reward is worth the risk of staying. The safest beginner habit is to treat every run like a contract: decide what you came for, collect it, and leave.",
        bullets: ["Enter with a clear goal", "Avoid unnecessary fights", "Extract when the objective is complete"]
      },
      {
        heading: "First Class Choice",
        body:
          "Mercenary is the safest first recommendation because the role is easy to understand: take space, survive trades, and learn fight timing. Blackarrow is attractive if you prefer scouting and solo caution. Seer is valuable when you expect to play with a group, because support tools are easier to justify when teammates can convert them into pressure or recovery."
      },
      {
        heading: "Skills, Talents, and Affixes",
        body:
          "Official store information confirms that Mistfall Hunter includes class skills, talents, gear affixes, rare gems, and active-skill customization. For a beginner, the important rule is simple: do not chase every stat at once. Learn what your class needs first, then use affixes and talents to support that role. Build pages should add exact priorities only when launch-version values are stable.",
        bullets: ["Treat affixes as build support, not random loot text.", "Check the class page before upgrading gear.", "Avoid exact stat claims until stable launch data exists."]
      },
      {
        heading: "Combat, PvP, and Risk",
        body:
          "Mistfall Hunter is built around third-person action combat inside PvPvE extraction runs. That means a fight is never only a fight: it costs time, health, position, gear risk, and extraction safety. Beginners should ask whether a fight protects the route objective. If it does not, leaving is often the better play."
      },
      {
        heading: "Looting, Hazards, Mist, and Extraction",
        body:
          "SERP results for beginner videos repeatedly surface looting, hazards, portals, Mist pressure, and extracting as core beginner topics. The practical rule is that loot becomes progress only after extraction. If a hazard, Mist timer, or another player makes your exit worse, stop treating the run as a farming run and start treating it as an extraction run."
      },
      {
        heading: "Extraction Basics",
        body:
          "Extraction is the decision that turns a run into progress. Do not wait until you feel completely safe; extraction games are designed to punish that feeling. Once your route has value, your job changes from looting to leaving. Pages for Returner Woodling and map routes should become your next stop once you understand the beginner loop."
      },
      {
        heading: "Solo Guide",
        body:
          "Solo players should value information, route safety, and disengage options over maximum damage. A solo build that can avoid a bad fight is often better than a build that wins only when the fight starts perfectly. Choose long sightlines, leave early, and do not let a team fight become your problem."
      },
      {
        heading: "What To Bring Into Early Runs",
        body:
          "Bring gear that supports the objective but does not pressure you into bad decisions. If losing the gear would make you chase a bad fight or stay too long, it is already too expensive for a learning run. Beginner progression comes from repeated safe exits, not one overloaded inventory."
      },
      {
        heading: "When To Read Build Guides",
        body:
          "Read build guides after you know which mistake you are trying to fix. If you die because you overstay, a stronger weapon will not solve the problem. If you die because your class cannot handle the route you chose, then a build or weapon change may matter."
      }
    ],
    relatedLinks: [
      {label: "Classes", href: "/classes"},
      {label: "Class Tier List", href: "/classes/tier-list"},
      {label: "Builds", href: "/builds"},
      {label: "Returner Woodling", href: "/bosses/returner-woodling"}
    ],
    faqs: siteFaqs,
    seo: {
      title: "Mistfall Hunter Beginner Guide - How to Play, Classes and Extraction Tips",
      description:
        "Start Mistfall Hunter with beginner tips for classes, extraction, solo routes, weapons, early builds, common mistakes, and risk management.",
      canonicalPath: "/beginner-guide",
      keywords: ["Mistfall Hunter beginner guide", "Mistfall Hunter how to play", "Mistfall Hunter tips"]
    }
  },
  "classes-tier-list": {
    slug: "classes/tier-list",
    locale: "en",
    title: "Best Mistfall Hunter Classes - Full Tier List",
    summary:
      "A fast, patch-aware ranking of Mistfall Hunter classes for mixed PvE, PvP, solo, beginner, and team play.",
    layout: "ranking-article",
    quickAnswer:
      "For a mixed PvE and PvP run, Sorcerer is the highest-upside class, Shadowstrix is the strongest assassin-style PvP pick, and Mercenary, Blackarrow, and Withered Knight are safer situational choices. Seer is better judged as team utility than as a solo carry. Treat every tier as patch-sensitive until launch balance is stable.",
    wordTarget: "1500-2200 words",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This tier list uses official class positioning, public game information, and launch-window search intent. Exact rankings should be revised when launch balance and in-game data are stable.",
    firstScreenAnswer:
      "For a quick answer: Sorcerer has the best all-around upside, Shadowstrix is the strongest high-risk PvP pick, Mercenary is the safest beginner pick, Blackarrow is the clearest solo scout, Withered Knight is a promising heavy fighter, and Seer is strongest in coordinated teams.",
    heroImage: mediaRecords.steamLibraryHero,
    intentLinks: [
      {
        intent: "fast answer",
        label: "What is the best beginner class?",
        href: "#which-class-should-you-pick",
        description: "Jump to the player-type table if you only need a class recommendation."
      },
      {
        intent: "rankings",
        label: "Show me the full tier list",
        href: "#mistfall-hunter-class-tier-list",
        description: "Compare beginner, solo, team, and PvP value in one table."
      },
      {
        intent: "solo",
        label: "What should solo players choose?",
        href: "/classes/blackarrow",
        description: "Blackarrow is the clearest solo-scout candidate if you value route safety."
      },
      {
        intent: "team",
        label: "What should trios choose?",
        href: "/classes/seer",
        description: "Seer is the clearest support role for coordinated group play."
      },
      {
        intent: "builds",
        label: "Which build should I use after picking?",
        href: "/builds",
        description: "Move from ranking to loadout once your class choice is set."
      },
      {
        intent: "new class",
        label: "Where does Withered Knight fit?",
        href: "/classes/withered-knight",
        description: "Open the new class page for role notes, solo build direction, and evidence caveats."
      }
    ],
    tables: [
      {
        title: "Mistfall Hunter Class Tier List",
        description:
          "Use this first table for the quick answer. The overall tier reflects mixed PvE and PvP value, while the role columns explain why a class can still be better for a specific player.",
        columns: ["Class", "Overall", "Beginner", "Solo", "Team", "PvP", "Reason"],
        rows: [
          ["Sorcerer", "S", "B", "B", "A", "A", "Highest all-around upside if you can manage range, spell timing, and escape space."],
          ["Shadowstrix", "A", "C", "B", "B", "S", "Assassin burst and mobility create major PvP pressure, but bad timing is expensive."],
          ["Withered Knight", "B", "B", "A", "B", "A", "Promising heavy-fighter direction for solo and frontline testers, with final strength still patch-sensitive."],
          ["Mercenary", "B", "S", "A", "A", "B", "The safest first class because its frontline identity is easy to understand."],
          ["Blackarrow", "B", "A", "S", "B", "A", "Range and scouting are valuable for solo players who want safer fight selection."],
          ["Seer", "C", "B", "B", "S", "B", "Best evaluated as support; solo carry value is not its main reason to pick it."]
        ]
      },
      {
        title: "Which Class Should You Pick?",
        columns: ["Player Type", "Recommended Class", "Why"],
        rows: [
          ["New player", "Mercenary", "Simple role, defensive habits, and easier early fight reading."],
          ["Highest upside", "Sorcerer", "Strong ranged control when you can keep space and avoid panic trades."],
          ["Solo scout", "Blackarrow", "Range helps identify danger before committing."],
          ["Group support", "Seer", "Team utility becomes more valuable when teammates coordinate."],
          ["PvP ambusher", "Shadowstrix", "High pressure when timing is good, high risk when it is not."],
          ["Heavy solo tester", "Withered Knight", "Promising class direction for players who like commitment and defensive pressure."]
        ]
      }
    ],
    rankingGroups: [
      {
        tier: "S-Tier",
        title: "S-Tier - Highest All-Around Upside",
        summary:
          "S-tier is reserved for the class that best combines PvE pressure, PvP threat, and fight control when played well.",
        entries: [
          {
            name: "Sorcerer",
            href: "/classes/sorcerer",
            image: mediaRecords.sorcererArt,
            verdict:
              "Pick Sorcerer if you want the highest ceiling and are comfortable managing range.",
            body:
              "Sorcerer earns the top placement because ranged spell pressure can solve several common extraction problems at once: opening fights safely, controlling crowded PvE pulls, and punishing players who walk through predictable lanes. The tradeoff is that Sorcerer is not automatically safe. If an enemy closes distance or catches you without a reset path, the class becomes much less forgiving.",
            strengths: [
              "Strong ranged identity for mixed PvE and PvP runs.",
              "Good fit for players who already understand spacing.",
              "Team value rises when a frontline protects casting space."
            ],
            watchFor: [
              "Do not stand still after an enemy commits.",
              "Avoid tight routes until you know your escape options.",
              "Treat damage claims as patch-sensitive until stable data exists."
            ]
          }
        ]
      },
      {
        tier: "A-Tier",
        title: "A-Tier - Strong PvP Pressure",
        summary:
          "A-tier classes can feel dominant in the right hands but ask more from the player than safer beginner options.",
        entries: [
          {
            name: "Shadowstrix",
            href: "/classes/shadowstrix",
            image: mediaRecords.shadowstrixArt,
            verdict:
              "Pick Shadowstrix if you want assassin pressure and accept that failed timing can lose the run.",
            body:
              "Shadowstrix is the class for players who want to decide fights through positioning, burst windows, and fast commitment. It can threaten isolated targets and punish players who move without support. The reason it is not the safest overall pick is simple: the same tools that let you start a fight can also trap you inside a bad one if you commit without a route out.",
            strengths: [
              "Excellent fit for PvP players who understand timing.",
              "Threatens isolated enemies and backline targets.",
              "High pressure when paired with route knowledge."
            ],
            watchFor: [
              "Avoid fair extended trades against frontline classes.",
              "Do not use mobility as permission to chase everything.",
              "Learn extraction routes before risking expensive gear."
            ]
          }
        ]
      },
      {
        tier: "B-Tier",
        title: "B-Tier - Practical, Situational, and Safer Picks",
        summary:
          "B-tier does not mean weak. These classes are often the right choice for specific player goals: learning, solo scouting, or heavy defensive testing.",
        entries: [
          {
            name: "Withered Knight",
            href: "/classes/withered-knight",
            image: mediaRecords.witheredKnightTrailer,
            verdict:
              "Pick Withered Knight if you want a heavier fighter direction and are ready to test commitment timing.",
            body:
              "Withered Knight has strong current guide demand because players want solo builds, affixes, talents, and combo direction. Its final tier should remain flexible until launch balance settles. For now, treat it as a promising heavy defensive option rather than a confirmed best class.",
            strengths: [
              "Clear appeal for heavy-fighter and solo-build players.",
              "Good candidate for affix and talent planning pages.",
              "Potentially strong when fights are chosen carefully."
            ],
            watchFor: [
              "Trailer visibility is not proof of final balance strength.",
              "Do not spend rare resources before class data stabilizes.",
              "Commitment-heavy play still needs extraction discipline."
            ]
          },
          {
            name: "Mercenary",
            href: "/classes/mercenary",
            image: mediaRecords.mercenaryArt,
            verdict:
              "Pick Mercenary if you want the safest first class and a clear frontline role.",
            body:
              "Mercenary is not ranked here because it lacks value. It is ranked here because tier lists for mixed PvE and PvP often reward ceiling, while Mercenary rewards consistency. New players should still consider Mercenary first because it teaches spacing, trades, defensive habits, and route discipline without forcing an advanced burst or support identity.",
            strengths: [
              "Best beginner-friendly class direction.",
              "Clear melee and defensive identity.",
              "Useful anchor for teams learning boss and route pressure."
            ],
            watchFor: [
              "Do not confuse frontline play with chasing every target.",
              "Ranged pressure can punish slow commitments.",
              "Gear confidence can lead to overstaying."
            ]
          },
          {
            name: "Blackarrow",
            href: "/classes/blackarrow",
            image: mediaRecords.blackarrowArt,
            verdict:
              "Pick Blackarrow if you play solo and want safer information before committing.",
            body:
              "Blackarrow is the strongest recommendation for players who think about routes before fights. Range lets you scout, pressure, and disengage before a bad encounter becomes forced. Its overall tier is lower than its solo value because it depends heavily on map spacing, sightlines, and your willingness to leave instead of proving a point.",
            strengths: [
              "Strong solo-scout identity.",
              "Range helps reduce forced mistakes.",
              "Pairs naturally with map and extraction planning."
            ],
            watchFor: [
              "Tight spaces reduce the value of range.",
              "Do not start fights without checking the exit path.",
              "Team value depends on scouting discipline."
            ]
          }
        ]
      },
      {
        tier: "C-Tier",
        title: "C-Tier - Best in Coordinated Teams",
        summary:
          "C-tier here means weaker as a general carry pick, not useless. Support value depends heavily on teammates and fight timing.",
        entries: [
          {
            name: "Seer",
            href: "/classes/seer",
            image: mediaRecords.seerArt,
            verdict:
              "Pick Seer if your main goal is team utility, recovery windows, and coordinated boss prep.",
            body:
              "Seer is easy to underrate in a simple tier list because support power is less visible than burst damage or ranged pressure. For solo players, that can make Seer feel lower impact. In coordinated groups, the class becomes more meaningful because teammates can convert sustain, recovery, or utility into safer boss progress and cleaner extraction fights.",
            strengths: [
              "Best fit for players who enjoy support responsibility.",
              "Team value can rise sharply with coordination.",
              "Useful for boss prep and recovery-focused routes."
            ],
            watchFor: [
              "Do not judge Seer only by solo damage.",
              "Stay behind the point of contact.",
              "Support tools lose value if the team splits during extraction."
            ]
          }
        ]
      }
    ],
    checklists: [
      {
        title: "How To Use This Tier List",
        items: [
          "Choose a class for the run type, not for one universal rank.",
          "Use beginner rank if you are still learning extraction decisions.",
          "Use solo rank only if you regularly play without teammates.",
          "Read the class section before copying a build.",
          "Recheck class pages after balance changes or major weapon updates."
        ]
      }
    ],
    commonMistakes: [
      "Picking Shadowstrix because it looks strong in PvP before learning route safety.",
      "Calling Seer weak because solo output is not its main job.",
      "Ignoring weapon fit when comparing class strength.",
      "Changing class every time a run fails instead of reviewing the route."
    ],
    imageSlots: [
      {
        title: "Frontline Class Reference",
        description: "Mercenary artwork anchors the safest beginner recommendation in this tier list.",
        image: mediaRecords.mercenaryArt
      },
      {
        title: "Solo Class Reference",
        description: "Blackarrow artwork anchors the solo-scout recommendation without overstating final launch balance.",
        image: mediaRecords.blackarrowArt
      },
      {
        title: "Support Class Reference",
        description: "Seer artwork anchors the team-support recommendation for trio and boss-prep players.",
        image: mediaRecords.seerArt
      }
    ],
    sections: [
      {
        heading: "Ranking Criteria",
        body:
          "Classes are evaluated by role clarity, beginner forgiveness, solo safety, team value, PvP pressure, and how likely recommendations are to change after balance patches. A class with simple decisions can rank higher for beginners even if a harder class has more ceiling. The overall tier favors mixed-run performance, so always check the role-specific columns before choosing."
      },
      {
        heading: "Current Tier Notes",
        body:
          "Sorcerer and Shadowstrix have the strongest upside when the player already understands spacing, timing, and escape routes. Mercenary and Blackarrow are more practical for learning and solo route control. Seer has the clearest team-support identity, but that role is less visible in a simple carry-focused ranking."
      },
      {
        heading: "Update Policy",
        body:
          "This page should be updated after launch patches, class tuning, skill changes, weapon changes, and route discoveries. Tier lists are most useful when they explain why a class is strong in a situation, not when they freeze a rank forever."
      }
    ],
    relatedLinks: [
      {label: "Mercenary", href: "/classes/mercenary"},
      {label: "Blackarrow", href: "/classes/blackarrow"},
      {label: "Seer", href: "/classes/seer"},
      {label: "Builds", href: "/builds"}
    ],
    faqs: [
      {
        question: "What is the best beginner class in Mistfall Hunter?",
        answer:
          "Mercenary is the safest beginner recommendation because its role is easy to understand and defensive melee play is more forgiving."
      },
      {
        question: "What is the best solo class in Mistfall Hunter?",
        answer:
          "Blackarrow is the strongest solo candidate on paper because range and scouting help reduce risk, but launch balance should decide the final ranking."
      }
    ],
    seo: {
      title: "Mistfall Hunter Tier List - Best Classes for Solo, PvE and PvP",
      description:
        "Compare Mistfall Hunter classes in a patch-aware tier list for beginner play, solo routes, PvE, PvP, and team compositions.",
      canonicalPath: "/classes/tier-list",
      keywords: ["Mistfall Hunter tier list", "Mistfall Hunter best class", "Mistfall Hunter best solo class"]
    }
  },
  "launch-tracking": {
    slug: "news/launch-tracking",
    locale: "en",
    title: "Mistfall Hunter Launch Tracking",
    summary:
      "A source-aware update page for launch information, guide-impacting changes, and version notes.",
    firstScreenAnswer:
      "This page tracks launch-window information that affects guides, including class balance, route data, resource notes, and patch-sensitive recommendations.",
    sections: [
      {
        heading: "What This Page Tracks",
        body:
          "Launch tracking should focus on changes that affect guides: class balance, weapon changes, boss mechanics, map routes, extraction rules, resources, and build priorities."
      },
      {
        heading: "What Stays Out",
        body:
          "Short-lived release status and unsupported rumors should stay out of evergreen guides unless official or source-backed evidence changes gameplay recommendations."
      }
    ],
    relatedLinks: [
      {label: "Beginner Guide", href: "/beginner-guide"},
      {label: "Class Tier List", href: "/classes/tier-list"},
      {label: "Builds", href: "/builds"}
    ],
    seo: {
      title: "Mistfall Hunter Launch Tracking - Updates That Affect Guides",
      description:
        "Track Mistfall Hunter launch-window updates, patch-sensitive guide changes, class balance, build updates, map routes, and resource notes.",
      canonicalPath: "/news/launch-tracking",
      keywords: ["Mistfall Hunter launch", "Mistfall Hunter updates", "Mistfall Hunter patch notes"]
    }
  },
  "patch-notes": {
    slug: "news/patch-notes",
    locale: "en",
    title: "Mistfall Hunter Patch Notes",
    summary:
      "Patch notes that matter for gameplay decisions: class balance, build changes, weapon tuning, map routes, bosses, and resource farming.",
    firstScreenAnswer:
      "Patch notes should be summarized only when they affect player decisions, such as class balance, build priorities, boss mechanics, map routes, or resource farming.",
    sections: [
      {
        heading: "Patch Archive Policy",
        body:
          "Each patch summary should link directly to affected classes, builds, weapons, maps, bosses, and resources."
      }
    ],
    relatedLinks: [
      {label: "News", href: "/news"},
      {label: "Builds", href: "/builds"},
      {label: "Classes", href: "/classes"}
    ],
    seo: {
      title: "Mistfall Hunter Patch Notes - Balance Changes and Guide Updates",
      description:
        "Follow Mistfall Hunter patch notes, class balance changes, build updates, map changes, boss updates, and resource adjustments.",
      canonicalPath: "/news/patch-notes",
      keywords: ["Mistfall Hunter patch notes", "Mistfall Hunter balance changes", "Mistfall Hunter updates"]
    }
  }
};
