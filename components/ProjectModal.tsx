"use client"

import { useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface Project {
  id: string
  title: string
  category: string
  tags: string[]
  thumbnail: string
  images: string[]
  description: string
  tools: string[]
  year: string
}

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Project Images */}
        <div className="aspect-[16/10] relative overflow-hidden rounded-t-2xl">
          <Image src={project.images?.[0] || project.thumbnail} alt={project.title} fill className="object-cover" />
        </div>

        {/* Project Details */}
        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-block px-4 py-2 bg-accent text-accent-foreground font-ui font-semibold rounded-full">
              {project.category}
            </span>
            <span className="text-gray-500 font-ui">{project.year}</span>
          </div>

          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">{project.title}</h2>

          <p className="font-ui text-gray-700 text-lg mb-8 leading-relaxed">{project.description}</p>

          {/* Tools Used */}
          <div className="mb-8">
            <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">Tools Used</h3>
            <div className="flex flex-wrap gap-3">
              {project.tools.map((tool) => (
                <span key={tool} className="px-4 py-2 bg-gray-100 text-gray-700 font-ui rounded-lg">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mb-8">
            <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-primary/10 text-primary font-ui text-sm rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Additional Images */}
          {project.images && project.images.length > 1 && (
            <div className="mb-8">
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">Process & Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.images.slice(1).map((image, index) => (
                  <div key={index} className="aspect-[4/3] relative rounded-lg overflow-hidden">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${project.title} detail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button variant="primary" size="lg">
              View Live Project
            </Button>
            <Button variant="outline" size="lg" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
