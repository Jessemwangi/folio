import type { IProject } from "../Interface/IProject";

interface EarlierWorkProps {
  projects: IProject[];
}

const linkClass =
  "text-sm font-medium text-blue-700 dark:text-blue-300 hover:underline";
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const EarlierWork: React.FC<EarlierWorkProps> = ({ projects }: EarlierWorkProps) => {
  if (projects.length === 0) return null;

  return (
    <div className="mt-16">
      <h3 className="text-2xl font-bold text-center">Earlier &amp; Learning Projects</h3>
      <p className="text-center text-gray-600 dark:text-gray-400 mt-2 mb-8">
        Smaller builds from training and personal practice.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden"
          >
            <img
              src={project.image}
              alt={`${project.name} screenshot`}
              loading="lazy"
              className="h-32 w-full object-cover object-top bg-gray-100 dark:bg-gray-900"
            />
            <div className="flex flex-col flex-1 p-4">
              <h4 className="font-bold">{project.name}</h4>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{project.description}</p>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                {project.stack.slice(0, 5).join(" · ")}
              </p>
              <div className="mt-auto pt-3 flex flex-wrap gap-x-4 gap-y-1">
                {project.liveSiteUrl && (
                  <a href={project.liveSiteUrl} {...external} className={linkClass}>
                    Live site
                  </a>
                )}
                {project.sourceCodeUrl && (
                  <a href={project.sourceCodeUrl} {...external} className={linkClass}>
                    Source
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EarlierWork;
