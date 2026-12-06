import { clsx } from "clsx";

import type { Quote } from "../../people";
import type { Guesses } from "../../progress";

import styles from "./QuestionIndicators.module.css";

interface QuestionIndicatorsProps {
  quotes: Quote[];
  guesses: Guesses;
  currentQuoteId: string | undefined;
  isThinking: boolean;
  justAnsweredQuoteId: string | null;
}

export const QuestionIndicators = ({
  quotes,
  guesses,
  currentQuoteId,
  isThinking,
  justAnsweredQuoteId,
}: QuestionIndicatorsProps) => (
  <ol className={styles.questionIndicators}>
    {quotes.map((q, i) => {
      const isAnswered = q.id in guesses;
      const isCorrect = guesses[q.id] === q.isPerson;
      const isCurrent = q.id === currentQuoteId;
      return (
        <li
          key={q.id}
          title={`Question ${i + 1}`}
          className={clsx(
            isAnswered && (isCorrect ? styles.right : styles.wrong),
            isCurrent && styles.current,
            isCurrent && isThinking && styles.thinking,
            q.id === justAnsweredQuoteId && styles.justAnswered,
          )}
        >
          {isAnswered ? (isCorrect ? "✓" : "✗") : ""}
        </li>
      );
    })}
  </ol>
);
