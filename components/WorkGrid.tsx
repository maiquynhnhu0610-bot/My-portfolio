"use client"

import { useState } from "react"
import ProjectCard from "./ProjectCard"
import ProjectModal from "./ProjectModal"
import projectsData from "@/data/projects.json"

const categories = ["All", "Illustration", "3D Art", "Packaging", "UX/UI"]

export default function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === "All"
      ? projectsData.projects
      : projectsData.projects.filter((project) => project.category === activeCategory)

  return (
    <section id="work" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">Featured Work</h2>
          <p className="font-ui text-lg text-gray-600 max-w-2xl mx-auto">
            A collection of my latest projects spanning illustration, 3D art, packaging design, and UX/UI.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-ui font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-accent hover:text-accent-foreground shadow-sm"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onViewProject={() => setSelectedProject(project)} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="font-ui text-gray-500 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Project Modal */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  )
}
