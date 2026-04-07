import Link from "next/link";
import { technologies } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:py-40">
        {/* Background decorative elements */}
        <div className="absolute left-1/2 top-0 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-gradient-start/20 to-gradient-end/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 -z-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl animate-float" />

        <div className="mx-auto max-w-4xl text-center">
          {/* Status badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="text-sm text-accent-light">
              Available for opportunities
            </span>
          </div>

          {/* Name */}
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="gradient-text">Melike Borhan</span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-4 max-w-2xl text-xl text-muted sm:text-2xl">
            Frontend Developer
          </p>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted/80">
            I build modern, responsive, and performant web applications with{" "}
            <span className="font-medium text-accent-light">React</span>,{" "}
            <span className="font-medium text-accent-light">Next.js</span>, and{" "}
            <span className="font-medium text-accent-light">TypeScript</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/projects"
              id="cta-projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-glow transition-all duration-300 hover:opacity-90 hover:shadow-xl hover:shadow-accent-glow"
            >
              View My Work
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>

            <Link
              href="/contact"
              id="cta-contact"
              className="inline-flex items-center gap-2 rounded-xl border border-card-border px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:text-accent-light"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="border-t border-card-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Technologies I Use
            </h2>
            <p className="text-muted">
              My toolkit for building exceptional digital experiences
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {technologies.map((tech, index) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center gap-3 rounded-xl border border-card-border bg-card-bg p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent-glow"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-2xl transition-transform duration-300 group-hover:scale-125">
                  {tech.icon}
                </span>
                <span className="text-sm font-medium text-muted transition-colors group-hover:text-foreground">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="border-t border-card-border px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-card-border bg-card-bg p-8 sm:p-12">
            <h2 className="mb-6 text-3xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m a passionate frontend developer who loves crafting
                beautiful and intuitive user interfaces. With a strong foundation
                in modern JavaScript frameworks including React and Next.js, I
                focus on creating web experiences that are both visually
                appealing and performant.
              </p>
              <p>
                I&apos;m always eager to learn new technologies and stay
                up-to-date with the latest trends in web development. When
                I&apos;m not coding, I enjoy exploring new tools and
                contributing to open-source projects.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
