import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock, Play, FileText, HelpCircle, CheckCircle2, Circle } from 'lucide-react';
import { courses } from '@/lib/courses';
import type { Difficulty, LessonType } from '@/lib/courses';

const difficultyClass: Record<Difficulty, string> = {
  Beginner: 'bg-teal-400/15 text-teal-700',
  Intermediate: 'bg-[#e49038]/15 text-[#b86e1e]',
  Advanced: 'bg-[#3e494a]/15 text-[#3e494a]',
};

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

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courses.find((c) => c.id === courseId);
  return { title: course ? `${course.title} — Synapse Zone` : 'Course Not Found' };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = courses.find((c) => c.id === courseId);
  if (!course) notFound();

  const totalMins = course.lessons.reduce((s, l) => s + l.duration, 0);
  const completedCount = course.lessons.filter((l) => l.completed).length;
  const firstIncomplete = course.lessons.find((l) => !l.completed) ?? course.lessons[0];

  return (
    <div className="min-h-screen bg-[#effbff]">
      <div className="h-1.5 w-full" style={{ backgroundColor: course.accent.bg }} />

      <div className="max-w-5xl mx-auto px-8 py-16">
        <Link
          href="/lms"
          className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/50 hover:text-[#3e494a] transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          All Courses
        </Link>

        {/* Top grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main info */}
          <div className="lg:col-span-2 bg-[#dff8ff] rounded-2xl p-10">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="text-label-md text-[#3e494a]/50">{course.category}</span>
              <span className="text-[#3e494a]/30">·</span>
              <span className={`text-label-md px-3 py-1 rounded-lg ${difficultyClass[course.difficulty]}`}>
                {course.difficulty}
              </span>
            </div>

            <h1 className="text-display-lg text-[#1a2a2b] mb-4">{course.title}</h1>
            <p className="text-body-lg text-[#3e494a]">{course.description}</p>

            {course.progress > 0 && (
              <div className="mt-8 pt-8 border-t border-[#3e494a]/10">
                <div className="flex justify-between text-label-md text-[#3e494a]/50 mb-2">
                  <span>{completedCount} of {course.lessons.length} lessons complete</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="h-1.5 bg-[#3e494a]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${course.progress}%`,
                      backgroundColor: course.progress === 100 ? '#5b8fa8' : course.accent.bg,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Side panel */}
          <div className="flex flex-col gap-4">
            {[
              { label: 'Instructor', value: course.instructor },
              { label: 'Lessons', value: `${course.lessons.length} lessons` },
              { label: 'Duration', value: formatDuration(totalMins) },
              { label: 'Level', value: course.difficulty },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-6">
                <p className="text-label-md text-[#3e494a]/40 uppercase tracking-widest mb-1.5">
                  {s.label}
                </p>
                <p className="text-title-md text-[#1a2a2b]">{s.value}</p>
              </div>
            ))}

            <Link
              href={`/lms/${course.id}/lesson/${firstIncomplete.id}`}
              className="mt-2 bg-[#e49038] text-white rounded-xl px-6 py-3.5 text-title-md text-center transition-transform hover:-translate-y-0.5"
            >
              {course.progress === 0
                ? 'Start Course'
                : course.progress === 100
                ? 'Review Course'
                : 'Continue Learning'}
            </Link>
          </div>
        </div>

        {/* Lesson list */}
        <div className="bg-[#dff8ff] rounded-2xl overflow-hidden">
          <div className="px-8 py-6 border-b border-[#3e494a]/10">
            <h2 className="text-headline-md text-[#1a2a2b]">Lessons</h2>
          </div>
          <div className="divide-y divide-[#3e494a]/10">
            {course.lessons.map((lesson, i) => {
              const Icon = lessonTypeIcon[lesson.type];
              return (
                <Link
                  key={lesson.id}
                  href={`/lms/${course.id}/lesson/${lesson.id}`}
                  className="flex items-center gap-5 px-8 py-5 hover:bg-[#effbff] transition-colors group"
                >
                  {/* Completion indicator */}
                  <div className="flex-shrink-0">
                    {lesson.completed ? (
                      <CheckCircle2 className="w-5 h-5" style={{ color: course.accent.bg }} />
                    ) : (
                      <Circle className="w-5 h-5 text-[#3e494a]/20" />
                    )}
                  </div>

                  {/* Number */}
                  <span className="text-label-md text-[#3e494a]/30 w-5 flex-shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Title */}
                  <span className={`flex-1 text-body-lg transition-colors ${
                    lesson.completed ? 'text-[#3e494a]/50' : 'text-[#1a2a2b] group-hover:text-[#1a2a2b]'
                  }`}>
                    {lesson.title}
                  </span>

                  {/* Type + duration */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="flex items-center gap-1.5 text-label-md text-[#3e494a]/40">
                      <Icon className="w-3.5 h-3.5" />
                      {lesson.type}
                    </span>
                    <span className="flex items-center gap-1.5 text-label-md text-[#3e494a]/40">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDuration(lesson.duration)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
