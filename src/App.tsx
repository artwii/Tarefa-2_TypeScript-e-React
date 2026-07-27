import { useState } from "react";
import "./App.css";
import SearchLogic from "./components/SearchLogic";

function App() {
  const [search, setSearch] = useState<string>("");

  return (
    <>
      <input
        type="text"
        placeholder="Digite o nome do filme..."
        value={search}
        onChange={(s) => setSearch(s.target.value)}
      />
      <SearchLogic search={search} />
    </>
  );
}
export default App;
