'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Users } from 'lucide-react';
import type { Member, MemberRole } from '@/lib/members';

type FilterRole = 'all' | MemberRole;

const roleBadgeClass: Record<MemberRole, string> = {
  admin: 'bg-[#e49038]/15 text-[#b86e1e]',
  moderator: 'bg-teal-400/15 text-teal-700',
  member: 'bg-[#3e494a]/10 text-[#3e494a]',
};

function formatJoinDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function MemberCard({ member, featured }: { member: Member; featured: boolean }) {
  return (
    <Link href={`/membership/${member.id}`} className="block group h-full">
      <div className="bg-[#dff8ff] rounded-2xl p-8 h-full flex flex-col transition-transform hover:-translate-y-0.5">
        <div className="flex items-start justify-between mb-6">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-title-md"
            style={{ backgroundColor: member.avatarColor.bg, color: member.avatarColor.text }}
          >
            {member.initials}
          </div>
          <span className={`text-label-md px-3 py-1 rounded-lg ${roleBadgeClass[member.role]}`}>
            {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
          </span>
        </div>

        <h3 className="text-title-md text-[#1a2a2b] mb-1">{member.fullName}</h3>
        <p className="text-label-md text-[#3e494a]/50 mb-4">{member.location}</p>

        {featured && (
          <p className="text-body-lg text-[#3e494a]/70 mb-4 line-clamp-2 flex-1">{member.bio}</p>
        )}

        <div className="mt-auto pt-5 border-t border-[#3e494a]/10">
          <span className="text-label-md text-[#3e494a]/40">
            Joined {formatJoinDate(member.joinDate)}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function MemberDirectory({ initialMembers }: { initialMembers: Member[] }) {
  const [query, setQuery] = useState('');
  const [activeRole, setActiveRole] = useState<FilterRole>('all');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return initialMembers.filter((m) => {
      const matchesQuery =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q);
      const matchesRole = activeRole === 'all' || m.role === activeRole;
      return matchesQuery && matchesRole;
    });
  }, [initialMembers, query, activeRole]);

  const counts = useMemo(
    () => ({
      all: initialMembers.length,
      admin: initialMembers.filter((m) => m.role === 'admin').length,
      moderator: initialMembers.filter((m) => m.role === 'moderator').length,
      member: initialMembers.filter((m) => m.role === 'member').length,
    }),
    [initialMembers],
  );

  return (
    <div className="min-h-screen bg-[#effbff]">
      {/* Hero */}
      <div className="px-8 pt-16 pb-10 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-label-md text-[#e49038] tracking-widest uppercase mb-3">Community</p>
            <h1 className="text-display-lg text-[#1a2a2b] mb-4">Our Members</h1>
            <p className="text-body-lg text-[#3e494a] max-w-md">
              A curated community of builders, creators, and collaborators working together through
              Synapse.
            </p>
          </div>

          {/* Stats strip */}
          <div className="flex gap-6 flex-shrink-0">
            {(
              [
                { label: 'Total', count: counts.all },
                { label: 'Admins', count: counts.admin },
                { label: 'Moderators', count: counts.moderator },
              ] as const
            ).map((s) => (
              <div key={s.label} className="text-right">
                <p className="text-display-lg text-[#1a2a2b] leading-none">{s.count}</p>
                <p className="text-label-md text-[#3e494a]/50 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search & Filter bar */}
      <div className="px-8 pb-10 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3e494a]/40 w-4 h-4" />
            <input
              type="text"
              placeholder="Search name, email, location…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white rounded-xl pl-11 pr-4 py-3 text-body-lg text-[#3e494a] placeholder-[#3e494a]/30 border border-[#3e494a]/10 focus:outline-none focus:border-[#3e494a]/30"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {(['all', 'admin', 'moderator', 'member'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`px-4 py-2.5 rounded-xl text-label-md transition-transform hover:-translate-y-0.5 ${
                  activeRole === role
                    ? 'bg-[#3e494a] text-white'
                    : 'bg-white text-[#3e494a] border border-[#3e494a]/10'
                }`}
              >
                {role === 'all' ? 'All' : role.charAt(0).toUpperCase() + role.slice(1)}
                <span className="ml-1.5 opacity-50">{counts[role]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="px-8 pb-12 max-w-6xl mx-auto">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-[#3e494a]/40">
            <Users className="w-10 h-10" />
            <p className="text-body-lg">No members match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((member, i) => (
              <div
                key={member.id}
                className={i === 0 && filtered.length > 2 ? 'lg:col-span-2' : ''}
              >
                <MemberCard member={member} featured={i === 0 && filtered.length > 2} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Join CTA */}
      <div className="px-8 pb-16 max-w-6xl mx-auto">
        <div className="bg-[#3e494a] rounded-2xl p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-label-md text-[#e49038] uppercase tracking-widest mb-2">Join us</p>
            <h2 className="text-headline-md text-white mb-2">Become a member</h2>
            <p className="text-body-lg text-white/50 max-w-sm">
              Apply to join our growing community of builders and creators.
            </p>
          </div>
          <Link
            href="/membership/register"
            className="bg-[#e49038] text-white rounded-xl px-7 py-3.5 text-title-md transition-transform hover:-translate-y-0.5 whitespace-nowrap flex-shrink-0"
          >
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
}
