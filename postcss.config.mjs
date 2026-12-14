import path from "node:path";

const pluginPath = path.join(process.cwd(), "scripts/tailwind-postcss.cjs");

const config = {
  plugins: {
    [pluginPath]: {},
  },
};

export default config;
