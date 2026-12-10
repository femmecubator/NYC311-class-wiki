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
| `module-4/design-canvas.md` | DEFINE: Design Canvas (`15qW9F3bwUZaOoyhmhcbqBkVyUqxuWK4_t4w8FxN9jyM`) | 4 | 2026-06-05 | Export ends mid-sentence |
| `module-3/vui-principles-global-defaults.md` | DESIGN: VUI Principles - Global Defaults (`1xc3tM5BG5G-O0zDMMd7d0xwZs51T148yzpuCr-DzJLI`) | 3 | 2026-06-06 | Export ends mid-sentence; last section empty |

## Parked

The two Word files are not converted: the Drive text export collapses table cells, garbles emoji and, for one, cuts the text off. They need an owner check or a better export.
- KB: CONTENT: Voice and Tone Guide.docx (`1xApoipUDEbZA7-5NDC00BRwinqYyUKZx`), Module 3 "Content Style Guide"
- CONTENT: nyc311_dialogue_defaults.docx (`1CB0rmsP8_KbW_xn0MQFzgKnN-g0zJHJ0`), Module 3 "Dialogue Presets"

## Conversion rules applied

Text is kept as exported. Only export noise was cleaned:
- removed `<!-- end list -->` markers and zero-width characters;
- turned `\*\*text\*\*` into `**text**` and removed backslash escapes on `_ ! [ ] " '`;
- kept `\#`, `\-`, `\*`, `\<` and `\>` escaped so the source's literal characters (for example the `<role>` pseudo-tags and `###` in the Voiceflow prompt) show as text;
- tables: dropped the empty header row and promoted the first row to the header;
- split the RESEARCH doc into one file per tab.
Source typos and conflicts are not corrected.

## Fidelity check (word count within 2%, headings and links equal)

| Doc | Words (source / output) | Links | Headings |
|---|---|---|---|
| RESEARCH (5 tabs together) | 5,141 / 5,122 (-0.4%) | 32 / 32 | 6 / 1 (the 5 tab titles moved into front matter) |
| Voiceflow Manifest | 2,663 / 2,648 (-0.6%) | 1 / 1 | 6 / 6 |
| Design Canvas | 3,847 / 3,847 (0%) | 2 / 2 | 73 / 73 |
| VUI Principles | 6,525 / 6,523 (0%) | 0 / 0 | 126 / 126 |

Source words exclude the 2 words of each removed `end list` marker. The 10-fact spot check against the Drive docs and the owner review are still to do.

## Known gaps
- Images and drawings are not exported by Drive; none are included.
- The Design Canvas and VUI Principles exports end mid-sentence, so the copies are incomplete until the original is checked.
- The same-run garbled emoji in the Design Canvas is left as exported.
