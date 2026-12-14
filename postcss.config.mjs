import path from "node:path";

const pluginPath = path.join(process.cwd(), "scripts/tailwind-postcss.cjs");
const isDev = process.env.NODE_ENV === "development" || process.env.npm_lifecycle_event === "dev";

const config = {
  plugins: isDev ? {} : { [pluginPath]: {} },
};

export default config;
