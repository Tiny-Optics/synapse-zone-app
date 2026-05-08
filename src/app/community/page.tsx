import { communityPosts, categoryMeta } from '@/lib/community';
import CommunityForum from './components/CommunityForum';

export const metadata = { title: 'Community — Synapse Zone' };

export default function CommunityPage() {
  return <CommunityForum initialPosts={communityPosts} categoryMeta={categoryMeta} />;
}
