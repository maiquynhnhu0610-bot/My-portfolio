"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

interface Project {
  id: string
  title: string
  category: string
  tags: string[]
  thumbnail: string
  description: string
  tools: string[]
  year: string
}

interface ProjectCardProps {
  project: Project
  onViewProject: () => void
}

export default function ProjectCard({ project, onViewProject }: ProjectCardProps) {
  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Project Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.thumbnail || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={onViewProject}
              className="bg-white text-primary hover:bg-gray-100"
            >
              View
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onViewProject}
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Case Study
            </Button>
          </div>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm font-ui font-semibold rounded-full">
            {project.category}
          </span>
          <span className="text-sm text-gray-500 font-ui">{project.year}</span>
        </div>

        <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">{project.title}</h3>

        <p className="font-ui text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-ui rounded">
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-ui rounded">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
