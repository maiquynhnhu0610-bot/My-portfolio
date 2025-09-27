"use client"

import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-gray-900 mb-6 text-balance">
            Portfolio — Illustration · 3D Art · Packaging · UX/UI
          </h1>

          {/* Subtitle */}
          <p className="font-ui text-lg sm:text-xl lg:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto text-pretty">
            I craft visuals and experiences that connect story and form.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contact
            </Button>
          </div>

          {/* Decorative accent */}
          <div className="mt-16 flex justify-center">
            <div className="w-24 h-1 bg-accent rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
