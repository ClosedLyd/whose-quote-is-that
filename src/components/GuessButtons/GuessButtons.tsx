import { clsx } from "clsx";

import { Button } from "../Button";

import styles from "./GuessButtons.module.css";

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
  <div className={styles.guessButtons}>
    <div className={styles.choices}>
      {[true, false].map((guessedPerson) => (
        <Button
          key={String(guessedPerson)}
          disabled={pendingGuess !== null}
          className={clsx(
            styles.choice,
            pendingGuess?.guessedPerson === guessedPerson && styles.chosen,
          )}
          onClick={() => onGuess({ quoteId, guessedPerson })}
        >
          {guessedPerson ? personLabel : "Someone else"}
        </Button>
      ))}
    </div>
    {pendingGuess && <p className={styles.thinking}>Hmm</p>}
  </div>
);
