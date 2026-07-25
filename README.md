# Nikhil Bansal, portfolio site

A single page portfolio for AI evaluation, RLHF, and agentic benchmarking work. Plain HTML, CSS, and
JavaScript with no build step, no framework, and no external requests, so it runs identically from a local
file or any static host.

```
Portfolio/
  index.html                  all page content
  assets/css/styles.css       base design system and theme tokens
  assets/css/features.css     palette, terminal, pipeline, engagement
  assets/css/charts.css       visualisation styles
  assets/css/light.css        light theme refinements, loaded last
  assets/js/data.js           >>> ALL YOUR NUMBERS LIVE HERE <<<
  assets/js/main.js           theme, nav, reveal, clipboard
  assets/js/features.js       counters, bar charts, filter, palette, replay
  assets/js/charts.js         checkpoint bars, radar, funnel, degradation curve
  assets/js/hero.js           neural signal field, rotating focus line
  Nikhil_Bansal_Resume.pdf    served by the Resume buttons
```

## Viewing it

Double click `index.html`. Everything works from `file://`. To serve over HTTP instead:

```powershell
cd "C:\Users\chnik\OneDrive\Desktop\Resume\Portfolio"
python -m http.server 8000
```

## READ THIS FIRST: the numbers are currently placeholder data

Every number on the page reads from `assets/js/data.js`. The volume and quality figures in there right now
are **invented demo data**, added so you could see the layout fully populated. They are plausible but they
are not yours.

Every invented value is tagged `// DEMO` in `data.js`. Search the file for `DEMO` to find all of them.

Currently showing as demo data:

| Where | Demo value |
| --- | --- |
| Agent trajectories reviewed | 1,180 |
| Model patches evaluated | 1,960 |
| Preference pairs ranked | 3,100 |
| Dataset samples reviewed | 5,200 |
| Prompts curated | 1,450 |
| Rubrics authored | 24 |
| Findings filed | 640 |
| Frontend builds scored | 310 |
| Inter annotator agreement | 89% |
| Findings accepted by researchers | 92% |
| Failure distribution | 22 / 18 / 15 / 13 / 11 / 9 / 7 / 5 percent |
| Volume by program | 420 / 380 / 620 / 310 / 880 |
| OpenClaw findings, Multi-SWE languages | 210, 5 |
| Checkpoint outcomes, all 8 rows | clean / flagged / failed splits |
| Rubric profile, both series | 9 scores each, first submission and after feedback |
| Harness funnel, all 5 stages | 620 → 548 → 402 → 331 → 318 |
| Long horizon curve, 11 points | 94 down to 52, acceptance bar at 70 |

**Replace these before the site reaches a client or recruiter.** Anyone who reads "1,180 trajectories" will
eventually ask how you counted them, and the answer has to be real. Setting a value back to `null` restores
the dashed `add` chip and the chart empty state, which is the honest option when you have no figure.

What is **not** invented and needs no change: the structural facts (8 checkpoints, 8 failure classes,
9 rubric dimensions, 5 pipeline stages, 6 harness checks, 5 step ranking protocol) and the public MILO-Bench
facts (100+ consecutive PRs, 8 languages).

Priority order when you swap in real numbers, most persuasive first:

1. **`failureMix`** proportions. The single most valuable chart on the site, it shows you track patterns
   rather than reporting one off bugs.
2. **`quality.agreement`** and **`quality.reviewAcceptance`** as decimals (`0.87`, `0.94`). These say more
   about reliability than any volume figure.
3. **`volume.*`** counts for the eight KPI tiles.
4. **`byProgram`** values, which drive the volume chart and several case study metrics.
5. **`languages`**, flip `covered` honestly. It currently claims 5 of 8.
6. **`pipeline`**, check the `role` on each stage. It currently says you lead stages 02 and 04.

Rounded approximations are normal and fine.

## Interactive features and where they live

| Feature | Where | Notes |
| --- | --- | --- |
| Command palette | `Ctrl+K` or `Cmd+K`, or the search button in the nav | Jumps to sections, plus resume, copy email, theme |
| Animated counters | Numbers section | Counts up on scroll, respects reduced motion |
| Charts | Numbers section | Rendered from `data.js`, no chart library |
| Trajectory replay | Method section | Animated terminal, content from `data.replay` |
| Case study filter | Case studies section | Filters by capability via `data-caps` attributes |
| Light and dark | Nav toggle | Persisted, follows OS preference on first visit |
| Neural signal field | Hero background | Canvas animation in `assets/js/hero.js`, see below |
| Checkpoint outcome bars | Method, "Where agents actually break" | `checkpointOutcomes` in data.js, auto sorted worst first |
| Rubric radar | Method, "What structured feedback changes" | `rubricProfile`, two series over 9 axes |
| Harness funnel | Benchmarking | `harnessFunnel`, computes drop-off per stage itself |
| Degradation curve | MILO-Bench case study | `longHorizon`, marks where quality crosses the acceptance bar |
| Rotating focus line | Hero, under the role line | Phrases live at the bottom of `hero.js` |

