import { projects, skillEvidence, skillGroups, type SkillGroup } from "@/data/portfolio";

import type { brandPaths } from "./brandPaths";

/** Subjects without a brand mark, drawn with a plain line icon. */
export type SubjectIcon =
  "agent" | "circuit" | "power" | "gazebo" | "scada" | "matlab" | "control" | "navigation";
export type OrbitIcon = keyof typeof brandPaths | SubjectIcon;

type Entry = {
  name: string;
  icon: OrbitIcon;
  /** Skill group it belongs to, by title. */
  group: string;
  /** Matching entry in that group's skills, when there is one. */
  skill?: string;
  /** Matching name in a project's tech list. */
  tech?: string;
};

const WEB = "Web Development & Software Engineering";
const ML = "Machine Learning & Deep Learning";
const RL = "Reinforcement Learning";
const CODE = "Programming & Development";
const ROBOTS = "Robotics & Simulation";
const EEE = "Electrical & Electronic Engineering";
const PLC = "Industrial Automation";
const TOOLS = "Additional Tools";

/** In orbit order, mixed so neighbours come from different fields. */
const entries: readonly Entry[] = [
  { name: "PyTorch", icon: "pytorch", group: ML, skill: "PyTorch", tech: "PyTorch" },
  { name: "ESP32", icon: "espressif", group: ROBOTS, skill: "ESP32", tech: "ESP32" },
  { name: "JavaScript", icon: "javascript", group: WEB, tech: "JavaScript" },
  { name: "Power", icon: "power", group: EEE },
  { name: "React", icon: "react", group: WEB, tech: "React" },
  { name: "ROS 2", icon: "ros", group: ROBOTS, skill: "ROS 2 fundamentals", tech: "ROS 2" },
  { name: "LaTeX", icon: "latex", group: TOOLS },
  { name: "DQN & PPO", icon: "agent", group: RL, skill: "Deep Q-Networks (DQN)", tech: "PPO" },
  { name: "Circuits", icon: "circuit", group: EEE, skill: "Analog & digital electronics" },
  { name: "Git", icon: "git", group: CODE },
  { name: "Next.js", icon: "nextdotjs", group: WEB, tech: "Next.js" },
  { name: "Gazebo", icon: "gazebo", group: ROBOTS, tech: "Gazebo" },
  { name: "Python", icon: "python", group: CODE, skill: "Python", tech: "Python" },
  { name: "SCADA", icon: "scada", group: PLC },
  { name: "Siemens PLC", icon: "siemens", group: PLC, skill: "Siemens TIA Portal", tech: "PLC" },
  { name: "scikit-learn", icon: "scikitlearn", group: ML, tech: "scikit-learn" },
  { name: "OpenCV", icon: "opencv", group: TOOLS, tech: "OpenCV" },
  { name: "HTML & CSS", icon: "html5", group: WEB, tech: "HTML" },
  { name: "Arduino", icon: "arduino", group: ROBOTS },
  { name: "MATLAB", icon: "matlab", group: TOOLS },
  { name: "Node.js", icon: "nodedotjs", group: WEB, tech: "Node.js" },
  { name: "Control", icon: "control", group: EEE },
  { name: "C++", icon: "cplusplus", group: CODE, skill: "C/C++ basics", tech: "C++" },
  { name: "Navigation", icon: "navigation", group: ROBOTS, skill: "Robot navigation concepts" },
  { name: "Raspberry Pi", icon: "raspberrypi", group: ROBOTS, tech: "Raspberry Pi" },
  { name: "Firebase", icon: "firebase", group: WEB, tech: "Firebase" },
  { name: "MongoDB", icon: "mongodb", group: WEB, tech: "MongoDB" },
  { name: "Linux", icon: "linux", group: CODE },
];

export type OrbitItem = {
  name: string;
  icon: OrbitIcon;
  group: SkillGroup;
  projects: typeof projects;
};

/** Projects come from the evidence list and each project's own tech list, never typed by hand. */
export const orbitItems: readonly OrbitItem[] = entries.flatMap((e) => {
  const group = skillGroups.find((g) => g.title === e.group);
  if (!group) return [];
  const proof = e.skill ? (skillEvidence[e.skill] ?? []) : [];
  const used = projects.filter(
    (p) =>
      p.status !== "Planned" &&
      p.kind !== "industrialVisit" &&
      (proof.includes(p.image) || (e.tech !== undefined && p.tech.includes(e.tech))),
  );
  return [{ name: e.name, icon: e.icon, group, projects: used }];
});
