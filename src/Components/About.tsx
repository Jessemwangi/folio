const skillGroups = [
  { label: "Languages", items: "TypeScript, JavaScript, C#, SQL, Python; working knowledge of Java and PHP" },
  { label: "Back end", items: "Node.js, Express, Strapi, ASP.NET / .NET Core, Entity Framework, REST APIs" },
  { label: "Front end", items: "React, Next.js, Vite, Tailwind CSS, MUI" },
  { label: "Data & messaging", items: "SQL Server, PostgreSQL, MariaDB, MongoDB, Firebase, Redis, RabbitMQ" },
  { label: "DevOps & hosting", items: "Docker, GitHub Actions, Nginx, Windows Server and IIS, Hetzner, Vercel" },
  { label: "Security & quality", items: "Role-based access, TOTP two-factor, OAuth sign-in, Jest, code review" },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-10">About</h2>
      <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-700 dark:text-gray-300">
        <p>
          I have over ten years of experience building and running software for the public sector,
          healthcare, education and payments. My work combines system architecture, hands-on
          full-stack development, delivery leadership and AI-assisted development.
        </p>
        <p>
          I am based in Helsinki and work with teams in Kenya and the UK. I am looking for a
          full-stack, back-end or DevOps role in Finland, while I continue to run PaxVal as
          a self-funded research project.
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 max-w-4xl mx-auto">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {group.label}
            </dt>
            <dd className="mt-1 text-gray-800 dark:text-gray-200">{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default About;
