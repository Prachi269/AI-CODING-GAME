import { useParams } from "react-router-dom";
import problems from "../data/problems";
import Editor from "../components/Editor";
import "../styles/problemDetail.css";

const ProblemDetail = () => {
  const { id } = useParams();
  const problem = problems.find((p) => p.id === id);

  if (!problem) return <h2>Problem not found</h2>;

  return (
    <div className="problem-layout">
      
      {/* LEFT PANEL */}
      <div className="problem-left">
        <h1>{problem.title}</h1>

        <span className={`badge ${problem.difficulty.toLowerCase()}`}>
          {problem.difficulty}
        </span>

        <section>
          <h3>Description</h3>
          <p>{problem.description}</p>
        </section>

        <section>
          <h3>Input</h3>
          <pre>{problem.input}</pre>
        </section>

        <section>
          <h3>Output</h3>
          <pre>{problem.output}</pre>
        </section>

        <section>
          <h3>Example</h3>
          <pre>{problem.example}</pre>
        </section>

        <section>
          <h3>Test Cases</h3>
          {problem.testCases.map((tc, i) => (
            <pre key={i}>
Input: {tc.input}
Output: {tc.output}
            </pre>
          ))}
        </section>
      </div>

      {/* RIGHT PANEL */}
      <div className="problem-right">
        <Editor problem={problem} />
      </div>

    </div>
  );
};

export default ProblemDetail;
