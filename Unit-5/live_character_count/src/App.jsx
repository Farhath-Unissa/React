import { useState } from "react";
import InputBox from "./components/InputBox";
import CharacterStats from "./components/CharacterStats";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div className="container">
      <h1>Live Character Count</h1>

      <InputBox text={text} setText={setText} />

      <CharacterStats text={text} />
    </div>
  );
}

export default App;