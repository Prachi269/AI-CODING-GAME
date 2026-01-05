const Resume = () => {
  return (
    <div className="max-w-6xl mx-auto px-8 py-10 space-y-10">

      {/* TITLE */}
      <div>
        <h1 className="text-3xl font-extrabold mb-1">Resume Builder</h1>
        <p className="text-gray-500">Create a clean, recruiter-ready resume</p>
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-[#020617] p-6 rounded-xl border dark:border-gray-800 shadow">
        <input className="input" placeholder="Full Name" />
        <input className="input" placeholder="Role" />
        <input className="input" placeholder="Skills (comma separated)" />
        <input className="input" placeholder="Projects" />
        <input className="input" placeholder="GitHub URL" />
        <input className="input" placeholder="LinkedIn URL" />

        <button className="col-span-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded font-semibold">
          Save Resume
        </button>
      </div>

      {/* PREVIEW */}
      <div className="bg-white dark:bg-[#020617] p-8 rounded-xl border dark:border-gray-800 shadow">
        <h2 className="text-2xl font-bold">Your Name</h2>
        <p className="text-gray-500 mb-6">Frontend Developer</p>

        <section className="mb-5">
          <h3 className="font-semibold text-lg mb-2">Skills</h3>
          <p>React, Tailwind, Node.js, DSA</p>
        </section>

        <section className="mb-5">
          <h3 className="font-semibold text-lg mb-2">Projects</h3>
          <p>AI Coding Game Platform</p>
        </section>

        <section className="flex gap-6 text-blue-600">
          <span>GitHub</span>
          <span>LinkedIn</span>
        </section>
      </div>
    </div>
  );
};

export default Resume;
