// src/app/page.tsx
import Image from "next/image";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-3">My Portfolio</h1>
        <p className="text-lg text-gray-400">
          Showcasing my latest works & domain shop
        </p>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, idx) => (
          <a
            key={idx}
            href={project.link}
            className="group bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transform transition duration-300"
          >
            <div className="relative w-full h-56">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm">{project.description}</p>
            </div>
          </a>
        ))}
      </section>

      <footer className="mt-20 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} My Portfolio — Built with Next.js & Tailwind
      </footer>
    </main>
  );
}
