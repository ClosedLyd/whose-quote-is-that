import { clsx } from "clsx";

import { Button } from "../Button";

import "./Reveal.css";

interface RevealProps {
  guessedCorrectly: boolean;
  saidBy: string;
  imageUrl: string | undefined;
  note: string | undefined;
  isLastQuestion: boolean;
  onNext: () => void;
}

export const Reveal = ({
  guessedCorrectly,
  saidBy,
  imageUrl,
  note,
  isLastQuestion,
  onNext,
}: RevealProps) => (
  <div className={clsx("reveal", guessedCorrectly ? "right" : "wrong")}>
    <h2 className="reveal__verdict">{guessedCorrectly ? "Correct!" : "Nope!"}</h2>
    <p className="reveal__said-by">That was {saidBy}.</p>
    {imageUrl && <img src={imageUrl} alt={`Where ${saidBy} said it`} />}
    {note && <p className="reveal__note">{note}</p>}
    <Button onClick={onNext}>{isLastQuestion ? "See results" : "Next"}</Button>
  </div>
);
