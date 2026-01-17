
//   const heading = React.createElement("h1", {id: "title", value: "Hello World from React 11"}, "Hello World from React");
//   const root = ReactDOM.createRoot(document.getElementById("root"));
  
// root.render(heading);


const parent = React.createElement("div", {id: "parent"},
  [
    React.createElement("div", {id: "child"}, 
    [   React.createElement("h1", {}, "I am h1 tag from React"),
        React.createElement("h2", {}, "I am h2 tag from React")
    ]),
    React.createElement("div", {id: "child2"}, 
    [   React.createElement("h1", {}, "I am h1 tag from React"),
        React.createElement("h2", {}, "I am h2 tag from React")
    ])
    
    
  ]
); //JSX
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("header"));
// const root2 = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
// root2.render(parent);