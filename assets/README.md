# assets/: staged conversions of Google Docs

Markdown copies of the Module 3 and Module 4 Google Docs, staged here for the Google Docs to Notion migration ([spec](../docs/specs/google-docs-to-notion.md), [status](../docs/notion/doc-status.md)). Converted 2026-12-10 from the Drive text export. **Staged, not reviewed by the doc owners.** Google Drive was only read, never changed.

## Files

| File | Source doc (Drive id) | Module | Drive modified | Notes |
|---|---|---|---|---|
| `module-4/research-1-project-brief.md` | RESEARCH: 311 NYC Chatbot by SS, tab "Project Brief" (`1sUIkWhJcTlou1YsOMgEulXf6WRRQZM6ekNtj786dIYY`) | 4 | 2026-12-10 | Teammate-owned doc |
| `module-4/research-2-research-and-foundations.md` | same doc, tab "Research & Foundations" | 4 | 2026-12-10 | Source of the Desk Research tab |
| `module-4/research-3-bot-persona.md` | same doc, tab "Bot Persona" | 4 | 2026-12-10 | |
| `module-4/research-4-dialogue-flow-and-workflow.md` | same doc, tab "Dialogue Flow & Workflow" | 4 | 2026-12-10 | Site "Sample Dialogue" card |
| `module-4/research-5-activity-for-workflow.md` | same doc, tab "Activity for Workflow" | 4 | 2026-12-10 | |
| `module-4/voiceflow-manifest-instructions-globals.md` | Voiceflow Manifest: Instructions + Globals (`1Ws5FUxBd_U7CAEmCCLpgesM6MZYOeWKnQTDslB8fSvg`) | 4 | 2026-03-20 | Linked on the site as "Bot Persona" |
| `module-4/design-canvas/1-…7-*.md` (7 files) | DEFINE: Design Canvas (`15qW9F3bwUZaOoyhmhcbqBkVyUqxuWK4_t4w8FxN9jyM`), one file per tab | 4 | 2026-06-05 | Converted from the full Word export; complete ending and tables. 9 tabs in the doc, 2 are empty separators |
| `module-4/sample-dialogue.csv` | Sample Dialogue table from the FigJam board (node 40000820:998) | 4 | n/a | 8 rows by 4 columns |
| `module-3/voice-and-tone-guide.md` | KB: CONTENT: Voice and Tone Guide.docx (`1xApoipUDEbZA7-5NDC00BRwinqYyUKZx`), linked as "Content Style Guide" | 3 | 2026-03-17 | Converted from the original .docx |
| `module-3/dialogue-defaults.md` | CONTENT: nyc311_dialogue_defaults.docx (`1CB0rmsP8_KbW_xn0MQFzgKnN-g0zJHJ0`), linked as "Dialogue Presets" | 3 | 2026-03-18 | Converted from the original .docx |
| `module-3/vui-principles-global-defaults.md` | DESIGN: VUI Principles - Global Defaults (`1xc3tM5BG5G-O0zDMMd7d0xwZs51T148yzpuCr-DzJLI`) | 3 | 2026-06-06 | Export ends mid-sentence; last section empty |

## Word files

The two Word files were first parked because the Drive text export collapsed their table cells, garbled emoji and cut one off. They are now converted from the original `.docx` files (downloaded by the doc owner), so tables, the emoji and the ending are intact. Content controls (the "DO / DON'T" table headers) are included.

## Conversion rules applied

Text is kept as exported. Only export noise was cleaned:
- removed `<!-- end list -->` markers and zero-width characters;
- turned `\*\*text\*\*` into `**text**` and removed backslash escapes on `_ ! [ ] " '`;
- kept `\#`, `\-`, `\*`, `\<` and `\>` escaped so the source's literal characters (for example the `<role>` pseudo-tags and `###` in the Voiceflow prompt) show as text;
- tables: dropped the empty header row and promoted the first row to the header;
- split the RESEARCH doc into one file per tab.
The two Word files were converted with python-docx (headings from Word heading styles, bold and italic kept, one-cell layout tables as quotes, other tables as pipe tables with `<br>` between paragraphs in a cell). Source typos and conflicts are not corrected.

## Fidelity check (word count within 2%, headings and links equal)

| Doc | Words (source / output) | Links | Headings |
|---|---|---|---|
| RESEARCH (5 tabs together) | 5,141 / 5,122 (-0.4%) | 32 / 32 | 6 / 1 (the 5 tab titles moved into front matter) |
| Voiceflow Manifest | 2,663 / 2,648 (-0.6%) | 1 / 1 | 6 / 6 |
| Design Canvas (7 tab files, from the Word export) | 4,102 / 4,102 (0%), tab sums equal the whole | n/a | n/a |
| VUI Principles | 6,525 / 6,523 (0%) | 0 / 0 | 126 / 126 |
| Voice and Tone Guide (.docx) | 3,041 / 3,041 (0%, vs pandoc text) | 0 / 0 | 34 headings |
| Dialogue Defaults (.docx) | 1,516 / 1,516 (0%, vs pandoc text) | 0 / 0 | none (section titles are bold lines in the source) |

Word counts for the .docx files are compared with pandoc's plain-text read of the original. Source words exclude the 2 words of each removed `end list` marker. The 10-fact spot check against the Drive docs and the owner review are still to do.

## Known gaps
- Images and drawings are not exported by Drive; none are included.
- The VUI Principles export ends mid-sentence, so that copy is incomplete until the original is checked. (Design Canvas is now complete.)
- `module-4/design-canvas/1-moscow.md`: the first conversion left a `[TABLE]` placeholder where the four-category MoSCoW table belongs. It is now restored from the Word export (cell text verbatim, including the row label "WOULD HAVE" where the body text says "Won't Have").
