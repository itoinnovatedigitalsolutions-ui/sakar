import { useParams, Link } from "react-router-dom";
import { roadProjects, miningProjects, transportProjects } from "@/data/projects";

export default function ProjectDetail() {
  const { category, id } = useParams();
  let projects: any[] = [];
  if (category === "road") projects = roadProjects;
  if (category === "mining") projects = miningProjects;
  if (category === "transport") projects = transportProjects;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return (
      <main className="container mt-16">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <p className="mt-4">The requested project could not be located.</p>
        <div className="mt-6">
          <Link to="/projects" className="text-accent underline">Back to Projects</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container mt-16">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <img src={project.img} alt={project.title} className="rounded-lg object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-primary">{project.title}</h1>
          <p className="mt-4 text-muted-foreground">{project.desc}</p>
          <div className="mt-6">
            <Link to="/projects" className="text-accent underline">Back to Projects</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
