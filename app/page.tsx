import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import Contact from "@/components/Contact";

export default function Home() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online store built with Next.js and Stripe.",
      tags: ["Next.js", "TypeScript", "Stripe", "Tailwind"],
    },
    {
      title: "Task Management App",
      description: "A productivity tool for teams to collaborate effectively.",
      tags: ["React", "Firebase", "Tailwind"],
    },
    {
      title: "AI Dashboard",
      description: "Analytics dashboard powered by machine learning models.",
      tags: ["Python", "React", "D3.js"],
    }
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero />

      <section id="projects" className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      <Contact />
    </div>
  );
}
