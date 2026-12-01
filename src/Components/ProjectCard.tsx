import type { IProject, ProjectStatus } from "../Interface/IProject";

interface ProjectCardProps {
  project: IProject;
}

const statusStyles: Record<ProjectStatus, { label: string; className: string }> = {
  live: {
    label: "Live",
    className: "bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-200",
  },
  ongoing: {
    label: "Ongoing",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200",
  },
  paused: {
    label: "Paused by client",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200",
  },
  completed: {
    label: "Completed",
    className: "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
  },
};

const primaryLink =
  "text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-4 py-2 text-center transition-colors";
const secondaryLink =
  "inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600";

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.09.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const ProjectCard: React.FC<ProjectCardProps> = ({ project }: ProjectCardProps) => {
  const status = project.status ? statusStyles[project.status] : undefined;
  const repos = Object.entries(project.sourceCode ?? {});
  const hasSourceUrl = project.sourceCodeUrl && project.sourceCodeUrl !== "#";
  const isCaseStudy = Boolean(project.challenge);
  const fit = project.imageFit === "contain" ? "object-contain p-6" : "object-cover object-top";

  return (
    <article className="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      {project.figures ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200 dark:bg-gray-700">
          {project.figures.map((figure) => (
            <figure key={figure.src} className="bg-white dark:bg-gray-800">
              <img
                src={figure.src}
                alt={figure.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-contain bg-white"
              />
              <figcaption className="px-3 py-2 text-xs text-gray-600 dark:text-gray-300">
                {figure.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="h-48 sm:h-56 bg-gray-100 dark:bg-gray-900 overflow-hidden">
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            className={`w-full h-full ${fit}`}
          />
        </div>
      )}

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {status && (
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${status.className}`}>
              {status.label}
            </span>
          )}
          {project.period && (
            <span className="text-xs text-gray-500 dark:text-gray-400">{project.period}</span>
          )}
        </div>
        <h3 className="text-2xl font-bold">{project.name}</h3>
        {project.role && (
          <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mt-1">{project.role}</p>
        )}

        {isCaseStudy ? (
          <dl className="mt-4 space-y-4 text-gray-700 dark:text-gray-300">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Challenge
              </dt>
              <dd className="mt-1">{project.challenge}</dd>
            </div>
            {project.contributions && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  What I did
                </dt>
                <dd>
                  <ul className="mt-1 list-disc pl-5 space-y-1">
                    {project.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="mt-4 text-gray-700 dark:text-gray-300">{project.description}</p>
        )}

        {project.note && (
          <p className="mt-4 text-sm rounded-md border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-900/20 text-gray-700 dark:text-gray-300 px-3 py-2">
            {project.note}
          </p>
        )}

        <div className="mt-auto pt-5">
          <ul className="flex flex-wrap gap-2 mb-4" aria-label="Technology">
            {project.stack.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-semibold px-2.5 py-0.5 rounded-full"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2">
            {project.liveSiteUrl && project.liveSiteUrl !== "#" && (
              <a href={project.liveSiteUrl} {...external} className={primaryLink}>
                View Live Site
              </a>
            )}
            {project.learnerUrl && (
              <a href={project.learnerUrl} {...external} className={secondaryLink}>
                Learner Portal
              </a>
            )}
            {project.adminUrl && (
              <a href={project.adminUrl} {...external} className={secondaryLink}>
                Admin Dashboard
              </a>
            )}
            {project.extraLinks?.map((link) => (
              <a key={link.url} href={link.url} {...external} className={secondaryLink}>
                {link.label}
              </a>
            ))}
            {repos.map(([repoName, repoUrl]) => (
              <a key={repoName} href={repoUrl} {...external} className={secondaryLink}>
                <GithubIcon />
                {repoName.charAt(0).toUpperCase() + repoName.slice(1)}
              </a>
            ))}
            {hasSourceUrl && repos.length === 0 && (
              <a href={project.sourceCodeUrl} {...external} className={secondaryLink}>
                <GithubIcon />
                Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
