import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

export default defineConfig([
  // ビルド結果はチェックしない
  globalIgnores(["dist/"]),

  // すべての JS に ESLint の推奨ルールを適用
  {
    files: ["**/*.js"],
    extends: [js.configs.recommended],
  },

  // ブラウザで動くファイル（document や window を使える）
  {
    files: ["**/*.js"],
    ignores: ["*.config.js"],
    languageOptions: { globals: globals.browser },
  },

  // Node.js で動く設定ファイル（process などを使える）
  {
    files: ["*.config.js"],
    languageOptions: { globals: globals.node },
  },
]);
