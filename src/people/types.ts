export interface PersonData {
  name: string;
  intro?: Intro;
  outro?: string;
  quotes?: QuoteData[];
}

export interface Intro {
  title?: string;
  text?: string;
}

type QuoteData = {
  text: string;
  revealImage?: string;
  note?: string;
} & ({ isPerson: true; saidBy?: string } | { isPerson: false; saidBy: string });

export type Quote = QuoteData & { id: string };

export interface Person {
  slug: string;
  name: string;
  intro?: Intro;
  outro?: string;
  quotes: Quote[];
}
