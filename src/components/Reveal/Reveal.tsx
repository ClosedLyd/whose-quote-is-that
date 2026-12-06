import { clsx } from "clsx";

import { Button } from "../Button";

import styles from "./Reveal.module.css";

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
  <div className={clsx(styles.reveal, guessedCorrectly ? styles.right : styles.wrong)}>
    <h2 className={styles.verdict}>{guessedCorrectly ? "Correct!" : "Nope!"}</h2>
    <p className={styles.saidBy}>That was {saidBy}.</p>
    {imageUrl && <img src={imageUrl} alt={`Where ${saidBy} said it`} />}
    {note && <p className={styles.note}>{note}</p>}
    <Button onClick={onNext}>{isLastQuestion ? "See results" : "Next"}</Button>
  </div>
);
