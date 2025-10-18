function MatchCard({ MatchNumber }) {
  let borderClassName = "no-border";

  if (!MatchNumber.completed) {
    borderClassName = "yes-border";
  }

  return (
    <div className="match-card">
      <div className={borderClassName + " match-card-content"}>
        <div className="league-date">
          <p className="league">{MatchNumber.league}</p>
          <p className="date">{MatchNumber.dateAndTime}</p>
        </div>
        {/*  */}
        <div className="match-result">
          <div className="team1">
            <img src={MatchNumber.team1.logo} alt={MatchNumber.team1.name} />
            <p>{MatchNumber.team1.name}</p>
          </div>
          {MatchNumber.completed ? (
            <p className="scoreboard">
              {MatchNumber.team1.score} : {MatchNumber.team2.score}
            </p>
          ) : (
            <p className="upcoming">Upcoming</p>
          )}
          <div className="team2">
            <img src={MatchNumber.team2.logo} alt={MatchNumber.team2.name} />
            <p>{MatchNumber.team2.name}</p>
          </div>
        </div>
        {/*  */}
        <div className="line"></div>
        {/*  */}
        <div className="match-info1">
          <div className="match-info1-1">
            <div>
              <p className="left">Stadium</p>
              <p className="right">{MatchNumber.stadium}</p>
            </div>
            <div>
              <p className="left">Referee</p>
              <p className="right">{MatchNumber.referee}</p>
            </div>
          </div>

          {MatchNumber.completed ? (
            <div className="match-info1-2">
              <div>
                <p className="left">Attendance</p>
                <p className="right">{MatchNumber.attendeance}</p>
              </div>
              <div>
                <p className="left">MOTM</p>
                <p className="right">{MatchNumber.MOTM}</p>
              </div>
            </div>
          ) : null}
        </div>
        {/*  */}
        {MatchNumber.completed ? (
          <div className="match-info2">
            <div>
              <div>
                <p className="left">Possession</p>
                <p className="right">{MatchNumber.possesion}</p>
              </div>
              <div>
                <p className="left">Shots</p>
                <p className="right">{MatchNumber.shots}</p>
              </div>
            </div>
            <div>
              <div>
                <p className="left">On Target</p>
                <p className="right">{MatchNumber.onTarget}</p>
              </div>
              <div>
                <p className="left">Fouls</p>
                <p className="right">{MatchNumber.fouls}</p>
              </div>
            </div>
            <div>
              <div>
                <p className="left">Yellow</p>
                <p className="right">{MatchNumber.yellow}</p>
              </div>
              <div>
                <p className="left">Red</p>
                <p className="right">{MatchNumber.red}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="btns">
            <button className="reminder">Set Reminder</button>
            <button className="calandar">Add To Calendar</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MatchCard;
