/** @type {import('next').NextConfig} */
const isGHPages = process.env.GITHUB_PAGES === "1";

const nextConfig = {
  output: isGHPages ? "export" : undefined,
  basePath: isGHPages ? "/Condicioners" : "",
  assetPrefix: isGHPages ? "/Condicioners/" : "",
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
  images: {
    unoptimized: isGHPages,
    ...(isGHPages ? {} : {
      remotePatterns: [
        { protocol: "https", hostname: "**" },
        { protocol: "http", hostname: "**" },
      ],
    }),
  },
};

export default nextConfig;
