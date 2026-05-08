import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Heart, MessageCircle, MapPin, Calendar } from 'lucide-react';
import { communityPosts, categoryMeta } from '@/lib/community';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}

export async function generateMetadata({ params }: { params: Promise<{ postId: string }> }) {
  const { postId } = await params;
  const post = communityPosts.find((p) => p.id === postId);
  return { title: post ? `${post.title} — Community — Synapse Zone` : 'Post Not Found' };
}

export default async function PostDetailPage({ params }: { params: Promise<{ postId: string }> }) {
  const { postId } = await params;
  const post = communityPosts.find((p) => p.id === postId);
  if (!post) notFound();

  const meta = categoryMeta[post.category];
  const related = communityPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#effbff]">
      <div className="max-w-5xl mx-auto px-8 py-16">
        <Link href="/community" className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/50 hover:text-[#3e494a] transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Community
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Featured image */}
            {post.imageUrl && (
              <div className="relative aspect-[16/7] rounded-2xl overflow-hidden">
                <Image src={post.imageUrl} alt={post.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 66vw" />
              </div>
            )}

            {/* Post content */}
            <div className="bg-[#dff8ff] rounded-2xl p-10">
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-label-md px-3 py-1 rounded-lg"
                  style={{ backgroundColor: `${meta.color.bg}22`, color: meta.color.bg === '#ffffff' ? '#3e494a' : meta.color.bg }}>
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-label-md text-[#3e494a]/40"><MapPin className="w-3 h-3" />{post.location}</span>
                <span className="flex items-center gap-1 text-label-md text-[#3e494a]/40 ml-auto"><Calendar className="w-3 h-3" />{formatDate(post.date)}</span>
              </div>

              <h1 className="text-headline-md text-[#1a2a2b] mb-6">{post.title}</h1>

              {/* Author */}
              <div className="flex items-center gap-3 mb-8 pb-8 border-b border-[#3e494a]/10">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-label-md flex-shrink-0"
                  style={{ backgroundColor: post.author.avatarColor.bg, color: post.author.avatarColor.text }}>
                  {post.author.initials}
                </div>
                <div>
                  <p className="text-title-md text-[#1a2a2b]">{post.author.name}</p>
                  <p className="text-label-md text-[#3e494a]/50">{post.author.location}</p>
                </div>
              </div>

              <div className="space-y-5">
                {post.content.split('\n\n').map((para, i) => (
                  <p key={i} className="text-body-lg text-[#3e494a]">{para}</p>
                ))}
              </div>

              {/* Like row */}
              <div className="flex items-center gap-4 mt-8 pt-8 border-t border-[#3e494a]/10">
                <button className="flex items-center gap-2 text-label-md text-[#3e494a]/50 hover:text-[#e49038] transition-colors">
                  <Heart className="w-4 h-4" />
                  {post.likes} likes
                </button>
                <span className="flex items-center gap-2 text-label-md text-[#3e494a]/40">
                  <MessageCircle className="w-4 h-4" />
                  {post.replies.length} {post.replies.length === 1 ? 'reply' : 'replies'}
                </span>
              </div>
            </div>

            {/* Replies */}
            {post.replies.length > 0 && (
              <div className="bg-[#dff8ff] rounded-2xl overflow-hidden">
                <div className="px-8 py-6 border-b border-[#3e494a]/10">
                  <h2 className="text-title-md text-[#1a2a2b]">{post.replies.length} {post.replies.length === 1 ? 'Reply' : 'Replies'}</h2>
                </div>
                <div className="divide-y divide-[#3e494a]/10">
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="px-8 py-6">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-label-md flex-shrink-0"
                          style={{ backgroundColor: reply.author.avatarColor.bg, color: reply.author.avatarColor.text }}>
                          {reply.author.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <span className="text-label-md text-[#1a2a2b]">{reply.author.name}</span>
                            <span className="text-label-md text-[#3e494a]/30">{reply.author.location}</span>
                            <span className="text-label-md text-[#3e494a]/30 ml-auto">{formatDate(reply.date)}</span>
                          </div>
                          <p className="text-body-lg text-[#3e494a]">{reply.content}</p>
                          <button className="flex items-center gap-1.5 text-label-md text-[#3e494a]/30 hover:text-[#e49038] transition-colors mt-3">
                            <Heart className="w-3.5 h-3.5" />{reply.likes}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-8 pb-6 pt-2">
                  <button className="bg-[#e49038] text-white rounded-xl px-6 py-3 text-label-md transition-transform hover:-translate-y-0.5">
                    Add a Reply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Author card */}
            <div className="bg-white rounded-2xl p-6">
              <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-4">Author</p>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-label-md flex-shrink-0"
                  style={{ backgroundColor: post.author.avatarColor.bg, color: post.author.avatarColor.text }}>
                  {post.author.initials}
                </div>
                <div>
                  <p className="text-title-md text-[#1a2a2b]">{post.author.name}</p>
                  <p className="text-label-md text-[#3e494a]/50">{post.author.location}</p>
                  <p className="text-label-md text-[#3e494a]/40 mt-0.5">Member since {post.author.joinYear}</p>
                </div>
              </div>
              <p className="text-body-lg text-[#3e494a]/70">{post.author.bio}</p>
            </div>

            {/* Category */}
            <div className="rounded-2xl p-6" style={{ backgroundColor: meta.color.bg }}>
              <p className="text-label-md uppercase tracking-widest mb-2" style={{ color: meta.color.text, opacity: 0.6 }}>Category</p>
              <p className="text-title-md mb-2" style={{ color: meta.color.text }}>{post.category}</p>
              <p className="text-body-lg" style={{ color: meta.color.text, opacity: 0.7 }}>{meta.description}</p>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div className="bg-white rounded-2xl p-6">
                <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-4">More in {post.category}</p>
                <div className="flex flex-col gap-3">
                  {related.map((r) => (
                    <Link key={r.id} href={`/community/${r.id}`}
                      className="text-label-md text-[#1a2a2b] hover:text-[#e49038] transition-colors line-clamp-2 leading-snug">
                      {r.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link href="/community" className="border border-teal-500/20 text-teal-600 rounded-xl px-5 py-3 text-label-md text-center transition-transform hover:-translate-y-0.5">
              Browse all discussions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
