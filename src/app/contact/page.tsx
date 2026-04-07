import type { Metadata } from "next";
import Link from "next/link";
import { contactInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact | Melike Borhan",
  description:
    "Get in touch with Melike Borhan — Frontend Developer open to collaboration and new opportunities.",
};

export default function ContactPage() {
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            I&apos;m always open to discussing new opportunities, interesting
            projects, or just having a chat about technology. Feel free to reach
            out!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          {/* Email */}
          <Link
            href={`mailto:${contactInfo.email}`}
            id="contact-email"
            className="group flex flex-col items-center gap-4 rounded-2xl border border-card-border bg-card-bg p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-lg hover:shadow-accent-glow"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gradient-start/20 to-gradient-end/20 transition-transform duration-300 group-hover:scale-110">
              <svg
                className="h-6 w-6 text-accent-light"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="mb-1 font-semibold text-foreground">Email</h3>
              <p className="text-sm text-muted transition-colors group-hover:text-accent-light">
                {contactInfo.email}
              </p>
            </div>
          </Link>

          {/* GitHub */}
          <Link
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-github"
            className="group flex flex-col items-center gap-4 rounded-2xl border border-card-border bg-card-bg p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-lg hover:shadow-accent-glow"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gradient-start/20 to-gradient-end/20 transition-transform duration-300 group-hover:scale-110">
              <svg
                className="h-6 w-6 text-accent-light"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="mb-1 font-semibold text-foreground">GitHub</h3>
              <p className="text-sm text-muted transition-colors group-hover:text-accent-light">
                @melikeborhan
              </p>
            </div>
          </Link>

          {/* LinkedIn */}
          <Link
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            id="contact-linkedin"
            className="group flex flex-col items-center gap-4 rounded-2xl border border-card-border bg-card-bg p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-lg hover:shadow-accent-glow"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gradient-start/20 to-gradient-end/20 transition-transform duration-300 group-hover:scale-110">
              <svg
                className="h-6 w-6 text-accent-light"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </div>
            <div className="text-center">
              <h3 className="mb-1 font-semibold text-foreground">LinkedIn</h3>
              <p className="text-sm text-muted transition-colors group-hover:text-accent-light">
                Melike Borhan
              </p>
            </div>
          </Link>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl border border-card-border bg-card-bg p-8 text-center sm:p-12">
          <h2 className="mb-4 text-2xl font-bold">
            Let&apos;s build something{" "}
            <span className="gradient-text">amazing</span> together
          </h2>
          <p className="mb-8 text-muted">
            Whether you have a project idea, a question, or just want to say
            hello — my inbox is always open.
          </p>
          <Link
            href={`mailto:${contactInfo.email}`}
            id="contact-cta"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-glow transition-all duration-300 hover:opacity-90 hover:shadow-xl hover:shadow-accent-glow"
          >
            Send me an Email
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
        </div>
      </div>
    </section>
  );
}
