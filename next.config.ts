import createNextIntlPlugin from "next-intl/plugin";
import type {NextConfig} from "next";
import {dirname} from "node:path";
import {fileURLToPath} from "node:url";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const rootDir = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: rootDir,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "shared.akamai.steamstatic.com"
      },
      {
        protocol: "https",
        hostname: "cdn.akamai.steamstatic.com"
      },
      {
        protocol: "https",
        hostname: "mistfallhunter.com"
      },
      {
        protocol: "https",
        hostname: "lf16-fe.bytedgame.com"
      },
      {
        protocol: "https",
        hostname: "shared.fastly.steamstatic.com"
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com"
      }
    ]
  }
};

export default withNextIntl(nextConfig);
