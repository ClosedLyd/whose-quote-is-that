export interface PersonData {
  name: string;
  intro?: Intro;
  outro?: string;
  otherLabel?: string;
  quotes?: QuoteData[];
}

export interface Intro {
  title?: string;
  text?: string;
}

export interface QuoteData {
  text: string;
  isPerson: boolean;
  saidBy?: string;
  revealImage?: string;
  note?: string;
}

export type Quote = QuoteData & { id: string };

export interface Person {
  slug: string;
  name: string;
  intro?: Intro;
  outro?: string;
  otherLabel: string;
  quotes: Quote[];
}
