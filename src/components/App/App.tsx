import { useEffect, useState } from "react";

import { people } from "../../people";
import { BackLink } from "../BackLink";
import { PersonPicker } from "../PersonPicker";
import { Quiz } from "../Quiz";

import "./App.css";

const readPersonSlugFromHash = () => decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));

const usePersonSlugFromHash = () => {
  const [slug, setSlug] = useState(readPersonSlugFromHash);
  useEffect(() => {
    const onChange = () => setSlug(readPersonSlugFromHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return slug;
};

export const App = () => {
  const slug = usePersonSlugFromHash();
  const person = slug ? people.find((p) => p.slug === slug) : undefined;

  return (
    <main>
      {person ? (
        <>
          <BackLink />
          <Quiz key={person.slug} person={person} />
        </>
      ) : (
        <PersonPicker people={people} unknownSlug={slug || undefined} />
      )}
    </main>
  );
};
