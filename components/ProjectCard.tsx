import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group rounded-2xl border overflow-hidden hover:shadow-sm transition">
      <div className="relative aspect-[4/3] bg-gray-100">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-[1.02] transition"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={false}
          />
        ) : null}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg">{project.title}</h3>
        <p className="mt-2 text-sm text-gray-600">{project.description}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="text-xs rounded-full border px-2 py-1 text-gray-700"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-3 text-sm">
          <Link
            href={`/work/${project.slug}`}
            className="underline underline-offset-4"
          >
            View
          </Link>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 text-gray-700"
            >
              Live
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 text-gray-700"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
