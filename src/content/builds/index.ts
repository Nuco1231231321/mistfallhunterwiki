import {mediaRecords} from "@/content/media";
import type {BuildPage} from "@/lib/types";

export const buildPages: BuildPage[] = [
  {
    slug: "mercenary-beginner-build",
    locale: "en",
    classSlug: "mercenary",
    title: "Mercenary Beginner Build",
    summary:
      "A stable learning build for early extraction runs, built around defensive melee choices and simple priority rules.",
    quickAnswer:
      "Use this build when you are still learning extraction and want a forgiving melee setup. The goal is not maximum damage; the goal is to survive short trades, learn boss timing, and leave once the route has value.",
    wordTarget: "1400-2000 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses current class roles and public game information. Exact skill values, gear rolls, and affix numbers should be added only after launch-version data is stable.",
    imageSlots: [
      {
        title: "Mercenary Build Context",
        description:
          "Official Mercenary artwork anchors the defensive frontline build direction and early extraction advice.",
        image: mediaRecords.mercenaryArt
      },
      {
        title: "Beginner Route Context",
        description:
          "Official route imagery supports the build's focus on safe movement, controlled fights, and leaving with value.",
        image: mediaRecords.undergroundRoute
      }
    ],
    roleType: "beginner",
    difficulty: "Beginner-friendly",
    coreLoop:
      "Hold space with defensive tools, take short trades, avoid overcommitting before extraction information is clear, and upgrade only gear you can afford to risk.",
    tables: [
      {
        title: "Mercenary Beginner Loadout",
        columns: ["Slot", "Priority", "Why It Matters"],
        rows: [
          ["Primary weapon", "Sword and Shield", "Gives the clearest defensive learning path."],
          ["Secondary weapon", "War Hammer", "Adds heavier punish options when openings are safe."],
          ["Gear", "Survivability first", "Helps you survive mistakes while learning routes."],
          ["Affixes", "Damage reduction, stamina support, melee consistency", "Supports short trades and safer resets."],
          ["Route choice", "Low-risk objectives", "Lets you practice extraction without overloading the run."]
        ]
      },
      {
        title: "Mercenary Rotation Table",
        columns: ["Moment", "Action", "Avoid"],
        rows: [
          ["Before contact", "Scout the route and decide whether the fight protects the objective.", "Walking into a fight just because you can block."],
          ["Opening trade", "Use safe melee pressure and defensive timing.", "Heavy commitment before reading enemy response."],
          ["After trade", "Reset, block, or reposition.", "Chasing through unknown space."],
          ["After objective", "Extract with value.", "Staying for one more fight."]
        ]
      }
    ],
    checklists: [
      {
        title: "Mercenary Beginner Build Checklist",
        items: [
          "Use defensive tools before trying to win long trades.",
          "Keep route objective simple.",
          "Avoid chasing ranged targets into unknown space.",
          "Upgrade slowly and keep a cheap fallback kit."
        ]
      }
    ],
    earlyGame:
      "Early runs should be about learning how long you can safely trade, when to reset, and how soon a route becomes worth extracting. Use cheaper gear and treat every death as route feedback.",
    midGame:
      "Once the class feels stable, start adding heavier weapon pressure or better defensive gear. Do not change every slot at once; upgrade the part of the build that solves the problem you keep having.",
    lateGame:
      "Late-game versions of this build should become more specialized for boss prep, team frontline play, or safer resource farming. Keep a lower-risk version for learning new maps.",
    matchupTips: [
      "Against ranged pressure, move only when the route gives cover or an exit.",
      "Against burst classes, force shorter trades and reset before the second engage.",
      "Against bosses, value timing and recovery over greed."
    ],
    resourceNeeds: ["Defensive gear upgrades", "Weapon consistency pieces", "Affixes that support stamina and damage reduction"],
    commonMistakes: [
      "Using defensive gear as permission to overstay.",
      "Opening every fight with a heavy commitment.",
      "Upgrading gear before learning the route.",
      "Ignoring extraction once the objective is complete."
    ],
    skillPriority: ["Defensive uptime", "Reliable melee pressure", "Escape or recovery options"],
    attributePriority: ["Survivability", "Stamina economy", "Melee consistency"],
    weaponPriority: ["Sword and Shield", "War Hammer"],
    gearPriority: ["Defensive gear", "Low-risk early upgrades", "Extractable value over perfect stats"],
    affixPriority: ["Damage reduction", "Stamina support", "Melee consistency"],
    rotation: ["Scout before committing", "Open with safe pressure", "Block or disengage after trades", "Extract before greed overtakes route safety"],
    strengths: ["Simple role", "Good learning path", "Lower execution burden"],
    weaknesses: ["Limited ranged pressure", "Can be punished by fast disengage tools"],
    counterplay: ["Avoid chasing ranged targets without route control", "Reset if a fight pulls additional players"],
    alternatives: ["Blackarrow Solo Build", "Seer Trio Support Build"],
    updatedAt: "2026-06-23",
    patchVersion: "Pre-launch planning",
    seo: {
      title: "Mistfall Hunter Mercenary Beginner Build - Skills, Weapons and Gear",
      description:
        "Use this Mistfall Hunter Mercenary beginner build for early extraction runs, defensive weapon priorities, gear planning, rotations, and patch-aware notes.",
      canonicalPath: "/builds/mercenary-beginner-build",
      keywords: ["Mistfall Hunter Mercenary build", "Mistfall Hunter beginner build", "Mistfall Hunter Mercenary beginner"]
    },
    faqs: [
      {
        question: "Is this Mercenary build final?",
        answer:
          "No. Treat it as a safe starting route before launch-version numbers are stable. Recheck the page after balance patches, weapon changes, or new boss data."
      }
    ],
    relatedLinks: [
      {label: "Mercenary", href: "/classes/mercenary"},
      {label: "Weapons", href: "/weapons"},
      {label: "Beginner Guide", href: "/beginner-guide"}
    ]
  },
  {
    slug: "blackarrow-solo-build",
    locale: "en",
    classSlug: "blackarrow",
    title: "Blackarrow Solo Build",
    summary:
      "A range-first solo build direction for scouting, safer route selection, and avoiding unnecessary extraction fights.",
    quickAnswer:
      "Use this build when you play alone and need range, scouting, and disengage options. The build is strongest when it prevents bad fights rather than trying to win every fight.",
    wordTarget: "1400-2000 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses current class roles and public game information. Exact bow values, trap values, and route timings should be added after launch-version testing.",
    imageSlots: [
      {
        title: "Blackarrow Solo Context",
        description:
          "Official Blackarrow artwork anchors the ranged scouting and solo route advice in this build.",
        image: mediaRecords.blackarrowArt
      },
      {
        title: "Open Route Context",
        description:
          "Official environment imagery supports the build's emphasis on sightlines, exit planning, and disengage decisions.",
        image: mediaRecords.hallowgroveEnvironment
      }
    ],
    roleType: "solo",
    difficulty: "Intermediate",
    coreLoop:
      "Use range to scout, tag safe targets, avoid forced close-range trades, and exit when route risk rises.",
    tables: [
      {
        title: "Blackarrow Solo Loadout",
        columns: ["Slot", "Priority", "Why It Matters"],
        rows: [
          ["Primary weapon", "Longbow", "Lets you scout and open fights before committing."],
          ["Gear", "Mobility-friendly survivability", "Keeps exits available during bad rotations."],
          ["Affixes", "Ranged pressure and movement support", "Improves safe openings and resets."],
          ["Route choice", "Open sightlines and early exits", "Prevents close-range collapses."],
          ["Objective", "Scout, farm, extract", "Keeps solo runs focused and recoverable."]
        ]
      },
      {
        title: "Solo Route Decision Table",
        columns: ["Situation", "Best Action", "Why"],
        rows: [
          ["You see a team first", "Avoid or reposition", "Solo value comes from information advantage."],
          ["A target is isolated", "Open from range only if an exit exists", "Winning the first hit is not enough without a reset."],
          ["Inventory has route value", "Extract", "Solo greed is the easiest way to lose progress."],
          ["Fight enters tight space", "Disengage", "The build loses value when range disappears."]
        ]
      }
    ],
    earlyGame:
      "Use early runs to learn sightlines, sound cues, and extraction timing. Do not measure the build by kills; measure it by how often you leave with the route objective.",
    midGame:
      "Begin adding gear that improves ranged consistency or movement once routes feel familiar. Keep your kit light enough that you can leave a bad fight without hesitation.",
    lateGame:
      "Late versions can lean into PvP picks or safer farming, but the core rule remains the same: scout first, fight second, extract before the map collapses.",
    matchupTips: [
      "Avoid tight spaces against melee pressure.",
      "Force enemies to cross distance before committing.",
      "Leave if a team identifies your position and starts collapsing."
    ],
    resourceNeeds: ["Longbow upgrades", "Movement-support gear", "Affixes that reward ranged consistency"],
    commonMistakes: [
      "Taking fair close-range fights.",
      "Opening from range without an extraction path.",
      "Staying after the solo route already paid off.",
      "Building only for damage and ignoring movement."
    ],
    skillPriority: ["Scouting value", "Ranged pressure", "Disengage tools"],
    attributePriority: ["Mobility", "Ranged consistency", "Survivability"],
    weaponPriority: ["Longbow"],
    gearPriority: ["Mobility-friendly gear", "Low-noise upgrades", "Route safety over raw damage"],
    affixPriority: ["Ranged damage", "Movement support", "Survival value"],
    rotation: ["Scout route", "Open at range", "Reposition before melee collapse", "Extract after objective completion"],
    strengths: ["Good solo safety", "Strong scouting identity", "Flexible route control"],
    weaknesses: ["Close-range pressure is dangerous", "Requires map awareness"],
    counterplay: ["Do not fight in tight spaces without escape routes", "Leave if a team collapses your lane"],
    alternatives: ["Mercenary Beginner Build"],
    updatedAt: "2026-06-23",
    patchVersion: "Pre-launch planning",
    seo: {
      title: "Mistfall Hunter Blackarrow Solo Build - Weapons, Skills and Route Tips",
      description:
        "Use this Mistfall Hunter Blackarrow solo build for ranged scouting, route safety, weapon priorities, skill priorities, and extraction planning.",
      canonicalPath: "/builds/blackarrow-solo-build",
      keywords: ["Mistfall Hunter Blackarrow build", "Mistfall Hunter solo build", "Mistfall Hunter best solo class"]
    },
    relatedLinks: [
      {label: "Blackarrow", href: "/classes/blackarrow"},
      {label: "Maps", href: "/maps"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  },
  {
    slug: "seer-trio-support-build",
    locale: "en",
    classSlug: "seer",
    title: "Seer Trio Support Build",
    summary:
      "A support build direction for coordinated teams that need sustain, recovery windows, and safer boss preparation.",
    quickAnswer:
      "Use this build when you play with a team and want to stabilize fights. Seer support is strongest when teammates understand your recovery windows and stay close enough to benefit from them.",
    wordTarget: "1200-1800 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses current class role information and avoids unsupported healing, shield, or cooldown numbers until launch-version data is stable.",
    imageSlots: [
      {
        title: "Seer Support Context",
        description:
          "Official Seer artwork anchors the support timing, sustain, and trio coordination advice.",
        image: mediaRecords.seerArt
      },
      {
        title: "Team Route Context",
        description:
          "Official dungeon route imagery supports the build's focus on grouping, recovery windows, and extraction together.",
        image: mediaRecords.undergroundRoute
      }
    ],
    roleType: "trio",
    difficulty: "Intermediate",
    coreLoop:
      "Stay positioned behind frontline pressure, preserve recovery tools for team fights, and link support windows to extraction or boss objectives.",
    tables: [
      {
        title: "Seer Trio Support Loadout",
        columns: ["Slot", "Priority", "Why It Matters"],
        rows: [
          ["Primary focus", "Support uptime", "The team needs recovery when pressure spikes."],
          ["Weapon path", "Stardust Focus / Elemental Staff", "Keeps Seer useful while maintaining safer spacing."],
          ["Gear", "Survivability and cooldown support", "A support player cannot help if isolated or deleted early."],
          ["Affixes", "Cooldown value, support uptime, mitigation", "Improves recovery windows and team stability."],
          ["Team role", "Stay behind frontline", "Prevents Seer from taking the first collapse."]
        ]
      },
      {
        title: "Support Timing Table",
        columns: ["Moment", "Use Support When", "Avoid"],
        rows: [
          ["Before boss pressure", "Team is grouped and ready to commit", "Using recovery tools while split."],
          ["During PvP collapse", "Enemy commits and teammates can counter-pressure", "Spending tools before the enemy commits."],
          ["During extraction", "Team must cross danger together", "Splitting away from the route."],
          ["After failed engage", "Reset the team and leave", "Trying to restart a lost fight."]
        ]
      }
    ],
    earlyGame:
      "Early Seer support should focus on positioning. Stay behind the player taking first contact and do not spend recovery tools before the fight actually demands them.",
    midGame:
      "As the team improves, begin planning support windows around bosses, extraction crossings, and PvP counter-pressure. Communicate when tools are ready and when the team should reset.",
    lateGame:
      "Late versions of the build should specialize around team goals: boss consistency, defensive PvP, or extraction safety. The best Seer build is the one the team understands.",
    matchupTips: [
      "Against burst pressure, hold tools until the enemy commits.",
      "Against boss pressure, keep the team grouped before support windows.",
      "Against ranged teams, do not stand in open lanes just to reach a teammate."
    ],
    resourceNeeds: ["Support gear", "Cooldown-support affixes", "Survival stats for bad collapses"],
    commonMistakes: [
      "Standing in front of the frontline.",
      "Using recovery tools too early.",
      "Splitting from teammates during extraction.",
      "Building like a solo damage class and losing the support identity."
    ],
    skillPriority: ["Team sustain", "Recovery windows", "Utility timing"],
    attributePriority: ["Survivability", "Support uptime", "Positioning safety"],
    weaponPriority: ["Stardust Focus", "Elemental Staff"],
    gearPriority: ["Support gear", "Cooldown support", "Survival stats"],
    affixPriority: ["Cooldown value", "Support uptime", "Damage mitigation"],
    rotation: ["Track team health", "Hold utility until pressure spikes", "Reset after support window", "Extract with team rather than split"],
    strengths: ["Team value", "Boss prep value", "Sustain identity"],
    weaknesses: ["Lower solo pressure", "Needs coordination"],
    counterplay: ["Avoid being isolated", "Do not spend recovery tools before the enemy commits"],
    alternatives: ["Mercenary Beginner Build"],
    updatedAt: "2026-06-23",
    patchVersion: "Pre-launch planning",
    seo: {
      title: "Mistfall Hunter Seer Trio Support Build - Skills, Gear and Team Utility",
      description:
        "Use this Mistfall Hunter Seer support build for trio play, sustain priorities, skill timing, gear planning, and boss preparation.",
      canonicalPath: "/builds/seer-trio-support-build",
      keywords: ["Mistfall Hunter Seer build", "Mistfall Hunter support build", "Mistfall Hunter trio build"]
    },
    relatedLinks: [
      {label: "Seer", href: "/classes/seer"},
      {label: "Bosses", href: "/bosses"},
      {label: "Builds", href: "/builds"}
    ]
  },
  {
    slug: "withered-knight-solo-build",
    locale: "en",
    classSlug: "withered-knight",
    title: "Withered Knight Solo Build",
    summary:
      "A source-aware solo build direction for Withered Knight players who need commitment timing, affix planning, and extraction discipline.",
    quickAnswer:
      "Use this build direction if you want to test Withered Knight solo routes without pretending launch numbers are final. Prioritize survival, commitment control, affixes that support the class role, and extraction before greed.",
    wordTarget: "1400-2000 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses public Withered Knight visibility and source-tracked planning. Exact skills, combos, and affix values should be updated only after stable launch-version evidence exists.",
    intentLinks: [
      {
        intent: "loadout",
        label: "What should I prioritize first?",
        href: "#withered-knight-solo-loadout",
        description: "Start with the loadout table before changing gear or affixes."
      },
      {
        intent: "risk",
        label: "How do I avoid losing solo runs?",
        href: "#solo-commitment-rules",
        description: "Use the route decision table to avoid overcommitting after a good opening."
      },
      {
        intent: "class",
        label: "Read the class guide",
        href: "/classes/withered-knight",
        description: "Check role, strengths, weaknesses, and evidence notes before following the build."
      }
    ],
    imageSlots: [
      {
        title: "Withered Knight Solo Context",
        description:
          "Official trailer thumbnail anchors this build direction while exact launch values remain unstable.",
        image: mediaRecords.witheredKnightTrailer
      },
      {
        title: "Solo Route Context",
        description:
          "Dungeon route imagery supports the build's focus on planned commitment and extraction timing.",
        image: mediaRecords.undergroundRoute
      }
    ],
    roleType: "solo",
    difficulty: "Intermediate",
    coreLoop:
      "Enter with one route objective, take only fights that protect the route, commit when the opening is real, and extract once the build has secured value.",
    tables: [
      {
        title: "Withered Knight Solo Loadout",
        columns: ["Slot", "Priority", "Why It Matters"],
        rows: [
          ["Primary role", "Heavy defensive pressure", "Supports controlled solo trades without assuming final damage values."],
          ["Gear", "Survivability and reset safety", "Solo runs fail quickly when heavy commitment has no recovery plan."],
          ["Affixes", "Mitigation, stamina, role consistency", "Affixes should support the class plan rather than random damage chasing."],
          ["Route choice", "Short objective loops", "New class testing should not be combined with deep unknown routes."],
          ["Exit rule", "Extract after route value", "A successful test run only matters if the gear leaves with you."]
        ]
      },
      {
        title: "Solo Commitment Rules",
        columns: ["Situation", "Best Action", "Avoid"],
        rows: [
          ["You win the first trade", "Reset position before re-engaging", "Chasing into unknown space."],
          ["Enemy refuses close pressure", "Protect route objective or disengage", "Turning every ranged target into a chase."],
          ["Inventory has value", "Extract and bank progress", "Testing one more fight after the route paid off."],
          ["Build feels weak", "Review route and affixes first", "Changing every slot after one failed run."]
        ]
      }
    ],
    earlyGame:
      "Early Withered Knight runs should be cheap and repeatable. Learn how the class enters, resets, and exits fights before using expensive gear.",
    midGame:
      "Once the role feels stable, test affixes that support survivability and stamina economy. Upgrade one weakness at a time so you know what actually changed.",
    lateGame:
      "Late versions can lean into PvP pressure or boss prep, but only after route knowledge and launch-version class data are stable.",
    matchupTips: [
      "Do not chase ranged enemies without cover or exit control.",
      "Treat every heavy commitment as a route decision, not just a combat decision.",
      "Use map knowledge to avoid fighting in spaces where reset options disappear."
    ],
    resourceNeeds: ["Survival gear", "Role-support affixes", "Cheap test kits before rare upgrades"],
    commonMistakes: [
      "Assuming a new class is automatically top tier.",
      "Testing the class with gear you cannot afford to lose.",
      "Copying PvP builds for farming routes.",
      "Ignoring extraction after the test objective is complete."
    ],
    skillPriority: ["Commitment control", "Survival uptime", "Reset or recovery options"],
    attributePriority: ["Survivability", "Stamina economy", "Role consistency"],
    weaponPriority: ["Launch-version weapon data needed"],
    gearPriority: ["Cheap test kits", "Survival gear", "Affix-supported upgrades"],
    affixPriority: ["Mitigation", "Stamina support", "Class-role consistency"],
    rotation: ["Scout route", "Take only route-relevant fights", "Commit during a real opening", "Reset after value", "Extract when objective is complete"],
    strengths: ["Clear heavy-fighter interest", "Promising heavy solo identity", "Useful affix-planning candidate"],
    weaknesses: ["Exact class numbers are not stable", "Commitment mistakes can be expensive", "Needs route knowledge"],
    counterplay: ["Avoid overcommitting into unknown rotations", "Do not chase targets that pull you away from extraction"],
    alternatives: ["Mercenary Beginner Build", "Blackarrow Solo Build"],
    updatedAt: "2026-06-23",
    patchVersion: "Pre-launch planning",
    seo: {
      title: "Mistfall Hunter Withered Knight Solo Build - Affixes, Gear and Route Tips",
      description:
        "Use this Mistfall Hunter Withered Knight solo build direction for affix planning, gear priorities, route safety, and evidence-aware updates.",
      canonicalPath: "/builds/withered-knight-solo-build",
      keywords: ["Mistfall Hunter Withered Knight build", "Withered Knight solo build", "Mistfall Hunter solo build"]
    },
    faqs: [
      {
        question: "Is this Withered Knight solo build final?",
        answer:
          "No. It is a launch-window planning page based on public demand and class visibility. Exact skills and affixes need stable in-game evidence."
      }
    ],
    relatedLinks: [
      {label: "Withered Knight", href: "/classes/withered-knight"},
      {label: "Affixes", href: "/resources/affixes"},
      {label: "Maps", href: "/maps"}
    ]
  }
];
