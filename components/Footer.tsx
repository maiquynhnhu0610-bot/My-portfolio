"use client"

import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { href: "#home", label: "Home" },
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
  ]

  const socialLinks = [
    { name: "Instagram", href: "#", icon: "📷" },
    { name: "Behance", href: "#", icon: "🎨" },
    { name: "LinkedIn", href: "#", icon: "💼" },
    { name: "Twitter", href: "#", icon: "🐦" },
  ]

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Description */}
          <div>
            <Link href="/" className="font-heading font-bold text-2xl text-white mb-4 block">
              Portfolio
            </Link>
            <p className="font-ui text-gray-300 leading-relaxed mb-6">
              Creating visuals and experiences that connect story and form. Specializing in illustration, 3D art,
              packaging design, and UX/UI.
            </p>
            <p className="font-ui text-gray-400 text-sm">Available for freelance projects and collaborations.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6">Quick Links</h3>
            <nav className="space-y-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-ui text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-6">Get In Touch</h3>
            <div className="space-y-4 mb-6">
              <p className="font-ui text-gray-300">
                <span className="block font-semibold text-white">Email</span>
                hello@portfolio.com
              </p>
              <p className="font-ui text-gray-300">
                <span className="block font-semibold text-white">Response Time</span>
                Within 24 hours
              </p>
            </div>

            {/* Social Links */}
            <div>
              <p className="font-ui font-semibold text-white mb-4">Follow Me</p>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                    aria-label={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-ui text-gray-400 text-sm mb-4 md:mb-0">© {currentYear} Portfolio. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="font-ui text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="font-ui text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
