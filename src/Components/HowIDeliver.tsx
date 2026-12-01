const steps = [
  {
    title: "Requirements discovery",
    text: "Turn business needs and user stories into clear, testable requirements with the stakeholders.",
  },
  {
    title: "Solution architecture",
    text: "Choose the stack, data model and integrations, and write down the technical decisions and trade-offs.",
  },
  {
    title: "Technical planning",
    text: "Break the work into tasks, set priorities and coordinate the team, including external vendors.",
  },
  {
    title: "Build with AI assistance",
    text: "Implement in small, reviewable steps, using AI tools to speed up the routine work.",
  },
  {
    title: "Quality assurance",
    text: "Code review, automated tests and validation documentation before anything is released.",
  },
  {
    title: "Deployment & operations",
    text: "Containerised deployments, automated releases, health checks and monitoring.",
  },
];

const HowIDeliver: React.FC = () => {
  return (
    <section id="delivery" className="py-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center">How I Deliver Projects</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mt-3 mb-10 max-w-2xl mx-auto">
        The same six steps whether I'm leading a team or working alone.
      </p>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex gap-4 bg-white dark:bg-gray-800 rounded-lg shadow p-5"
          >
            <span
              aria-hidden="true"
              className="flex-none w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-bold">{step.title}</h3>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowIDeliver;
