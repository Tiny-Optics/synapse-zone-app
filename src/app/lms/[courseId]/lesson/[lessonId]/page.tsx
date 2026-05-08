import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Play, FileText, HelpCircle, Clock, CheckCircle2, Circle, BookOpen } from 'lucide-react';
import { courses } from '@/lib/courses';
import type { LessonType } from '@/lib/courses';

const lessonTypeIcon: Record<LessonType, React.ComponentType<{ className?: string }>> = {
  video: Play,
  reading: FileText,
  quiz: HelpCircle,
};

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m > 0 ? `${m}m` : ''}`.trim() : `${m}m`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  const course = courses.find((c) => c.id === courseId);
  const lesson = course?.lessons.find((l) => l.id === lessonId);
  return {
    title: lesson ? `${lesson.title} — ${course!.title} — Synapse Zone` : 'Lesson Not Found',
  };
}

export default async function LessonViewPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  const course = courses.find((c) => c.id === courseId);
  if (!course) notFound();

  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  if (lessonIndex === -1) notFound();

  const lesson = course.lessons[lessonIndex];
  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;
  const TypeIcon = lessonTypeIcon[lesson.type];

  return (
    <div className="min-h-screen bg-[#effbff]">
      <div className="h-1.5 w-full" style={{ backgroundColor: course.accent.bg }} />

      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-label-md text-[#3e494a]/50 mb-10 flex-wrap">
          <Link href="/lms" className="hover:text-[#3e494a] transition-colors">Courses</Link>
          <ArrowRight className="w-3 h-3" />
          <Link href={`/lms/${course.id}`} className="hover:text-[#3e494a] transition-colors">
            {course.title}
          </Link>
          <ArrowRight className="w-3 h-3" />
          <span className="text-[#1a2a2b]">{lesson.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Video / content placeholder */}
            {lesson.type === 'video' ? (
              <div
                className="rounded-2xl aspect-video flex flex-col items-center justify-center gap-4 relative overflow-hidden"
                style={{ backgroundColor: course.accent.bg }}
              >
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                  <Play className="w-7 h-7 ml-1" style={{ color: course.accent.text }} />
                </div>
                <p className="text-label-md" style={{ color: course.accent.text, opacity: 0.7 }}>
                  Video · {formatDuration(lesson.duration)}
                </p>
                {/* Decorative tonal circles */}
                <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-white/10" />
                <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-white/10" />
              </div>
            ) : (
              <div
                className="rounded-2xl p-10 flex items-center gap-6"
                style={{ backgroundColor: course.accent.bg }}
              >
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <TypeIcon className="w-6 h-6" style={{ color: course.accent.text }} />
                </div>
                <div>
                  <p className="text-label-md uppercase tracking-widest mb-1"
                    style={{ color: course.accent.text, opacity: 0.6 }}>
                    {lesson.type === 'reading' ? 'Reading' : 'Quiz'}
                  </p>
                  <p className="text-title-md" style={{ color: course.accent.text }}>
                    {formatDuration(lesson.duration)} estimated
                  </p>
                </div>
              </div>
            )}

            {/* Lesson content */}
            <div className="bg-[#dff8ff] rounded-2xl p-10">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-label-md text-[#3e494a]/40">
                  Lesson {lessonIndex + 1} of {course.lessons.length}
                </span>
                <span className="text-[#3e494a]/20">·</span>
                <span className="flex items-center gap-1.5 text-label-md text-[#3e494a]/40">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDuration(lesson.duration)}
                </span>
              </div>

              <h1 className="text-headline-md text-[#1a2a2b] mb-6">{lesson.title}</h1>

              <div className="space-y-4">
                {lesson.content.split('\n\n').map((para, i) => (
                  <p key={i} className="text-body-lg text-[#3e494a]">{para}</p>
                ))}
              </div>
            </div>

            {/* Prev / Next nav */}
            <div className="flex gap-4">
              {prevLesson ? (
                <Link
                  href={`/lms/${course.id}/lesson/${prevLesson.id}`}
                  className="flex-1 bg-white rounded-xl p-5 flex items-center gap-3 border border-[#3e494a]/10 transition-transform hover:-translate-y-0.5 group"
                >
                  <ArrowLeft className="w-4 h-4 text-[#3e494a]/40 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-label-md text-[#3e494a]/40 mb-0.5">Previous</p>
                    <p className="text-label-md text-[#1a2a2b] truncate">{prevLesson.title}</p>
                  </div>
                </Link>
              ) : (
                <div className="flex-1" />
              )}

              {nextLesson ? (
                <Link
                  href={`/lms/${course.id}/lesson/${nextLesson.id}`}
                  className="flex-1 bg-[#e49038] text-white rounded-xl p-5 flex items-center gap-3 justify-end transition-transform hover:-translate-y-0.5"
                >
                  <div className="min-w-0 text-right">
                    <p className="text-label-md opacity-70 mb-0.5">Next</p>
                    <p className="text-label-md truncate">{nextLesson.title}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-70 flex-shrink-0" />
                </Link>
              ) : (
                <Link
                  href={`/lms/${course.id}`}
                  className="flex-1 bg-[#3e494a] text-white rounded-xl p-5 flex items-center gap-3 justify-center transition-transform hover:-translate-y-0.5"
                >
                  <BookOpen className="w-4 h-4 opacity-70" />
                  <span className="text-label-md">Back to Course</span>
                </Link>
              )}
            </div>
          </div>

          {/* Course outline sidebar */}
          <div className="bg-[#dff8ff] rounded-2xl overflow-hidden self-start sticky top-20">
            <div className="px-6 py-5 border-b border-[#3e494a]/10">
              <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-1">
                Course Outline
              </p>
              <p className="text-title-md text-[#1a2a2b] truncate">{course.title}</p>
            </div>
            <div className="divide-y divide-[#3e494a]/10 max-h-[60vh] overflow-y-auto">
              {course.lessons.map((l, i) => {
                const isActive = l.id === lessonId;
                const LIcon = lessonTypeIcon[l.type];
                return (
                  <Link
                    key={l.id}
                    href={`/lms/${course.id}/lesson/${l.id}`}
                    className={`flex items-start gap-3 px-6 py-4 transition-colors ${
                      isActive ? 'bg-[#effbff]' : 'hover:bg-[#effbff]'
                    }`}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      {l.completed ? (
                        <CheckCircle2 className="w-4 h-4" style={{ color: course.accent.bg }} />
                      ) : (
                        <Circle className={`w-4 h-4 ${isActive ? 'text-[#3e494a]/50' : 'text-[#3e494a]/20'}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-label-md leading-snug ${isActive ? 'text-[#1a2a2b]' : l.completed ? 'text-[#3e494a]/40' : 'text-[#3e494a]/70'}`}>
                        {String(i + 1).padStart(2, '0')}. {l.title}
                      </p>
                      <span className="flex items-center gap-1 mt-1 text-[#3e494a]/30" style={{ fontSize: '0.65rem' }}>
                        <LIcon className="w-3 h-3" />
                        {formatDuration(l.duration)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
