import { build } from "rolldown";

await build({
  input: "src/index.ts", // import { Connection } from "pg"; console.log(new Connection());
  platform: "node",
  resolve: {
    conditionNames: ["module"],
  },
});
