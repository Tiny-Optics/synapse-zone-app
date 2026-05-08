import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, Clock, Users, CheckCircle2, Star, Calendar, DollarSign } from 'lucide-react';
import { caribbeanEvents } from '@/lib/events';
import type { EventCategory, RsvpStatus } from '@/lib/events';

const categoryColor: Record<EventCategory, string> = {
  Cultural: 'bg-[#e49038]/15 text-[#b86e1e]',
  Music: 'bg-[#5b8fa8]/15 text-[#3a6b82]',
  'Food & Drink': 'bg-teal-400/15 text-teal-700',
  Sport: 'bg-[#3e494a]/10 text-[#3e494a]',
  Workshop: 'bg-[#7bb8c8]/20 text-[#3a6b82]',
  Festival: 'bg-[#e49038]/15 text-[#b86e1e]',
};

function formatDateLong(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = caribbeanEvents.find((e) => e.id === id);
  return { title: event ? `${event.title} — Synapse Zone` : 'Event Not Found' };
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = caribbeanEvents.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <div className="min-h-screen bg-[#effbff]">
      {/* Hero image */}
      <div className="relative w-full aspect-[21/9] max-h-[520px]">
        <Image src={event.imageUrl} alt={event.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-[#1a2a2b]/30" />
        <div className="absolute top-6 left-8">
          <Link href="/events" className="inline-flex items-center gap-2 text-label-md text-white/80 hover:text-white bg-black/20 backdrop-blur-sm rounded-xl px-4 py-2 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            All Events
          </Link>
        </div>
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`text-label-md px-3 py-1 rounded-lg bg-white/90 backdrop-blur-sm ${categoryColor[event.category]}`}>{event.category}</span>
            {event.isPast && <span className="text-label-md px-3 py-1 rounded-lg bg-white/90 text-[#3e494a]/50">Past Event</span>}
          </div>
          <h1 className="text-display-lg text-white drop-shadow-sm">{event.title}</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* About */}
            <div className="bg-[#dff8ff] rounded-2xl p-10">
              <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-3">About This Event</p>
              <div className="space-y-4">
                {event.fullDescription.split('\n\n').map((para, i) => (
                  <p key={i} className="text-body-lg text-[#3e494a]">{para}</p>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="bg-[#dff8ff] rounded-2xl p-10">
              <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-4">Location</p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e49038] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-title-md text-[#1a2a2b] mb-1">{event.location}</p>
                  <p className="text-body-lg text-[#3e494a]/60">{event.address}</p>
                </div>
              </div>
            </div>

            {/* Host */}
            <div className="bg-[#dff8ff] rounded-2xl p-10">
              <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-5">Hosted By</p>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-title-md flex-shrink-0"
                  style={{ backgroundColor: event.host.avatarColor.bg, color: event.host.avatarColor.text }}>
                  {event.host.initials}
                </div>
                <div>
                  <p className="text-title-md text-[#1a2a2b] mb-0.5">{event.host.name}</p>
                  <p className="text-label-md text-[#e49038] mb-2">{event.host.role}</p>
                  <p className="text-body-lg text-[#3e494a]/70">{event.host.bio}</p>
                </div>
              </div>
            </div>

            {/* Attendees */}
            <div className="bg-[#dff8ff] rounded-2xl p-10">
              <div className="flex items-center justify-between mb-5">
                <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest">Attendees</p>
                <span className="text-label-md text-[#3e494a]/50">{event.capacity} capacity</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {event.attendees.map((a, i) => (
                  <div key={i} title={a.name}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-label-md flex-shrink-0 border-2 border-[#effbff]"
                    style={{ backgroundColor: a.avatarColor.bg, color: a.avatarColor.text }}>
                    {a.initials}
                  </div>
                ))}
                {event.capacity > event.attendees.length && (
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-label-md text-[#3e494a]/50 bg-[#3e494a]/10 flex-shrink-0">
                    +{event.capacity - event.attendees.length}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4 lg:sticky lg:top-20 self-start">
            {/* RSVP card */}
            <div className="bg-white rounded-2xl p-6">
              {event.rsvpStatus === 'going' && (
                <div className="flex items-center gap-2 text-teal-600 text-label-md mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  You&apos;re going
                </div>
              )}
              {event.rsvpStatus === 'interested' && (
                <div className="flex items-center gap-2 text-[#b86e1e] text-label-md mb-4">
                  <Star className="w-4 h-4" />
                  You&apos;re interested
                </div>
              )}
              {!event.isPast && (
                <>
                  <button className="w-full bg-[#e49038] text-white rounded-xl px-6 py-3.5 text-title-md transition-transform hover:-translate-y-0.5 mb-3">
                    {event.rsvpStatus === 'going' ? 'Update RSVP' : 'RSVP Now'}
                  </button>
                  {event.rsvpStatus !== 'interested' && (
                    <button className="w-full border border-teal-500/20 text-teal-600 rounded-xl px-6 py-3 text-label-md transition-transform hover:-translate-y-0.5">
                      Mark as Interested
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Details */}
            {[
              { label: 'Date', value: formatDateLong(event.date), icon: Calendar },
              { label: 'Time', value: `${event.time} – ${event.endTime}`, icon: Clock },
              { label: 'Attending', value: `${event.attendees.length}+ confirmed`, icon: Users },
              { label: 'Price', value: event.price, icon: DollarSign },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-6 flex items-start gap-3">
                <s.icon className="w-4 h-4 text-[#e49038] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-1">{s.label}</p>
                  <p className="text-title-md text-[#1a2a2b]">{s.value}</p>
                </div>
              </div>
            ))}

            <Link href="/events" className="border border-teal-500/20 text-teal-600 rounded-xl px-5 py-3 text-label-md text-center transition-transform hover:-translate-y-0.5 mt-2">
              Browse all events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
