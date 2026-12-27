export type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  details: string;
  stack: string[];
  visual: string;
  repositoryUrl: string;
  demoUrl?: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Experience = {
  period: string;
  type: string;
  title: string;
  organization: string;
};
