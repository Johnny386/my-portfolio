import { projects } from "./data/projects";
import "./index.css";

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-8 py-10">
      <section className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">
          Johnny — Data, BI & AI Automation
        </h1>

        <p className="text-lg text-slate-300 mb-8">
          This site is my public knowledge base, project showcase, and technical
          learning space. I document what I build, what I learn, and how I think
          through data problems.
        </p>

        <hr className="border-slate-700 mb-10" />

        <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>

        <div className="grid gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="border border-slate-700 rounded-xl p-6 bg-slate-900"
            >
              <p className="text-sm text-blue-400 mb-2">{project.category}</p>
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-slate-300 mb-3">{project.description}</p>
              <p className="text-green-400 mb-4">{project.impact}</p>

              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 text-sm rounded-full bg-slate-800 border border-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;