import Brand from './Brand.jsx';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from './Icons.jsx';

const footerGroups = [
  {
    title: 'Product',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Technologies', href: '#technologies' },
      { label: 'Projects', href: '#projects' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
      { label: 'Careers', href: 'mailto:careers@devstack.dev' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
    ],
  },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/', icon: GitHubIcon },
  { label: 'Twitter', href: 'https://x.com/', icon: TwitterIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: LinkedInIcon },
];

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container footer__main">
        <div className="footer__brand" id="about">
          <a href="#home" className="footer__brand-link" aria-label="DevStack home">
            <Brand />
          </a>
          <p>
            Curated tools, technologies, and resources for developers building modern software.
          </p>
          <div className="footer__socials" id="contact" aria-label="Social links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`DevStack on ${label}`}
              >
                <Icon size={15} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {footerGroups.map((group) => (
            <div className="footer__group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container footer__bottom">
        <p>© 2026 Dev Stack. All rights reserved.</p>
        <div className="footer__legal">
          <a href="#privacy">Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
