import Link from 'next/link';

const footerLinks = [
  {
    heading: 'Community',
    links: [
      { href: '/membership', label: 'Members' },
      { href: '/membership/register', label: 'Join' },
    ],
  },
  {
    heading: 'Discover',
    links: [
      { href: '/events', label: 'Events' },
      { href: '/community', label: 'Community' },
      { href: '/lms', label: 'Courses' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#3e494a] mt-auto">
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12 justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-label-md flex-shrink-0"
                style={{ backgroundColor: '#e49038' }}
              >
                S
              </div>
              <span className="text-title-md text-white">Synapse Zone</span>
            </Link>
            <p className="text-body-lg text-white/40">
              A community platform for builders, creators, and collaborators.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            {footerLinks.map(({ heading, links }) => (
              <div key={heading}>
                <p className="text-label-md text-white/30 uppercase tracking-widest mb-4">
                  {heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-body-lg text-white/60 hover:text-white transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-label-md text-white/30">
            © {new Date().getFullYear()} Synapse Zone. All rights reserved.
          </p>
          <p className="text-label-md text-white/20">Built by Tiny Optics</p>
        </div>
      </div>
    </footer>
  );
}
