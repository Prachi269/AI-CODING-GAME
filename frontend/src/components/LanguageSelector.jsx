const languages = [
  { id: "javascript", label: "JS" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "cpp", label: "C++" },
  { id: "c", label: "C" }
];

const LanguageSelector = ({ language, setLanguage }) => {
  return (
    <div className="flex gap-2 mb-2">
      {languages.map(lang => (
        <button
          key={lang.id}
          onClick={() => setLanguage(lang.id)}
          className={`px-3 py-1 rounded text-sm font-medium
          ${language === lang.id
            ? "bg-blue-600 text-white"
            : "bg-gray-200 dark:bg-gray-700"}`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSelector;
