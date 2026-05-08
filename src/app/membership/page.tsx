import { members } from '@/lib/members';
import MemberDirectory from './components/MemberDirectory';

export const metadata = { title: 'Members — Synapse' };

export default function MembershipPage() {
  return <MemberDirectory initialMembers={members} />;
}
