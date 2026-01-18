import { Link } from 'react-router-dom';
import { Container } from './Container';

const footerLinks = {
  resources: [
    { name: 'Blog', href: '/' },
    { name: 'Guides', href: '#guides' },
    { name: 'Templates', href: '#templates' },
    { name: 'Webinars', href: '#webinars' },
  ],
  platform: [
    { name: 'Tools', href: '#tools' },
    { name: 'Practice', href: '#practice' },
    { name: 'Events', href: '#events' },
    { name: 'Job Board', href: '#jobs' },
  ],
  connect: [
    { name: 'Twitter', href: '#twitter' },
    { name: 'LinkedIn', href: '#linkedin' },
    { name: 'Instagram', href: '#instagram' },
    { name: 'YouTube', href: '#youtube' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground mt-16">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary">
                <span className="text-primary-foreground font-bold text-lg">CA</span>
              </div>
              <span className="font-bold text-xl">MONK</span>
            </Link>
            <p className="text-footer-foreground/70 text-sm leading-relaxed">
              Empowering chartered accountants with tools, resources, and community to excel in their careers.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-footer-foreground/70 hover:text-footer-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-footer-foreground/70 hover:text-footer-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-footer-foreground/70 hover:text-footer-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-footer-foreground/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-footer-foreground/60 text-sm">
            © 2024 CA Monk. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#privacy" className="text-footer-foreground/60 hover:text-footer-foreground text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-footer-foreground/60 hover:text-footer-foreground text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
