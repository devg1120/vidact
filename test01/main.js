
import { transformCode }  from "./transformCode.js";


let content =  `
function App() {
    return (
        <div>
            Hello World!
        </div>
    );
}

document.body.innerHTML = "";
document.body.append(App({}).element.element);

`;

let code = "";

try {
  code = transformCode(content);

} catch (error) {
   console.log(error)
}
console.log(code)
