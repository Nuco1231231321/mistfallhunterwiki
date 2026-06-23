import {NextRequest, NextResponse} from "next/server";
import {routing} from "@/i18n/routing";

export default function middleware(request: NextRequest) {
  const {pathname} = request.nextUrl;
  const defaultLocale = routing.defaultLocale;
  const defaultPrefix = `/${defaultLocale}`;

  if (pathname === defaultPrefix || pathname.startsWith(`${defaultPrefix}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultPrefix.length) || "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"]
};
