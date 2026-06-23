import {mainNavigation} from "@/content/navigation";

export const publicRoutes = mainNavigation.map((item) => item.href);

export function normalizePath(path: string) {
  if (path === "") {
    return "/";
  }

  return path.startsWith("/") ? path : `/${path}`;
}
