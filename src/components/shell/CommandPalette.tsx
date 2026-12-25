import { useNavigate } from "@tanstack/react-router";
import { Command } from "cmdk";
import { useEffect, useRef, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { identity, projects } from "@/data/portfolio";
import { scrollToTarget } from "@/hooks/useLenis";
import { copyText } from "@/lib/clipboard";
import { navItems } from "@/lib/media";
import { revealProject } from "@/lib/reveal";

const item =
  "flex cursor-pointer items-center justify-between gap-4 px-4 py-2.5 text-sm text-muted-foreground data-[selected=true]:bg-signal-dim data-[selected=true]:text-foreground";
const group =
  "py-2 [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-n-3";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

/** Ctrl/Cmd+K: jump to a section or project, copy the email, open the CV, switch theme. */
export default function CommandPalette({ open, onOpenChange }: Props) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  /** Where focus was before opening. */
  const back = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open) setCopied(false);
  }, [open]);

  /** Close first, then act once the dialog has released scroll and focus. */
  const run = (fn: () => void) => () => {
    onOpenChange(false);
    setTimeout(fn, 60);
  };
  const visit = (href: string) => run(() => window.open(href, "_blank", "noopener,noreferrer"));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-native-cursor
        onOpenAutoFocus={() => {
          back.current = document.activeElement as HTMLElement | null;
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          back.current?.focus({ preventScroll: true });
        }}
        className="top-[18%] max-w-xl translate-y-0 gap-0 overflow-hidden border-border bg-popover p-0"
      >
        <DialogTitle className="sr-only">Find anything</DialogTitle>
        <DialogDescription className="sr-only">
          Search sections and projects, or run an action.
        </DialogDescription>
        <Command loop>
          <Command.Input
            placeholder="Find a project, a section or an action"
            className="h-14 w-full border-b border-border bg-transparent px-4 pr-12 text-base text-foreground outline-none! placeholder:text-muted-foreground"
          />
          <Command.List data-lenis-prevent className="max-h-[min(24rem,55vh)] overflow-y-auto">
            <Command.Empty className="px-4 py-8 text-sm text-muted-foreground">
              Nothing matches that. Try a tool, such as PyTorch or ESP32.
            </Command.Empty>
            <Command.Group heading="Actions" className={group}>
              <Command.Item
                value="copy email contact"
                className={item}
                onSelect={async () => setCopied(await copyText(identity.email))}
              >
                {copied ? "Email copied" : "Copy email"} <span>{identity.email}</span>
              </Command.Item>
              <Command.Item
                value="quick view cv resume pdf"
                className={item}
                onSelect={run(() => void navigate({ to: "/cv" }))}
              >
                Open the one-page CV
              </Command.Item>
              <Command.Item
                value="switch theme light dark"
                className={item}
                onSelect={run(() =>
                  document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click(),
                )}
              >
                Switch light or dark
              </Command.Item>
              <Command.Item
                value="race robot lab"
                className={item}
                onSelect={run(() => scrollToTarget("#lab"))}
              >
                Race the robot
              </Command.Item>
              <Command.Item value="github" className={item} onSelect={visit(identity.github)}>
                GitHub
              </Command.Item>
              <Command.Item value="linkedin" className={item} onSelect={visit(identity.linkedin)}>
                LinkedIn
              </Command.Item>
            </Command.Group>
            <Command.Group heading="Projects" className={group}>
              {projects.map((p) => (
                <Command.Item
                  key={p.title}
                  value={p.title}
                  keywords={p.tech}
                  className={item}
                  onSelect={run(() => revealProject(p))}
                >
                  {p.title}
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Sections" className={group}>
              {navItems.map((n) => (
                <Command.Item
                  key={n.id}
                  value={`section ${n.label}`}
                  className={item}
                  onSelect={run(() => scrollToTarget(`#${n.id}`))}
                >
                  {n.label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
