import { type Person, whoSaid } from "../../people";
import type { Guesses } from "../../progress";
import { Button } from "../Button";

import "./Results.css";

interface ResultsProps {
  person: Person;
  guesses: Guesses;
  onPlayAgain: () => void;
}

export const Results = ({ person, guesses, onPlayAgain }: ResultsProps) => {
  const isCorrect = (quoteId: string, isPerson: boolean) => guesses[quoteId] === isPerson;
  const score = person.quotes.filter((q) => isCorrect(q.id, q.isPerson)).length;

  return (
    <section className="results">
      <h1>
        You got {score} / {person.quotes.length}
      </h1>
      {person.outro && <p className="results__outro">{person.outro}</p>}
      <ol className="results__list">
        {person.quotes.map((q) => (
          <li key={q.id} className={isCorrect(q.id, q.isPerson) ? "right" : "wrong"}>
            <span className="results__mark">{isCorrect(q.id, q.isPerson) ? "✓" : "✗"}</span>
            <span>
              “{q.text}” <span className="results__said-by">— {whoSaid(q, person)}</span>
            </span>
          </li>
        ))}
      </ol>
      <Button onClick={onPlayAgain}>Play again</Button>
    </section>
  );
};
