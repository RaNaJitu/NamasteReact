
//   const heading = React.createElement("h1", {id: "title", value: "Hello World from React 11"}, "Hello World from React");
//   const root = ReactDOM.createRoot(document.getElementById("root"));
  
// root.render(heading);
import React from "react";
import ReactDOM from "react-dom/client";

//React Element -  JS Object => convert into HTML Element
const parent = React.createElement("div", {id: "parent"},
  [
    React.createElement("div", {id: "child", key: "child1"}, 
    [   React.createElement("h1", { key: "1" }, "I am h1 tag from React"),
        React.createElement("h2", { key: "2" }, "I am h2 tag from React"),
    ]),
    React.createElement("div", {id: "child2", key: "child2"}, 
    [   React.createElement("h1", { key: "3" }, "I am h1 tag from React"),
        React.createElement("h2", { key: "4" }, "I am h2 tag from React"),
    ])
  
  ]
); //JSX
console.log(parent);
//! Epic 03 starts here
//JSX -  JSX IS NOT HTML IS JS
//JSX -  JSX IS HTML like or XML syntax
// JSX (TRANSPILED BEFORE IT REACHES THE JS ENGINE) pracel using BABEL it converts JSX into React.createElement() calls
// JSX => Babel => React.createElement() => JS Object => HTML Element 
const jsxHeading = (<h1 id="heading">Jeet</h1>) //- React Element
console.log(jsxHeading);

const JsxComponent = () => (

    <h2>Component 2</h2>
    
)

// Component  -  FUNCTION THAT RETURNS JSX code or React Element
// Component Composition - combining multiple components together to form a complex UI

const JsxParent = () => (
  <div>
    <h1>Component 1</h1>
    <JsxComponent />
    { parent}
  </div>
)


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
root.render(<JsxParent />);
// root.render(jsxHeading);