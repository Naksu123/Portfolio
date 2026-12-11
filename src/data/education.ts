export interface EducationRecord {
  id: string;
  level: string;
  schoolName: string;
  programOrStrand: string;
  academicYear: string;
  yearIsPlaceholder?: boolean;
  statusLabel: string;
  description: string;
  highlights: string[];
  /**
   * School logos stored inside public/assets/education/
   */
  logoImage: string | null;
  isVerified: boolean;
}

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: 'edu-college-unor',
    level: 'College · Tertiary Education',
    schoolName: 'University of Negros Occidental–Recoletos',
    programOrStrand: 'Bachelor of Science in Information Technology',
    academicYear: '2023 – Present',
    yearIsPlaceholder: false,
    statusLabel: '4th-Year Student',
    description:
      'Currently pursuing a Bachelor of Science in Information Technology as a 4th-Year student, focusing on web development, full-stack web applications, responsive UI design, mobile applications, and database management.',
    highlights: [
      '4th-Year BSIT Student',
      "Consistent Dean's Lister (1st–3rd Year College, A.Y. 2023–2026)",
      'Focus areas: Web Development, Frontend & UI/UX Design, Full-Stack Web Apps, Mobile Applications & Database Systems',
    ],
    logoImage: '/assets/education/unor-logo.png',
    isVerified: true,
  },
  {
    id: 'edu-shs-hnhs',
    level: 'Senior High School',
    schoolName: 'Handumanan National High School',
    programOrStrand: 'Electrical Installation and Maintenance — TVL',
    academicYear: '2020 – 2023',
    yearIsPlaceholder: false,
    statusLabel: 'Completed · With High Honors',
    description:
      'Completed Senior High School under the Technical-Vocational-Livelihood (TVL) track specializing in Electrical Installation and Maintenance, graduating with High Honors and TESDA NC II certification.',
    highlights: [
      'Grade 11 With Honors & Grade 12 With High Honors',
      'Completed Electrical Installation & Maintenance NC II (320 Hours, DepEd / TESDA)',
      'Completed 80-Hour Work Immersion / OJT at Technosure Electronics & Electrical Supply & Services',
      'Leadership & Exemplary Service Awards — League of Electrical Installation and Maintenance (EIM)',
    ],
    logoImage: '/assets/education/hnhs-shs-logo.jpg',
    isVerified: true,
  },
  {
    id: 'edu-jhs-hnhs',
    level: 'Junior High School',
    schoolName: 'Handumanan National High School',
    programOrStrand: 'Junior High School (Secondary Education)',
    academicYear: '2016 – 2020',
    yearIsPlaceholder: false,
    statusLabel: 'Completed',
    description:
      'Completed Junior High School at Handumanan National High School in Bacolod City, building foundational academic and technical skills prior to Senior High School.',
    highlights: ['Secondary Education · Brgy. Handumanan, Bacolod City'],
    logoImage: '/assets/education/hnhs-jhs-logo.png',
    isVerified: true,
  },
  {
    id: 'edu-elem-handumanan',
    level: 'Elementary Education',
    schoolName: 'Handumanan Elementary School',
    programOrStrand: 'Primary Education',
    academicYear: '2010 – 2016',
    yearIsPlaceholder: false,
    statusLabel: 'Completed',
    description:
      'Completed primary education at Handumanan Elementary School I, District IV, Bacolod City.',
    highlights: ['Primary Education · District IV, Bacolod City'],
    logoImage: '/assets/education/handumanan-elem-logo.jpg',
    isVerified: true,
  },
];
