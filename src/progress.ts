import { useCallback, useState } from "react";

type QuoteId = string;
type GuessedPerson = boolean;
export type Guesses = Record<QuoteId, GuessedPerson>;

const storageKey = (slug: string) => `whose-quote-is-that:${slug}`;

const withStorageUnavailableFallback = <T>(accessStorage: () => T, fallback: T): T => {
  try {
    return accessStorage();
  } catch {
    return fallback;
  }
};

const loadGuesses = (slug: string): Guesses =>
  withStorageUnavailableFallback(() => {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey(slug)) ?? "{}");
    return saved && typeof saved === "object" ? (saved as Guesses) : {};
  }, {});

const storeGuesses = (slug: string, guesses: Guesses) =>
  withStorageUnavailableFallback(
    () => localStorage.setItem(storageKey(slug), JSON.stringify(guesses)),
    undefined,
  );

const removeGuesses = (slug: string) =>
  withStorageUnavailableFallback(() => localStorage.removeItem(storageKey(slug)), undefined);

export const useProgress = (slug: string) => {
  const [guesses, setGuesses] = useState<Guesses>(() => loadGuesses(slug));

  const saveGuess = useCallback(
    (quoteId: QuoteId, guessedPerson: GuessedPerson) => {
      setGuesses((previous) => {
        const updated = { ...previous, [quoteId]: guessedPerson };
        storeGuesses(slug, updated);
        return updated;
      });
    },
    [slug],
  );

  const clearGuesses = useCallback(() => {
    removeGuesses(slug);
    setGuesses({});
  }, [slug]);

  return { guesses, saveGuess, clearGuesses };
};
