'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/events', label: 'Events' },
  { href: '/community', label: 'Community' },
  { href: '/membership', label: 'Members' },
  { href: '/lms', label: 'Learn' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-[#effbff] border-b border-[#3e494a]/10 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <Image
            src="/cropped-Synapse-logo-2.png"
            alt="Synapse Zone"
            width={148}
            height={37}
            priority
            style={{ mixBlendMode: 'multiply' }}
          />
        </Link>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-xl text-label-md transition-transform hover:-translate-y-0.5 ${
                  active
                    ? 'bg-[#dff8ff] text-[#1a2a2b]'
                    : 'text-[#3e494a]/60 hover:text-[#3e494a]'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link
          href="/membership/register"
          className="bg-[#e49038] text-white rounded-xl px-5 py-2.5 text-label-md transition-transform hover:-translate-y-0.5 flex-shrink-0"
        >
          Join
        </Link>
      </div>
    </header>
  );
}
