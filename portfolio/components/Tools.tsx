import { Box, Database, Layers, Server } from "lucide-react";

const ToolsSection = ({
  innerRef,
}: {
  innerRef: (node?: Element | null) => void;
}) => {
  const categories = [
    {
      title: "Backend & APIs",
      skills: ["Node.js", "Express", "Fastify", "FastAPI", "Python"],
      icon: <Server size={20} aria-hidden="true" />,
    },
    {
      title: "Databases & Caching",
      skills: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose", "Redis"],
      icon: <Database size={20} aria-hidden="true" />,
    },
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
      icon: <Layers size={20} aria-hidden="true" />,
    },
    {
      title: "DevOps & Tooling",
      skills: ["Docker", "Git", "Linux", "REST APIs"],
      icon: <Box size={20} aria-hidden="true" />,
    },
  ];

  return (
    <section
      ref={innerRef}
      id="tools"
      className="py-28 bg-[#0d0d0d] px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Technical Arsenal
          </h2>
          <p className="text-neutral-400 text-lg">
            Primary technologies used across production and side projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all"
            >
              <div className="text-blue-400 mb-5">{cat.icon}</div>
              <h3 className="text-lg font-bold text-white mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-white/5 rounded text-xs font-mono text-neutral-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
