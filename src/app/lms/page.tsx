import { courses } from '@/lib/courses';
import CourseCatalogue from './components/CourseCatalogue';

export const metadata = { title: 'Learning — Synapse Zone' };

export default function LMSPage() {
  return <CourseCatalogue initialCourses={courses} />;
}
