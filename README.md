## Whose quote is that?

A quiz: guess whether each quote was said by a person or by someone else. Built from the [Vite + TypeScript + React template](https://github.com/ClosedLyd/vite-typescript-react-template).

### Adding a person

Add a folder under `src/data/` with an `index.ts` and any images it uses:

```ts
import type { PersonData } from "../../people";
import source from "./source.webp";

export const person: PersonData = {
  name: "Alex Smith",
  intro: { title: "Who said it?", text: "Happy birthday!" },
  outro: "Thanks for playing!",
  quotes: [
    {
      text: "The quote",
      isPerson: false,
      saidBy: "Someone famous",
      revealImage: source,
      note: "Where it's from",
    },
  ],
};
```

A person with no `quotes` is just their intro page.

### Getting Started

1. **Install dependencies:**

   ```sh
   npm install
   ```

2. **Start the development server:**

   ```sh
   npm run dev
   ```

3. **Build for production:**

   ```sh
   npm run build
   ```

4. **Preview the production build:**
   ```sh
   npm run preview
   ```

### Project Structure

```
src/
  main.tsx        # Entry point
  components/     # One folder per component (Name.tsx + Name.module.css)
  data/           # One folder per person
  people/         # Loads src/data
vite.config.ts    # Vite configuration
tsconfig.json     # TypeScript configuration
.oxfmtrc.json     # Oxfmt configuration
```
