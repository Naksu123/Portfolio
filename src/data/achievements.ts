export type AchievementCategory =
  | 'Senior High School'
  | 'College'
  | 'Academic Recognition'
  | 'Certificates & Training'
  | 'Other';

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  secondaryCategories?: AchievementCategory[];
  dateLabel: string;
  sortOrder: number;
  issuerOrSchool: string;
  description: string;
  details: string[];
  /**
   * Certificate scans live inside public/assets/certificates/
   */
  certificateImage: string | null;
  orientation?: 'landscape' | 'portrait';
  isPlaceholder: boolean;
}

export const ACHIEVEMENT_CATEGORIES: ('All' | AchievementCategory)[] = [
  'All',
  'Senior High School',
  'College',
  'Academic Recognition',
  'Certificates & Training',
  'Other',
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-shs-grade11-honors-2022',
    title: 'Certificate of Academic Excellence — With Honors (S.Y. 2021–2022)',
    category: 'Senior High School',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'June 29, 2022',
    sortOrder: 1,
    issuerOrSchool: 'Handumanan National High School · Bacolod City',
    description:
      'Recognized for exemplary academic performance shown during School Year 2021–2022 (Grade 11) at Handumanan National High School.',
    details: [
      'Awarded at the 44th Recognition Ceremony on June 29, 2022',
      'Signed by Joycel B. Geganto (Chairman, 44th Recognition Ceremony) and Richard M. Gelangre, PhD (School Principal III)',
    ],
    certificateImage: '/assets/certificates/shs-honors-grade11-2022.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-shs-q1-sem1-honors-2022',
    title: 'Certificate of Academic Excellence Award — With Honors (1st Quarter, 1st Sem)',
    category: 'Senior High School',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'November 23, 2022',
    sortOrder: 2,
    issuerOrSchool: 'Handumanan National High School · DepEd',
    description:
      'DepEd Certificate of Academic Excellence Award conferred for achieving With Honors standing during the 1st Quarter, 1st Semester of S.Y. 2022–2023.',
    details: [
      'Given on November 23, 2022 at Handumanan National High School',
      'Signed by Leizel D. Makilan (Section Counselor) and Greta Ellen G. Adolfo (OIC - Assistant Principal)',
    ],
    certificateImage: '/assets/certificates/shs-honors-q1-sem1-2022.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-shs-q2-sem1-high-honors-2023',
    title: 'Certificate of Academic Excellence Award — With High Honors (2nd Quarter, 1st Sem)',
    category: 'Senior High School',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'February 17, 2023',
    sortOrder: 3,
    issuerOrSchool: 'Handumanan National High School · DepEd',
    description:
      'DepEd Certificate of Academic Excellence Award conferred for achieving With High Honors standing during the 2nd Quarter, 1st Semester of S.Y. 2022–2023.',
    details: [
      'Given on February 17, 2023 at Handumanan National High School',
      'Signed by Leizel D. Makilan (Section Counselor) and Greta Ellen G. Adolfo (OIC - Assistant Principal)',
    ],
    certificateImage: '/assets/certificates/shs-high-honors-q2-sem1-2023.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-shs-q1-sem2-high-honors-2023',
    title: 'Certificate of Academic Excellence Award — With High Honors (1st Quarter, 2nd Sem)',
    category: 'Senior High School',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'April 17, 2023',
    sortOrder: 4,
    issuerOrSchool: 'Handumanan National High School · DepEd',
    description:
      'DepEd Certificate of Academic Excellence Award conferred for achieving With High Honors standing during the 1st Quarter, 2nd Semester of S.Y. 2022–2023.',
    details: [
      'Given on April 17, 2023 at Handumanan National High School',
      'Signed by Leizel D. Makilan (Section Counselor) and Greta Ellen G. Adolfo (OIC - Assistant Principal)',
    ],
    certificateImage: '/assets/certificates/shs-high-honors-q1-sem2-2023.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-cert-technosure-ojt-2023',
    title: 'Certificate of Completion — 80-Hour On-the-Job Training (Work Immersion)',
    category: 'Certificates & Training',
    secondaryCategories: ['Senior High School'],
    dateLabel: 'May 17, 2023',
    sortOrder: 5,
    issuerOrSchool: 'Technosure Electronics & Electrical Supply & Services · Iloilo City',
    description:
      'Completed 80 hours of On-the-Job Training under the Senior High School Student Internship Program as an Electrical Installation and Maintenance trainee.',
    details: [
      'Issued May 17, 2023 at Technosure Electronics & Electrical Supply & Services, Iloilo City',
      'Signed by Ma. Ivy C. Guadalupe (Owner/Proprietor) and Atanasio C. Guadalupe Jr. (Managing Director)',
    ],
    certificateImage: '/assets/certificates/cert-technosure-ojt-80hrs-2023.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-other-eim-service-2023',
    title: 'Certificate of Recognition — Exemplary Service as League Associate (EIM)',
    category: 'Other',
    secondaryCategories: ['Senior High School'],
    dateLabel: 'July 10, 2023',
    sortOrder: 6,
    issuerOrSchool: 'Handumanan National High School · League of EIM',
    description:
      'Recognized for exemplary service rendered as League Associate of the League of Electrical Installation and Maintenance during School Year 2022–2023.',
    details: [
      'Given on July 10, 2023 at Handumanan National High School, Brgy. Handumanan, Bacolod City',
      'Signed by Allan M. Pomada (Principal III)',
    ],
    certificateImage: '/assets/certificates/shs-service-eim-league-2023.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-shs-overall-high-honors-2023',
    title: 'Certificate of Recognition — With High Honors (Overall S.Y. 2022–2023)',
    category: 'Senior High School',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'July 14, 2023',
    sortOrder: 7,
    issuerOrSchool: 'Handumanan National High School · DepEd Region VI',
    description:
      'Awarded for outstanding academic performance as With High Honors for the full School Year 2022–2023 upon graduating from Senior High School.',
    details: [
      'Given on July 14, 2023 at Handumanan National High School, Brgy. Handumanan, Bacolod City',
      'Signed by Leizel D. Makilan (Section Counselor) and Allan M. Pomada (Principal III)',
    ],
    certificateImage: '/assets/certificates/shs-high-honors-overall-2023.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-cert-eim-nc2-320hrs-2023',
    title: 'Certificate of Completion — Electrical Installation & Maintenance NC II (320 Hours)',
    category: 'Certificates & Training',
    secondaryCategories: ['Senior High School'],
    dateLabel: 'July 14, 2023',
    sortOrder: 8,
    issuerOrSchool: 'Handumanan National High School · DepEd & TESDA',
    description:
      'Completed the 320-hour TVL specialization in Electrical Installation and Maintenance NC II in coordination with DepEd and TESDA standards.',
    details: [
      'Covered basic, common, and core competencies including wiring, roughing-in, protective devices, and technical drawing',
      'Signed by Allan M. Pomada (Principal III) and Engr. Leizel D. Makilan, LPT (TMC No. 17064501000369)',
    ],
    certificateImage: '/assets/certificates/shs-eim-nc2-320hrs-2023.jpg',
    orientation: 'portrait',
    isPlaceholder: false,
  },
  {
    id: 'ach-other-eim-leadership-2023',
    title: 'Leadership Award — League Associates (Official EIM Club)',
    category: 'Other',
    secondaryCategories: ['Senior High School'],
    dateLabel: 'S.Y. 2022–2023',
    sortOrder: 9,
    issuerOrSchool: 'Handumanan National High School – Senior High',
    description:
      'Certificate of Recognition honoring active involvement and exemplary leadership performance as League Associates of the official EIM Club.',
    details: [
      'League of Electrical Installation and Maintenance, Handumanan National High School – Senior High (S.Y. 2022–2023)',
      'Signed by Leizel D. Makilan (League Adviser)',
    ],
    certificateImage: '/assets/certificates/shs-leadership-eim-2023.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-college-unor-sem1-2024',
    title: 'Certificate of Recognition — Higher Commendation (1st Sem, A.Y. 2023–2024)',
    category: 'College',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'February 21, 2024',
    sortOrder: 10,
    issuerOrSchool: 'University of Negros Occidental–Recoletos · College of Information Technology',
    description:
      'Acknowledged with Higher Commendation for academic performance during the First Semester of Academic Year 2023–2024 (1st Year BSIT).',
    details: [
      'Conferred on February 21, 2024 at the UNO-R Little Theater, Bacolod City',
      'Signed by Elmer T. Haro, Ph.D. (Dean, CIT) and Fr. Romeo Ben A. Potencio, Jr., OAR (VP for Academics and Research)',
    ],
    certificateImage: '/assets/certificates/college-unor-higher-commendation-sem1-2024.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-college-unor-sem2-2024',
    title: "Certificate of Recognition — Dean's Listee with Higher Distinction (2nd Sem, A.Y. 2023–2024)",
    category: 'College',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'August 13, 2024',
    sortOrder: 11,
    issuerOrSchool: 'University of Negros Occidental–Recoletos · College of Information Technology',
    description:
      "Acknowledged as a Dean's Listee with Higher Distinction for academic performance during the Second Semester of Academic Year 2023–2024.",
    details: [
      "Conferred on August 13, 2024 at the UNO-Recoletos Presidents' Hall, Bacolod City",
      'Signed by Elmer T. Haro, Ph.D. (Dean, CIT) and Fr. Romeo Ben A. Potencio, Jr., OAR (VP for Academics and Research)',
    ],
    certificateImage: '/assets/certificates/college-unor-higher-distinction-sem2-2024.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-college-unor-sem2-2025',
    title: "Certificate of Merit — Dean's Lister with Higher Commendation (2nd Sem, A.Y. 2024–2025)",
    category: 'College',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'August 30, 2025',
    sortOrder: 12,
    issuerOrSchool: 'University of Negros Occidental–Recoletos · College of Information Technology',
    description:
      "Acknowledged as a Dean's Lister with Higher Commendation for academic performance during the Second Semester of Academic Year 2024–2025 (2nd Year BSIT).",
    details: [
      'Conferred on August 30, 2025 at the UNO-Recoletos Little Theater, Bacolod City',
      'Signed by Elmer T. Haro, Ph.D. (Dean, CIT) and Fr. Romeo Ben A. Potencio, Jr., OAR (VP for Academics and Research)',
    ],
    certificateImage: '/assets/certificates/college-unor-higher-commendation-sem2-2025.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-college-unor-sem1-2026',
    title: "Certificate of Merit — Dean's Lister with High Commendation (1st Sem, A.Y. 2025–2026)",
    category: 'College',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'February 11, 2026',
    sortOrder: 13,
    issuerOrSchool: 'University of Negros Occidental–Recoletos · College of Information Technology',
    description:
      "Acknowledged as a Dean's Lister with High Commendation for academic performance during the First Semester of Academic Year 2025–2026 (3rd Year BSIT).",
    details: [
      "Conferred on February 11, 2026 at the UNO-Recoletos Presidents' Hall, Bacolod City",
      'Signed by Elmer T. Haro, Ph.D. (Dean, CIT) and Fr. Romeo Ben A. Potencio, Jr., OAR (VP for Academics and Research)',
    ],
    certificateImage: '/assets/certificates/college-unor-high-commendation-sem1-2026.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
  {
    id: 'ach-college-unor-sem2-2026',
    title: "Certificate of Merit — Dean's Lister with Higher Commendation (2nd Sem, A.Y. 2025–2026)",
    category: 'College',
    secondaryCategories: ['Academic Recognition'],
    dateLabel: 'September 21, 2026',
    sortOrder: 14,
    issuerOrSchool: 'University of Negros Occidental–Recoletos · College of Information Technology',
    description:
      "Acknowledged as a Dean's Lister with Higher Commendation for academic performance during the Second Semester of Academic Year 2025–2026.",
    details: [
      'Conferred on September 21, 2026 at the UNO-Recoletos Auditorium, Bacolod City',
      'Signed by Elmer T. Haro, Ph.D. (Dean, CIT) and Fr. Leo G. Alaras, OAR (VP for Academics and Research)',
    ],
    certificateImage: '/assets/certificates/college-unor-higher-commendation-sem2-2026.jpg',
    orientation: 'landscape',
    isPlaceholder: false,
  },
];
