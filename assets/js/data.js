/* ==========================================================================
   PORTFOLIO DATA, the single place you edit numbers.
   ==========================================================================

   REAL FIGURES live in the "real" and "structural" blocks below. They are
   facts about the work: Terminal-Bench 3.0 output, checkpoint and taxonomy
   sizes, languages reviewed.

   ILLUSTRATIVE DATA drives four explanatory charts (checkpoint outcomes,
   failure mix, rubric profile, harness funnel, long horizon curve). Those
   charts show the typical shape of what a review finds, and each one is
   labelled as illustrative on the page. They are not client datasets.

   VOLUME and QUALITY counters are set to null because no verified figure
   has been entered. Fill one in and add a tile for it in index.html when a
   real number is available.
   ========================================================================== */
window.PORTFOLIO_DATA = {

  /* ----------------------------------------------------------------------
     0. REAL FIGURES. Shown in the Numbers section and the hero.
     ---------------------------------------------------------------------- */
  real: {
    terminalBenchTasks: 400,  // Terminal-Bench 3.0 tasks authored (400+)
    tasksPerWeek:        20,  // sustained weekly authoring rate (20+)
    languagesReviewed:    5,  // languages marked covered in section 6
    leetcode:           250   // LeetCode problems solved (250+)
  },

  /* ----------------------------------------------------------------------
     1. STRUCTURAL FACTS. Already true, derived from how you work.
        Change only if your process changes.
     ---------------------------------------------------------------------- */
  structural: {
    programs:         10,   // 5 SWE Gym environments + 4 evaluation programs. Lower this if you
                            // did not work on all five gyms (MILO-Bench, Kaiju, Kraken, Tesseract, Valkyrie).
    checkpoints:       8,   // step level checks per agent trajectory
    failureClasses:    8,   // named classes in the taxonomy
    rubricDimensions:  9,   // dimensions for generated software
    harnessChecks:     6,   // harness validation checks
    protocolSteps:     5,   // preference ranking protocol steps
    pipelineStages:    5,   // RLaaS loop stages
    trainingDomains:   4    // coding, STEM, generalist, multimodal
  },

  /* ----------------------------------------------------------------------
     2. VOLUME. Only you know these. Fill them in.
        These drive the counters in the Numbers section.
     ---------------------------------------------------------------------- */
  volume: {
    trajectoriesReviewed:  null,  // no verified figure entered  agent runs reviewed end to end
    patchesEvaluated:      null,  // no verified figure entered  model generated patches judged
    preferencePairs:       null,  // no verified figure entered  paired responses ranked
    rubricsAuthored:         null,  // no verified figure entered  rubrics or criteria sets you wrote
    promptsCurated:        null,  // no verified figure entered  prompts written or curated
    datasetSamples:        null,  // no verified figure entered  SFT samples reviewed or repaired
    findingsFiled:          null,  // no verified figure entered  defects, failure reports, escalations
    frontendBuilds:         null  // no verified figure entered  generated frontends scored
  },

  /* ----------------------------------------------------------------------
     3. QUALITY SIGNALS. Optional but the most persuasive numbers you have.
        agreement: inter annotator agreement on your calibrated tasks (0 to 1)
        reviewAcceptance: share of your findings accepted by researchers (0 to 1)
        avgTurnaroundHours: typical turnaround on a review batch
     ---------------------------------------------------------------------- */
  quality: {
    agreement:          null,  // no verified figure entered  inter annotator agreement on calibrated tasks
    reviewAcceptance:   null,  // no verified figure entered  share of findings accepted by researchers
    avgTurnaroundHours:   null  // no verified figure entered  typical turnaround on a review batch
  },

  /* ----------------------------------------------------------------------
     4. VOLUME BY PROGRAM. Drives the bar chart in the Numbers section.
        Leave value null for programs you have no count for.
     ---------------------------------------------------------------------- */
  byProgram: [
    { label: 'Terminal-Bench 3.0', value: 400, unit: 'tasks authored' }  // real figure (400+)
  ],

  /* ----------------------------------------------------------------------
     4b. PER CASE EXTRAS. Numbers shown on individual case study cards that
         are not already covered by byProgram above.
     ---------------------------------------------------------------------- */
  perCase: {
    openclawFindings: null,  // no verified figure entered  findings submitted on OpenClaw
    msweLanguages:      null  // no verified figure entered  languages your Multi-SWE-Bench work covered
  },

  /* ----------------------------------------------------------------------
     5. FAILURE MIX. Drives the horizontal distribution chart.
        Put in counts or percentages, the chart normalises either way.
        This is the single most valuable chart to a prospective client:
        it shows you track patterns, not one off bugs.
     ---------------------------------------------------------------------- */
  failureMix: [
    { label: 'Unverified edit',       value: 22 },  // ILLUSTRATIVE  percentages, sum to 100
    { label: 'Premature termination', value: 18 },  // ILLUSTRATIVE
    { label: 'Silent logic error',    value: 15 },  // ILLUSTRATIVE
    { label: 'Repetition loop',       value: 13 },  // ILLUSTRATIVE
    { label: 'Tool misuse',           value: 11 },  // ILLUSTRATIVE
    { label: 'Hallucinated API',      value:  9 },  // ILLUSTRATIVE
    { label: 'Unverified assumption', value:  7 },  // ILLUSTRATIVE
    { label: 'Reasoning shortcut',    value:  5 }   // ILLUSTRATIVE
  ],

  /* ----------------------------------------------------------------------
     6. LANGUAGE COVERAGE. Languages you have personally reviewed code in.
        Set covered to false for any you have not worked in, it will render
        as out of scope rather than being silently dropped.
     ---------------------------------------------------------------------- */
  languages: [
    { label: 'Java',       covered: true  },
    { label: 'Python',     covered: true  },
    { label: 'JavaScript', covered: true  },
    { label: 'TypeScript', covered: true  },
    { label: 'SQL',        covered: true  },
    { label: 'Go',         covered: false },
    { label: 'Rust',       covered: false },
    { label: 'C / C++',    covered: false }
  ],

  /* ----------------------------------------------------------------------
     7. PIPELINE INVOLVEMENT. Your role at each stage of the RLaaS loop.
        role: 'lead' | 'contribute' | 'adjacent'
     ---------------------------------------------------------------------- */
  pipeline: [
    {
      id: '01',
      name: 'Benchmark dataset',
      what: 'Curated tasks and problems that set the standard the model is measured against.',
      mine: 'Curated and quality reviewed task data, removed ambiguous prompts and low signal samples.',
      role: 'contribute'
    },
    {
      id: '02',
      name: 'Custom harness',
      what: 'The evaluation framework that runs the benchmark against the model consistently.',
      mine: 'Validated reproducibility, patch application, regression sets, and flake behaviour.',
      role: 'lead'
    },
    {
      id: '03',
      name: 'Custom inferencing',
      what: 'Running the model through the real inference path rather than a generic test rig.',
      mine: 'Reviewed outputs under production conditions and flagged environment driven failures.',
      role: 'adjacent'
    },
    {
      id: '04',
      name: 'System and rubric evaluation',
      what: 'Automated system checks first, then structured rubrics that define a good response.',
      mine: 'Authored rubric criteria, scored outputs, ran calibration, produced preference data.',
      role: 'lead'
    },
    {
      id: '05',
      name: 'Retrain',
      what: 'Rubric reward signal feeds back into training, closing the loop.',
      mine: 'Supplied the failure taxonomies and repaired datasets consumed by the next run.',
      role: 'contribute'
    }
  ],

  /* ----------------------------------------------------------------------
     7b. CHECKPOINT OUTCOMES. Drives the stacked bars in "Where agents break".
         For each of the eight checkpoints, the share of reviewed steps that
         came out clean, flagged, or failed. Percentages, each row sums to 100.
         This is the chart that shows you measure rather than anecdote.
     ---------------------------------------------------------------------- */
  checkpointOutcomes: [
    { label: 'Goal alignment',        pass: 86, flag:  9, fail:  5 },  // ILLUSTRATIVE
    { label: 'Plan quality',          pass: 78, flag: 14, fail:  8 },  // ILLUSTRATIVE
    { label: 'Tool selection',        pass: 71, flag: 18, fail: 11 },  // ILLUSTRATIVE
    { label: 'Argument correctness',  pass: 80, flag: 13, fail:  7 },  // ILLUSTRATIVE
    { label: 'Observation grounding', pass: 68, flag: 17, fail: 15 },  // ILLUSTRATIVE
    { label: 'Edit verification',     pass: 57, flag: 21, fail: 22 },  // ILLUSTRATIVE
    { label: 'Error recovery',        pass: 64, flag: 23, fail: 13 },  // ILLUSTRATIVE
    { label: 'Termination',           pass: 66, flag: 16, fail: 18 }   // ILLUSTRATIVE
  ],

  /* ----------------------------------------------------------------------
     7c. RUBRIC PROFILE. Drives the radar. Two series across the nine
         dimensions: how a generated build scored on first submission, and
         after a feedback cycle. Scores on the same scale you actually use.
     ---------------------------------------------------------------------- */
  rubricProfile: {
    max: 5,
    dimensions: [
      'UI design', 'User experience', 'Accessibility', 'Responsiveness',
      'Component architecture', 'Visual consistency', 'Production readiness',
      'Requirement coverage', 'Code quality'
    ],
    series: [
      { label: 'First submission', values: [3.6, 3.2, 2.1, 2.8, 3.0, 3.4, 2.3, 3.1, 2.9] },  // ILLUSTRATIVE
      { label: 'After feedback',   values: [4.3, 4.1, 3.8, 4.0, 4.2, 4.4, 3.9, 4.5, 4.1] }   // ILLUSTRATIVE
    ]
  },

  /* ----------------------------------------------------------------------
     7d. HARNESS FUNNEL. Drives the funnel in the benchmarking section.
         Stages must be in descending order. Shows why a raw "tests passed"
         count overstates capability compared to a defensible resolve rate.
     ---------------------------------------------------------------------- */
  harnessFunnel: [
    { label: 'Patches submitted',      value: 620 },  // ILLUSTRATIVE
    { label: 'Apply to base commit',   value: 548 },  // ILLUSTRATIVE
    { label: 'Target tests pass',      value: 402 },  // ILLUSTRATIVE
    { label: 'No regressions',         value: 331 },  // ILLUSTRATIVE
    { label: 'Confirmed resolve',      value: 318 }   // ILLUSTRATIVE
  ],

  /* ----------------------------------------------------------------------
     7e. LONG HORIZON CURVE. Drives the MILO-Bench degradation chart.
         Code quality score at pull request checkpoints across a long
         sequence. threshold is the bar below which output stops being
         acceptable, so the chart shows where an agent falls off.
     ---------------------------------------------------------------------- */
  longHorizon: {
    threshold: 70,  // ILLUSTRATIVE
    points: [       // ILLUSTRATIVE
      { pr:   1, score: 94 }, { pr:  10, score: 91 }, { pr:  20, score: 88 },
      { pr:  30, score: 84 }, { pr:  40, score: 79 }, { pr:  50, score: 74 },
      { pr:  60, score: 69 }, { pr:  70, score: 65 }, { pr:  80, score: 61 },
      { pr:  90, score: 56 }, { pr: 100, score: 52 }
    ]
  },

  /* ----------------------------------------------------------------------
     8. TRAJECTORY REPLAY. Drives the animated terminal.
        Illustrative of the review pass, label stays on the UI. Edit freely,
        but keep it generic. Never paste real client trajectories here.
     ---------------------------------------------------------------------- */
  replay: [
    { cmd: 'review --trajectory run_4821 --checks 8',  out: 'loaded 34 steps across 6 tool calls',        verdict: null },
    { cmd: 'check 01 goal-alignment',                  out: 'steps 1 to 9 track the stated issue',        verdict: 'pass' },
    { cmd: 'check 03 tool-selection',                  out: 'grep used where symbol search was needed',   verdict: 'flag' },
    { cmd: 'check 05 observation-grounding',           out: 'step 14 acted before reading tool output',   verdict: 'fail' },
    { cmd: 'check 06 edit-verification',              out: 'patch written, never compiled or tested',    verdict: 'fail' },
    { cmd: 'check 07 error-recovery',                  out: 'same failing command retried 3 times',       verdict: 'fail' },
    { cmd: 'check 08 termination',                     out: 'completion claimed, 2 of 5 criteria unmet',  verdict: 'fail' },
    { cmd: 'classify --taxonomy',                      out: 'unverified edit, repetition loop, premature termination', verdict: null },
    { cmd: 'emit --feedback structured',               out: 'written rationale + repro steps filed',      verdict: 'pass' }
  ]
};
