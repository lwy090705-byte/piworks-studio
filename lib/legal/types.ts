export type LegalSection = {
  h: string;
  /** Heading used instead of `h` in Pi mode, when the section itself is about Pi. */
  hPi?: string;
  /** A section that only exists in Pi mode (for example Pi login and payments). */
  piOnly?: boolean;
  p?: string[];
  /** Paragraphs used instead of `p` in Pi mode, when a section mentions money. */
  pPi?: string[];
  ul?: string[];
  /** List items used instead of `ul` in Pi mode, when the list mentions Pi. */
  ulPi?: string[];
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
