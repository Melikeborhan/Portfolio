import type { ProjectCardProps } from "@/components/ProjectCard";

export const projects: ProjectCardProps[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with user authentication, product listings, shopping cart, and payment integration. Built with a modern stack for optimal performance.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    githubUrl: "https://github.com/melikeborhan/ecommerce-platform",
    liveUrl: "https://ecommerce-demo.vercel.app",
  },
  {
    title: "Task Manager App",
    description:
      "A drag-and-drop task management tool inspired by Trello. Features real-time updates, board customization, and collaborative workspaces.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/melikeborhan/task-manager",
    liveUrl: "https://taskmanager-demo.vercel.app",
  },
  {
    title: "Weather Dashboard",
    description:
      "A sleek weather dashboard that displays current conditions and 5-day forecasts with interactive charts. Integrates with the OpenWeather API.",
    technologies: ["Next.js", "TypeScript", "Chart.js", "Tailwind CSS"],
    githubUrl: "https://github.com/melikeborhan/weather-dashboard",
  },
  {
    title: "Blog Platform",
    description:
      "A markdown-powered blogging platform with syntax highlighting, categories, search functionality, and an admin panel for content management.",
    technologies: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/melikeborhan/blog-platform",
    liveUrl: "https://blog-demo.vercel.app",
  },
  {
    title: "Portfolio Website",
    description:
      "This very portfolio website! A modern, responsive developer portfolio built with Next.js App Router and Tailwind CSS, deployed on Vercel.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/melikeborhan/portfolio",
    liveUrl: "#",
  },
  {
    title: "Chat Application",
    description:
      "A real-time chat application with rooms, direct messaging, typing indicators, and message history. Features a responsive UI with dark mode.",
    technologies: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
    githubUrl: "https://github.com/melikeborhan/chat-app",
  },
];

export const technologies = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "🔷" },
  { name: "JavaScript", icon: "🟨" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Node.js", icon: "🟩" },
  { name: "HTML5", icon: "🌐" },
  { name: "CSS3", icon: "🎭" },
  { name: "Git", icon: "🔀" },
  { name: "MongoDB", icon: "🍃" },
  { name: "SQL Server", icon: "🗄️" },
  { name: "REST APIs", icon: "🔗" },
];

export const contactInfo = {
  email: "melikeborhan@example.com",
  github: "https://github.com/melikeborhan",
  linkedin: "https://linkedin.com/in/melikeborhan",
};
