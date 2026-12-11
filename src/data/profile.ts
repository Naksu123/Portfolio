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
  title: 'Aspiring Software Developer',
  educationStatus: '4th-Year BSIT Student',
  school: 'University of Negros Occidental–Recoletos',
  location: 'Bacolod City, Philippines',
  focusAreas: [
    'Software Development',
    'Web Development',
    'Mobile Applications',
    'Cloud Computing',
    'Data Science',
  ],
  shortIntro:
    'A 4th-Year BSIT student at the University of Negros Occidental–Recoletos focused on building thoughtful software across web, mobile, cloud computing, and data science.',
  aboutParagraphs: [
    'I am Lemuel A. Ballaran, a 4th-Year Bachelor of Science in Information Technology student at the University of Negros Occidental–Recoletos. My academic work centers on translating real-world needs—from early childhood learning and energy monitoring to inventory organization and cloud architecture—into structured, usable software.',
    'Across my coursework and capstone projects, I explore software development, web development, mobile applications, cloud computing, and data science. I care deeply about maintainable code, clear user interfaces, and honest engineering that puts practical usability first.',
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
        { name: 'Software Development' },
        { name: 'Web Development' },
        { name: 'Mobile Applications' },
        { name: 'Cloud Computing' },
        { name: 'Data Science' },
      ],
    },
  ] as SkillGroup[],
};
