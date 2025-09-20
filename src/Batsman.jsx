import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixs, setSixes] = useState(0);
  const handleSingles = () => {
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
  };

  const handleSix = () => {
    const updatedRuns = runs + 6;
    const updatedSixes = sixs + 1;
    setSixes(updatedSixes);
    setRuns(updatedRuns);
  };

  const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
  };

  return (
    <div>
      <h3>Player: Bangladesi Batsman</h3>
      <p><small>Six: {sixs}</small></p>
      {runs > 50 && <h1>You have scored: 50</h1>}
      {runs > 100 && <h1>You have scored: 100</h1>}
      <h2>Score: {runs}</h2>
      <button onClick={handleSingles}>Singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
