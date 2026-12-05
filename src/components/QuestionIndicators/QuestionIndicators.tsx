import type { Quote } from "../../people";
import type { Guesses } from "../../progress";
import "./QuestionIndicators.css";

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
  <ol className="question-indicators">
    {quotes.map((q, i) => {
      const isAnswered = q.id in guesses;
      const isCorrect = guesses[q.id] === q.isPerson;
      const isCurrent = q.id === currentQuoteId;
      const classes = [
        isAnswered ? (isCorrect ? "right" : "wrong") : "",
        isCurrent ? "current" : "",
        isCurrent && isThinking ? "thinking" : "",
        q.id === justAnsweredQuoteId ? "just-answered" : "",
      ];
      return (
        <li key={q.id} className={classes.filter(Boolean).join(" ")} title={`Question ${i + 1}`}>
          {isAnswered ? (isCorrect ? "✓" : "✗") : ""}
        </li>
      );
    })}
  </ol>
);
