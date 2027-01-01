/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Prevent production builds from replacing chunks used by the dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  webpack(config, { dev }) {
    // Windows-mounted workspaces do not reliably deliver file change events to WSL.
    if (dev && process.cwd().startsWith("/mnt/")) {
      config.watchOptions = { ...config.watchOptions, poll: 1000, aggregateTimeout: 300 };
    }
    return config;
  },
};
export default nextConfig;
