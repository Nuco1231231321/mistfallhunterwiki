import type {LinkRecord} from "@/lib/types";

export const mainNavigation: LinkRecord[] = [
  {label: "Home", href: "/"},
  {label: "Beginner Guide", href: "/beginner-guide"},
  {label: "Classes", href: "/classes"},
  {label: "Builds", href: "/builds"},
  {label: "Weapons", href: "/weapons"},
  {label: "Maps", href: "/maps"},
  {label: "Bosses", href: "/bosses"},
  {label: "Resources", href: "/resources"},
  {label: "FAQ", href: "/faq"},
  {label: "News", href: "/news"}
];

export const quickTopicLinks: LinkRecord[] = [
  {
    label: "Best Classes",
    href: "/classes/tier-list",
    description: "Compare launch-window roles for solo, PvE, and PvP."
  },
  {
    label: "Beginner Guide",
    href: "/beginner-guide",
    description: "Learn the extraction loop before risking rare gear."
  },
  {
    label: "Best Builds",
    href: "/builds",
    description: "Start from structured class builds and patch notes."
  },
  {
    label: "Gyldenblod",
    href: "/resources/gyldenblod",
    description: "Track the main resource and farming routes."
  }
];
