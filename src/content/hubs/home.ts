import {mediaRecords} from "@/content/media";
import {siteFaqs} from "@/content/faq";
import type {HubPage} from "@/lib/types";

export const homeHub: HubPage = {
  slug: "",
  locale: "en",
  title: "Mistfall Hunter Wiki",
  intro:
    "A mobile-first guide hub for Mistfall Hunter classes, builds, weapons, maps, bosses, resources, and beginner routes.",
  editorial: {
    quickAnswer:
      "Use this hub to choose your next Mistfall Hunter guide: start with the beginner route if you are new, compare classes before investing gear, then move into builds, maps, bosses, and resource pages once you know what kind of run you want to take.",
    wordTarget: "Hub page",
    updatedAt: "2026-06-23",
    editorialOwner: "Mistfall Hunter Wiki",
    sourceNote:
      "This hub uses official game information, Steam store assets, official site details, and patch-facing guide updates. Exact numbers are kept out of hub copy until stable gameplay data exists.",
    intentLinks: [
      {
        intent: "new player",
        label: "I need a beginner guide",
        href: "/beginner-guide",
        description: "Start with classes, gear risk, combat, looting, Mist pressure, and extraction timing."
      },
      {
        intent: "best class",
        label: "I want the class tier list",
        href: "/classes/tier-list",
        description: "See beginner, solo, team, and PvP class recommendations in one table."
      },
      {
        intent: "builds",
        label: "I need a build",
        href: "/builds",
        description: "Choose by class, solo/team role, difficulty, route goal, and risk level."
      },
      {
        intent: "resource",
        label: "I want Gyldenblod farming",
        href: "/resources/gyldenblod",
        description: "Use the farming route and spending-priority guide before risking a resource run."
      },
      {
        intent: "gear",
        label: "I need affix help",
        href: "/resources/affixes",
        description: "Understand gear fit and affix priorities before spending upgrade resources."
      },
      {
        intent: "run planning",
        label: "I keep dying on routes",
        href: "/maps",
        description: "Plan routes, exits, bosses, resources, and extraction before changing your build."
      }
    ],
    imageSlots: [
      {
        title: "Mistfall Hunter Key Art",
        description:
          "Use the hero art to anchor the page visually, then move players quickly into guide choices instead of turning the homepage into a long article.",
        image: mediaRecords.steamHero
      },
      {
        title: "Official Environment Preview",
        description:
          "Official gallery imagery gives players a clearer sense of the dark fantasy route and extraction setting before they enter map guides.",
        image: mediaRecords.hallowgroveEnvironment
      },
      {
        title: "Dungeon Route Preview",
        description:
          "Route imagery supports the homepage's core message: plan the run, secure value, and extract before risk overtakes the reward.",
        image: mediaRecords.undergroundRoute
      }
    ],
    tables: [
      {
        title: "Start Here: Pick the Right Guide",
        description:
          "Most players should not start with a build page. Start with the page that matches the decision you are trying to make before entering a run.",
        columns: ["Player Need", "Best Page", "Why It Helps"],
        rows: [
          ["I just installed the game", "Beginner Guide", "Explains the extraction loop, first class choice, gear risk, and early mistakes."],
          ["I need a class", "Classes", "Compares every current class by role, difficulty, solo value, team value, and recommended weapons."],
          ["I want the strongest pick", "Tier List", "Separates beginner, solo, team, and PvP value instead of giving one generic ranking."],
          ["I need a loadout", "Builds", "Turns class choice into skill, weapon, gear, affix, and route priorities."],
          ["I keep dying on runs", "Maps and Bosses", "Helps you plan risk, fights, exits, and when to stop looting."]
        ]
      }
    ],
    checklists: [
      {
        title: "Before You Follow a Build",
        items: [
          "Know whether the run is solo, team, PvE farming, PvP pressure, or boss prep.",
          "Check the class page first so you understand the role behind the build.",
          "Only risk gear that matches the route objective.",
          "Use map and resource pages to decide when the run is worth extracting."
        ]
      }
    ]
  },
  sections: [
    {
      heading: "What Is Mistfall Hunter?",
      body:
        "Mistfall Hunter is presented as a dark fantasy PvPvE extraction action RPG. The important part for a new player is the extraction mindset: you do not win by fighting everything on the map. You win by entering with a clear plan, collecting value, surviving pressure from enemies and other players, and leaving before the risk overtakes the reward."
    },
    {
      heading: "How This Wiki Is Organized",
      body:
        "The site is organized around player decisions. Beginner pages explain what to do first. Class pages help you choose a role. Build pages turn that role into a loadout plan. Map, boss, and resource pages help you decide where to go, what to fight, what to pick up, and when to extract."
    },
    {
      heading: "What To Read First",
      body:
        "If you are new, read the Beginner Guide before the Tier List. If you already know your class, go to Builds. If your runs fail because of bad route choices, move to Maps and Resources before changing your build."
    }
  ],
  featuredLinks: [
    {
      label: "Beginner Guide",
      href: "/beginner-guide",
      description: "Start with extraction rules, class choice, and first-run priorities.",
      image: mediaRecords.hallowgroveEnvironment
    },
    {
      label: "Classes",
      href: "/classes",
      description: "Compare Mercenary, Sorcerer, Blackarrow, Shadowstrix, and Seer.",
      image: mediaRecords.mercenaryArt
    },
    {
      label: "Builds",
      href: "/builds",
      description: "Browse structured solo, PvE, PvP, beginner, and team builds.",
      image: mediaRecords.gameplayTrailerFrame
    },
    {
      label: "Maps",
      href: "/maps",
      description: "Plan map routes, extraction points, bosses, and resource locations.",
      image: mediaRecords.solemnNeedlesEnvironment
    },
    {
      label: "Bosses",
      href: "/bosses",
      description: "Prepare for boss mechanics, rewards, and recommended builds.",
      image: mediaRecords.corruptedCavern
    },
    {
      label: "Resources",
      href: "/resources",
      description: "Track Gyldenblod, materials, affixes, gear rarity, and farming routes.",
      image: mediaRecords.undergroundRoute
    }
  ],
  groups: [
    {
      title: "Start Here",
      description: "Fast routes for new players and returning beta testers.",
      links: [
        {label: "Beginner Guide", href: "/beginner-guide"},
        {label: "Solo Guide", href: "/beginner-guide#solo-guide"},
        {label: "Extraction Basics", href: "/beginner-guide#extraction-basics"}
      ]
    },
    {
      title: "Build Planning",
      description: "Choose a class, weapon path, and build direction before investing resources.",
      links: [
        {label: "Class Tier List", href: "/classes/tier-list"},
        {label: "Builds", href: "/builds"},
        {label: "Weapons", href: "/weapons"}
      ]
    },
    {
      title: "Run Planning",
      description: "Look up the pages that affect a run: maps, bosses, resources, weapons, and build choices.",
      links: [
        {label: "Maps", href: "/maps"},
        {label: "Bosses", href: "/bosses"},
        {label: "Resources", href: "/resources"}
      ]
    }
  ],
  seo: {
    title: "Mistfall Hunter Wiki — Best Builds, Class Tier List & Beginner Guide (2026)",
    description:
      "The most complete Mistfall Hunter wiki: S-Tier builds with specific affixes, class tier list based on June 2026 beta data, beginner extraction guide, weapon stats, boss strategies, and farming routes. Updated for launch.",
    canonicalPath: "/",
    keywords: [
      "Mistfall Hunter Wiki",
      "Mistfall Hunter guide",
      "Mistfall Hunter builds",
      "Mistfall Hunter tier list",
      "Mistfall Hunter beginner guide",
      "Mistfall Hunter classes",
      "Mistfall Hunter extraction"
    ]
  },
  faqs: siteFaqs
};

export const homeHeroImage = mediaRecords.steamHero;
