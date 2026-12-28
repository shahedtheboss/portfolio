import { ScrollWords } from "@/components/motion/ScrollWords";
import { SectionHeader } from "@/components/motion/SectionHeader";

import { cn } from "@/lib/utils";

import { FeedStack } from "./about/FeedStack";
import { ThemeCards } from "./about/ThemeCards";
import { intro } from "./about/feeds";
import { ABOUT_OVERLAP } from "./Story";
import { useWideStory } from "./story/useWideStory";

function Lead() {
  return (
    <>
      <SectionHeader
        index="02"
        id="about-title"
        eyebrow="ABOUT ME"
        title="How I Think & What Drives Me"
        className="mb-8 md:mb-10"
      />
      <ScrollWords
        text={intro}
        className="text-[length:var(--text-step-1)] leading-snug text-foreground"
      />
    </>
  );
}

function StackedScene() {
  return (
    <div className="mobile-about-scene grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Lead />
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <FeedStack />
      </div>
    </div>
  );
}

/** On wide screens the story above ends as this section's heading and cards; see `Story`. */
export function About() {
  const wide = useWideStory();
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      style={wide ? { marginTop: `calc(-1 * ${ABOUT_OVERLAP})`, paddingTop: ABOUT_OVERLAP } : {}}
      className={cn(
        "relative scroll-mt-20",
        wide
          ? "pointer-events-none pb-24 md:pb-32"
          : "expand-in border-t border-border bg-surface py-24 md:py-32",
      )}
    >
      <div className="container-x">
        {!wide && <StackedScene />}
        <div className="pointer-events-auto">
          <ThemeCards />
        </div>
      </div>
    </section>
  );
}
