import MatchCard from "./MatchCard";

function MatchList({ MatchData }) {
  return (
    <div className="match-list">
      {MatchData.map((match, idx) => (
        <MatchCard key={match.dateAndTime ?? idx} MatchNumber={match} />
      ))}
    </div>
  );
}

export default MatchList;
