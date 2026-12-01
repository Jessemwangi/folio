const uses = [
  "Technical research and discovery",
  "Requirements analysis and task breakdown",
  "Code generation",
  "Code review",
  "Test generation",
  "Documentation",
  "Refactoring",
];

const tools = ["GitHub Copilot", "Claude", "Codex"];

const WorkingWithAI: React.FC = () => {
  return (
    <section id="ai" className="py-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center">Working with AI</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mt-3 mb-10 max-w-2xl mx-auto">
        I use AI tools to speed up the delivery lifecycle, not to replace engineering judgement.
      </p>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h3 className="font-bold mb-3">Tools</h3>
        <ul className="flex flex-wrap gap-2" aria-label="AI tools">
          {tools.map((tool) => (
            <li
              key={tool}
              className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-semibold px-3 py-1 rounded-full"
            >
              {tool}
            </li>
          ))}
        </ul>
        <h3 className="font-bold mt-6 mb-3">Where I use them</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 list-disc pl-5 text-gray-700 dark:text-gray-300">
          {uses.map((use) => (
            <li key={use}>{use}</li>
          ))}
        </ul>
      </div>

      <blockquote className="mt-6 border-l-4 border-blue-600 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg px-5 py-4 text-gray-800 dark:text-gray-200">
        AI speeds up implementation. Architecture decisions, quality assurance and accountability for delivery stay with me.
      </blockquote>
    </section>
  );
};

export default WorkingWithAI;
