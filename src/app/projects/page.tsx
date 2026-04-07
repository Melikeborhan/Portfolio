import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Melike Borhan",
  description:
    "Explore projects built by Melike Borhan — React, Next.js, and full-stack web applications.",
};

export default function ProjectsPage() {
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            A collection of projects I&apos;ve built — from full-stack apps to
            interactive dashboards. Each project reflects my passion for clean
            code and great user experience.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
