# Examples: real answers of Claude with xomtra

One example = one `<id>.yaml` here plus its screenshot in `public/media/examples/`.
Screenshots never come into this public repository unchecked: personal and network details
(IP addresses, host names, entity IDs and names, people, tokens, location, other chats) are reviewed
and, unless the owner decides otherwise, covered with solid blocks (not blur). Metadata is stripped,
and the owner approves the final image before it is added. The text of Claude's answer is never edited.
Only examples from a released xomtra version, using tools that exist in that release.

The page /examples/ and the link in the menu appear with the first published example;
the home page shows three examples instead of "Questions people ask" once there are three.

```yaml
image: /media/examples/weekly-summary.webp   # WebP, up to 1600 px wide
width: 1600
height: 1000
image_by_lang: { en: /media/examples/weekly-summary-en.webp }   # optional, same size
shot_lang: cs          # language of the question in the screenshot
topic: weekly          # weekly | energy | relations | anomalies | history
client: Claude Desktop
xomtra: 0.13.0
tools: [get_weekly_summary, get_findings]
taken: 2026-12-01
order: 10              # lower comes first
draft: false
question: { en: …, de: …, cs: …, pl: …, nl: … }
comment:  { en: …, de: …, cs: …, pl: …, nl: … }
alt:      { en: …, de: …, cs: …, pl: …, nl: … }   # what the screenshot shows, for screen readers
```
