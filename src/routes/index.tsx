import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";

import portraitAsset from "@/assets/portrait.jpg.asset.json";
import { identity } from "@/data/portfolio";
import { About } from "@/components/sections/About";
import { RobotLab } from "@/components/lab/RobotLab";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Finale } from "@/components/sections/Finale";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Research } from "@/components/sections/Research";
import { Story } from "@/components/sections/Story";
import { Skills } from "@/components/sections/Skills";
import { BootLoader } from "@/components/shell/BootLoader";
import { Cursor } from "@/components/shell/Cursor";
import { Footer } from "@/components/shell/Footer";
import { Grain } from "@/components/shell/Grain";
import { Nav } from "@/components/shell/Nav";
import { SideRail } from "@/components/shell/SideRail";
import { useLenis } from "@/hooks/useLenis";
import { useSkipOffscreen } from "@/hooks/useSkipOffscreen";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => {
    const site = `${SITE_URL}/`;
    const title = "Md. Shahdath Hussain (Shahed) | Robotics, AI & Reinforcement Learning Engineer";
    const description =
      "Md. Shahdath Hussain (Shahadat Hussain Shahed, shahedtheboss) is an EEE undergraduate at CUET (Chittagong University of Engineering and Technology) working on deep reinforcement learning, ROS 2 robotics, machine learning and web development. Research, projects, certifications and contact.";
    const image = `${SITE_URL}${portraitAsset.url}`;
    const card = `${SITE_URL}/social-card.jpg`;
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${site}#person`,
          name: "Md. Shahdath Hussain",
          alternateName: [
            "Shahdath Hussain",
            "Shahadat Hussain Shahed",
            "Shahadat Hussain",
            "Shahed",
            "shahedtheboss",
          ],
          url: site,
          image,
          email: `mailto:${identity.email}`,
          jobTitle: "Robotics & AI Engineer (EEE Undergraduate)",
          description,
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "Chittagong University of Engineering and Technology (CUET)",
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Chittagong University of Engineering and Technology (CUET)",
          },
          knowsAbout: [
            "Deep Reinforcement Learning",
            "Rainbow DQN",
            "ROS 2",
            "Gazebo",
            "Autonomous Robot Navigation",
            "Machine Learning",
            "PyTorch",
            "Multimodal Learning",
            "Bengali NLP",
            "Web Development",
            "Industrial Automation",
          ],
          sameAs: [
            identity.github,
            identity.linkedin,
            identity.youtube,
            "https://doi.org/10.5281/zenodo.24313470",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${site}#website`,
          url: site,
          name: "Md. Shahdath Hussain — Portfolio",
          inLanguage: "en",
          author: { "@id": `${site}#person` },
        },
        {
          "@type": "ProfilePage",
          url: site,
          name: title,
          mainEntity: { "@id": `${site}#person` },
        },
      ],
    };
    return {
      meta: [
        { title },
        {
          name: "google-site-verification",
          content: "zef3aD2RNVvQzmNhmGELUfsMl_QoadclNYzMUvkcmyU",
        },
        { name: "description", content: description },
        { name: "author", content: "Md. Shahdath Hussain" },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        {
          name: "keywords",
          content:
            "Shahdath Hussain, Md. Shahdath Hussain, Shahadat Hussain Shahed, shahedtheboss, CUET, EEE, robotics, reinforcement learning, Rainbow DQN, ROS 2, TurtleBot3, machine learning, portfolio, Bangladesh",
        },
        { property: "og:site_name", content: "Md. Shahdath Hussain" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "profile" },
        { property: "profile:first_name", content: "Shahdath" },
        { property: "profile:last_name", content: "Hussain" },
        { property: "profile:username", content: "shahedtheboss" },
        { property: "og:url", content: site },
        { property: "og:image", content: card },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        {
          property: "og:image:alt",
          content: "Md. Shahdath Hussain: robotics, reinforcement learning and web development",
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: card },
      ],
      links: [{ rel: "canonical", href: site }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: Portfolio,
});

function Portfolio() {
  const main = useRef<HTMLElement>(null);
  useLenis();
  useSkipOffscreen(main);
  return (
    <div className="isolate min-h-screen bg-background text-foreground">
      <Grain />
      <Cursor />
      <BootLoader />
      <Nav />
      <SideRail />
      <main ref={main} className="relative z-10">
        <Hero />
        <Story />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Certifications />
        <section aria-label="Robot navigation demo" className="border-t border-border">
          <div className="container-x">
            <RobotLab />
          </div>
        </section>
        <Experience />
        <Journey />
        <Contact />
        <Finale />
      </main>
      <Footer />
    </div>
  );
}
