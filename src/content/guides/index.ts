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
          "Looting, hazards, portals, Mist pressure, and extraction timing are the beginner topics that matter fastest once a run starts. The practical rule is that loot becomes progress only after extraction. If a hazard, Mist timer, or another player makes your exit worse, stop treating the run as a farming run and start treating it as an extraction run."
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
      title: "Mistfall Hunter Beginner Guide — How to Play, Best Starting Class & Extraction Tips (2026)",
      description:
        "The definitive beginner guide: learn the extraction loop, pick the safest starting class (Mercenary), manage gear risk, master combat basics, and extract consistently. Step-by-step first-hour plan with specific affix and gear advice.",
      canonicalPath: "/beginner-guide",
      keywords: ["Mistfall Hunter beginner guide", "Mistfall Hunter how to play", "Mistfall Hunter tips", "Mistfall Hunter extraction guide", "Mistfall Hunter new player guide"]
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
      title: "Mistfall Hunter Tier List (June 2026) — Best Classes for Solo, PvE, PvP & Teams",
      description:
        "The definitive Mistfall Hunter class tier list based on June 2026 Open Beta data. S-tier to C-tier rankings with separate ratings for beginner, solo, team, and PvP. Sorcerer #1 overall, Shadowstrix #1 PvP, Blackarrow #1 solo.",
      canonicalPath: "/classes/tier-list",
      keywords: ["Mistfall Hunter tier list", "Mistfall Hunter best class", "Mistfall Hunter best solo class", "Mistfall Hunter best PvP class", "Mistfall Hunter class rankings"]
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
  "tracing-the-trail": {
    slug: "news/tracing-the-trail",
    locale: "en",
    title: "How to Complete Tracing the Trail in Mistfall Hunter — Full Quest Guide",
    summary:
      "Step-by-step walkthrough for the Tracing the Trail quest in Mistfall Hunter: Pip's Hallowgrove investigation, designated location, objective markers, and completion rewards.",
    quickAnswer:
      "Tracing the Trail is an early-game quest given by Pip in Hallowgrove. Go to the designated investigation spot on your map (blue waypoint), interact with the clues, defeat any corrupted enemies guarding the area, and return to Pip. Bring a beginner-friendly build and extract after completing the objective.",
    wordTarget: "1500-2200 words",
    updatedAt: "2026-06-26",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This quest guide uses community walkthrough data from June 2026 Open Beta, nerdschalk.com quest documentation, and official quest structure information.",
    firstScreenAnswer:
      "Talk to Pip in Hallowgrove → check your map for the blue objective marker → navigate to the designated investigation location → interact with clues and defeat corrupted enemies → return to Pip → extract to complete the quest.",
    heroImage: mediaRecords.hallowgroveEnvironment,
    intentLinks: [
      {
        intent: "start",
        label: "Where does the quest start?",
        href: "#quest-start",
        description: "Find Pip and accept Tracing the Trail in Hallowgrove."
      },
      {
        intent: "location",
        label: "Where is the designated location?",
        href: "#finding-the-designated-location",
        description: "Use the blue waypoint marker and map to reach the objective."
      },
      {
        intent: "enemies",
        label: "What enemies should I expect?",
        href: "#enemies-and-combat",
        description: "Corrupted enemies guard the investigation area — prepare accordingly."
      },
      {
        intent: "build",
        label: "What build should I bring?",
        href: "/builds/mercenary-beginner-build",
        description: "Use a beginner-friendly build — this is an early quest, not a boss fight."
      }
    ],
    sections: [
      {
        heading: "Quest Start",
        body:
          "Tracing the Trail begins when you speak to Pip in Hallowgrove. Pip is an NPC quest-giver who asks you to investigate a designated location on the map. This quest serves as an introduction to how objective-based quests work in Mistfall Hunter — you accept the quest, deploy into Hallowgrove, complete the objective, and extract to turn it in."
      },
      {
        heading: "Finding the Designated Location",
        body:
          "After accepting the quest, open your map (default key: M). A blue waypoint marker will appear indicating the investigation location. The designated spot is typically in a forest clearing with ruined structures. Navigate carefully — Hallowgrove is a beginner map but other players may be farming or questing in the same area. Move along forest edges rather than open roads to stay less visible."
      },
      {
        heading: "Enemies and Combat",
        body:
          "The investigation area is guarded by corrupted enemies (PvE). These are standard early-game monsters — not bosses. Expect 3-5 corrupted enemies around the objective. Use a beginner-friendly class like Mercenary (Sword and Shield) or Blackarrow (Longbow for ranged safety). Clear the enemies before interacting with the investigation clues, as interacting locks you in a short animation that leaves you vulnerable.",
        bullets: [
          "Clear enemies FIRST, then interact with objective.",
          "Watch for other players — quest zones attract PvP opportunists.",
          "Bring at least 3 healing potions (Spring Horn, R key).",
          "If another team arrives, reposition or extract — the quest isn't worth a lost kit."
        ]
      },
      {
        heading: "Completing the Investigation",
        body:
          "Once the area is clear, interact with the glowing investigation spots. These are usually ruined artifacts, disturbed earth, or corrupted remains. Interact with each clue until the quest objective updates. The interaction takes a few seconds per clue — stay alert for approaching players during this vulnerable window."
      },
      {
        heading: "Returning to Pip",
        body:
          "After investigating all clues, your quest log updates to 'Return to Pip.' You must EXTRACT from Hallowgrove to complete the quest — the quest does not auto-complete in the field. Find a Return Chime or fixed extraction point and leave the map. Once back at camp, speak to Pip to turn in the quest and receive your reward."
      },
      {
        heading: "Recommended Build for Tracing the Trail",
        body:
          "This is an early quest, not a boss fight. Use a cheap, forgiving build. The Mercenary Beginner Build (Sword and Shield with Bulwark affix) is ideal because it lets you survive mistakes while learning the investigation mechanics. Blackarrow Solo Build is a good alternative if you prefer ranged scouting to avoid PvP near the objective."
      },
      {
        heading: "Common Mistakes to Avoid",
        body:
          "The most common mistake is interacting with clues before clearing enemies. You'll take free damage during the animation and may die. Second: staying after the quest objective is complete — extract immediately. Third: bringing expensive gear — this is a learning quest, not a high-stakes run.",
        bullets: [
          "Clear enemies before interacting with investigation spots.",
          "Extract immediately after quest objective updates to 'Return to Pip.'",
          "Use cheap gear — this is an early quest.",
          "Avoid PvP near the objective unless forced to defend."
        ]
      }
    ],
    checklists: [
      {
        title: "Tracing the Trail Quest Checklist",
        items: [
          "Accept the quest from Pip in Hallowgrove camp.",
          "Deploy into Hallowgrove with a beginner-friendly build.",
          "Open map and locate the blue waypoint marker.",
          "Navigate along forest edges to avoid unnecessary PvP.",
          "Clear corrupted enemies around the investigation area.",
          "Interact with all investigation clues.",
          "Extract from Hallowgrove (find Return Chime or fixed exit).",
          "Return to Pip at camp to complete the quest."
        ]
      }
    ],
    tables: [
      {
        title: "Tracing the Trail — Quick Reference",
        columns: ["Step", "Action", "Location", "Watch For"],
        rows: [
          ["1", "Talk to Pip", "Hallowgrove camp", "Accept the quest before deploying."],
          ["2", "Deploy to Hallowgrove", "Map selection", "Choose a beginner-friendly build."],
          ["3", "Navigate to blue waypoint", "Hallowgrove map", "Other players may be farming nearby."],
          ["4", "Clear corrupted enemies", "Investigation area", "3-5 enemies — clear before interacting."],
          ["5", "Interact with clues", "Investigation area", "Stay alert during interaction animation."],
          ["6", "Extract from map", "Extraction point", "Find Return Chime or fixed exit."],
          ["7", "Return to Pip", "Camp", "Quest completes on turn-in."]
        ]
      }
    ],
    commonMistakes: [
      "Interacting with clues before clearing enemies — you take damage during the animation.",
      "Staying to farm after quest objective is complete — extract and turn in.",
      "Bringing expensive gear to a learning quest.",
      "Fighting other players over the quest zone — the quest isn't worth a lost kit."
    ],
    relatedLinks: [
      {label: "Beginner Guide", href: "/beginner-guide"},
      {label: "Mercenary Beginner Build", href: "/builds/mercenary-beginner-build"},
      {label: "Hallowgrove Map", href: "/maps/hallowgrove"},
      {label: "Extraction Basics", href: "/beginner-guide#extraction-basics"}
    ],
    faqs: [
      {
        question: "Where is the designated location in Hallowgrove?",
        answer:
          "After accepting the quest from Pip, open your map. A blue waypoint marker shows the exact location. It's typically in a forest clearing with ruined structures — follow the marker, not memory."
      },
      {
        question: "Can I complete Tracing the Trail solo?",
        answer:
          "Yes — Tracing the Trail is designed as an early solo-friendly quest. Use a beginner build (Mercenary recommended) and the corrupted enemies are manageable alone."
      },
      {
        question: "What happens if I die during the quest?",
        answer:
          "If you die, you lose the gear you brought into the run. The quest progress resets — you'll need to accept it again from Pip and re-deploy. This is why cheap gear is recommended."
      }
    ],
    seo: {
      title: "How to Complete Tracing the Trail in Mistfall Hunter — Step-by-Step Quest Guide (2026)",
      description:
        "Complete walkthrough for the Tracing the Trail quest in Mistfall Hunter: find Pip, locate the Hallowgrove designated investigation spot, clear corrupted enemies, interact with clues, extract, and turn in. Step-by-step with map tips and build recommendations.",
      canonicalPath: "/news/tracing-the-trail",
      keywords: ["Mistfall Hunter Tracing the Trail", "Mistfall Hunter quest guide", "Mistfall Hunter Hallowgrove investigation", "Mistfall Hunter Pip quest", "Mistfall Hunter designated location"]
    }
  },
  "the-way-out": {
    slug: "news/the-way-out",
    locale: "en",
    title: "How to Complete The Way Out in Mistfall Hunter — Return Chime Quest Guide",
    summary:
      "Step-by-step walkthrough for The Way Out quest: find the Return Chime location, activate the Soul Tree, summon and defeat the Returner Woodling, and extract safely.",
    quickAnswer:
      "The Way Out teaches the core extraction mechanic. Locate a Return Chime (blue icon on mini-map after a few minutes), interact with the Soul Tree to summon the Returner Woodling mini-boss, defeat it within ~1 minute to obtain the Soul of Return, then ring the bell and defend for ~30 seconds to extract.",
    wordTarget: "1500-2200 words",
    updatedAt: "2026-06-26",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This quest guide uses community walkthrough data from June 2026 Open Beta, nerdschalk.com quest documentation, and official extraction mechanics.",
    firstScreenAnswer:
      "Wait for Return Chime icon on mini-map → go to the marked location → interact with Soul Tree → defeat Returner Woodling within 1 minute → collect Soul of Return → ring the bell → defend for 30 seconds → extract successfully.",
    heroImage: mediaRecords.hallowgroveEnvironment,
    intentLinks: [
      {
        intent: "chime",
        label: "Where is the Return Chime?",
        href: "#finding-the-return-chime",
        description: "The blue chime icon appears on your mini-map after a few minutes in the match."
      },
      {
        intent: "boss",
        label: "How do I defeat the Returner Woodling?",
        href: "/bosses/returner-woodling",
        description: "Full guide for the extraction-linked mini-boss."
      },
      {
        intent: "defend",
        label: "How do I survive the extraction channel?",
        href: "#defending-the-extraction",
        description: "The 30-second bell defense is the most dangerous part."
      }
    ],
    sections: [
      {
        heading: "Finding the Return Chime",
        body:
          "After a few minutes in any map, a blue Return Chime icon appears on your mini-map at a random location. This is your extraction opportunity. The chime location is the same for all players in the match, making it a potential PvP hotspot. Approach cautiously — scout the area before committing to the extraction sequence."
      },
      {
        heading: "Activating the Soul Tree",
        body:
          "At the Return Chime location, you'll find a Soul Tree. Interact with it to begin the extraction sequence. This summons the Returner Woodling mini-boss. You have approximately one minute to defeat it. The fight is not extremely difficult, but you are vulnerable to other players during this window."
      },
      {
        heading: "Defeating the Returner Woodling",
        body:
          "The Returner Woodling is a mini-boss with telegraphed attacks. Use a build with recovery options. Block or dodge its telegraphed swings, then punish during its recovery animation. Mercenary with Sword and Shield is safest. After defeating it, you receive the Soul of Return — your extraction ticket.",
        bullets: [
          "Watch for telegraphed attacks — the Woodling's animations are slow but punishing.",
          "Block or dodge, then punish during recovery windows.",
          "Do NOT fight other players during this phase — focus the Woodling.",
          "If a team arrives, disengage — you can find another Return Chime later."
        ]
      },
      {
        heading: "Defending the Extraction",
        body:
          "After defeating the Woodling, ring the bell to begin the extraction channel. You must defend the area for approximately 30 seconds while the portal opens. This is the most dangerous part — other players can hear the bell and may rush to contest. Stay near cover, use defensive abilities, and do not chase enemies away from the extraction zone."
      },
      {
        heading: "Recommended Build for The Way Out",
        body:
          "This quest teaches extraction — use a survivable build. Mercenary (Sword and Shield with Bulwark) is ideal for the Woodling fight and the 30-second defense. Blackarrow can work if you prefer scouting the chime area before committing. Do NOT attempt this with a fragile build on your first try."
      },
      {
        heading: "Common Mistakes",
        body:
          "The #1 mistake is engaging other players during the Woodling fight — you have limited time to kill the boss and every second matters. #2: leaving the extraction zone during the 30-second channel — the portal closes if you step out. #3: staying to fight after the portal opens — leave immediately.",
        bullets: [
          "Focus the Woodling — do not chase PvP during the 1-minute timer.",
          "Stay in the extraction zone during the 30-second channel.",
          "Extract immediately when the portal opens — do not stay for loot.",
          "Use a forgiving build with recovery options."
        ]
      }
    ],
    checklists: [
      {
        title: "The Way Out Quest Checklist",
        items: [
          "Deploy with a survivable build (Mercenary recommended).",
          "Wait for the blue Return Chime icon on your mini-map.",
          "Scout the chime area before approaching.",
          "Interact with the Soul Tree to summon the Returner Woodling.",
          "Defeat the Returner Woodling within the time limit.",
          "Collect the Soul of Return.",
          "Ring the bell and defend for 30 seconds.",
          "Enter the extraction portal as soon as it opens."
        ]
      }
    ],
    tables: [
      {
        title: "The Way Out — Extraction Sequence",
        columns: ["Phase", "Action", "Duration", "Danger Level", "Key Threat"],
        rows: [
          ["1. Locate", "Find Return Chime on mini-map", "As needed", "Medium", "Other players also heading to chime"],
          ["2. Approach", "Scout area, clear nearby enemies", "1-2 minutes", "Medium", "Ambushes near chime location"],
          ["3. Summon", "Interact with Soul Tree", "~5 seconds", "Low", "Vulnerable during interaction"],
          ["4. Fight", "Defeat Returner Woodling", "~60 seconds", "High", "Other players attracted by the fight"],
          ["5. Ring", "Ring bell to start extraction", "~3 seconds", "Medium", "Bell sound attracts players"],
          ["6. Defend", "Defend extraction zone", "~30 seconds", "Very High", "Players rushing to contest extraction"],
          ["7. Extract", "Enter portal", "Instant", "None", "Exit successfully"]
        ]
      }
    ],
    commonMistakes: [
      "Engaging PvP during the Woodling fight — you have limited time.",
      "Leaving the extraction zone during the 30-second channel.",
      "Staying to loot after the portal opens.",
      "Attempting with a fragile build on the first try."
    ],
    relatedLinks: [
      {label: "Returner Woodling Boss Guide", href: "/bosses/returner-woodling"},
      {label: "Beginner Guide", href: "/beginner-guide"},
      {label: "Mercenary Beginner Build", href: "/builds/mercenary-beginner-build"},
      {label: "Extraction Basics", href: "/beginner-guide#extraction-basics"}
    ],
    faqs: [
      {
        question: "How long does it take for the Return Chime to appear?",
        answer:
          "The Return Chime icon typically appears on your mini-map after 3-5 minutes in the match. The exact timing varies — keep an eye on your map."
      },
      {
        question: "Can other players steal my Soul of Return?",
        answer:
          "No — the Soul of Return is bound to you once you defeat the Returner Woodling. However, other players can kill you during the bell-ringing 30-second defense and prevent your extraction."
      },
      {
        question: "What happens if I fail to defeat the Woodling in time?",
        answer:
          "The Soul Tree resets and the Return Chime disappears. You'll need to find another Return Chime location on the map. There are typically 2-3 chimes per match."
      }
    ],
    seo: {
      title: "How to Complete The Way Out in Mistfall Hunter — Return Chime & Extraction Guide (2026)",
      description:
        "Complete walkthrough for The Way Out quest: find Return Chime location, activate Soul Tree, defeat Returner Woodling, obtain Soul of Return, ring the bell, defend for 30 seconds, and extract. Step-by-step with timing and build tips.",
      canonicalPath: "/news/the-way-out",
      keywords: ["Mistfall Hunter The Way Out", "Mistfall Hunter Return Chime", "Mistfall Hunter extraction quest", "Mistfall Hunter Soul of Return", "Mistfall Hunter how to extract"]
    }
  },
  "digging-deeper": {
    slug: "news/digging-deeper",
    locale: "en",
    title: "How to Complete Digging Deeper in Mistfall Hunter — Hallowgrove Designated Location Guide",
    summary:
      "Step-by-step walkthrough for the Digging Deeper quest: investigate the Hallowgrove designated location, find buried clues, deal with tougher corrupted enemies, and extract safely.",
    quickAnswer:
      "Digging Deeper is a follow-up investigation quest in Hallowgrove. After accepting from Pip, navigate to a new designated location (different from Tracing the Trail), defeat stronger corrupted enemies, dig up buried clues, and extract. Bring a mid-tier build — the enemies are tougher than Tracing the Trail.",
    wordTarget: "1500-2000 words",
    updatedAt: "2026-06-26",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This quest guide uses community walkthrough data from June 2026 Open Beta, nerdschalk.com and xboxplay.games quest documentation.",
    firstScreenAnswer:
      "Accept Digging Deeper from Pip → deploy to Hallowgrove → follow blue waypoint to new designated location → clear stronger corrupted enemies → use the dig interaction at marked spots → extract and return to Pip to complete.",
    heroImage: mediaRecords.hallowgroveEnvironment,
    intentLinks: [
      {
        intent: "start",
        label: "How do I start Digging Deeper?",
        href: "#quest-start",
        description: "Talk to Pip after completing Tracing the Trail."
      },
      {
        intent: "enemies",
        label: "What makes this quest harder?",
        href: "#stronger-enemies",
        description: "Enemies are tougher than Tracing the Trail — bring better gear."
      },
      {
        intent: "build",
        label: "What gear should I bring?",
        href: "/builds/mercenary-beginner-build",
        description: "Mid-tier build recommended — this is not a beginner quest anymore."
      }
    ],
    sections: [
      {
        heading: "Quest Start",
        body:
          "Digging Deeper becomes available from Pip after completing Tracing the Trail. This is a follow-up investigation that sends you deeper into Hallowgrove. The quest structure is similar but the enemies are stronger and the designated location is in a more dangerous part of the map."
      },
      {
        heading: "Stronger Enemies",
        body:
          "Unlike Tracing the Trail, Digging Deeper spawns stronger corrupted enemies around the investigation site. These enemies have more health, hit harder, and may include elite variants. A beginner build with white gear may struggle — bring at least blue gear with defensive affixes (Stoic recommended). Clear all enemies before digging."
      },
      {
        heading: "Finding and Digging at the Location",
        body:
          "The designated location is marked by a blue waypoint on your map. Once you arrive, you'll see glowing dig spots on the ground (different from Tracing the Trail's interaction clues). Use the dig interaction at each marked spot. The digging animation is longer than Tracing the Trail's clues — you're vulnerable for 3-5 seconds per dig."
      },
      {
        heading: "Extraction and Turn-In",
        body:
          "After digging up all clues, your quest updates to return to Pip. Extract from Hallowgrove (Return Chime or fixed exit) and speak to Pip at camp to complete. The quest reward is better than Tracing the Trail — expect Gyldenblod and possibly a gear piece."
      },
      {
        heading: "Recommended Build",
        body:
          "Bring a mid-tier build — Mercenary with blue Sword and Shield (Bulwark + Stoic) or Blackarrow with blue Longbow (Ranged + Seeker). Do not attempt with white/green beginner gear unless you're confident in your combat skills. The enemies hit hard enough to punish undergeared players."
      }
    ],
    checklists: [
      {
        title: "Digging Deeper Quest Checklist",
        items: [
          "Complete Tracing the Trail first (prerequisite).",
          "Accept Digging Deeper from Pip.",
          "Bring blue gear or better — enemies are tougher.",
          "Deploy to Hallowgrove and locate the blue waypoint.",
          "Clear ALL enemies before starting to dig.",
          "Dig at each marked spot (vulnerable during animation).",
          "Extract from Hallowgrove.",
          "Return to Pip for quest reward."
        ]
      }
    ],
    commonMistakes: [
      "Bringing beginner gear — these enemies are stronger than Tracing the Trail.",
      "Starting to dig before clearing all enemies.",
      "Staying to farm after quest completion.",
      "Underestimating the enemy damage output."
    ],
    relatedLinks: [
      {label: "Tracing the Trail Quest", href: "/news/tracing-the-trail"},
      {label: "Beginner Guide", href: "/beginner-guide"},
      {label: "Mercenary Beginner Build", href: "/builds/mercenary-beginner-build"},
      {label: "Hallowgrove Map", href: "/maps/hallowgrove"}
    ],
    faqs: [
      {
        question: "Do I need to complete Tracing the Trail first?",
        answer:
          "Yes — Digging Deeper is a follow-up quest from Pip that unlocks after completing Tracing the Trail."
      },
      {
        question: "What gear level is recommended for Digging Deeper?",
        answer:
          "At least blue gear with defensive affixes. The enemies are stronger than Tracing the Trail and white/green gear may not provide enough survivability."
      }
    ],
    seo: {
      title: "How to Complete Digging Deeper in Mistfall Hunter — Hallowgrove Guide (2026)",
      description:
        "Complete walkthrough for the Digging Deeper quest: find the Hallowgrove designated location, defeat stronger corrupted enemies, dig up clues, extract, and turn in to Pip. Build recommendations and enemy preparation tips.",
      canonicalPath: "/news/digging-deeper",
      keywords: ["Mistfall Hunter Digging Deeper", "Mistfall Hunter Hallowgrove designated location", "Mistfall Hunter quest guide", "Mistfall Hunter Pip quest", "Mistfall Hunter dig quest"]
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
