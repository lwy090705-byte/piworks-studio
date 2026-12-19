export type LegalSection = {
  h: string;
  p?: string[];
  ul?: string[];
  p2?: string[];
};

export type LegalDoc = {
  eyebrow: string;
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
};

export type LegalDict = {
  code: string;
  label: string;
  navPrivacy: string;
  navTerms: string;
  back: string;
  opTitle: string;
  opCompany: string;
  opBiz: string;
  opContact: string;
  companyValue: string;
  opContactValue: string;
  privacy: LegalDoc;
  terms: LegalDoc;
};
