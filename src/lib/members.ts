import { faker } from '@faker-js/faker';

export type MemberRole = 'admin' | 'moderator' | 'member';

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  role: MemberRole;
  joinDate: string;
  bio: string;
  location: string;
  initials: string;
  avatarColor: { bg: string; text: string };
}

const avatarColors = [
  { bg: '#e49038', text: '#ffffff' },
  { bg: '#3e494a', text: '#ffffff' },
  { bg: '#5b8fa8', text: '#ffffff' },
  { bg: '#7bb8c8', text: '#3e494a' },
  { bg: '#8dbfcc', text: '#3e494a' },
];

const roleDist: MemberRole[] = [
  ...Array<MemberRole>(5).fill('admin'),
  ...Array<MemberRole>(8).fill('moderator'),
  ...Array<MemberRole>(37).fill('member'),
];

function generateMembers(): Member[] {
  faker.seed(42);
  return Array.from({ length: 50 }, (_, i) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    return {
      id: faker.string.uuid(),
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      role: roleDist[i],
      joinDate: faker.date
        .between({ from: '2022-01-01', to: '2025-01-01' })
        .toISOString()
        .split('T')[0],
      bio: faker.lorem.sentences(2),
      location: `${faker.location.city()}, ${faker.location.countryCode()}`,
      initials: `${firstName[0]}${lastName[0]}`.toUpperCase(),
      avatarColor: avatarColors[i % avatarColors.length],
    };
  });
}

export const members = generateMembers();
