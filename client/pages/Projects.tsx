import ProjectGrid from "@/components/site/ProjectGrid";
import { roadProjects, miningProjects, transportProjects } from "@/data/projects";
import { useParams } from "react-router-dom";

export default function Projects() {
  const { category } = useParams();
  const cat = category ? category.toLowerCase() : null;

  const categories: Record<string, { title: string; desc: string; projects: any[] }> = {
    road: {
      title: "Road Projects",
      desc: "A selection of our road infrastructure work.",
      projects: roadProjects,
    },
    mining: {
      title: "Mining Projects",
      desc: "A selection of our mining operations and infrastructure.",
      projects: miningProjects,
    },
    transport: {
      title: "Transport Projects",
      desc: "A selection of our transport terminals and logistics projects.",
      projects: transportProjects,
    },
  };

  // If a category is provided and valid, show only that category
  if (cat && categories[cat]) {
    const c = categories[cat];
    return (
      <main className="mt-16">
        <div className="container py-10">
          <h1 className="text-3xl font-extrabold text-primary">{c.title}</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{c.desc}</p>
        </div>
        <section className="container py-8">
          <div className="mt-6">
            <ProjectGrid projects={c.projects} category={cat} />
          </div>
        </section>
      </main>
    );
  }

  // Default: show overview with links to categories
  return (
    <main className="mt-16">
      <div className="container py-10">
        <h1 className="text-3xl font-extrabold text-primary">Projects</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Explore our work across Road, Mining, and Transport verticals.</p>
      </div>

      <div className="container grid gap-6 md:grid-cols-3">
        {Object.entries(categories).map(([key, val]) => (
          <a key={key} href={`/projects/${key}`} className="block rounded-lg border p-6 text-center hover:shadow-lg">
            <h3 className="text-xl font-bold text-primary">{val.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{val.desc}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
