import { faker } from '@faker-js/faker';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type LessonType = 'video' | 'reading' | 'quiz';

export interface Lesson {
  id: string;
  courseId: string;
  index: number;
  title: string;
  duration: number;
  type: LessonType;
  content: string;
  completed: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  instructor: string;
  lessons: Lesson[];
  progress: number;
  accent: { bg: string; text: string };
}

const accents: Course['accent'][] = [
  { bg: '#e49038', text: '#ffffff' },
  { bg: '#3e494a', text: '#ffffff' },
  { bg: '#5b8fa8', text: '#ffffff' },
  { bg: '#7bb8c8', text: '#3e494a' },
  { bg: '#8dbfcc', text: '#3e494a' },
];

const COURSE_DATA: {
  title: string;
  category: string;
  difficulty: Difficulty;
  lessons: { title: string; duration: number; type: LessonType }[];
}[] = [
  {
    title: 'Brand Identity from Scratch',
    category: 'Design',
    difficulty: 'Beginner',
    lessons: [
      { title: 'What is Brand Identity?', duration: 12, type: 'video' },
      { title: 'Research & Discovery', duration: 18, type: 'video' },
      { title: 'Moodboarding & Direction', duration: 15, type: 'reading' },
      { title: 'Logo Design Principles', duration: 28, type: 'video' },
      { title: 'Colour & Typography Systems', duration: 22, type: 'video' },
      { title: 'Building Brand Guidelines', duration: 20, type: 'quiz' },
    ],
  },
  {
    title: 'Motion Design Fundamentals',
    category: 'Design',
    difficulty: 'Intermediate',
    lessons: [
      { title: 'Principles of Animation', duration: 20, type: 'video' },
      { title: 'Working in After Effects', duration: 35, type: 'video' },
      { title: 'Typography in Motion', duration: 25, type: 'video' },
      { title: 'Transitions & Easing', duration: 18, type: 'video' },
      { title: 'Motion for Social Media', duration: 22, type: 'video' },
      { title: 'Advanced Compositing', duration: 30, type: 'video' },
      { title: 'Project: Logo Animation', duration: 45, type: 'video' },
      { title: 'Portfolio Presentation', duration: 15, type: 'reading' },
    ],
  },
  {
    title: 'Typography & Layout',
    category: 'Design',
    difficulty: 'Beginner',
    lessons: [
      { title: 'A Brief History of Type', duration: 14, type: 'reading' },
      { title: 'Anatomy of a Typeface', duration: 16, type: 'video' },
      { title: 'Pairing Typefaces', duration: 20, type: 'video' },
      { title: 'Grid Systems Explained', duration: 24, type: 'video' },
      { title: 'Hierarchy & Rhythm', duration: 18, type: 'quiz' },
    ],
  },
  {
    title: 'Marketing Strategy for Creatives',
    category: 'Business',
    difficulty: 'Intermediate',
    lessons: [
      { title: 'Positioning Your Practice', duration: 20, type: 'video' },
      { title: 'Understanding Your Audience', duration: 22, type: 'reading' },
      { title: 'Content That Converts', duration: 28, type: 'video' },
      { title: 'Social Media Without the Noise', duration: 18, type: 'video' },
      { title: 'Email & Community Building', duration: 25, type: 'video' },
      { title: 'Pricing Your Work', duration: 20, type: 'reading' },
      { title: 'Strategy Audit', duration: 30, type: 'quiz' },
    ],
  },
  {
    title: 'Introduction to Web Development',
    category: 'Technology',
    difficulty: 'Beginner',
    lessons: [
      { title: 'How the Web Works', duration: 12, type: 'video' },
      { title: 'HTML Structure & Semantics', duration: 30, type: 'video' },
      { title: 'Styling with CSS', duration: 35, type: 'video' },
      { title: 'Flexbox & Grid Layout', duration: 28, type: 'video' },
      { title: 'JavaScript Basics', duration: 40, type: 'video' },
      { title: 'Working with the DOM', duration: 32, type: 'video' },
      { title: 'Responsive Design', duration: 25, type: 'video' },
      { title: 'Deploying Your First Site', duration: 20, type: 'video' },
      { title: 'Version Control with Git', duration: 22, type: 'video' },
      { title: 'Final Project', duration: 60, type: 'quiz' },
    ],
  },
  {
    title: 'AI for Creative Professionals',
    category: 'Technology',
    difficulty: 'Intermediate',
    lessons: [
      { title: 'What AI Can (and Cannot) Do', duration: 18, type: 'video' },
      { title: 'Prompt Engineering for Creatives', duration: 25, type: 'video' },
      { title: 'AI-Assisted Image Generation', duration: 30, type: 'video' },
      { title: 'Using AI in Your Workflow', duration: 22, type: 'reading' },
      { title: 'Ethics & Originality', duration: 20, type: 'reading' },
      { title: 'Building an AI-Augmented Practice', duration: 28, type: 'quiz' },
    ],
  },
  {
    title: 'Documentary Photography',
    category: 'Media',
    difficulty: 'Advanced',
    lessons: [
      { title: 'The Documentary Tradition', duration: 20, type: 'reading' },
      { title: 'Camera Settings in the Field', duration: 25, type: 'video' },
      { title: 'Building Rapport with Subjects', duration: 18, type: 'video' },
      { title: 'Composition Under Pressure', duration: 30, type: 'video' },
      { title: 'Editing Your Story', duration: 35, type: 'video' },
      { title: 'Sequencing & Narrative', duration: 28, type: 'video' },
      { title: 'Publishing & Distribution', duration: 22, type: 'reading' },
      { title: 'Portfolio Review', duration: 40, type: 'quiz' },
    ],
  },
  {
    title: 'Independent Music Production',
    category: 'Music',
    difficulty: 'Intermediate',
    lessons: [
      { title: 'Setting Up Your DAW', duration: 20, type: 'video' },
      { title: 'Sound Design Basics', duration: 30, type: 'video' },
      { title: 'Drums & Rhythm Programming', duration: 35, type: 'video' },
      { title: 'Melodic Arrangement', duration: 28, type: 'video' },
      { title: 'Mixing for Clarity', duration: 40, type: 'video' },
      { title: 'Mastering Your Track', duration: 25, type: 'video' },
      { title: 'Distribution & Release Strategy', duration: 18, type: 'reading' },
    ],
  },
];

const PROGRESS_VALUES = [0, 33, 66, 100, 50, 16, 83, 0];

function generateCourses(): Course[] {
  faker.seed(77);

  return COURSE_DATA.map((data, i) => {
    const courseId = faker.string.uuid();
    const progress = PROGRESS_VALUES[i];
    const completedCount = Math.floor((progress / 100) * data.lessons.length);

    const lessons: Lesson[] = data.lessons.map((l, j) => ({
      id: faker.string.uuid(),
      courseId,
      index: j,
      title: l.title,
      duration: l.duration,
      type: l.type,
      content: faker.lorem.paragraphs(3, '\n\n'),
      completed: j < completedCount,
    }));

    return {
      id: courseId,
      title: data.title,
      description: faker.lorem.sentences(2),
      category: data.category,
      difficulty: data.difficulty,
      instructor: faker.person.fullName(),
      lessons,
      progress,
      accent: accents[i % accents.length],
    };
  });
}

export const courses = generateCourses();
