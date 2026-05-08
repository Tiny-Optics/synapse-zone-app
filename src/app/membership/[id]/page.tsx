import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, Calendar, Mail } from 'lucide-react';
import { members } from '@/lib/members';
import type { MemberRole } from '@/lib/members';

const roleBadgeClass: Record<MemberRole, string> = {
  admin: 'bg-[#e49038]/15 text-[#b86e1e]',
  moderator: 'bg-teal-400/15 text-teal-700',
  member: 'bg-[#3e494a]/10 text-[#3e494a]',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const member = members.find((m) => m.id === id);
  return { title: member ? `${member.fullName} — Synapse` : 'Member Not Found' };
}

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = members.find((m) => m.id === id);
  if (!member) notFound();

  return (
    <div className="min-h-screen bg-[#effbff]">
      <div className="max-w-5xl mx-auto px-8 py-16">
        {/* Back */}
        <Link
          href="/membership"
          className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/50 hover:text-[#3e494a] transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          All Members
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main profile card */}
          <div className="lg:col-span-2 bg-[#dff8ff] rounded-2xl p-10">
            <div className="flex flex-col sm:flex-row gap-7 items-start">
              {/* Avatar */}
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center text-headline-md flex-shrink-0"
                style={{
                  backgroundColor: member.avatarColor.bg,
                  color: member.avatarColor.text,
                }}
              >
                {member.initials}
              </div>

              {/* Name & role */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h1 className="text-headline-md text-[#1a2a2b]">{member.fullName}</h1>
                  <span
                    className={`text-label-md px-3 py-1 rounded-lg ${roleBadgeClass[member.role]}`}
                  >
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/60">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                    {member.location}
                  </span>
                  <span className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/60">
                    <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                    {member.email}
                  </span>
                  <span className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/60">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                    Joined {formatDate(member.joinDate)}
                  </span>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-8 pt-8 border-t border-[#3e494a]/10">
              <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-3">
                About
              </p>
              <p className="text-body-lg text-[#3e494a]">{member.bio}</p>
            </div>
          </div>

          {/* Right panel: stats */}
          <div className="flex flex-col gap-4">
            {[
              { label: 'Member Since', value: new Date(member.joinDate).getFullYear() },
              {
                label: 'Role',
                value: member.role.charAt(0).toUpperCase() + member.role.slice(1),
              },
              { label: 'Status', value: 'Active' },
              { label: 'Community', value: 'Synapse' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-6">
                <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-1.5">
                  {stat.label}
                </p>
                <p className="text-title-md text-[#1a2a2b]">{stat.value}</p>
              </div>
            ))}

            <Link
              href="/membership"
              className="mt-2 border border-teal-500/20 text-teal-600 rounded-xl px-5 py-3 text-label-md text-center transition-transform hover:-translate-y-0.5"
            >
              Browse all members
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
