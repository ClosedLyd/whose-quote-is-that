import type { PersonData } from "../../people";
import theNunIiReview from "./the-nun-ii-review.webp";
import adolfHitlerQuote from "./adolf-hitler-quote.webp";
import williamShakespeareQuote from "./william-shakespeare-quote.webp";
import twoWeeksNoticeReview from "./two-weeks-notice-review.webp";
import theLifeOfChuckReview from "./the-life-of-chuck-review.webp";
import theFallGuyReview from "./the-fall-guy-review.webp";
import interviewWithTheVampireReview from "./interview-with-the-vampire-review.webp";
import zohranMamdaniQuote from "./zohran-mamdani-quote.webp";
import barbieQuote from "./barbie-quote.webp";
import gtaVFranklinQuote from "./gta-v-franklin-quote.webp";
import arrivalLouiseBanksQuote from "./arrival-louise-banks-quote.webp";
import ronSwansonQuote from "./ron-swanson-quote.webp";
import theSubstanceReview from "./the-substance-review.webp";

const benSilverman: PersonData = {
  name: "Ben Silverman",
  intro: {
    title: "Who said it: Ben Silverman or someone else?",
    text: "There's only one way to know if this is really you or not, and that's to answer these questions correctly. Good luck!",
  },
  outro: "Are you the real Ben Silverman? Better hope you got all the questions right then...",
  quotes: [
    {
      text: "My name is Ben",
      isPerson: true,
      saidBy: "Ben... probably",
    },
    {
      text: "I don't control the railways or the flow of commerce!",
      isPerson: false,
      saidBy: "Margot Robbie as Barbie",
      revealImage: barbieQuote,
    },
    {
      text: "I did enjoy how silly and aggressive the Nun was",
      isPerson: true,
      revealImage: theNunIiReview,
      note: "Letterboxd review of The Nun II, September 2023",
    },
    {
      text: "Fish meat is practically a vegetable.",
      isPerson: false,
      saidBy: "Ron Swanson in Parks and Recreation",
      revealImage: ronSwansonQuote,
    },
    {
      text: "My soul practically left my body when Donald Trump rocked up",
      isPerson: true,
      revealImage: twoWeeksNoticeReview,
      note: "Letterboxd review of Two Weeks Notice, June 2022",
    },
    {
      text: "The fool doth think he is wise, but the wise man knows himself to be a fool.",
      isPerson: false,
      saidBy: "William Shakespeare",
      revealImage: williamShakespeareQuote,
    },
    {
      text: "You NEED....CARBS!!!",
      isPerson: true,
      revealImage: theFallGuyReview,
      note: "Letterboxd review of The Fall Guy, February 2025",
    },
    {
      text: "To conquer a nation, first disarm its citizens.",
      isPerson: false,
      saidBy: "Adolf Hitler",
      revealImage: adolfHitlerQuote,
    },
    {
      text: "If you could see your whole life laid out in front of you, would you change things?",
      isPerson: false,
      saidBy: "Dr. Louise Banks in Arrival",
      revealImage: arrivalLouiseBanksQuote,
    },
    {
      text: "Vampires are inherently very flamboyant",
      isPerson: true,
      revealImage: interviewWithTheVampireReview,
      note: "Letterboxd review of Interview with the Vampire, April 2022",
    },
    {
      text: "Also it traumatised my girlfriend, so bonus points for that ;)",
      isPerson: true,
      revealImage: theSubstanceReview,
      note: "Letterboxd review of The Substance, October 2024",
    },
    {
      text: "There is no life without food.",
      isPerson: false,
      saidBy: "Zohran Mamdani",
      revealImage: zohranMamdaniQuote,
    },
    {
      text: "It's perhaps a comforting notion to think our experiences stay with us in even the most minuscule of ways",
      isPerson: true,
      revealImage: theLifeOfChuckReview,
      note: "Letterboxd review of The Life of Chuck, July 2026",
    },
    {
      text: "One day we're gonna miss these days, and the saddest part is we won't even realise when they become memories",
      isPerson: false,
      saidBy: "Franklin from GTA V",
      revealImage: gtaVFranklinQuote,
    },
  ],
};

export default benSilverman;
