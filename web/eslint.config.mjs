import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"

const eslintConfig = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "jsx-a11y/alt-text": "off",
      "@next/next/no-img-element": "off",
      "react/no-unescaped-entities": "off",
      // Event filters are restored from sessionStorage after hydration
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]

export default eslintConfig
