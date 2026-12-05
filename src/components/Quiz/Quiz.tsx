import { useEffect, useState } from "react";
import { type Person, whoSaid } from "../../people";
import { useProgress } from "../../progress";
import { usePreloadImage } from "../../usePreloadImage";
import { GuessButtons, type PendingGuess } from "../GuessButtons";
import { Intro } from "../Intro";
import { QuestionIndicators } from "../QuestionIndicators";
import { QuoteCard } from "../QuoteCard";
import { ResetProgressButton } from "../ResetProgressButton";
import { Results } from "../Results";
import { Reveal } from "../Reveal";

const SUSPENSE_BEFORE_REVEAL_MS = 1800;

interface QuizProps {
  person: Person;
}

export const Quiz = ({ person }: QuizProps) => {
  const { guesses, saveGuess, clearGuesses } = useProgress(person.slug);
  const [started, setStarted] = useState(() => Object.keys(guesses).length > 0);
  const [pendingGuess, setPendingGuess] = useState<PendingGuess | null>(null);
  const [revealingQuoteId, setRevealingQuoteId] = useState<string | null>(null);

  useEffect(() => {
    if (!pendingGuess) return undefined;
    const revealAfterSuspense = setTimeout(() => {
      saveGuess(pendingGuess.quoteId, pendingGuess.guessedPerson);
      setRevealingQuoteId(pendingGuess.quoteId);
      setPendingGuess(null);
    }, SUSPENSE_BEFORE_REVEAL_MS);
    return () => clearTimeout(revealAfterSuspense);
  }, [pendingGuess, saveGuess]);

  const { quotes } = person;
  const isIntroOnly = quotes.length === 0;
  const answeredCount = quotes.filter((q) => q.id in guesses).length;
  const current =
    quotes.find((q) => q.id === revealingQuoteId) ?? quotes.find((q) => !(q.id in guesses));

  usePreloadImage(current?.revealImage);

  if (isIntroOnly || (!started && person.intro)) {
    return <Intro intro={person.intro} canStart={!isIntroOnly} onStart={() => setStarted(true)} />;
  }

  const questionIndicators = (
    <QuestionIndicators
      quotes={quotes}
      guesses={guesses}
      currentQuoteId={current?.id}
      isThinking={pendingGuess !== null}
      justAnsweredQuoteId={revealingQuoteId}
    />
  );

  if (!current) {
    return (
      <>
        {questionIndicators}
        <Results
          person={person}
          guesses={guesses}
          onPlayAgain={() => {
            clearGuesses();
            setRevealingQuoteId(null);
            setStarted(false);
          }}
        />
      </>
    );
  }

  const isRevealing = current.id === revealingQuoteId;

  return (
    <section>
      {questionIndicators}
      <QuoteCard text={current.text} />
      {isRevealing ? (
        <Reveal
          guessedCorrectly={guesses[current.id] === current.isPerson}
          saidBy={whoSaid(current, person)}
          imageUrl={current.revealImage}
          note={current.note}
          isLastQuestion={answeredCount === quotes.length}
          onNext={() => setRevealingQuoteId(null)}
        />
      ) : (
        <GuessButtons
          quoteId={current.id}
          personLabel={person.name}
          otherLabel={person.otherLabel}
          pendingGuess={pendingGuess}
          onGuess={setPendingGuess}
        />
      )}
      <ResetProgressButton
        onReset={() => {
          clearGuesses();
          setPendingGuess(null);
          setRevealingQuoteId(null);
          setStarted(true);
        }}
      />
    </section>
  );
};
