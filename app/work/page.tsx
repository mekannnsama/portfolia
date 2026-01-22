import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Work() {
  return (
    <main className="max-w-6xl mx-auto p-8">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold">Selected Works</h1>
          <p className="mt-2 text-gray-600">
            A curated selection of my recent projects.
          </p>
        </div>
      </div>

      <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </section>
    </main>
  );
}
