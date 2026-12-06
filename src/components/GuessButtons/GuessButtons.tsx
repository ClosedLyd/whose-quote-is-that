import { clsx } from "clsx";

import { Button } from "../Button";

import "./GuessButtons.css";

export interface PendingGuess {
  quoteId: string;
  guessedPerson: boolean;
}

interface GuessButtonsProps {
  quoteId: string;
  personLabel: string;
  pendingGuess: PendingGuess | null;
  onGuess: (guess: PendingGuess) => void;
}

export const GuessButtons = ({
  quoteId,
  personLabel,
  pendingGuess,
  onGuess,
}: GuessButtonsProps) => (
  <div className="guess-buttons">
    <div className="guess-buttons__choices">
      {[true, false].map((guessedPerson) => (
        <Button
          key={String(guessedPerson)}
          disabled={pendingGuess !== null}
          className={clsx(pendingGuess?.guessedPerson === guessedPerson && "chosen")}
          onClick={() => onGuess({ quoteId, guessedPerson })}
        >
          {guessedPerson ? personLabel : "Someone else"}
        </Button>
      ))}
    </div>
    {pendingGuess && <p className="guess-buttons__thinking">Hmm</p>}
  </div>
);
