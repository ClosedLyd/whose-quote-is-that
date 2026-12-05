import "./GuessButtons.css";
import { Button } from "../Button";

export interface PendingGuess {
  quoteId: string;
  guessedPerson: boolean;
}

interface GuessButtonsProps {
  quoteId: string;
  personLabel: string;
  otherLabel: string;
  pendingGuess: PendingGuess | null;
  onGuess: (guess: PendingGuess) => void;
}

export const GuessButtons = ({
  quoteId,
  personLabel,
  otherLabel,
  pendingGuess,
  onGuess,
}: GuessButtonsProps) => (
  <div className="guess-buttons">
    <div className="guess-buttons__choices">
      {[true, false].map((guessedPerson) => (
        <Button
          key={String(guessedPerson)}
          disabled={pendingGuess !== null}
          className={pendingGuess?.guessedPerson === guessedPerson ? "chosen" : undefined}
          onClick={() => onGuess({ quoteId, guessedPerson })}
        >
          {guessedPerson ? personLabel : otherLabel}
        </Button>
      ))}
    </div>
    {pendingGuess && <p className="guess-buttons__thinking">Hmm</p>}
  </div>
);
