'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { BookOpen, Clock, ChevronRight } from 'lucide-react';
import type { Course, Difficulty } from '@/lib/courses';

const difficultyClass: Record<Difficulty, string> = {
  Beginner: 'bg-teal-400/15 text-teal-700',
  Intermediate: 'bg-[#e49038]/15 text-[#b86e1e]',
  Advanced: 'bg-[#3e494a]/15 text-[#3e494a]',
};

function totalMinutes(course: Course) {
  return course.lessons.reduce((s, l) => s + l.duration, 0);
}

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m > 0 ? `${m}m` : ''}`.trim() : `${m}m`;
}

function ProgressBar({ value, accent }: { value: number; accent: Course['accent'] }) {
  return (
    <div className="mt-4">
      <div className="flex justify-between text-label-md text-[#3e494a]/40 mb-1.5">
        <span>{value === 0 ? 'Not started' : value === 100 ? 'Completed' : `${value}% complete`}</span>
        {value > 0 && value < 100 && <span>{value}%</span>}
      </div>
      <div className="h-1 bg-[#3e494a]/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${value}%`, backgroundColor: value === 100 ? '#5b8fa8' : accent.bg }}
        />
      </div>
    </div>
  );
}

function CourseCard({ course, featured }: { course: Course; featured: boolean }) {
  const mins = totalMinutes(course);
  return (
    <Link href={`/lms/${course.id}`} className="block group h-full">
      <div className="bg-[#dff8ff] rounded-2xl h-full flex flex-col overflow-hidden transition-transform hover:-translate-y-0.5">
        <div className="h-1.5 w-full" style={{ backgroundColor: course.accent.bg }} />
        <div className="p-8 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-3 mb-5">
            <span className="text-label-md text-[#3e494a]/50">{course.category}</span>
            <span className={`text-label-md px-3 py-1 rounded-lg flex-shrink-0 ${difficultyClass[course.difficulty]}`}>
              {course.difficulty}
            </span>
          </div>

          <h3 className={`text-[#1a2a2b] mb-2 ${featured ? 'text-headline-md' : 'text-title-md'}`}>
            {course.title}
          </h3>

          {featured && (
            <p className="text-body-lg text-[#3e494a]/60 mb-4 line-clamp-2 flex-1">
              {course.description}
            </p>
          )}

          <div className="mt-auto pt-4 border-t border-[#3e494a]/10 flex gap-5">
            <span className="flex items-center gap-1.5 text-label-md text-[#3e494a]/50">
              <BookOpen className="w-3.5 h-3.5" />
              {course.lessons.length} lessons
            </span>
            <span className="flex items-center gap-1.5 text-label-md text-[#3e494a]/50">
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(mins)}
            </span>
          </div>

          <ProgressBar value={course.progress} accent={course.accent} />
        </div>
      </div>
    </Link>
  );
}

type FilterDifficulty = 'all' | Difficulty;

export default function CourseCatalogue({ initialCourses }: { initialCourses: Course[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterDifficulty>('all');

  const filtered = useMemo(
    () =>
      activeFilter === 'all'
        ? initialCourses
        : initialCourses.filter((c) => c.difficulty === activeFilter),
    [initialCourses, activeFilter],
  );

  const totalHours = useMemo(
    () => Math.round(initialCourses.reduce((s, c) => s + totalMinutes(c), 0) / 60),
    [initialCourses],
  );

  const inProgress = initialCourses.filter((c) => c.progress > 0 && c.progress < 100).length;

  return (
    <div className="min-h-screen bg-[#effbff]">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-8 pt-16 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-label-md text-[#e49038] tracking-widest uppercase mb-3">Learning</p>
            <h1 className="text-display-lg text-[#1a2a2b] mb-4">Courses</h1>
            <p className="text-body-lg text-[#3e494a] max-w-md">
              Structured learning paths built for creative professionals and independent builders.
            </p>
          </div>
          <div className="flex gap-8 flex-shrink-0">
            {[
              { label: 'Courses', value: initialCourses.length },
              { label: 'Hours', value: totalHours },
              { label: 'In Progress', value: inProgress },
            ].map((s) => (
              <div key={s.label} className="text-right">
                <p className="text-display-lg text-[#1a2a2b] leading-none">{s.value}</p>
                <p className="text-label-md text-[#3e494a]/50 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Continue learning banner */}
      {(() => {
        const active = initialCourses.find((c) => c.progress > 0 && c.progress < 100);
        if (!active) return null;
        const nextLesson = active.lessons.find((l) => !l.completed);
        if (!nextLesson) return null;
        return (
          <div className="max-w-6xl mx-auto px-8 pb-10">
            <Link href={`/lms/${active.id}/lesson/${nextLesson.id}`}>
              <div
                className="rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: active.accent.bg }}
              >
                <div>
                  <p className="text-label-md uppercase tracking-widest mb-1"
                    style={{ color: active.accent.text, opacity: 0.6 }}>
                    Continue Learning
                  </p>
                  <h2 className="text-headline-md mb-1" style={{ color: active.accent.text }}>
                    {active.title}
                  </h2>
                  <p className="text-label-md" style={{ color: active.accent.text, opacity: 0.7 }}>
                    Next: {nextLesson.title}
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-white/20 rounded-xl px-6 py-3 text-title-md flex-shrink-0"
                  style={{ color: active.accent.text }}>
                  Resume
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        );
      })()}

      {/* Filter */}
      <div className="max-w-6xl mx-auto px-8 pb-8">
        <div className="flex gap-2 flex-wrap">
          {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2.5 rounded-xl text-label-md transition-transform hover:-translate-y-0.5 ${
                activeFilter === f
                  ? 'bg-[#3e494a] text-white'
                  : 'bg-white text-[#3e494a] border border-[#3e494a]/10'
              }`}
            >
              {f === 'all' ? 'All Levels' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course, i) => (
            <div
              key={course.id}
              className={i === 0 && filtered.length > 2 ? 'lg:col-span-2' : ''}
            >
              <CourseCard course={course} featured={i === 0 && filtered.length > 2} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
