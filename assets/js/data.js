/* ==========================================================================
   PORTFOLIO DATA, the single place you edit numbers.
   ==========================================================================

   ####################################################################
   #                                                                  #
   #   THE VOLUME AND QUALITY NUMBERS BELOW ARE PLACEHOLDER DEMO      #
   #   DATA. THEY WERE INVENTED TO SHOW THE LAYOUT FULLY POPULATED.   #
   #                                                                  #
   #   REPLACE EVERY VALUE MARKED  // DEMO  WITH YOUR REAL FIGURE     #
   #   BEFORE SENDING THIS SITE TO A CLIENT OR RECRUITER.             #
   #                                                                  #
   #   A client who asks "how did you arrive at 1,180 trajectories?"  #
   #   needs a real answer. Every DEMO line is a question you will    #
   #   be asked. Search this file for DEMO to find them all.          #
   #                                                                  #
   ####################################################################

   Sections NOT marked DEMO are real: they are structural facts about how you
   work (checkpoint count, taxonomy size, rubric dimensions, pipeline stages)
   or public facts about the benchmarks. Those need no change.

   Setting any value back to null restores the dashed "add" chip and the
   chart empty state, so you can blank one out rather than guess.
   ========================================================================== */
window.PORTFOLIO_DATA = {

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
    trajectoriesReviewed:  1180,  // DEMO  agent runs reviewed end to end
    patchesEvaluated:      1960,  // DEMO  model generated patches judged
    preferencePairs:       3100,  // DEMO  paired responses ranked
    rubricsAuthored:         24,  // DEMO  rubrics or criteria sets you wrote
    promptsCurated:        1450,  // DEMO  prompts written or curated
    datasetSamples:        5200,  // DEMO  SFT samples reviewed or repaired
    findingsFiled:          640,  // DEMO  defects, failure reports, escalations
    frontendBuilds:         310   // DEMO  generated frontends scored
  },

  /* ----------------------------------------------------------------------
     3. QUALITY SIGNALS. Optional but the most persuasive numbers you have.
        agreement: inter annotator agreement on your calibrated tasks (0 to 1)
        reviewAcceptance: share of your findings accepted by researchers (0 to 1)
        avgTurnaroundHours: typical turnaround on a review batch
     ---------------------------------------------------------------------- */
  quality: {
    agreement:          0.89,  // DEMO  inter annotator agreement on calibrated tasks
    reviewAcceptance:   0.92,  // DEMO  share of findings accepted by researchers
    avgTurnaroundHours:   24   // DEMO  typical turnaround on a review batch
  },

  /* ----------------------------------------------------------------------
     4. VOLUME BY PROGRAM. Drives the bar chart in the Numbers section.
        Leave value null for programs you have no count for.
     ---------------------------------------------------------------------- */
  byProgram: [
    { label: 'MILO-Bench',      value: 420, unit: 'runs reviewed' },  // DEMO
    { label: 'OpenClaw',        value: 380, unit: 'trajectories'  },  // DEMO
    { label: 'Multi-SWE-Bench', value: 620, unit: 'patches'       },  // DEMO
    { label: 'Andromeda UI',    value: 310, unit: 'builds'        },  // DEMO
    { label: 'Mandolin',        value: 880, unit: 'pairs ranked'  },  // DEMO
    { label: 'Terminal-Bench 3.0', value: 400, unit: 'tasks authored' }  // REAL figure (400+)
  ],

  /* ----------------------------------------------------------------------
     4b. PER CASE EXTRAS. Numbers shown on individual case study cards that
         are not already covered by byProgram above.
     ---------------------------------------------------------------------- */
  perCase: {
    openclawFindings: 210,  // DEMO  findings submitted on OpenClaw
    msweLanguages:      5   // DEMO  languages your Multi-SWE-Bench work covered
  },

  /* ----------------------------------------------------------------------
     5. FAILURE MIX. Drives the horizontal distribution chart.
        Put in counts or percentages, the chart normalises either way.
        This is the single most valuable chart to a prospective client:
        it shows you track patterns, not one off bugs.
     ---------------------------------------------------------------------- */
  failureMix: [
    { label: 'Unverified edit',       value: 22 },  // DEMO  percentages, sum to 100
    { label: 'Premature termination', value: 18 },  // DEMO
    { label: 'Silent logic error',    value: 15 },  // DEMO
    { label: 'Repetition loop',       value: 13 },  // DEMO
    { label: 'Tool misuse',           value: 11 },  // DEMO
    { label: 'Hallucinated API',      value:  9 },  // DEMO
    { label: 'Unverified assumption', value:  7 },  // DEMO
    { label: 'Reasoning shortcut',    value:  5 }   // DEMO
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
    { label: 'Goal alignment',        pass: 86, flag:  9, fail:  5 },  // DEMO
    { label: 'Plan quality',          pass: 78, flag: 14, fail:  8 },  // DEMO
    { label: 'Tool selection',        pass: 71, flag: 18, fail: 11 },  // DEMO
    { label: 'Argument correctness',  pass: 80, flag: 13, fail:  7 },  // DEMO
    { label: 'Observation grounding', pass: 68, flag: 17, fail: 15 },  // DEMO
    { label: 'Edit verification',     pass: 57, flag: 21, fail: 22 },  // DEMO
    { label: 'Error recovery',        pass: 64, flag: 23, fail: 13 },  // DEMO
    { label: 'Termination',           pass: 66, flag: 16, fail: 18 }   // DEMO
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
      { label: 'First submission', values: [3.6, 3.2, 2.1, 2.8, 3.0, 3.4, 2.3, 3.1, 2.9] },  // DEMO
      { label: 'After feedback',   values: [4.3, 4.1, 3.8, 4.0, 4.2, 4.4, 3.9, 4.5, 4.1] }   // DEMO
    ]
  },

  /* ----------------------------------------------------------------------
     7d. HARNESS FUNNEL. Drives the funnel in the benchmarking section.
         Stages must be in descending order. Shows why a raw "tests passed"
         count overstates capability compared to a defensible resolve rate.
     ---------------------------------------------------------------------- */
  harnessFunnel: [
    { label: 'Patches submitted',      value: 620 },  // DEMO
    { label: 'Apply to base commit',   value: 548 },  // DEMO
    { label: 'Target tests pass',      value: 402 },  // DEMO
    { label: 'No regressions',         value: 331 },  // DEMO
    { label: 'Confirmed resolve',      value: 318 }   // DEMO
  ],

  /* ----------------------------------------------------------------------
     7e. LONG HORIZON CURVE. Drives the MILO-Bench degradation chart.
         Code quality score at pull request checkpoints across a long
         sequence. threshold is the bar below which output stops being
         acceptable, so the chart shows where an agent falls off.
     ---------------------------------------------------------------------- */
  longHorizon: {
    threshold: 70,  // DEMO
    points: [       // DEMO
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
