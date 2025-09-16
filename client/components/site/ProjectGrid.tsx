import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function ProjectTile({ project, category }: { project: any; category: string }) {
  return (
    <article className="group overflow-hidden rounded-xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="h-44 w-full overflow-hidden">
        <img src={project.img} alt={project.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-primary">{project.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.desc}</p>
        <div className="mt-4">
          <Link to={`/projects/${category}/${project.id}`}>
            <Button variant="ghost" className="text-accent hover:bg-accent/10 hover:text-accent">Read More</Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProjectGrid({ projects, category }: { projects: any[]; category: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectTile key={p.id} project={p} category={category} />
      ))}
    </div>
  );
}
