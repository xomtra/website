// llms.txt (https://llmstxt.org): plain Markdown summary for AI assistants.
import type { APIRoute } from "astro";
import { LAUNCHED, SITE, REPO, CONTACT, guidePath, methodPath, securityPath, betaPath, blogPath, postPath, examplesPath } from "../config";
import { T, G, M, S, BT, EX, GUIDES, stripTags } from "../i18n";
import { postsIn, isoDate } from "../lib/blog";
import { allExamples } from "../lib/examples";

export const GET: APIRoute = async () => {
  const en = T.en;
  const posts = await postsIn("en");
  const examples = await allExamples();
  const L: string[] = [
    "# xomtra", "", "> " + en.lead, "",
    "xomtra is an independent open source project (Apache 2.0) for Home Assistant. It is not affiliated with the Open Home Foundation or Nabu Casa.", "",
    "Status: " + (LAUNCHED ? "pre-beta, can be installed from the releases; the public beta has not started yet." : `public beta coming soon. [${BT.en.title}](${SITE}${betaPath("en")})`), "",
    "## What it does", "",
    ...en.feats.map((f) => `- **${f[1]}:** ${f[2]}`),
    "", `How the analysis works: [${M.en.title}](${SITE}${methodPath("en")})`,
    `Security: [${S.en.title}](${SITE}${securityPath("en")})`,
    "", "## Compared with the built-in Home Assistant MCP server", "",
    "| " + en.c_cols.join(" | ") + " |", "|" + en.c_cols.map(() => "---|").join(""),
    ...en.c_rows.map((r) => `| ${r.join(" | ")} |`),
    "", "## Install", "",
    ...en.inst.map((i, n) => `- **${i[0]}:** ${i[1]}`),
    "", ...en.fit.map(([k, v]) => `${k}: ${v}`),
    "", "Step-by-step guides:", "",
    ...GUIDES.map((g) => `- [${G.en[g].title}](${SITE}${guidePath("en", g)})`),
    "", "## Get started", "",
    ...en.steps.map((s, i) => `${i + 1}. **${s[0]}:** ${s[1]}`),
    "", "## Example questions", "",
    ...en.qs.map((q) => `- ${q}`),
    ...(examples.length ? ["", `Real answers with screenshots: [${EX.en.title}](${SITE}${examplesPath("en")})`, "", ...examples.map((e) => `- ${e.data.question.en} (${e.data.comment.en})`)] : []),
    "", "## FAQ", "",
    ...en.faq.flatMap(([q, a]) => [`### ${q}`, "", stripTags(a), ""]),
    ...(posts.length ? ["## Blog", "", ...posts.map((p) => `- [${p.data.title}](${SITE}${postPath("en", p.slug)}) (${isoDate(p.data.date)}): ${p.data.description}`), "", `All posts: ${SITE}${blogPath("en")}`, ""] : []),
    "## Links", "",
    `- [Website](${SITE}/): English; also [Deutsch](${SITE}/de/), [Čeština](${SITE}/cs/), [Polski](${SITE}/pl/), [Nederlands](${SITE}/nl/)`,
    `- [Source code and issues](${REPO})`,
    `- Contact: ${CONTACT}`, "",
  ];
  return new Response(L.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
