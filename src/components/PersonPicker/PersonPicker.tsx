import type { Person } from "../../people";
import { Link } from "../Link";
import "./PersonPicker.css";

interface PersonPickerProps {
  people: Person[];
  unknownSlug: string | undefined;
}

export const PersonPicker = ({ people, unknownSlug }: PersonPickerProps) => (
  <section className="person-picker">
    <h1>Pick the person you're here to play</h1>
    {unknownSlug && <p className="person-picker__unknown">No quiz called “{unknownSlug}”.</p>}
    <ul className="person-picker__list">
      {people.map((p) => (
        <li key={p.slug}>
          <Link className="person-picker__link" href={`#/${encodeURIComponent(p.slug)}`}>
            {p.name}
          </Link>
        </li>
      ))}
    </ul>
  </section>
);
