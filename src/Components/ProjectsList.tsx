import { projects } from "../Data/projects";
import ProjectCard from "./ProjectCard";
import EarlierWork from "./EarlierWork";

const ProjectsList: React.FC = () => {
  const featured = projects.filter((project) => project.category === "featured");
  const earlier = projects.filter((project) => project.category === "earlier");

  return (
    <section id="projects" className="py-16">
      <h2 className="text-3xl font-bold text-center mb-12">
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <EarlierWork projects={earlier} />
    </section>
  );
};

export default ProjectsList;
