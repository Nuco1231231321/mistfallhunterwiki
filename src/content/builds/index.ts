import {mediaRecords} from "@/content/media";
import type {BuildPage} from "@/lib/types";

export const buildPages: BuildPage[] = [
  {
    slug: "mercenary-beginner-build",
    locale: "en",
    classSlug: "mercenary",
    title: "Mercenary Beginner Build — Best Sword & Shield Setup for PvPvE Extraction",
    summary:
      "The definitive Mercenary beginner build with specific affixes (Bulwark, Stoic, Valor), talent choices, gear thresholds, and combat rotation. Proven in June 2026 Open Beta — blue gear viable, extracts consistently.",
    quickAnswer:
      "Use this build when you are learning extraction and want a forgiving melee setup. Core affix: Bulwark pushes block from 70% to 100% damage reduction. Key talents: Resilient Body, Rising to the Challenge, Stone Breaker Counter. Win condition: Block → build Will → Shield Dash stun → punish → extract.",
    wordTarget: "2500-3500 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses June 2026 Open Beta data from community testing, ggwtb.com, fandomwire.com, and official class information. Exact numbers may shift at launch — check patch notes for updates.",
    imageSlots: [
      {
        title: "Mercenary Sword & Shield Build",
        description:
          "Official Mercenary artwork showing the frontline tank role. This build centers on Sword & Shield with Bulwark affix for maximum block efficiency.",
        image: mediaRecords.mercenaryArt
      },
      {
        title: "Beginner Extraction Route",
        description:
          "Official underground route imagery. Mercenary beginner routes should focus on short loops, safe trades, and extracting after the first resource objective.",
        image: mediaRecords.undergroundRoute
      }
    ],
    roleType: "beginner",
    difficulty: "Beginner-friendly",
    coreLoop:
      "Block to build Will (Resilient Body talent) → Shield Dash to stun (Rising to the Challenge) → punish with Stone Breaker Slash → reset position → extract when route has value. Repeatable, safe, and teaches core extraction mechanics.",
    tables: [
      {
        title: "Mercenary Beginner Loadout — Full Gear Slots",
        columns: ["Slot", "Best Option", "Budget Alternative", "Why It Matters"],
        rows: [
          ["Primary Weapon", "Sword and Shield", "Any Blue Sword & Shield", "Shield gives 70% base block; Bulwark pushes it to 100%."],
          ["Secondary Weapon", "War Hammer", "Stick with primary", "War Hammer adds punish power once timing is learned."],
          ["Helmet", "Bulwark + Stoic affixes", "Any affix with damage reduction", "Bulwark is mandatory for the 100% block breakpoint."],
          ["Chest", "Stoic + Valor affixes", "Valor-only budget chest", "Stoic gives DR below 50% HP + heal at 30% HP."],
          ["Gloves", "Valor + Wrath affixes", "Valor-only budget gloves", "Valor scales damage, healing, and shielding."],
          ["Boots", "Resilience + Focus affixes", "Any movement support boots", "Resilience reduces CC duration; Focus helps stamina."],
          ["Accessory", "Seeker + Stoic affixes", "Any survivability accessory", "Seeker provides movement speed for positioning."]
        ]
      },
      {
        title: "Mercenary Affix Priority — Complete Ranking",
        columns: ["Priority", "Affix Name", "Effect", "Why It Matters for Beginners", "Source"],
        rows: [
          ["#1 (Mandatory)", "Bulwark", "Increases block damage reduction from 70% → 100%", "Makes you nearly immune to frontal damage while blocking. Single most important affix.", "ggwtb.com beta testing"],
          ["#2", "Stoic", "Damage reduction below 50% HP + heal at 30% HP", "Premium survival — saves runs when trades go wrong.", "Multiple beta sources"],
          ["#3", "Valor", "Scales damage, healing, and shielding output", "Best all-around stat — improves offense, defense, and sustain.", "Community consensus"],
          ["#4", "Wrath", "Increases damage when attacking recently-blocked targets", "Synergizes perfectly with block→punish playstyle.", "Beta player reports"],
          ["#5", "Resilience", "Reduces CC duration and pressure", "Important in PvP — prevents chain-CC deaths.", "PvP beta feedback"],
          ["#6", "Seeker", "Movement speed bonus", "Helps reposition after trades and reach extraction points.", "General recommendation"]
        ]
      },
      {
        title: "Mercenary Talent Build — Key Choices",
        columns: ["Talent", "Effect", "When to Take", "Notes"],
        rows: [
          ["Resilient Body", "Build Will (defensive resource) while blocking", "Always — this is core to the build", "Scales your defense the longer you block."],
          ["Rising to the Challenge", "Shield Dash applies stun on contact", "Always — enables the punish window", "Turn defensive blocking into offensive pressure."],
          ["Stone Breaker Counter", "Heavy counterattack after successful block", "Always — main damage dealer", "Punish enemies who overcommit into your block."],
          ["Shield Mastery", "Reduced stamina cost on block", "If stamina runs out during fights", "Optional but helpful for longer engagements."],
          ["Iron Will", "Increased max Will capacity", "Once core talents are secured", "Lets you hold block longer before needing to act."]
        ]
      },
      {
        title: "Mercenary Combat Rotation — Step by Step",
        columns: ["Step", "Action", "Input/Mechanic", "Why"],
        rows: [
          ["1. Scout", "Assess the fight before engaging", "Observe enemy class, weapons, positioning", "Block-commitment is wasted on fights you should avoid."],
          ["2. Block", "Hold block to bait enemy attack", "Hold block → Resilient Body builds Will", "You want them to swing first. Patience wins."],
          ["3. Stun", "Shield Dash through their attack", "Shield Dash → Rising to the Challenge stun", "Turns their aggression into your opening."],
          ["4. Punish", "Land Stone Breaker Counter", "Stone Breaker Slash during stun window", "Maximum damage during the guaranteed opening."],
          ["5. Reset", "Return to block stance or reposition", "Release pressure, check surroundings", "Do NOT chase. This is the #1 beginner mistake."],
          ["6. Extract", "Leave when inventory has value", "Head to extraction point", "A successful small haul beats a lost large one."]
        ]
      }
    ],
    checklists: [
      {
        title: "Mercenary Beginner Build Checklist — Before Every Run",
        items: [
          "Equip Sword and Shield with Bulwark affix (mandatory for 100% block).",
          "Check that Stoic and Valor affixes are on at least 2 gear pieces.",
          "Bring at least 6 healing potions (Spring Horn, bound to R key).",
          "Set ONE route objective: scout exits, farm materials, or practice boss timing.",
          "Use blue or green gear only — do NOT bring purple/gold gear on learning runs.",
          "Know the extraction point location before engaging any fight.",
          "Extract immediately after completing the objective. Do not stay for 'one more fight'."
        ]
      }
    ],
    earlyGame:
      "First 5 runs: Use the cheapest Sword and Shield you own. Focus ONLY on learning block timing and practicing the block→Dash→punish rotation against PvE enemies. Do not engage other players. Extract as soon as you have 2-3 resource pickups. Deaths are expected — each one teaches a specific lesson about timing or greed.",
    midGame:
      "Runs 6-20: Once block timing is consistent, craft a blue Sword and Shield with Bulwark. Start taking controlled PvP fights only when you have the positional advantage. Upgrade one gear piece at a time — prioritize the piece that keeps breaking. Learn Hallowgrove extraction points until you can reach any of them from memory.",
    lateGame:
      "Runs 20+: With full blue Bulwark + Stoic + Valor gear, you can confidently take most PvE fights and defensive PvP trades. Begin boss preparation with General Harald (see boss guide). Keep a second, cheaper kit for learning new maps. The build is now extraction-stable — your main risk is greed, not gear.",
    matchupTips: [
      "Vs Sorcerer: Block through ranged spells. Close distance only when they commit a spell. Shield Dash through their Glacial Blink escape if they panic-blink.",
      "Vs Shadowstrix: Hold block when they enter stealth — they must break stealth to damage you. Shield Dash the moment they appear. Do NOT chase a retreating Shadowstrix.",
      "Vs Blackarrow: Use cover to close distance. Block arrows while advancing. Shield Dash when they draw a charged shot — the stun interrupts their rotation.",
      "Vs Withered Knight: Mirror their block timing. Whoever commits first loses. Use Shield Dash to interrupt their sigil-detonation combo.",
      "Vs bosses: Block→punish is safest. Learn the attack pattern, block the telegraphed swing, punish during recovery. Do not get greedy — one punish per boss cycle is enough."
    ],
    resourceNeeds: [
      "Blue Sword and Shield with Bulwark affix (craftable, affordable)",
      "3-4 gear pieces with Stoic or Valor affixes",
      "Spring Horn healing potions (minimum 6 per run)",
      "Gyldenblod for gear upgrades (farm Hallowgrove short loops)",
      "Stamina recovery consumables for extended fights"
    ],
    commonMistakes: [
      "Chasing after Shield Dash stun instead of resetting position.",
      "Blocking without Bulwark affix (70% DR is NOT enough for PvP).",
      "Bringing purple/gold gear before learning the route.",
      "Starting boss fights without checking extraction availability.",
      "Ignoring the Mist timer — Gyldenmist closing zone kills overstaying players."
    ],
    skillPriority: ["Block Mastery (Bulwark synergy)", "Shield Dash (stun initiator)", "Stone Breaker Counter (punish)", "Stamina Management", "Route Knowledge"],
    attributePriority: ["Survivability (Bulwark + Stoic)", "Stamina Economy", "Block Efficiency", "Movement Speed (Seeker)", "Damage (Valor + Wrath)"],
    weaponPriority: ["Sword and Shield (Mandatory for 100% Block build)", "War Hammer (Optional: higher damage, slower, for boss fights)"],
    gearPriority: ["Blue Sword & Shield with Bulwark", "Blue chest with Stoic + Valor", "Blue gloves with Valor + Wrath", "Any boots with Resilience", "Accessory with Seeker or Stoic"],
    affixPriority: ["Bulwark — #1 Mandatory: 100% block DR", "Stoic — #2: DR below 50% HP + emergency heal", "Valor — #3: Best all-around scaling stat", "Wrath — #4: Bonus damage after block", "Resilience — #5: CC reduction for PvP", "Seeker — #6: Movement for positioning"],
    rotation: [
      "Scout enemy class, position, and extraction path before engaging",
      "Hold block → build Will with Resilient Body talent",
      "Wait for enemy to commit an attack or spell",
      "Shield Dash through their attack → stun with Rising to the Challenge",
      "Land Stone Breaker Counter during stun window for max punish",
      "Reset to block stance — do NOT chase",
      "Reassess: continue only if the fight still serves the route objective",
      "Extract when inventory has value or the Mist timer demands it"
    ],
    strengths: ["100% block DR with Bulwark — near-immune to frontal damage", "Strongest beginner learning curve — forgives timing mistakes", "Blue gear viable — cheap to replace on death", "Simple win condition: block → stun → punish", "Scales well into mid-game boss preparation"],
    weaknesses: ["No ranged pressure — must close distance against Sorcerer/Blackarrow", "Shield Dash on cooldown = no engage tool", "Can be kited by mobile classes in open terrain", "Low burst damage compared to Shadowstrix or Sorcerer"],
    counterplay: [
      "Do not chase ranged enemies across open ground — use cover or disengage.",
      "If Shield Dash misses, return to block and wait for cooldown.",
      "Against multiple enemies, block and retreat toward extraction — do not fight outnumbered.",
      "If Bulwark is not equipped, play as if you have half the durability."
    ],
    alternatives: ["Blackarrow Solo Build (for ranged scouting playstyle)", "Seer Trio Support Build (if playing with a coordinated team)"],
    updatedAt: "2026-06-26",
    patchVersion: "June 2026 Open Beta",
    seo: {
      title: "Mercenary Beginner Build — Best Sword & Shield Setup (100% Block, Blue Gear) | Mistfall Hunter",
      description:
        "The definitive Mercenary beginner build with Bulwark for 100% block DR, Stoic + Valor affixes, full talent tree, step-by-step combat rotation, gear thresholds, and matchup tips. Based on June 2026 beta data.",
      canonicalPath: "/builds/mercenary-beginner-build",
      keywords: ["Mistfall Hunter Mercenary build", "Mercenary beginner build", "Mistfall Hunter Sword and Shield build", "Mistfall Hunter Bulwark build", "Mistfall Hunter 100% block build"]
    },
    faqs: [
      {
        question: "Is Bulwark affix mandatory for Mercenary?",
        answer:
          "Yes, Bulwark is the #1 mandatory affix. It pushes block damage reduction from 70% to 100%, making you nearly immune to frontal damage while blocking. Without it, you still take 30% damage through block."
      },
      {
        question: "Can this build use blue gear in PvP?",
        answer:
          "Yes — a clean blue Mercenary with Bulwark + Stoic + Valor can beat poorly-rolled purple gear. Blue gear is also cheap to replace, which matters in an extraction game."
      },
      {
        question: "What's the best wine/victory drink for this build?",
        answer:
          "God's Brew (8 affix points) is recommended to hit Bulwark + Stoic thresholds. It's obtainable through the Tavern camp upgrade."
      },
      {
        question: "How do I deal with Sorcerer as Mercenary?",
        answer:
          "Block through their spells, use cover to close distance, and Shield Dash when they commit a long-cast spell. Their Glacial Blink escape has a cooldown — if they use it to escape your Dash, you have a window to reposition or extract."
      }
    ],
    relatedLinks: [
      {label: "Mercenary Class Guide", href: "/classes/mercenary"},
      {label: "Sword and Shield Weapon", href: "/weapons/sword-and-shield"},
      {label: "Beginner Guide", href: "/beginner-guide"},
      {label: "Affix Guide", href: "/resources/affixes"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  },
  {
    slug: "blackarrow-solo-build",
    locale: "en",
    classSlug: "blackarrow",
    title: "Blackarrow Solo Build — Best Longbow Setup for Solo Extraction & Scouting",
    summary:
      "The definitive Blackarrow solo build with Ranged + Valor + Stoic affixes, Archer vs Hunter spec comparison, Paralysis Arrow + Barbed Arrow combo rotation, and solo route decision rules. Proven strongest solo class in June 2026 beta.",
    quickAnswer:
      "Use this build when playing solo and prioritizing survival over kills. Core affixes: Ranged (mandatory), Valor, Stoic, Seeker. Key combo: Paralysis Arrow → charged shot → Barbed Arrow → reposition. Golden rule: scout first, fight only when exit is clear, extract as soon as inventory has value.",
    wordTarget: "2500-3500 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses June 2026 Open Beta data from community testing, ggwtb.com, fandomwire.com, and official class information. The Blackarrow is widely considered the #1 solo class in current beta meta.",
    imageSlots: [
      {
        title: "Blackarrow Longbow Solo Build",
        description:
          "Official Blackarrow artwork showing the ranged scout role. This build focuses on Paralysis Arrow + Barbed Arrow combos for safe solo pressure.",
        image: mediaRecords.blackarrowArt
      },
      {
        title: "Solo Scouting Routes",
        description:
          "Official Hallowgrove environment. Solo Blackarrow players should prioritize open sightlines and early extraction paths.",
        image: mediaRecords.hallowgroveEnvironment
      }
    ],
    roleType: "solo",
    difficulty: "Intermediate",
    coreLoop:
      "Scout from range → identify isolated targets or avoid teams → open with Paralysis Arrow for CC → follow with charged shot + Barbed Arrow for bleed pressure → reposition immediately → extract when inventory has value. NEVER fight in tight spaces.",
    tables: [
      {
        title: "Blackarrow Solo Loadout — Full Gear Slots",
        columns: ["Slot", "Best Option", "Budget Alternative", "Why It Matters"],
        rows: [
          ["Primary Weapon", "Longbow (Archer spec)", "Any blue Longbow", "Archer spec gives fully charged precision shots and explosive arrows."],
          ["Secondary Spec", "Hunter spec (optional)", "Stick with Archer", "Hunter adds DOTs, ailment stacking, crowd control — trade burst for sustain."],
          ["Helmet", "Ranged + Valor affixes", "Ranged-only budget helm", "Ranged affix is mandatory for bow damage scaling."],
          ["Chest", "Stoic + Valor affixes", "Valor-only budget chest", "Stoic provides survival when enemies close distance."],
          ["Gloves", "Seeker + Valor affixes", "Seeker-only budget gloves", "Seeker movement speed is critical for solo repositioning."],
          ["Boots", "Seeker + Resilience affixes", "Any movement boots", "Movement wins solo duels — you need to out-position teams."],
          ["Accessory", "Ranged + Stoic affixes", "Any ranged accessory", "Double down on ranged damage and survival breakpoints."]
        ]
      },
      {
        title: "Blackarrow Affix Priority — Complete Ranking",
        columns: ["Priority", "Affix Name", "Effect", "Why for Solo", "Source"],
        rows: [
          ["#1 (Mandatory)", "Ranged", "Scales all bow damage", "Without this, your arrows hit like wet paper.", "Community consensus"],
          ["#2", "Valor", "Scales damage, healing, shielding", "Best universal stat — improves everything.", "All beta sources"],
          ["#3", "Stoic", "DR below 50% HP + emergency heal", "Saves solo runs when a team ambushes you.", "PvP beta data"],
          ["#4", "Seeker", "Movement speed bonus", "Movement wins solo duels. Out-position, don't out-brawl.", "Solo player consensus"],
          ["#5", "Resilience", "CC reduction", "Prevents chain-CC deaths when caught by teams.", "PvP feedback"],
          ["#6", "Eloquence", "Caster utility", "Optional — helps if using Hunter spec with abilities.", "Niche recommendation"]
        ]
      },
      {
        title: "Archer vs Hunter Spec Comparison",
        columns: ["Spec", "Playstyle", "Key Abilities", "Best For", "Risk"],
        rows: [
          ["Archer", "Precision burst", "Fully charged shots, explosive arrows, triple shot", "Solo PvP picks, opening burst", "Missing shots breaks energy loop — aim-gated"],
          ["Hunter", "DOT pressure + CC", "Bloodfly DOT (~10s), Concussive stun, ice-bomb, ailment stacking", "Sustained pressure, team harassment", "Lower burst — enemies can heal through DOTs"]
        ]
      },
      {
        title: "Blackarrow Solo Combat Rotation",
        columns: ["Step", "Action", "Mechanic", "Why"],
        rows: [
          ["1. Scout", "Identify targets from maximum range", "Use Longbow zoom + map knowledge", "Information is your #1 weapon as a solo player."],
          ["2. Position", "Move to an angle with cover + exit path", "Position near extraction route", "If the fight goes wrong, you must be able to leave."],
          ["3. Open", "Paralysis Arrow on priority target", "CC arrow — stops enemy movement", "Creates a safe window for your charged shot."],
          ["4. Burst", "Fully charged shot → Barbed Arrow", "Charged shot for burst, Barbed for bleed", "Burst during CC, apply DOT before they can react."],
          ["5. Assess", "Did the target drop or get help?", "Check for enemy teammates", "If a team collapses, leave immediately."],
          ["6. Extract", "Leave when inventory has value", "Head to nearest extraction", "Solo greed is the #1 cause of lost progress."]
        ]
      }
    ],
    checklists: [
      {
        title: "Blackarrow Solo Checklist — Before Every Run",
        items: [
          "Equip Longbow with Ranged affix (mandatory — your damage depends on it).",
          "Check Stoic and Seeker affixes are on at least 2 gear pieces for survival and movement.",
          "Bring smoke bombs or escape tools — solo players need disengage options.",
          "Choose open-sightline routes (Hallowgrove is best for learning).",
          "Identify extraction points BEFORE engaging any fights.",
          "If you see a 3-man team, avoid — do not engage outnumbered.",
          "Extract as soon as inventory has 3+ valuable items."
        ]
      }
    ],
    earlyGame:
      "First 5 runs: Learn sightlines on Hallowgrove. Use cheapest Longbow. Focus on identifying enemies before they see you — this is the core skill. Do not take any PvP fights. Extract after collecting 2-3 resource nodes. Deaths in early game are almost always from bad positioning, not bad aim.",
    midGame:
      "Runs 6-20: Craft blue Longbow with Ranged affix. Start taking calculated solo picks — isolated targets only, with a clear escape route. Practice the Paralysis Arrow → charged shot → Barbed Arrow combo on PvE enemies until it's muscle memory. Learn which routes have tight corridors (avoid them) vs open spaces (your advantage).",
    lateGame:
      "Runs 20+: With full blue/purple Ranged + Valor + Stoic + Seeker gear, you can confidently take solo PvP picks. The build is now a threat to isolated players. However, you still lose 1v2 and 1v3 — never engage teams. Use your range to farm efficiently and extract consistently. GGWTB.com rates this as SS-tier for solo PvP.",
    matchupTips: [
      "Vs Mercenary: Kite forever. Paralysis Arrow when they Shield Dash. Never let them close distance. If they block, reposition — do not waste arrows into Bulwark.",
      "Vs Sorcerer: Open first — you out-range them slightly. Barbed Arrow forces them to move, interrupting spell casts. Leave if they land a freeze/ice combo.",
      "Vs Shadowstrix: Stay in open areas. If they stealth, reposition to high ground. Paralysis Arrow the moment they appear. Do NOT chase into tight spaces.",
      "Vs Withered Knight: Keep maximum distance. Their grapple hook (Thorn Guide) can close gaps — save Paralysis Arrow for when they hook toward you.",
      "Vs teams: Do NOT engage. Spot, mark mentally, avoid. Your solo advantage is information, not firepower."
    ],
    resourceNeeds: [
      "Blue Longbow with Ranged affix (craft ASAP)",
      "Seeker + Valor gear pieces for movement and damage",
      "Smoke bombs or disengage consumables",
      "Stamina management items for extended kiting",
      "Gyldenblod for Longbow upgrades"
    ],
    commonMistakes: [
      "Fighting in tight interiors where range has no value.",
      "Missing shots — Longbow is aim-gated; missed shots break energy loop.",
      "Staying after the solo route already paid off.",
      "Building only damage (Ranged + Valor) and ignoring movement (Seeker).",
      "Engaging teams — you have zero chance 1v2 or 1v3 against competent players."
    ],
    skillPriority: ["Longbow Marksmanship", "Paralysis Arrow (CC initiator)", "Barbed Arrow (bleed pressure)", "Map Knowledge (sightlines)", "Disengage Timing"],
    attributePriority: ["Ranged Damage (Ranged affix)", "Movement Speed (Seeker affix)", "Survivability (Stoic affix)", "Damage (Valor affix)", "CC Resistance (Resilience affix)"],
    weaponPriority: ["Longbow (Archer spec preferred for solo burst)", "Hunter spec bow (optional: more DOTs, less burst)"],
    gearPriority: ["Blue Longbow with Ranged + Valor", "Blue chest with Stoic + Valor", "Blue boots with Seeker + Resilience", "Blue gloves with Seeker + Valor", "Accessory with Ranged + Stoic"],
    affixPriority: ["Ranged — #1 Mandatory: all bow damage scales here", "Valor — #2: best universal scaling stat", "Stoic — #3: survival for when enemies close in", "Seeker — #4: movement for kiting and extraction", "Resilience — #5: CC reduction for PvP survival"],
    rotation: [
      "Scout the area from maximum Longbow range",
      "Identify target: isolated player or avoidable team",
      "Position with cover and confirmed exit route",
      "Open with Paralysis Arrow for CC stun",
      "Follow with fully charged precision shot during stun window",
      "Apply Barbed Arrow for bleed pressure as they recover",
      "Reposition immediately — do NOT stand still for second shots",
      "Assess: if target's teammates appear, disengage",
      "Extract when inventory has value or fight no longer serves route"
    ],
    strengths: ["SS-tier solo class in current beta (ggwtb.com ranking)", "Range provides information advantage — see enemies before they see you", "Paralysis Arrow + Barbed Arrow combo creates low-risk pressure", "Best disengage potential of any class", "Hunter spec provides flexible DOT/CC alternative playstyle"],
    weaknesses: ["Aim-gated — missed shots break energy loop and leave you vulnerable", "Dies quickly in close range against melee classes", "No team utility — purely solo-oriented", "Tight maps negate range advantage completely"],
    counterplay: [
      "Do NOT fight in corridors, rooms, or tight interiors.",
      "If a team identifies your position, leave — they WILL collapse on you.",
      "Keep a smoke bomb or mobility tool equipped for emergency escapes.",
      "Always know the nearest extraction point — solo survival depends on exit availability."
    ],
    alternatives: ["Mercenary Beginner Build (for safer frontline learning)", "Shadowstrix (for aggressive solo PvP instead of cautious scouting)"],
    updatedAt: "2026-06-26",
    patchVersion: "June 2026 Open Beta",
    seo: {
      title: "Blackarrow Solo Build — Best Longbow Setup for Solo PvP & Extraction | Mistfall Hunter",
      description:
        "The definitive Blackarrow solo build with Ranged + Valor + Stoic + Seeker affixes, Archer vs Hunter spec comparison, Paralysis Arrow combo rotation, and solo route decision rules. SS-tier solo class in June 2026 beta.",
      canonicalPath: "/builds/blackarrow-solo-build",
      keywords: ["Mistfall Hunter Blackarrow build", "Mistfall Hunter solo build", "Mistfall Hunter best solo class", "Blackarrow Longbow build", "Mistfall Hunter ranged build"]
    },
    faqs: [
      {
        question: "Is Blackarrow really the best solo class?",
        answer:
          "Yes — multiple beta sources (ggwtb.com, fandomwire.com, grindnstrat.com) rank Blackarrow SS-tier or S-tier for solo play. Range + scouting + Paralysis Arrow CC creates the safest solo extraction loop in the game."
      },
      {
        question: "Archer or Hunter spec for solo?",
        answer:
          "Archer is recommended for solo PvP — the burst from fully charged precision shots can drop isolated targets before they react. Hunter is better for sustained pressure and team harassment, but solo players usually benefit more from burst."
      },
      {
        question: "How do I deal with being collapsed by a team?",
        answer:
          "Prevention is the answer: if you see a team first, avoid them. If a team spots you and starts collapsing, use Paralysis Arrow on the closest pursuer and run toward extraction. Smoke bombs help break line of sight."
      }
    ],
    relatedLinks: [
      {label: "Blackarrow Class Guide", href: "/classes/blackarrow"},
      {label: "Longbow Weapon Guide", href: "/weapons/longbow"},
      {label: "Maps (Route Planning)", href: "/maps"},
      {label: "Class Tier List", href: "/classes/tier-list"},
      {label: "Beginner Guide", href: "/beginner-guide"}
    ]
  },
  {
    slug: "seer-trio-support-build",
    locale: "en",
    classSlug: "seer",
    title: "Seer Trio Support Build — Best Team Healer & Shield Setup for Coordinated Play",
    summary:
      "The definitive Seer trio support build with Valor + Stoic + Eloquence + Resilience affixes, Reverend vs Blasphemer spec comparison, support timing rules, and team composition recommendations. A+ tier for trios in June 2026 beta.",
    quickAnswer:
      "Use this build in coordinated trios. Core affixes: Valor (scales healing/shielding), Stoic, Eloquence, Resilience. Best spec: Reverend for shields + sustain. Key abilities: Beacon of Fortitude, Solar Nova, Astral Bond, Celestial Tether. Position behind frontline; hold support tools until the enemy commits.",
    wordTarget: "2500-3200 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses June 2026 Open Beta data from community testing, ggwtb.com, and official class information. Seer is rated A+ tier in trios but only B-tier for solo.",
    imageSlots: [
      {
        title: "Seer Trio Support Build",
        description:
          "Official Seer artwork. This support-focused build centers on Reverend spec for team shields, sustain, and recovery windows.",
        image: mediaRecords.seerArt
      },
      {
        title: "Team Coordination Routes",
        description:
          "Official dungeon route imagery. Seer support is strongest when the team stays grouped and coordinates around recovery windows.",
        image: mediaRecords.undergroundRoute
      }
    ],
    roleType: "trio",
    difficulty: "Intermediate",
    coreLoop:
      "Stay behind frontline → track team health and enemy pressure → hold support tools until enemy commits → deploy shields/heals at peak pressure → call reset when tools are spent → extract as a group. NEVER split from the team during extraction.",
    tables: [
      {
        title: "Seer Trio Support Loadout — Full Gear Slots",
        columns: ["Slot", "Best Option", "Budget Alternative", "Why It Matters"],
        rows: [
          ["Primary Weapon", "Stardust Focus (Reverend spec)", "Elemental Staff (ranged backup)", "Reverend spec gives shields + sustain; Stardust Focus supports casting."],
          ["Secondary Weapon", "Elemental Staff", "Any blue caster weapon", "Backup for ranged pressure when support tools are on cooldown."],
          ["Helmet", "Eloquence + Valor affixes", "Eloquence-only budget helm", "Eloquence is mandatory for caster/support ability scaling."],
          ["Chest", "Stoic + Valor affixes", "Stoic-only budget chest", "You cannot support the team if you die first."],
          ["Gloves", "Resilience + Valor affixes", "Resilience-only budget gloves", "CC reduction helps you keep casting during pressure."],
          ["Boots", "Seeker + Resilience affixes", "Any survival boots", "Movement helps reposition behind frontline."],
          ["Accessory", "Eloquence + Stoic affixes", "Eloquence-only accessory", "Maximize support ability uptime and effectiveness."]
        ]
      },
      {
        title: "Seer Affix Priority — Complete Ranking",
        columns: ["Priority", "Affix Name", "Effect", "Why for Trio Support", "Source"],
        rows: [
          ["#1", "Valor", "Scales damage, healing, AND shielding", "Best stat in the game — directly increases your support output.", "All beta sources"],
          ["#2", "Eloquence", "Caster/support ability scaling", "Mandatory for support build — scales shields, heals, buffs.", "Community consensus"],
          ["#3", "Stoic", "DR below 50% HP + emergency heal", "Support must survive to support. Cannot help if deleted.", "PvP beta data"],
          ["#4", "Resilience", "CC reduction", "Crucial in trios — CC chains are how coordinated teams kill supports.", "Trio meta feedback"],
          ["#5", "Seeker", "Movement speed", "Reposition to teammates who need support.", "General recommendation"],
          ["#6", "Unyielding", "Increased max HP", "More HP = more time to get support tools off before dying.", "Tank-support builds"]
        ]
      },
      {
        title: "Reverend vs Blasphemer Spec Comparison",
        columns: ["Spec", "Playstyle", "Key Abilities", "Best For", "Risk"],
        rows: [
          ["Reverend (Recommended)", "Pure support — shields, heals, buffs", "Beacon of Fortitude, Solar Nova, Astral Bond, Celestial Tether", "Coordinated trios, boss preparation", "Very low solo damage — team-dependent"],
          ["Blasphemer", "Offensive hybrid — damage + utility", "Mixed damage/support abilities", "Teams that already have enough sustain", "Loses some support potency for damage"]
        ]
      },
      {
        title: "Seer Support Timing — Decision Rules",
        columns: ["Moment", "Use Support When", "Do NOT Support When", "Reason"],
        rows: [
          ["Enemy team engages", "Enemy commits abilities and your team is taking damage", "Enemy is poking but hasn't committed", "Support tools wasted early = team dies on real engage."],
          ["Boss pressure spike", "Boss enters rage phase or heavy attack pattern", "Team is spread out and can't benefit from AoE heals", "Support value depends on team positioning."],
          ["Teammate drops below 50%", "Immediately — Stoic only triggers once", "Teammate is out of position and unreachable", "Don't die trying to save someone who overextended."],
          ["Extraction crossing", "Team must cross danger zone together", "Team is split in different directions", "Stay grouped — support value multiplies with team density."]
        ]
      }
    ],
    checklists: [
      {
        title: "Seer Support Checklist — Before Every Trio Run",
        items: [
          "Confirm team composition: frontline + ranged pressure + Seer support.",
          "Equip Stardust Focus with Eloquence affix (mandatory for support scaling).",
          "Verify Valor, Stoic, and Resilience are on at least 3 gear pieces total.",
          "Communicate support cooldowns with team before engaging boss or PvP.",
          "Stay behind the frontline at all times — you are NOT the initiator.",
          "Hold support tools until the enemy commits — do NOT pre-spend.",
          "Extract as a group — never split during extraction."
        ]
      }
    ],
    earlyGame:
      "First 5 trio runs: Focus entirely on positioning. Stay behind the Mercenary/Withered Knight frontline. Learn to read when enemies are poking vs actually committing. Do NOT use support tools when teammates take 10-20% chip damage — save them for the real engage. Practice calling 'support ready' and 'support spent' so your team learns your rhythm.",
    midGame:
      "Runs 6-20: Craft blue Stardust Focus with Eloquence + Valor. Start timing support windows around boss phases and PvP collapses. Learn which teammates tend to overextend (don't die saving them) and which ones create safe space (prioritize keeping them alive). Begin using Solar Nova preemptively before boss rage phases.",
    lateGame:
      "Runs 20+: With full blue/purple Eloquence + Valor + Stoic + Resilience gear, your support output can swing team fights. Coordinate Beacon of Fortitude + Celestial Tether during extraction crossings. The team should extract together every time — Seer loses 80% of value when split.",
    matchupTips: [
      "Vs Shadowstrix diving your backline: Save Solar Nova for when they appear. Call for frontline to peel. You are their #1 target.",
      "Vs Sorcerer AoE: Spread formation slightly but stay within support range. Use Beacon of Fortitude preemptively before their combo.",
      "Vs enemy Seer: Focus the enemy Seer first if they're out of position. Support wars are won by killing the other support.",
      "During boss fights: Hold Celestial Tether for after boss heavy attacks. Use Astral Bond to link the teammate who takes aggro."
    ],
    resourceNeeds: [
      "Blue Stardust Focus with Eloquence + Valor affixes",
      "Stoic + Resilience gear for personal survival",
      "Support cooldown reduction consumables",
      "Gyldenblod for camp upgrades (Tavern → Goddess Statue)",
      "Team healing potions for when support tools are on cooldown"
    ],
    commonMistakes: [
      "Standing in front of the frontline — you die first and the team wipes.",
      "Using support tools on chip damage — then having nothing for the real engage.",
      "Splitting from team during extraction — you lose all support value.",
      "Building like a solo damage class — you're wasting the Seer's identity.",
      "Not communicating cooldowns — team pushes when you can't support."
    ],
    skillPriority: ["Support Timing (hold tools until enemy commits)", "Positioning (behind frontline, always)", "Team Communication (call cooldowns)", "Shield Priority (who gets Beacon of Fortitude)", "Escape Survival (you're the #1 target)"],
    attributePriority: ["Support Output (Valor + Eloquence)", "Personal Survival (Stoic + Resilience)", "Positioning (Seeker movement)", "Cooldown Management", "Team Awareness"],
    weaponPriority: ["Stardust Focus (Reverend spec) — best support scaling", "Elemental Staff — backup for ranged pressure"],
    gearPriority: ["Blue Stardust Focus with Eloquence + Valor", "Blue chest with Stoic + Valor", "Blue gloves with Resilience + Valor", "Blue boots with Seeker + Resilience", "Accessory with Eloquence + Stoic"],
    affixPriority: ["Valor — #1: scales healing AND shielding", "Eloquence — #2: mandatory caster/support scaling", "Stoic — #3: personal survival", "Resilience — #4: CC reduction for casting uptime", "Seeker — #5: reposition to teammates", "Unyielding — #6: max HP buffer"],
    rotation: [
      "Position behind frontline — never initiate",
      "Track team health bars and enemy engagement status",
      "Hold all support tools until enemy fully commits",
      "Deploy Beacon of Fortitude on teammate taking focus",
      "Cast Solar Nova during peak pressure spike",
      "Use Astral Bond on teammate at highest risk",
      "Call 'support spent' when tools are on cooldown",
      "Team resets or extracts together based on support availability"
    ],
    strengths: ["A+ tier in trios — highest team fight impact of any class", "Beacon of Fortitude + Solar Nova can completely negate enemy engages", "Reverend spec shields scale with Valor — best support scaling in game", "Makes boss preparation significantly safer with recovery windows", "Celestial Tether enables safe extraction crossings"],
    weaknesses: ["Almost zero solo kill pressure — you are purely team-dependent", "#1 target for enemy assassins — Shadowstrix will hunt you", "Support value drops 80%+ if team splits", "Long support cooldowns — mistimed tools = lost fight"],
    counterplay: [
      "Stay behind frontline at all times. If frontline dies, you extract — do not try to 1vX.",
      "Call out when you're being focused — your team MUST peel for you.",
      "Do not waste support on out-of-position teammates. They made the mistake, not you.",
      "If support tools are on cooldown, call for immediate reset or extraction."
    ],
    alternatives: ["Mercenary Beginner Build (for frontline role)", "Sorcerer (for ranged damage instead of support)"],
    updatedAt: "2026-06-26",
    patchVersion: "June 2026 Open Beta",
    seo: {
      title: "Seer Trio Support Build — Best Healer Setup with Reverend Spec | Mistfall Hunter",
      description:
        "The definitive Seer support build for trios: Valor + Eloquence + Stoic + Resilience affixes, Reverend vs Blasphemer comparison, support timing rules, and team comp recommendations. A+ tier in June 2026 beta.",
      canonicalPath: "/builds/seer-trio-support-build",
      keywords: ["Mistfall Hunter Seer build", "Mistfall Hunter support build", "Mistfall Hunter trio build", "Seer Reverend build", "Mistfall Hunter healer build"]
    },
    faqs: [
      {
        question: "Is Seer useless in solo play?",
        answer:
          "Not useless, but it's rated B-tier for solo. Seer's kit is designed around team utility — shields, heals, and buffs multiply in value with coordinated teammates. Solo Seer can survive and extract but cannot pressure kills effectively."
      },
      {
        question: "Reverend or Blasphemer for trio support?",
        answer:
          "Reverend is recommended for dedicated support. The shields and sustain from Beacon of Fortitude + Solar Nova can completely negate enemy engages. Blasphemer trades support potency for damage — only use it if your trio already has enough sustain."
      },
      {
        question: "What's the best trio composition with Seer?",
        answer:
          "The meta trio comp is Blackarrow (ranged pressure) + Stardust Sorcerer (AoE damage) + Reverend Seer (support/sustain). Alternative: Mercenary (frontline) + Sorcerer (ranged) + Seer (support) for safer boss preparation."
      }
    ],
    relatedLinks: [
      {label: "Seer Class Guide", href: "/classes/seer"},
      {label: "Bosses", href: "/bosses"},
      {label: "Builds Hub", href: "/builds"},
      {label: "Class Tier List", href: "/classes/tier-list"},
      {label: "Affix Guide", href: "/resources/affixes"}
    ]
  },
  {
    slug: "withered-knight-solo-build",
    locale: "en",
    classSlug: "withered-knight",
    title: "Withered Knight Solo Build — Best Greatsword Setup with Sigil-Detonation Combos",
    summary:
      "The definitive Withered Knight solo build with Tenacious + Fervid + Stoic affixes, sigil-detonation combo rotation (Withering Sigils → Reckoning), Parry timing guide, Thorn Guide grapple usage, and commitment rules. Promising A-tier solo candidate from June 2026 beta.",
    quickAnswer:
      "Use this build for heavy defensive solo pressure. Core affixes: Tenacious, Fervid, Stoic, Fervor, Burst. Key combo: Light → Light → Heavy (basic), or Withering Sigils → Thorn Guide (grapple) → Heavy → Reckoning (detonate). Parry is timing-based — practice on PvE first. Commit only when you have an exit plan.",
    wordTarget: "2500-3500 words",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This build uses June 2026 Open Beta data from community testing, ggwtb.com, grindnstrat.com, and official class reveals. Withered Knight is new (Steam Fest debut) with strong guide demand. Exact values should be rechecked at launch.",
    intentLinks: [
      {
        intent: "loadout",
        label: "What should I prioritize first?",
        href: "#withered-knight-solo-loadout",
        description: "Start with the loadout table before changing gear or affixes."
      },
      {
        intent: "combos",
        label: "How do I execute the sigil combo?",
        href: "#combo-rotation",
        description: "Learn the Withering Sigils → Reckoning detonation loop."
      },
      {
        intent: "risk",
        label: "How do I avoid losing solo runs?",
        href: "#solo-commitment-rules",
        description: "Use the route decision table to avoid overcommitting."
      },
      {
        intent: "class",
        label: "Read the full class guide",
        href: "/classes/withered-knight",
        description: "Check role, strengths, weaknesses, and evidence notes before following the build."
      }
    ],
    imageSlots: [
      {
        title: "Withered Knight Greatsword Build",
        description:
          "Official trailer thumbnail from PlayStation reveal (June 2026). Withered Knight uses a greatsword with unique sigil-marking and detonation mechanics.",
        image: mediaRecords.witheredKnightTrailer
      },
      {
        title: "Heavy Solo Route Planning",
        description:
          "Official dungeon route imagery. Withered Knight solo routes require commitment discipline — heavy fighters punish mistakes harshly.",
        image: mediaRecords.undergroundRoute
      }
    ],
    roleType: "solo",
    difficulty: "Intermediate",
    coreLoop:
      "Mark targets with Withering Sigils → close distance (Thorn Guide grapple or walk pressure) → commit with Heavy attacks → detonate sigils with Reckoning for burst → Parry defensive windows → extract when the route objective is complete. NEVER chase after detonation.",
    tables: [
      {
        title: "Withered Knight Solo Loadout — Full Gear Slots",
        columns: ["Slot", "Best Option", "Budget Alternative", "Why It Matters"],
        rows: [
          ["Primary Weapon", "Greatsword", "Any blue Greatsword", "Required for sigil-detonation mechanic and Parry."],
          ["Helmet", "Tenacious + Stoic affixes", "Tenacious-only budget helm", "Tenacious supports the class's defensive bruiser identity."],
          ["Chest", "Fervid + Stoic affixes", "Stoic-only budget chest", "Fervid helps stamina recovery for extended commitment windows."],
          ["Gloves", "Fervor + Burst affixes", "Fervor-only budget gloves", "Fervor boosts combo damage; Burst adds detonation payoff."],
          ["Boots", "Tenacious + Resilience affixes", "Any durability boots", "Heavy fighters need CC resistance and staying power."],
          ["Accessory", "Stoic + Burst affixes", "Stoic-only accessory", "Survival + detonation burst synergy."]
        ]
      },
      {
        title: "Withered Knight Affix Priority — Complete Ranking",
        columns: ["Priority", "Affix Name", "Effect", "Why for Solo", "Source"],
        rows: [
          ["#1", "Tenacious", "Increases durability and resistance during commitment", "Core affix for heavy fighter identity — stay in fights longer.", "grindnstrat.com"],
          ["#2", "Fervid", "Stamina recovery support", "Greatsword combos are stamina-hungry. Fervid keeps you swinging.", "Beta testing"],
          ["#3", "Stoic", "DR below 50% HP + emergency heal", "Premium survival for when commitment windows go wrong.", "All sources"],
          ["#4", "Fervor", "Combo damage scaling", "Increases damage as you chain Light → Light → Heavy combos.", "Community data"],
          ["#5", "Burst", "Detonation/execute payoff", "Synergizes with Reckoning detonation for increased burst damage.", "ggwtb.com"],
          ["#6", "Resilience", "CC reduction", "Prevents being chain-CC'd during commitment windows.", "PvP feedback"]
        ]
      },
      {
        title: "Withered Knight Key Talents",
        columns: ["Talent", "Effect", "Priority", "Notes"],
        rows: [
          ["Seize Opportunity", "Bonus damage on marked/sigil'd targets", "Must-take", "Core to the sigil-detonation playstyle."],
          ["Crime", "Execute (Reckoning) doesn't consume Wither stacks", "Must-take", "Lets you detonate without losing built-up pressure."],
          ["Link Debuffs", "Debuffs spread between nearby enemies", "Strong", "Increases AoE pressure in PvE and multi-target PvP."],
          ["Legacy", "Prolonged Wither effect duration", "Situational", "Useful when fights run long — more time to detonate."],
          ["Withering Talent", "Defines your Wither playstyle variant", "Flexible", "Choose based on whether you want more marks, more detonation damage, or more CC."]
        ]
      },
      {
        title: "Sigil-Detonation Combo Rotation",
        columns: ["Step", "Action", "Input/Mechanic", "Why"],
        rows: [
          ["1. Mark", "Apply Withering Sigils to target", "Cast Withering Sigils (ranged mark)", "Sets up detonation payoff — marks last several seconds."],
          ["2. Close", "Close distance safely", "Thorn Guide (grapple) or walk pressure", "Thorn Guide pulls enemies toward you — use when they try to escape."],
          ["3. Chain", "Basic combo: Light → Light → Heavy", "LMB → LMB → RMB (Heavy finisher)", "Builds damage and pressure before detonation."],
          ["4. Detonate", "Trigger Reckoning on marked target", "Cast Reckoning near sigil'd enemy", "Consumes all Wither stacks for burst damage. With Crime talent, stacks persist."],
          ["5. Parry", "Defensive window after detonation", "Time Parry against counter-attack", "Parry is timing-based — practice on PvE enemies first."],
          ["6. Reset", "Assess: continue or extract?", "Check health, route value, enemy presence", "Commitment without an exit plan is the #1 Withered Knight death cause."]
        ]
      }
    ],
    checklists: [
      {
        title: "Withered Knight Solo Checklist — Before Every Run",
        items: [
          "Equip Greatsword with Tenacious affix (core for heavy fighter durability).",
          "Verify Fervid + Stoic on at least 2 gear pieces for stamina and survival.",
          "Practice sigil → combo → detonation rotation on PvE enemies before PvP.",
          "Keep a cheap test kit — this is a new class, don't risk rare gear.",
          "Choose short route objectives — test commitment timing, not full clears.",
          "Know your extract path before applying first sigil.",
          "If Parry timing feels off, practice on General Harald's telegraphed swings."
        ]
      }
    ],
    earlyGame:
      "First 5 runs: Use cheapest Greatsword. Focus ONLY on landing Withering Sigils and getting comfortable with the Light → Light → Heavy combo timing. Practice Parry against PvE enemies — it's timing-based and unforgiving. Do not engage players. Extract after 2-3 successful sigil→combo→detonate cycles against PvE.",
    midGame:
      "Runs 6-20: Craft blue Greatsword with Tenacious + Fervid. Start taking solo PvP fights only when you have the first sigil mark applied and an exit path identified. Practice Thorn Guide (grapple) to catch fleeing enemies — it's your only gap-closer. Learn which combos can be interrupted and which have hyper armor.",
    lateGame:
      "Runs 20+: With full blue Tenacious + Fervid + Stoic + Fervor gear, the build can duel most classes. The sigil-detonation loop with Crime talent creates sustained pressure. Still new and somewhat experimental — treat tier rankings as provisional until launch balance is confirmed.",
    matchupTips: [
      "Vs Mercenary: Mirror their block. Whoever commits first loses. Bait their Shield Dash, Parry it, then sigil → combo → detonate.",
      "Vs Shadowstrix: Apply sigils early. If they stealth, Parry preemptively — they'll likely open from behind. Thorn Guide when they try to escape.",
      "Vs Sorcerer: Use cover to close distance. Apply sigils, then Thorn Guide through their spells. Heavy → Reckoning before they can Glacial Blink.",
      "Vs Blackarrow: Hardest matchup. They out-range and kite you. Use terrain to force close quarters. Thorn Guide is your only real answer."
    ],
    resourceNeeds: [
      "Blue Greatsword with Tenacious + Fervid affixes",
      "Stoic + Fervor gear for survival and combo damage",
      "Stamina management consumables (Fervid helps but isn't enough alone)",
      "Gyldenblod for weapon upgrades",
      "Cheap backup Greatsword for learning new routes"
    ],
    commonMistakes: [
      "Committing to combos without an exit plan — this class punishes overcommitment hard.",
      "Forgetting to apply sigils before engaging — you lose all detonation payoff.",
      "Missing Parry timing — it's tight. Practice on PvE before PvP.",
      "Chasing after detonation instead of resetting position.",
      "Testing with expensive gear — the class is new and you WILL die learning it."
    ],
    skillPriority: ["Sigil Application (mark before engage)", "Combo Execution (Light → Light → Heavy)", "Reckoning Detonation (timing for max burst)", "Parry Timing (defensive windows)", "Thorn Guide Usage (gap closer / escape denial)"],
    attributePriority: ["Durability (Tenacious + Stoic)", "Stamina Economy (Fervid)", "Combo Damage (Fervor + Burst)", "CC Resistance (Resilience)", "Movement for Positioning"],
    weaponPriority: ["Greatsword (mandatory — class weapon)", "No current secondary option — focus on primary"],
    gearPriority: ["Blue Greatsword with Tenacious + Fervid", "Blue chest with Fervid + Stoic", "Blue gloves with Fervor + Burst", "Blue boots with Tenacious + Resilience", "Accessory with Stoic + Burst"],
    affixPriority: ["Tenacious — #1: heavy fighter durability core", "Fervid — #2: stamina recovery for combos", "Stoic — #3: survival when commitment goes wrong", "Fervor — #4: combo damage scaling", "Burst — #5: detonation payoff", "Resilience — #6: CC reduction"],
    rotation: [
      "Scout the route and confirm extraction path",
      "Apply Withering Sigils to mark the target",
      "Close distance: Thorn Guide (grapple) or cover-to-cover walk",
      "Chain combo: Light → Light → Heavy on marked target",
      "Detonate: trigger Reckoning for burst damage on sigil'd enemy",
      "Parry: time defensive window against expected counter-attack",
      "Reset: reassess fight value vs route objective",
      "Extract when route is complete — do NOT chase"
    ],
    strengths: ["Unique sigil-detonation mechanic — high skill-expression ceiling", "Thorn Guide grapple provides the only good gap-closer among melee classes", "Strong heavy-fighter identity with clear skill-demand interest", "Parry mechanic rewards clean reads and timing", "Crime talent keeps Wither stacks through detonation — sustained pressure"],
    weaknesses: ["NEW class — exact balance numbers not yet stable at launch", "Slow commitment — punished hard by mobile/ranged classes", "Parry timing is unforgiving — high execution requirement", "No range option — must close every gap manually", "Thorn Guide whiff leaves you vulnerable with no escape"],
    counterplay: [
      "Do not overcommit into unknown rotations — this class punishes greed.",
      "If Thorn Guide misses, reset position — do not walk into enemy range.",
      "Parry is for defense, not aggression — don't fish for parries.",
      "Never chase Blackarrow or Sorcerer into open terrain without cover."
    ],
    alternatives: ["Mercenary Beginner Build (safer frontline, less execution)", "Blackarrow Solo Build (ranged scouting, more forgiving solo)"],
    updatedAt: "2026-06-26",
    patchVersion: "June 2026 Open Beta (Steam Fest debut)",
    seo: {
      title: "Withered Knight Solo Build — Greatsword Sigil-Detonation Guide | Mistfall Hunter",
      description:
        "The definitive Withered Knight build: Tenacious + Fervid + Stoic affixes, full sigil-detonation combo rotation (Withering Sigils → Reckoning), Parry timing guide, talent choices, and matchup tips. Latest beta data.",
      canonicalPath: "/builds/withered-knight-solo-build",
      keywords: ["Mistfall Hunter Withered Knight build", "Withered Knight solo build", "Withered Knight greatsword build", "Withered Knight sigil build", "Mistfall Hunter new class build"]
    },
    faqs: [
      {
        question: "Is Withered Knight good for solo play?",
        answer:
          "Promising but still being tested. The sigil-detonation mechanic and Parry give it high skill expression, but slow commitment makes it vulnerable to ranged classes. Current beta rates it A-tier for solo by some sources, but final ranking depends on launch balance."
      },
      {
        question: "What's the basic combo for Withered Knight?",
        answer:
          "The basic chain is Light → Light → Heavy. With sigils: Withering Sigils (mark) → Light → Light → Heavy → Reckoning (detonate). Advanced: Thorn Guide (grapple) → Pursuit → Heavy → Execute chain."
      },
      {
        question: "Does Crime talent prevent Wither consumption on Execute?",
        answer:
          "Yes — Crime talent makes Execute/Reckoning NOT consume Wither stacks, allowing sustained pressure through repeated detonations. This is considered a must-take talent for the build."
      }
    ],
    relatedLinks: [
      {label: "Withered Knight Class Guide", href: "/classes/withered-knight"},
      {label: "Affix Guide", href: "/resources/affixes"},
      {label: "Maps", href: "/maps"},
      {label: "Sorcerer Build", href: "/builds/sorcerer-control-build"},
      {label: "Class Tier List", href: "/classes/tier-list"}
    ]
  }
];
