export type LegalSection = {
  h: string;
  p?: string[];
  /** Paragraphs used instead of `p` in Pi mode, when a section mentions money. */
  pPi?: string[];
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
  opCeo: string;
  opBiz: string;
  opContact: string;
  opOfficer: string;
  companyValue: string;
  ceoValue: string;
  opContactValue: string;
  privacy: LegalDoc;
  terms: LegalDoc;
};
