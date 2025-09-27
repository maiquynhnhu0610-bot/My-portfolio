"use client"

import { Button } from "@/components/ui/button"

const skills = [
  "Digital Illustration",
  "3D Modeling & Rendering",
  "Package Design",
  "UI/UX Design",
  "Brand Identity",
  "Typography",
  "Color Theory",
  "Adobe Creative Suite",
  "Blender",
  "Figma",
]

const timeline = [
  {
    year: "2024",
    title: "Senior Visual Designer",
    company: "Creative Studio Inc.",
    description: "Leading visual design projects for major brands and startups.",
  },
  {
    year: "2022",
    title: "Freelance Visual Artist",
    company: "Independent",
    description: "Specialized in illustration, packaging design, and 3D visualization.",
  },
  {
    year: "2020",
    title: "Junior Designer",
    company: "Design Agency Co.",
    description: "Developed skills in branding, web design, and client collaboration.",
  },
  {
    year: "2018",
    title: "BFA in Visual Arts",
    company: "Art Institute",
    description: "Graduated with honors, focusing on digital media and design.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Bio & Skills */}
          <div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-8">About Me</h2>

            <div className="prose prose-lg max-w-none">
              <p className="font-ui text-gray-700 text-lg leading-relaxed mb-6">
                I'm a passionate visual artist with over 6 years of experience creating compelling visuals that bridge
                the gap between creativity and functionality. My work spans across digital illustration, 3D art,
                packaging design, and user experience design.
              </p>

              <p className="font-ui text-gray-700 text-lg leading-relaxed mb-8">
                I believe that great design tells a story and creates meaningful connections between brands and their
                audiences. Whether I'm crafting a whimsical illustration or designing a user interface, I approach each
                project with curiosity, attention to detail, and a commitment to excellence.
              </p>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <h3 className="font-heading font-bold text-2xl text-gray-900 mb-6">Skills & Expertise</h3>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill) => (
                  <div key={skill} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                    <span className="font-ui text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Download CV Button */}
            <Button variant="primary" size="lg" className="mb-8">
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download CV
            </Button>
          </div>

          {/* Right Column - Timeline */}
          <div>
            <h3 className="font-heading font-bold text-2xl text-gray-900 mb-8">Experience & Education</h3>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative">
                  {/* Timeline line */}
                  {index !== timeline.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"></div>
                  )}

                  <div className="flex items-start">
                    {/* Year badge */}
                    <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-ui font-bold text-sm">
                      {item.year.slice(-2)}
                    </div>

                    {/* Content */}
                    <div className="ml-6">
                      <h4 className="font-heading font-bold text-xl text-gray-900 mb-1">{item.title}</h4>
                      <p className="font-ui text-primary font-semibold mb-2">{item.company}</p>
                      <p className="font-ui text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
