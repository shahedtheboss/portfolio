export const intro =
  "I'm naturally curious, enjoy solving challenging problems, and believe in learning through experimentation. I like understanding the logic behind things, testing ideas, and continuously improving through practice.";

export const feeds = [
  {
    label: "My mindset —",
    body: "Analytical, hands-on, and always learning. I value creative problem-solving, strategic thinking, and sharing knowledge with others.",
  },
  {
    label: "Beyond technology —",
    body: "I'm passionate about competitive gaming (runner-up in the Intra EEE FIFA Tournament), where strategy and quick decisions matter, and adventure, which gives me opportunities to explore, embrace challenges, and step outside my comfort zone.",
  },
  {
    label: "What drives me —",
    body: "The satisfaction of overcoming difficult challenges, discovering something new, and turning ideas into something meaningful.",
  },
] as const;

export const camLabel = (i: number) => `CAM ${String(i + 1).padStart(2, "0")}`;
