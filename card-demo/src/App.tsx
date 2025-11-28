import React from "react";
import Card from "./components/cards/Card";
import { cardConfig } from "./data/cardConfig";

const App: React.FC = () => {
  return (
    <div>
      <Card config={cardConfig} />
    </div>
  );
};

export default App;
