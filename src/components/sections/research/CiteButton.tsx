import { useEffect, useState } from "react";

import { copyText } from "@/lib/clipboard";

/** Copies a BibTeX entry and confirms for two seconds. */
export function CiteButton({ label, bibtex }: { label: string; bibtex: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <button
      type="button"
      onClick={async () => setCopied(await copyText(bibtex))}
      className="font-mono text-sm text-primary underline-offset-4 hover:underline"
    >
      <span aria-live="polite">{copied ? "BibTeX copied" : label}</span>
    </button>
  );
}
