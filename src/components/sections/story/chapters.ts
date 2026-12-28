import { projects, type Project } from "@/data/portfolio";

export type Chapter = {
  key: "wire" | "code" | "think";
  title: string;
  body: string;
  /** Project shown in the stack and linked from the text. */
  image: Project["image"];
  link: string;
};

export const chapters: readonly Chapter[] = [
  {
    key: "wire",
    title: "I wire it.",
    body: "ESP32 access loggers, sensor circuits and PLC ladder logic, built by hand.",
    image: "rfid",
    link: "See the RFID access logger",
  },
  {
    key: "code",
    title: "I code it.",
    body: "About six years of web development, plus the dashboards and firmware behind my hardware.",
    image: "restaurant",
    link: "See the restaurant app",
  },
  {
    key: "think",
    title: "I teach it to think.",
    body: "Four DQN-family agents written from scratch, and 125 training runs to find out which one navigates best.",
    image: "robot",
    link: "See the robot navigation study",
  },
];

export const chapterProject = (c: Chapter) => projects.find((p) => p.image === c.image);
