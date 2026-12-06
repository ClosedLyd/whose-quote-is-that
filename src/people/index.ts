import type { Person, PersonData, Quote } from "./types";

export type { Person, PersonData, Quote } from "./types";

const personDataByPath = import.meta.glob<PersonData>("../data/*/index.ts", {
  eager: true,
  import: "default",
});

const slugFromPath = (path: string) => path.split("/").at(-2) ?? "";

const quoteIdFromText = (text: string) => {
  let djb2Hash = 5381;
  for (let i = 0; i < text.length; i++) {
    djb2Hash = ((djb2Hash << 5) + djb2Hash + text.charCodeAt(i)) | 0;
  }
  return (djb2Hash >>> 0).toString(36);
};

const toPerson = (slug: string, { quotes = [], ...rest }: PersonData): Person => ({
  ...rest,
  slug,
  quotes: quotes.map((quote) => ({ ...quote, id: quoteIdFromText(quote.text) })),
});

export const people: Person[] = Object.entries(personDataByPath)
  .map(([path, data]) => toPerson(slugFromPath(path), data))
  .sort((a, b) => a.name.localeCompare(b.name));

export const whoSaid = (quote: Quote, person: Person) => quote.saidBy ?? person.name;
