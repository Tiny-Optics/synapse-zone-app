'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Clock, Users, CheckCircle2, Star, ChevronRight } from 'lucide-react';
import type { CaribbeanEvent, EventCategory, RsvpStatus } from '@/lib/events';

const categoryColor: Record<EventCategory, string> = {
  Cultural: 'bg-[#e49038]/20 text-[#b86e1e]',
  Music: 'bg-[#5b8fa8]/20 text-[#3a6b82]',
  'Food & Drink': 'bg-teal-400/20 text-teal-700',
  Sport: 'bg-[#3e494a]/15 text-[#3e494a]',
  Workshop: 'bg-[#7bb8c8]/30 text-[#3a6b82]',
  Festival: 'bg-[#e49038]/20 text-[#b86e1e]',
};

const rsvpBadge: Record<NonNullable<RsvpStatus>, { label: string; icon: React.ComponentType<{ className?: string }>; class: string }> = {
  going: { label: 'Going', icon: CheckCircle2, class: 'bg-teal-400/20 text-teal-700' },
  interested: { label: 'Interested', icon: Star, class: 'bg-[#e49038]/20 text-[#b86e1e]' },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function EventCard({ event, featured }: { event: CaribbeanEvent; featured: boolean }) {
  const rsvp = event.rsvpStatus ? rsvpBadge[event.rsvpStatus] : null;
  const RsvpIcon = rsvp?.icon;

  if (featured) {
    return (
      <Link href={`/events/${event.id}`} className="block group">
        <div className="bg-[#dff8ff] rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-transform hover:-translate-y-0.5">
          <div className="relative sm:w-[55%] aspect-[16/10] sm:aspect-auto flex-shrink-0">
            <Image src={event.imageUrl} alt={event.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 55vw" />
            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
              <span className={`text-label-md px-3 py-1 rounded-lg backdrop-blur-sm bg-white/80 ${categoryColor[event.category]}`}>{event.category}</span>
            </div>
            {rsvp && RsvpIcon && (
              <div className={`absolute top-4 right-4 flex items-center gap-1.5 text-label-md px-3 py-1 rounded-lg backdrop-blur-sm bg-white/80 ${rsvp.class}`}>
                <RsvpIcon className="w-3.5 h-3.5" />{rsvp.label}
              </div>
            )}
          </div>
          <div className="p-8 flex flex-col justify-between flex-1">
            <div>
              <h3 className="text-headline-md text-[#1a2a2b] mb-3">{event.title}</h3>
              <p className="text-body-lg text-[#3e494a]/60 line-clamp-3 mb-6">{event.description}</p>
            </div>
            <div className="space-y-2.5 border-t border-[#3e494a]/10 pt-5">
              <div className="flex items-center gap-2 text-label-md text-[#3e494a]/60"><Clock className="w-3.5 h-3.5 flex-shrink-0" />{formatDate(event.date)} · {event.time}</div>
              <div className="flex items-center gap-2 text-label-md text-[#3e494a]/60"><MapPin className="w-3.5 h-3.5 flex-shrink-0" />{event.location}</div>
              <div className="flex items-center justify-between pt-1">
                <span className="flex items-center gap-2 text-label-md text-[#3e494a]/60"><Users className="w-3.5 h-3.5" />{event.attendees.length}+ attending</span>
                <span className="text-label-md text-[#e49038] font-medium">{event.price}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/events/${event.id}`} className="block group h-full">
      <div className="bg-[#dff8ff] rounded-2xl overflow-hidden h-full flex flex-col transition-transform hover:-translate-y-0.5">
        <div className="relative aspect-[16/9]">
          <Image src={event.imageUrl} alt={event.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
          <div className="absolute top-3 left-3">
            <span className={`text-label-md px-3 py-1 rounded-lg backdrop-blur-sm bg-white/80 ${categoryColor[event.category]}`}>{event.category}</span>
          </div>
          {rsvp && RsvpIcon && (
            <div className={`absolute top-3 right-3 flex items-center gap-1.5 text-label-md px-3 py-1 rounded-lg backdrop-blur-sm bg-white/80 ${rsvp.class}`}>
              <RsvpIcon className="w-3 h-3" />{rsvp.label}
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-title-md text-[#1a2a2b] mb-3 flex-1">{event.title}</h3>
          <div className="space-y-2 mt-3 pt-4 border-t border-[#3e494a]/10">
            <div className="flex items-center gap-2 text-label-md text-[#3e494a]/60"><Clock className="w-3.5 h-3.5 flex-shrink-0" />{formatDate(event.date)} · {event.time}</div>
            <div className="flex items-center gap-2 text-label-md text-[#3e494a]/60"><MapPin className="w-3.5 h-3.5 flex-shrink-0" />{event.location}</div>
            <div className="flex items-center justify-between pt-1">
              <span className="flex items-center gap-2 text-label-md text-[#3e494a]/60"><Users className="w-3.5 h-3.5" />{event.attendees.length}+ attending</span>
              <span className="text-label-md text-[#e49038]">{event.price}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function EventsListing({ initialEvents }: { initialEvents: CaribbeanEvent[] }) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcoming = useMemo(() => initialEvents.filter((e) => !e.isPast), [initialEvents]);
  const past = useMemo(() => initialEvents.filter((e) => e.isPast), [initialEvents]);
  const active = tab === 'upcoming' ? upcoming : past;

  return (
    <div className="min-h-screen bg-[#effbff]">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-label-md text-[#e49038] tracking-widest uppercase mb-3">What&apos;s On</p>
            <h1 className="text-display-lg text-[#1a2a2b] mb-4">Events</h1>
            <p className="text-body-lg text-[#3e494a] max-w-md">Gatherings, performances, and cultural moments across the Caribbean — for Synapse Zone members.</p>
          </div>
          <div className="flex gap-8 flex-shrink-0">
            {[{ label: 'Upcoming', value: upcoming.length }, { label: 'Past', value: past.length }, { label: 'Going', value: initialEvents.filter((e) => e.rsvpStatus === 'going').length }].map((s) => (
              <div key={s.label} className="text-right">
                <p className="text-display-lg text-[#1a2a2b] leading-none">{s.value}</p>
                <p className="text-label-md text-[#3e494a]/50 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming/Past toggle */}
      <div className="max-w-6xl mx-auto px-8 pb-8">
        <div className="inline-flex bg-[#dff8ff] rounded-xl p-1 gap-1">
          {(['upcoming', 'past'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-lg text-label-md transition-all ${tab === t ? 'bg-[#3e494a] text-white' : 'text-[#3e494a]/60 hover:text-[#3e494a]'}`}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
              <span className="ml-2 opacity-50">{t === 'upcoming' ? upcoming.length : past.length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-8 pb-16 flex flex-col gap-5">
        {active.length === 0 ? (
          <div className="py-24 text-center text-body-lg text-[#3e494a]/40">No {tab} events.</div>
        ) : (
          <>
            <EventCard event={active[0]} featured />
            {active.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {active.slice(1).map((event) => <EventCard key={event.id} event={event} featured={false} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
