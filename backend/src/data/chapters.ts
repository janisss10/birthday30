export type Chapter = {
  id: string;
  number: number;
  title: string;
  description: string;
  code: string;
  nextLocation?: string;
  nextLocationDetails?: string;
};

export const chapters: Chapter[] = [
  {
    id: "chapter-01",
    number: 1,
    title: "A Slow Start",
    description: "Every good birthday needs a proper start.",
    code: "1612",
    nextLocation: "Let's Get This Feast Started",
    nextLocationDetails: "Hope you brought your appetite.",
  },
  {
    id: "chapter-02",
    number: 2,
    title: "A Table for Two",
    description: "Good food, good company.",
    code: "1996",
    nextLocation: "A Mandatory Break",
    nextLocationDetails: "Your only task? Relax. I promise it's important.",
  },
  {
    id: "chapter-03",
    number: 3,
    title: "The Art of Doing Nothing",
    description: "Some well-deserved downtime.",
    code: "0305",
    nextLocation: "A Scent of Something Special",
    nextLocationDetails:
      "Let's see what happens when you get a little creative.",
  },
  {
    id: "chapter-04",
    number: 4,
    title: "A Scent of Adventure",
    description: "Time to create something that's uniquely yours.",
    code: "2025",
    nextLocation: "Serving Looks",
    nextLocationDetails: "Time to give the camera something to work with.",
  },
  {
    id: "chapter-05",
    number: 5,
    title: "Say Cheese",
    description: "A few snaps, a little silliness, and memories worth keeping.",
    code: "2026",
    nextLocation: "The Grand Finale",
    nextLocationDetails:
      "No spoilers. Just know I've saved something VERY good for last.",
  },
];
