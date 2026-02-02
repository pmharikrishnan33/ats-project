const Results = ({ results }) => {
  return (
    <div>
      <h2>Candidate Ranking</h2>
      {results.map((r, i) => (
        <div key={i}>
          <h4>{r.fileName}</h4>
          <p>Match Score: {r.score}%</p>
        </div>
      ))}
    </div>
  );
};

export default Results;
