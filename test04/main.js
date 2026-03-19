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
   
   //console.log("input", inputFilepath);
   //console.log("output", outputFilepath);
   
   let code = "";
   
   try {
        
          const content = fs.readFileSync(inputFilepath, 'utf-8');
        
          code = transformCode(content);
          code += '\n'
          code += '\n'

          if (outputFilepath == 'stdout') {
                 console.log(code)
          } else {
                 fs.writeFileSync(outputFilepath, code);

          }
        
        
   } catch (error) {
           console.log(error)
   }
   
   //console.log(code)
   
}

const  usage_exit = () => {
    console.error("Usage: ")
    console.error("  dir  => dir ")
    console.error("       node main.js -d <input_dir>  <output_dir>")
    console.error("  file => file ")
    console.error("       node main.js -f <input_file> <output_file")
    console.error("  file => stdout ")
    console.error("       node main.js <input_file> ")
    process.exit(1);

}
//console.log(process.argv.length);
if (process.argv.length < 3) {
    //console.log("Usage: node main.js <inputdir> <outputdir>")
    usage_exit();

}

let mode = ""

if (process.argv[2] == '-d') {
    console.error("mode: convert directry to directory")
    if (process.argv.length != 5) {
       usage_exit();
    }

    const dir = process.argv[3]

    if (!fs.existsSync(dir)) {
       console.log("..... not exist dir:", dir)
       process.exit(1);
    }
    mode = "dd"

} else if (process.argv[2] == '-f') {
    console.error("mode: convert file to file")
    if (process.argv.length != 5) {
       usage_exit();
    }
    const file = process.argv[3]

    if (!fs.existsSync(file)) {
       console.log("..... not exist file:", file)
       process.exit(1);
    }
    mode = "ff"
} else  {
    console.error("mode: convert file to stdout")
    if (process.argv.length != 3) {
       usage_exit();
    }
    const file = process.argv[2]

    if (!fs.existsSync(file)) {
       console.log("..... not exist file:", file)
       process.exit(1);
    }
    mode = "fo"
}

console.error("mode:", mode)
//process.exit(1);

if ( mode == "dd") {

   const inputDir  =  process.argv[3]
   const outputDir =  process.argv[4]
   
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

} else if ( mode == "ff" ) {
   const inputFile  =  process.argv[3]
   const outputFile =  process.argv[4]
   
   react_convert(inputFile, outputFile)
   

} else if ( mode == "fo" ) {
   const inputFile  =  process.argv[2]
   
   react_convert(inputFile, 'stdout')


}

