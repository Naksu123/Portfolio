export interface SocialLinkItem {
  id: 'facebook' | 'github' | 'linkedin' | 'instagram' | 'jobstreet' | 'other';
  platform: string;
  handleOrLabel: string;
  url: string | null;
  status: 'configured' | 'placeholder';
  placeholderNote?: string;
}

export const CONTACT_DATA = {
  email: 'lemsballaran@gmail.com',
  location: 'Bacolod City, Philippines',
  availabilityNote:
    'Open to OJT, internship, software engineering collaboration, and academic project inquiries.',
  resumePath: '/files/Lemuel_Ballaran_Resume.pdf',
  socials: [
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handleOrLabel: 'in/lemuel-ballaran-3a301b388',
      url: 'https://www.linkedin.com/in/lemuel-ballaran-3a301b388',
      status: 'configured',
    },
    {
      id: 'github',
      platform: 'GitHub',
      handleOrLabel: '@Naksu123',
      url: 'https://github.com/Naksu123',
      status: 'configured',
    },
    {
      id: 'jobstreet',
      platform: 'JobStreet',
      handleOrLabel: 'ph.jobstreet.com/profiles/lemuel-ballaran-pcmgk0gp1l',
      url: 'https://ph.jobstreet.com/profiles/lemuel-ballaran-pcmgk0gp1l',
      status: 'configured',
    },
    {
      id: 'facebook',
      platform: 'Facebook',
      handleOrLabel: '@lemsballaran',
      url: 'https://www.facebook.com/lemsballaran',
      status: 'configured',
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      handleOrLabel: '@lemmssuuu_',
      url: 'https://www.instagram.com/lemmssuuu_/',
      status: 'configured',
    },
  ] as SocialLinkItem[],
};
