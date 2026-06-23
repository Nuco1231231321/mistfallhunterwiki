import type {MediaRecord} from "@/lib/types";

export const mediaRecords = {
  steamHero: {
    id: "steam-hero",
    src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3282300/5d3a546f19f135dd8651ccd504a6b9462b19cff9/header.jpg",
    alt: "Mistfall Hunter key art from the Steam store page.",
    sourceUrl: "https://store.steampowered.com/app/3282300/Mistfall_Hunter/",
    sourceType: "steam",
    usageNote: "Steam store header used as tracked hero artwork.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games / Skystone Games"
  },
  steamLibraryHero: {
    id: "steam-library-hero",
    src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3282300/8bac50e355879152fac2f706032eaacd48869524/library_hero_2x.jpg",
    alt: "Mistfall Hunter Steam library hero artwork.",
    sourceUrl: "https://steamdb.info/app/3282300/screenshots/",
    sourceType: "steam",
    usageNote: "Steam library hero artwork used for broad hub and guide visuals.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games / Skystone Games"
  },
  officialKeyArt: {
    id: "official-key-art",
    src: "https://mistfallhunter.com/favicon.ico",
    alt: "Mistfall Hunter official site icon.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official site favicon used only as a small fallback marker.",
    capturedAt: "2026-06-23",
    aspectRatio: "1:1",
    credit: "Bellring Games"
  },
  blackarrowArt: {
    id: "blackarrow-art",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/video-mask-1-BYgITAGV.jpg",
    alt: "Official Mistfall Hunter hooded archer character artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official character artwork used for Blackarrow and longbow-related pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  sorcererArt: {
    id: "sorcerer-art",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/video-mask-3-c0KTiOtV.jpg",
    alt: "Official Mistfall Hunter masked caster character artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official character artwork used for Sorcerer and magic build pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  seerArt: {
    id: "seer-art",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/video-mask-4-BSQb5iZ_.jpg",
    alt: "Official Mistfall Hunter ritual support character artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official character artwork used for Seer and support build pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  mercenaryArt: {
    id: "mercenary-art",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/video-mask-5-CMw9U37G.jpg",
    alt: "Official Mistfall Hunter armored warrior character artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official character artwork used for Mercenary and frontline build pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  shadowstrixArt: {
    id: "shadowstrix-art",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/video-mask-6-BrNf-zSq.jpg",
    alt: "Official Mistfall Hunter assassin character artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official character artwork used for Shadowstrix and PvP build pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  hallowgroveEnvironment: {
    id: "hallowgrove-environment",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/gallery-img-4-Cl4Z4Q8n.jpg",
    alt: "Official Mistfall Hunter green ruin environment artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official gallery environment image used for Hallowgrove and beginner route visuals.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  brandrgardeEnvironment: {
    id: "brandrgarde-environment",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/gallery-img-5-D2W-EPyL.jpg",
    alt: "Official Mistfall Hunter red-lit ruined fortress environment artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official gallery environment image used for Brandrgarde and high-risk route visuals.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  solemnNeedlesEnvironment: {
    id: "solemn-needles-environment",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/gallery-img-8-Blnmjhv0.jpg",
    alt: "Official Mistfall Hunter blue cave environment artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official gallery environment image used for Solemn Needles and route risk pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  undergroundRoute: {
    id: "underground-route",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/gallery-img-11-r2xtiC_g.jpg",
    alt: "Official Mistfall Hunter underground ruin route artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official gallery image used for dungeon route, boss prep, and extraction planning visuals.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  corruptedCavern: {
    id: "corrupted-cavern",
    src: "https://lf16-fe.bytedgame.com/obj/gamefe-sg/oasis-act/pst_official/assets/gallery-img-14-CGQ0Nyor.jpg",
    alt: "Official Mistfall Hunter corrupted cavern environment artwork.",
    sourceUrl: "https://mistfallhunter.com/",
    sourceType: "official-site",
    usageNote: "Official gallery image used for boss, resource, and high-risk route pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games"
  },
  gameplayTrailerFrame: {
    id: "gameplay-trailer-frame",
    src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/257349086/e03bab4df06378497f56af37dcdbe91debdd3b85/movie_full.jpg",
    alt: "Mistfall Hunter official Steam gameplay trailer frame.",
    sourceUrl: "https://steamdb.info/app/3282300/screenshots/",
    sourceType: "steam",
    usageNote: "Steam trailer frame used for weapons, builds, and gameplay guide pages.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games / Skystone Games"
  },
  witheredKnightTrailer: {
    id: "withered-knight-trailer",
    src: "https://i.ytimg.com/vi/zHL5Hq-0Oaw/hqdefault.jpg",
    alt: "Mistfall Hunter Withered Knight class trailer thumbnail.",
    sourceUrl: "https://www.youtube.com/watch?v=zHL5Hq-0Oaw",
    sourceType: "developer-video",
    usageNote: "Official PlayStation trailer thumbnail used for Withered Knight class and build context.",
    capturedAt: "2026-06-23",
    aspectRatio: "16:9",
    credit: "Bellring Games / PlayStation"
  }
} satisfies Record<string, MediaRecord>;

export type MediaId = keyof typeof mediaRecords;
