/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("node:path");
const { compile, optimize } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");

module.exports = () => ({
  postcssPlugin: "tailwindcss-node-oxide",
  async Once(root, { result }) {
    const from = result.opts.from || path.join(process.cwd(), "src/app/globals.css");
    const css = root.toString();
    if (!css.includes("tailwindcss")) return;

    const compiler = await compile(css, {
      base: path.dirname(from),
      onDependency() {},
    });

    const scanner = new Scanner({
      sources: [{ base: path.join(process.cwd(), "src"), pattern: "**/*", negated: false }],
    });
    const candidates = scanner.scan();
    const built = compiler.build(candidates);
    const optimized = optimize(built, { minify: process.env.NODE_ENV === "production" });

    root.removeAll();
    root.append(optimized.code);
  },
});

module.exports.postcss = true;
