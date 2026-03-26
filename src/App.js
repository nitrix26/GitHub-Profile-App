import React from "react";
import ReactDOM from "react-dom/client"
import Header from "./components/Header";
import Body from "./components/Body";
function App(){
    return (
        <>
       <Header></Header>
       <Body></Body>
        </>
    )
}

const Root = ReactDOM.createRoot(document.getElementById("root"))
Root.render(<App></App>)