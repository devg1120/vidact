import fs from 'fs';
import process from 'node:process';


//const inputFilepath = './test.js';
//const outputFilepath = './test_cvt.js';

import { transformCode }  from "./transformCode.js";

console.log(process.argv.length);
if (process.argv.length !=3) {
    console.log("Usage: node main.js <filename>")
    process.exit(1);

}

const inputFilepath =  process.argv[2]
const outputFilepath =  process.argv[2] + ".cvt"

console.log("input", inputFilepath);
console.log("output", outputFilepath);

let code = "";

try {

  const content = fs.readFileSync(inputFilepath, 'utf-8');

  code = transformCode(content);
  code += '\n'
  code += '\n'
  fs.writeFileSync(outputFilepath, code);



} catch (error) {
   console.log(error)
}
console.log(code)
