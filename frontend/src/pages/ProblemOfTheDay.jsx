import problems from "../data/problems";
import { useNavigate } from "react-router-dom";
import "../styles/potd.css";

const ProblemOfTheDay = () => {
  const navigate = useNavigate();

  const potdProblems = problems.filter(p => p.potd);
  const todayIndex = new Date().getDate() % potdProblems.length;
  const problem = potdProblems[todayIndex];

  return (
    <div className="potd-page">
      <h1>🔥 Problem of the Day</h1>

      <div className="potd-card">
        <h2>{problem.title}</h2>

        <span className={`badge ${problem.difficulty.toLowerCase()}`}>
          {problem.difficulty}
        </span>

        <p>{problem.description.slice(0, 140)}...</p>

        <div className="potd-footer">
          <span className="xp">+{problem.xp} XP</span>
          <button onClick={() => navigate(`/problems/${problem.id}`)}>
            Solve Now →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProblemOfTheDay;
