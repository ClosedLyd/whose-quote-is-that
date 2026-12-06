import type { Person } from "../../people";
import { Button } from "../Button";

import "./Intro.css";

interface IntroProps {
  intro: Person["intro"];
  canStart: boolean;
  onStart: () => void;
}

export const Intro = ({ intro, canStart, onStart }: IntroProps) => (
  <section className="intro">
    {intro?.title && <h1>{intro.title}</h1>}
    {intro?.text && <p className="intro__text">{intro.text}</p>}
    {canStart && <Button onClick={onStart}>Start</Button>}
  </section>
);
