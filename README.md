# Visual Artist Portfolio

A clean, modern portfolio website built with Next.js and Tailwind CSS for showcasing visual art, illustrations, 3D work, packaging design, and UX/UI projects.

## Features

- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Interactive Gallery**: Filterable project grid with categories (Illustration, 3D Art, Packaging, UX/UI)
- **Project Modals**: Detailed project views with multiple images and process documentation
- **Contact Form**: Functional contact form with project type selection
- **Smooth Animations**: Hover effects, transitions, and smooth scrolling
- **Accessibility**: Keyboard navigation, focus states, and semantic HTML
- **Custom Design System**: Consistent typography and color palette

## Design System

### Colors
- **Primary**: #3971b8 (Blue)
- **Accent**: #f6e6a5 (Pale Yellow)
- **Background**: White with subtle gray sections

### Typography
- **Headings**: Comfortaa (400, 700)
- **UI/Body**: Poppins (400, 600, 700)

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main homepage
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── ui/
│   │   └── button.tsx      # Reusable button component
│   ├── Navbar.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section
│   ├── WorkGrid.tsx        # Project gallery with filtering
│   ├── ProjectCard.tsx     # Individual project cards
│   ├── ProjectModal.tsx    # Project detail modal
│   ├── About.tsx           # About section with bio and timeline
│   ├── Services.tsx        # Services offered
│   ├── ContactForm.tsx     # Contact form
│   └── Footer.tsx          # Site footer
├── data/
│   └── projects.json       # Project data
└── lib/
    └── utils.ts            # Utility functions
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Adding Projects

Edit `data/projects.json` to add or modify projects:

\`\`\`json
{
  "projects": [
    {
      "id": "unique-project-id",
      "title": "Project Title",
      "category": "Illustration", // Must match filter categories
      "tags": ["Tag1", "Tag2"],
      "thumbnail": "/path/to/thumbnail.jpg",
      "images": ["/path/to/image1.jpg", "/path/to/image2.jpg"],
      "description": "Project description...",
      "tools": ["Tool1", "Tool2"],
      "year": "2024"
    }
  ]
}
\`\`\`

### Updating Content

- **Bio & Skills**: Edit `components/About.tsx`
- **Services**: Modify `components/Services.tsx`
- **Contact Info**: Update `components/ContactForm.tsx` and `components/Footer.tsx`
- **Navigation**: Adjust links in `components/Navbar.tsx`

### Styling

The design system is defined in `app/globals.css` using CSS custom properties. Key variables:

\`\`\`css
:root {
  --primary: #3971b8;
  --accent: #f6e6a5;
  /* ... other design tokens */
}
\`\`\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with each push

### Other Platforms

Build the project:
\`\`\`bash
npm run build
\`\`\`

The `out` folder contains the static files ready for deployment.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).
