import { useState } from "react";
import LanguageSelector from "./LanguageSelector";
import "./Editor.css";

const Editor = ({ problem }) => {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(problem.starterCode[language]);

  return (
    <div className="editor-container">
      
      <div className="editor-top">
        <LanguageSelector value={language} onChange={setLanguage} />
        <div className="editor-actions">
          <button className="run-btn">Run</button>
          <button className="submit-btn">Submit</button>
        </div>
      </div>

      <textarea
        className="editor-textarea"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <div className="editor-output">
        Output will appear here...
      </div>
    </div>
  );
};

export default Editor;
