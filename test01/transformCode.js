import { transform } from "@babel/standalone";
import build from "../build/index.js"

  //var plugins = [];
  //plugins.push('babelPluginImportHtmlToString');

export function transformCode(content, runtime = "module") {
  const { code } = transform(content, {
    //plugins: [[require("../build"), { runtime }]],
    plugins: [[build, { runtime }]],
  });

  return code;
}

//export default transformCode;
