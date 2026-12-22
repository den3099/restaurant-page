import path from "node:path";

export default {
  mode: "development",
  entry: "./src/index.html",
  output: {
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
};