### The hero animation

`assets/js/hero.js` draws a neural signal field on a canvas: nodes drift, nearby nodes link, and pulses
travel along the links the way a signal propagates through a network. On a device with a mouse, nodes near
the cursor light up and lean toward it.

It is built to stay cheap. Node count scales to viewport area and caps at 64, the loop stops when the tab is
hidden or the hero scrolls out of view, and `prefers-reduced-motion` draws one static frame and never
animates. Colours are read from the `--accent` and `--accent-2` custom properties, so it follows the theme
toggle automatically. To tune it, change `LINK_DIST`, the node divisor in `seed()`, or the canvas opacity in
`features.css` under `.hero__canvas`.

## Before you publish

1. **Fill in `data.js`.** See above. The `add` chips are deliberately styled to look unfinished so they
   cannot slip past you.
2. **Project repository links.** Three `<a class="repo-link" href="#" data-needs-url="true">` tags in the
   Projects section. Replace `href="#"` with the real URL and delete the `data-needs-url="true"` attribute.
3. **Confirm the SWE Gym claim.** The page presents MILO-Bench as a flagship case study and names Kaiju,
   Kraken, Tesseract, and Valkyrie in a separate card. `structural.programs` is set to `9` on the assumption
   you worked across all five gyms plus the four evaluation programs. Lower it if that is not accurate, and
   remove any environment you did not personally work on.
4. **Check what you are allowed to name.** MILO-Bench, Kaiju, Kraken, Tesseract, and Valkyrie appear on the
   public Ethara.AI site, so the names are public. Claiming personal contribution is a different statement.
   Confirm with your employer that naming them on a personal portfolio is acceptable, especially alongside
   the words "under NDA".
5. **Employer name.** The page and the resume both say Scale AI. See the note below.
6. **Confirm the project tech stacks** on the three software projects, and the certification names.
7. **Keep the resume PDF in sync.** `Nikhil_Bansal_Resume.pdf` here is a copy. Re-copy it after any resume
   change or the download button serves a stale file.

## Employer naming, worth resolving

The resume and this site name **Scale AI** as the current employer, because that is what you asked for. The
work described throughout, and the MILO-Bench and SWE Gym material, comes from **Ethara.AI**, which you
described as the company you work at.

If Ethara.AI is your employer and Scale AI is a client or partner, the accurate and still impressive framing
is `Software Engineer, Ethara.AI` with client work described in the bullets, or
`Software Engineer, Scale AI (contract via Ethara.AI)`. A prospective client who checks LinkedIn or asks one
question in a call will find the discrepancy, and it costs more credibility than the Scale AI name gains.
Tell me which framing is correct and I will apply it to both files.

## Confidentiality

No client data, prompts, trajectories, model outputs, or scores appear anywhere on this site. The terminal
replay and the sample finding are written from scratch and are labelled as illustrative on the page itself.
Keep it that way when you edit `data.replay`.

## Editing notes

- **Colours and spacing** are custom properties in `:root` and `html[data-theme="light"]` at the top of
  `styles.css`. Changing `--accent` and `--accent-2` restyles gradients, chips, charts, and focus rings.
  `--viz-node` and `--viz-pulse` control the hero canvas independently, so the animation can be pushed
  brighter or deeper per theme without touching button colours.
- **Light mode is a separate design, not an inversion.** Dark mode builds depth from luminance steps on a
  black page. On white there is nowhere lighter to go, so `light.css` builds it from a tinted page with pure
  white cards lifted by two layer shadows, an ambient three colour wash, a coloured name gradient, accent
  tinted panel headers, and an accent hairline that appears on card hover. Edit light mode in `light.css`,
  never by weakening the dark tokens.
- **Contrast bands are what stop light mode reading as flat.** Eleven sections of white and near white had no
  anchor for the eye. Two sections carry `section--invert`, which re-declares the theme tokens on the section
  itself so its whole subtree flips dark with no per component work: **Numbers**, which then reads like a
  dashboard, and **Contact**, which closes on a dark call to action. The trajectory terminal stays dark in
  light mode for the same reason. To invert another section, add `section--invert` to it. The class is inert
  in dark mode, so nothing there changes.
- **Section numbering** in the `01 /`, `02 /` kickers is literal text. Renumber if you reorder.
- **Adding a case study**: copy an `<article class="case">` block and give it a `data-caps` value using the
  existing tags (`agentic`, `benchmarking`, `harness`, `rlhf`, `frontend`) so the filter picks it up.
- **Prose style**: no em dashes or en dashes anywhere, matching the resume.
- **Accessibility**: semantic landmarks, skip link, visible focus rings, `prefers-reduced-motion` honoured by
  the counters and the replay, keyboard support in the palette, and a print stylesheet.
- Save files as UTF-8. The page declares `<meta charset="utf-8">`.
