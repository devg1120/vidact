import fs from 'fs';
import path from 'path';
import process from 'node:process';


//const inputFilepath = './test.js';
//const outputFilepath = './test_cvt.js';

import { transformCode }  from "./transformCode.js";

const searchFiles = (dirPath) => {
  const allDirents = fs.readdirSync(dirPath, { withFileTypes: true });

  const files = [];
  for (const dirent of allDirents) {
    if (dirent.isDirectory()) {
      const fp = path.join(dirPath, dirent.name);
      files.push(searchFiles(fp));
//    } else if (dirent.isFile() && ['.txt'].includes(path.extname(dirent.name))) {
    } else if (dirent.isFile() ) {
      files.push({
        //dir: path.join(dirPath, dirent.name),
        dir: dirPath,
        name: dirent.name,
      });
    }
  }
  return files.flat();
};


const dir_remove = (path_, topToRemove) => {
let result = path_.startsWith(topToRemove) ? path_.slice(topToRemove.length) : path_;
return result
}

const react_convert = (inputFilepath, outputFilepath) => {
   
   //const inputFilepath =  process.argv[2]
   //const outputFilepath =  process.argv[2] + ".cvt"
   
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
   //console.log(code)
   
}

console.log(process.argv.length);
if (process.argv.length !=4) {
    console.log("Usage: node main.js <inputdir> <outputdir>")
    process.exit(1);

}


const inputDir  =  process.argv[2]
const outputDir =  process.argv[3]

const files1 = fs.readdirSync(inputDir);
console.log(files1)

const files2 = searchFiles(inputDir);
console.log(files2)

for (const e of files2) {
  //console.log(e.dir, e.name);
  //console.log(path.join(e.dir, e.name));
  const source_path = path.join(e.dir, e.name);
  const sub_path = dir_remove(source_path, inputDir)
  const new_path = path.join(outputDir, sub_path) 
  //console.log(new_path)
  const new_dir = path.dirname(new_path)
  //console.log(new_dir)

if (!fs.existsSync(new_dir)){
    fs.mkdirSync(new_dir, { recursive: true });
}
react_convert(source_path, new_path)

  console.log("")
}

process.exit(1);

/*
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
*/

