import type { Person } from "../../people";
import { Button } from "../Button";

import styles from "./Intro.module.css";

interface IntroProps {
  intro: Person["intro"];
  canStart: boolean;
  onStart: () => void;
}

export const Intro = ({ intro, canStart, onStart }: IntroProps) => (
  <section className={styles.intro}>
    {intro?.title && <h1>{intro.title}</h1>}
    {intro?.text && <p className={styles.text}>{intro.text}</p>}
    {canStart && <Button onClick={onStart}>Start</Button>}
  </section>
);
