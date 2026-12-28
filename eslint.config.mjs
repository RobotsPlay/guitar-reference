import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    // Everything outside the theory module talks to its front door only.
    ignores: ["src/theory/**"],
    rules: {
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            {
              target: ".",
              from: "./src/theory",
              except: ["./index.ts"],
              message: "Import from @/theory. Its data and calculations are private.",
            },
            {
              target: ".",
              from: ["./node_modules/tonal", "./node_modules/@tonaljs"],
              message: "Only the theory module may use Tonal.",
            },
          ],
        },
      ],
    },
  },
  {
    // The theory module can't see the test data, or anything else in the app.
    files: ["src/theory/**"],
    rules: {
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            {
              target: "./src/theory",
              from: ".",
              except: ["./src/theory", "./node_modules"],
              message: "The theory module stands alone. It never imports test data or app code.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    ".netlify/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
