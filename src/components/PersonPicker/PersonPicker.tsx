import type { Person } from "../../people";
import { Link } from "../Link";

import styles from "./PersonPicker.module.css";

interface PersonPickerProps {
  people: Person[];
  unknownSlug: string | undefined;
}

export const PersonPicker = ({ people, unknownSlug }: PersonPickerProps) => (
  <section className={styles.personPicker}>
    <h1>Whose quiz is it?</h1>
    {unknownSlug && <p className={styles.unknown}>No quiz called “{unknownSlug}”.</p>}
    <ul className={styles.list}>
      {people.map((p) => (
        <li key={p.slug}>
          <Link className={styles.link} href={`#/${encodeURIComponent(p.slug)}`}>
            {p.name}
          </Link>
        </li>
      ))}
    </ul>
  </section>
);
