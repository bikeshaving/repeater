// Set globalThis.Prism before loading language grammars (side-effect modules).
import Prism from "../utils/prism.js";
import "prismjs/components/prism-typescript.js";
import "prismjs/components/prism-jsx.js";
import "prismjs/components/prism-tsx.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-bash.js";

import {jsx, Raw} from "@b9g/crank/standalone";

const LANGS: Record<string, string> = {
  js: "javascript",
  javascript: "javascript",
  jsx: "jsx",
  ts: "typescript",
  typescript: "typescript",
  tsx: "tsx",
  json: "json",
  bash: "bash",
  sh: "bash",
  shell: "bash",
};

// Reproduces the slugs marked's headerIds option used to generate: lowercase,
// drop punctuation entirely, spaces to hyphens. Crank's default slugify turns
// punctuation into hyphens instead ("Repeater.race" -> "repeater-race"), which
// would silently break every existing #anchor link into these docs.
function headingSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\- ]+/g, "")
    .replace(/ /g, "-");
}

// marked also deduped repeated slugs — a second "Parameters" heading became
// "parameters-1". These docs repeat headings constantly, so without this the
// page emits duplicate ids and every anchor past the first one breaks. Counters
// hang off rootProps, which is a fresh object per Marked render, so they reset
// per document instead of leaking across pages.
const slugCounts = new WeakMap<object, Map<string, number>>();

function uniqueSlug(rootProps: object, base: string): string {
  let counts = slugCounts.get(rootProps);
  if (!counts) {
    counts = new Map();
    slugCounts.set(rootProps, counts);
  }

  const seen = counts.get(base) ?? 0;
  counts.set(base, seen + 1);
  return seen === 0 ? base : `${base}-${seen}`;
}

export const components = {
  heading({token, children, rootProps}: any) {
    const tag = `h${token.depth}`;
    const id = uniqueSlug(rootProps, headingSlug(token.text));
    return jsx`<${tag} id=${id}>${children}<//>`;
  },

  code({token}: any) {
    const {text, lang} = token;
    const name = LANGS[lang] || "javascript";
    const grammar = Prism.languages[name] || Prism.languages.javascript;
    const highlighted = Prism.highlight(text, grammar, name);
    return jsx`
      <pre><code class=${lang ? `language-${lang}` : null}
        ><${Raw} value=${highlighted}
      /></code></pre>
    `;
  },
};
