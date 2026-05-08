import { caribbeanEvents } from '@/lib/events';
import EventsListing from './components/EventsListing';

export const metadata = { title: 'Events — Synapse Zone' };

export default function EventsPage() {
  return <EventsListing initialEvents={caribbeanEvents} />;
}
