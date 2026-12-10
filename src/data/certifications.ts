
export interface Certification {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  imageUrl: string;
  imageAlt: string;
  certificateUrl: string;
  credentialUrl?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'udemy-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    focus: 'Data structures, algorithms, and Python problem-solving.',
    imageUrl: '/logos/udemy.svg',
    imageAlt: 'Udemy logo',
    certificateUrl: '/certificates/udmey%20certificate.pdf',
  },
  {
    id: 'ibm-python',
    title: 'Python and Data Science Certifications',
    issuer: 'IBM SkillsBuild',
    focus: 'Python 101 for Data Science, Data Analysis with Python, and Data Visualization with Python.',
    imageUrl: '/logos/ibm.svg',
    imageAlt: 'IBM SkillsBuild logo',
    certificateUrl: '/certificates/IBM%20%20Certificates.pdf',
  },
];
