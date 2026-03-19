import { createText, createElement, append, propUpdater } from "vidact/runtime";
/*--- Import Vidact Runtime Helpers ---*/
function App() {
  let _el_2 = createText("Hello World2! ");
  let _el_ = createElement("div");
  append(_el_, _el_2);
  return {
    element: _el_,
    updateProps: () => {}
  };
}
document.body.innerHTML = "";
document.body.append(App({}).element.element);

