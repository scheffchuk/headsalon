import eslintConfigNext from "eslint-config-next";

const eslintConfig = [
  {
    ignores: ["src/components/ai-elements/**", "convex/_generated/**"],
  },
  ...eslintConfigNext,
];

export default eslintConfig;
