import type { ImageMetadata } from "astro";
import circleOfFifths from "../assets/projects/circle-of-fifths.webp";
import drumMachine from "../assets/projects/drum-machine.webp";
import lyricLang from "../assets/projects/lyric-lang.webp";
import moviesToWatch from "../assets/projects/movies-to-watch.webp";
import outdraw from "../assets/projects/outdraw.webp";
import podblast from "../assets/projects/podblast.webp";
import populationStats from "../assets/projects/population-stats.webp";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  repo: string;
  demo?: string;
  /** Shows an "In progress" label on the card. */
  inProgress?: boolean;
  /** 4:3 screenshot, about 1120px wide, in src/assets/projects/. */
  image?: { src: ImageMetadata; alt: string };
  /** Shows a full-width card with a larger screenshot. List these first. */
  featured?: boolean;
}

/** Shown as cards, in this order. */
export const projects: Project[] = [
  {
    title: "Lyric Lang",
    description:
      "A web app that turns song lyrics into language lessons. It pulls out vocabulary, slang, grammar patterns and cultural notes, then builds a study plan with exercises and spaced review.",
    tech: ["Cloudflare Workers", "Hono", "D1", "AI SDK"],
    demo: "https://lyric-lang.andrew-bishop53.workers.dev",
    repo: "https://github.com/a-bishop/lyric-lang",
    inProgress: true,
    image: {
      src: lyricLang,
      alt: 'Lyric Lang home page with the heading "Learn a language from songs you like" and a sample line of Spanish lyrics to tap.',
    },
    featured: true,
  },
  {
    title: "Drum Machine",
    description:
      "A drum machine and arpeggiator built with Tone.js and lit-element, a base class for creating Web Components.",
    tech: ["Tone.js", "Web Components"],
    demo: "/drum-machine/",
    repo: "https://github.com/a-bishop/drum-machine",
    image: {
      src: drumMachine,
      alt: "Drum Machine with an eight-step grid for bass, snare and hi-hat, above tempo, swing and arpeggiator controls.",
    },
    featured: true,
  },
  {
    title: "Circle of Fifths",
    description: "A simple, handy tool for learning the circle of fifths.",
    tech: ["Svelte", "CSS custom properties"],
    demo: "/svelte-circle-of-fifths/",
    repo: "https://github.com/a-bishop/svelte-circle-of-fifths",
    image: {
      src: circleOfFifths,
      alt: "Circle of fifths wheel set to C major, with the chords in the key highlighted and buttons above to choose another tonic.",
    },
    featured: true,
  },
  {
    title: "Movies To Watch",
    description: "A web app to save and share movie recommendations, using Firebase, React and the Open Movie Database API.",
    tech: ["React", "Firebase", "Styled Components"],
    demo: "https://movie-recommendations.netlify.app",
    repo: "https://github.com/a-bishop/movies-to-watch",
    image: {
      src: moviesToWatch,
      alt: 'Movies To Watch list showing a card for The Irishman with its details, ratings, poster and an "Add To Watchlist" button.',
    },
  },
  {
    title: "Population Stats",
    description: "A React single-page app for comparing country populations in a bar graph, using D3.",
    tech: ["React", "D3"],
    demo: "/population-stats/",
    repo: "https://github.com/a-bishop/population-stats",
    image: {
      src: populationStats,
      alt: "Bar graph comparing the populations of Canada, Portugal, Malaysia and Algeria, next to the country pickers.",
    },
  },
  {
    title: "Outdraw",
    description: "A real-time collaborative drawing app using HTML5 Canvas, Feathers.js, web sockets and neDB.",
    tech: ["Feathers.js", "Node.js", "Canvas", "Web Sockets"],
    repo: "https://github.com/a-bishop/feathers-draw",
    image: {
      src: outdraw,
      alt: "Outdraw canvas with a drawing of mountains, a sun and a sailboat, above a choice of four pen colors.",
    },
  },
  {
    title: "Podblast",
    description: "A simple iOS podcast search and recommendation app.",
    tech: ["Swift", "ListenNotes API"],
    repo: "https://github.com/a-bishop/podblast",
    image: {
      src: podblast,
      alt: "Three Podblast iPhone screens: search, a list of podcast results, and the details of one podcast.",
    },
  },
  {
    title: "Remix Cloudflare Starter",
    description:
      "An opinionated Remix starter for Cloudflare, with Google sign-in, D1 and KV storage, and Drizzle ORM.",
    tech: ["Remix", "Cloudflare", "Drizzle", "Vitest"],
    repo: "https://github.com/a-bishop/remix-cloudflare-starter",
  },
];
