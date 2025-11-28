// 6-u21769584

import React from "react";
import ReactDOM from "react-dom/client";


// import { PokemonApp } from "./components/PokemonApp";

const Greeting: React.FC = () => {
    return (
        <div>
            <h2>Hello React!</h2>
            <h3>Black Currency Yoba!!!🤘🏾</h3>
        </div>
    );
};

const root = ReactDOM.createRoot(
    document.getElementById("root") as HTMLElement
);

// root.render(<PokemonApp />);
root.render(<Greeting />);
