import React from "react";
import { Link } from "react-router-dom";

const ProblemCard = ({ problem }) => {
  const statusColor =
    problem.status === "Solved"
      ? "bg-green-100 text-green-800"
      : "bg-gray-100 text-gray-800";

  return (
    <Link to={`/problems/${problem.id}`}>
      <div className={`p-4 mb-4 rounded-lg shadow-md ${statusColor} hover:shadow-lg transition`}>
        <h3 className="font-semibold text-lg">{problem.title}</h3>
        <p className="text-sm">Difficulty: {problem.difficulty}</p>
        <p className="text-sm">XP: {problem.xp}</p>
        <p className="text-sm font-medium">Status: {problem.status}</p>
      </div>
    </Link>
  );
};

export default ProblemCard;
