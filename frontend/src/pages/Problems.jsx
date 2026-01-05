import { useNavigate } from "react-router-dom";
import problems from "../data/problems";
import "../styles/problem.css";

const Problems = () => {
  const navigate = useNavigate();

  return (
    <div className="problems-page">
      <h2 className="page-title">Problems</h2>

      <div className="problems-list">
        {problems.map((problem) => (
          <div key={problem.id} className="problem-card">
            <div>
              <h3>{problem.title}</h3>

              <span
                className={`difficulty ${problem.difficulty.toLowerCase()}`}
              >
                {problem.difficulty}
              </span>
            </div>

            <div className="problem-right">
              <span className="xp">+{problem.xp} XP</span>

              <button
                className="start-btn"
                onClick={() => navigate(`/problems/${problem.id}`)}
              >
                Start
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Problems;
