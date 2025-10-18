import "./App.css";
import MatchList from "./components/MatchList";
import MatchData from "./data";

function App() {
  return <MatchList MatchData={MatchData} />;
}

export default App;
