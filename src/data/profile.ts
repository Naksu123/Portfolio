export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export const PROFILE_DATA = {
  fullName: 'Lemuel A. Ballaran',
  monogram: 'LB',
  title: 'Aspiring Web Developer',
  educationStatus: '4th-Year BSIT Student',
  school: 'University of Negros Occidental–Recoletos',
  location: 'Bacolod City, Philippines',
  focusAreas: [
    'Web Development',
    'Frontend & UI/UX Design',
    'Full-Stack Web Apps',
    'Mobile Applications',
    'Database Systems',
  ],
  shortIntro:
    'A 4th-Year BSIT student at the University of Negros Occidental–Recoletos passionate about designing and building clean, functional, user-friendly web applications.',
  aboutParagraphs: [
    'I am Lemuel A. Ballaran, a 4th-Year Bachelor of Science in Information Technology student at the University of Negros Occidental–Recoletos. My academic and capstone work centers on turning practical ideas into functional, user-friendly web applications—from early childhood learning platforms and dormitory energy dashboards to inventory management systems.',
    'I focus on web development, responsive frontend design, full-stack web applications, and relational databases. I care deeply about writing clean, organized, and maintainable code that delivers efficient, positive user experiences.',
  ],
  /**
   * Drop your portrait inside public/assets/profile/ (e.g. portrait.jpg)
   * and update profileImage below to '/assets/profile/portrait.jpg'.
   */
  profileImage: '/assets/profile/lemuel-portrait.jpg' as string | null,
  profileImagePrompt: 'Drop your portrait photo in public/assets/profile/ and update src/data/profile.ts',
  resumePath: '/files/Lemuel_Ballaran_Resume.pdf',
  editableSkillsNote:
    'Listing technologies verified in your existing portfolio alongside your stated BSIT focus areas. Add new frameworks or tools anytime in src/data/profile.ts.',
  skillGroups: [
    {
      id: 'frontend',
      index: '01',
      title: 'Web & Interface',
      subtitle: 'Frontend Markup, Styling & Scripting',
      items: [
        { name: 'HTML', note: 'Semantic structure' },
        { name: 'CSS', note: 'Responsive layouts' },
        { name: 'JavaScript', note: 'Interactive logic' },
      ],
    },
    {
      id: 'backend',
      index: '02',
      title: 'Backend & Data',
      subtitle: 'Server Logic & Relational Storage',
      items: [
        { name: 'PHP', note: 'Web backends' },
        { name: 'Python', note: 'Scripting & data' },
        { name: 'Java', note: 'Object-oriented systems' },
        { name: 'MySQL', note: 'Relational databases' },
      ],
    },
    {
      id: 'tools',
      index: '03',
      title: 'Tools & Workflow',
      subtitle: 'Design, Local Stack & Authoring',
      items: [
        { name: 'VS Code', note: 'Primary IDE' },
        { name: 'Figma', note: 'UI/UX wireframing' },
        { name: 'XAMPP', note: 'Local server stack' },
      ],
    },
    {
      id: 'domains',
      index: '04',
      title: 'Core Focus Areas',
      subtitle: 'Primary Domains of Study & Practice',
      items: [
        { name: 'Web Development' },
        { name: 'Frontend & UI/UX Design' },
        { name: 'Full-Stack Web Apps' },
        { name: 'Mobile Applications' },
        { name: 'Database Systems' },
      ],
    },
  ] as SkillGroup[],
};
