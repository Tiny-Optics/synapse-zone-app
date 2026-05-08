'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, MessageCircle, MapPin } from 'lucide-react';
import type { CommunityPost, CommunityCategory } from '@/lib/community';
import { categoryMeta } from '@/lib/community';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function PostCard({ post }: { post: CommunityPost }) {
  const meta = categoryMeta[post.category];

  if (post.featured && post.imageUrl) {
    return (
      <Link href={`/community/${post.id}`} className="block group">
        <div className="bg-[#dff8ff] rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-transform hover:-translate-y-0.5">
          <div className="relative sm:w-72 aspect-[4/3] sm:aspect-auto flex-shrink-0">
            <Image src={post.imageUrl} alt={post.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 288px" />
          </div>
          <div className="p-8 flex flex-col justify-between flex-1 min-w-0">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-3">
                <span className="text-label-md px-3 py-1 rounded-lg" style={{ backgroundColor: `${meta.color.bg}22`, color: meta.color.bg === '#ffffff' ? '#3e494a' : meta.color.bg }}>
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-label-md text-[#3e494a]/40"><MapPin className="w-3 h-3" />{post.location}</span>
              </div>
              <h3 className="text-title-md text-[#1a2a2b] mb-2">{post.title}</h3>
              <p className="text-body-lg text-[#3e494a]/60 line-clamp-2">{post.excerpt}</p>
            </div>
            <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#3e494a]/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[0.6rem] font-medium flex-shrink-0"
                  style={{ backgroundColor: post.author.avatarColor.bg, color: post.author.avatarColor.text }}>
                  {post.author.initials}
                </div>
                <span className="text-label-md text-[#3e494a]/70">{post.author.name}</span>
              </div>
              <span className="text-label-md text-[#3e494a]/40 ml-auto">{formatDate(post.date)}</span>
              <div className="flex items-center gap-3 text-label-md text-[#3e494a]/40">
                <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{post.likes}</span>
                <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" />{post.replies.length}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/community/${post.id}`} className="block group">
      <div className="bg-[#dff8ff] rounded-2xl p-8 transition-transform hover:-translate-y-0.5">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span className="text-label-md px-3 py-1 rounded-lg" style={{ backgroundColor: `${meta.color.bg}22`, color: meta.color.bg === '#ffffff' ? '#3e494a' : meta.color.bg }}>
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-label-md text-[#3e494a]/40"><MapPin className="w-3 h-3" />{post.location}</span>
        </div>
        <h3 className="text-title-md text-[#1a2a2b] mb-2">{post.title}</h3>
        <p className="text-body-lg text-[#3e494a]/60 line-clamp-2 mb-5">{post.excerpt}</p>
        <div className="flex items-center gap-4 pt-4 border-t border-[#3e494a]/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[0.6rem] font-medium flex-shrink-0"
              style={{ backgroundColor: post.author.avatarColor.bg, color: post.author.avatarColor.text }}>
              {post.author.initials}
            </div>
            <span className="text-label-md text-[#3e494a]/70">{post.author.name}</span>
          </div>
          <span className="text-label-md text-[#3e494a]/40 ml-auto">{formatDate(post.date)}</span>
          <div className="flex items-center gap-3 text-label-md text-[#3e494a]/40">
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{post.likes}</span>
            <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" />{post.replies.length}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

const ALL_CATEGORIES = Object.keys(categoryMeta) as CommunityCategory[];

export default function CommunityForum({
  initialPosts,
}: {
  initialPosts: CommunityPost[];
  categoryMeta: typeof import('@/lib/community').categoryMeta;
}) {
  const [activeCategory, setActiveCategory] = useState<CommunityCategory | 'all'>('all');

  const filtered = useMemo(
    () => activeCategory === 'all' ? initialPosts : initialPosts.filter((p) => p.category === activeCategory),
    [initialPosts, activeCategory],
  );

  const counts = useMemo(() => {
    const c: Partial<Record<CommunityCategory, number>> = {};
    ALL_CATEGORIES.forEach((cat) => { c[cat] = initialPosts.filter((p) => p.category === cat).length; });
    return c;
  }, [initialPosts]);

  return (
    <div className="min-h-screen bg-[#effbff]">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-10">
        <p className="text-label-md text-[#e49038] tracking-widest uppercase mb-3">Discussions</p>
        <h1 className="text-display-lg text-[#1a2a2b] mb-4">Community</h1>
        <p className="text-body-lg text-[#3e494a] max-w-lg">Stories, knowledge, and conversations from across the Caribbean — shared by Synapse Zone members.</p>
      </div>

      {/* Category cards */}
      <div className="max-w-6xl mx-auto px-8 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {ALL_CATEGORIES.map((cat) => {
            const meta = categoryMeta[cat];
            const isActive = activeCategory === cat;
            return (
              <button key={cat} onClick={() => setActiveCategory(isActive ? 'all' : cat)}
                className={`rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 ${isActive ? 'ring-2 ring-offset-1' : ''}`}
                style={{ backgroundColor: isActive ? meta.color.bg : '#dff8ff', ringColor: meta.color.bg } as React.CSSProperties}>
                <div className="w-8 h-8 rounded-lg mb-3 flex-shrink-0" style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : `${meta.color.bg}22` }} />
                <p className="text-label-md mb-1" style={{ color: isActive ? meta.color.text : '#1a2a2b' }}>{cat}</p>
                <p className="text-label-md" style={{ color: isActive ? meta.color.text : '#3e494a', opacity: isActive ? 0.6 : 0.4 }}>{counts[cat]} posts</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Post feed */}
      <div className="max-w-6xl mx-auto px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-headline-md text-[#1a2a2b]">
            {activeCategory === 'all' ? 'All Discussions' : activeCategory}
          </h2>
          <span className="text-label-md text-[#3e494a]/40">{filtered.length} posts</span>
        </div>
        <div className="flex flex-col gap-5">
          {filtered.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      </div>
    </div>
  );
}
