window.STUDY_DATA = {
  "course": "CS1352 — Human Centered Intelligent Systems Design",
  "updated": "2026-12-28",
  "sources": {
    "final-2026": {
      "label": "Final Exam — 2nd Semester 2026",
      "short": "Final 2026",
      "order": 4,
      "file": "exams/Final/Final_2nd_2026.pdf",
      "notes": "Phone photos. The PDF holds 6 of the paper's 7 pages; the printed page numbers start at 2, so only the cover page is missing. No questions appear to be lost."
    },
    "midterm-2026": {
      "label": "Midterm Exam — 2nd Semester 2026",
      "short": "Midterm 2026",
      "order": 3,
      "file": "exams/Midterm/Midterm_2nd_2026.pdf",
      "notes": "Phone photos. The PDF holds 5 of the paper's 6 pages; printed numbering starts at \"Page 2 of 6\", so only the cover page is missing."
    },
    "quiz1-summer-2026": {
      "label": "Quiz 1 — Summer 2026",
      "short": "Quiz 1 Summer 2026",
      "order": 5,
      "file": "exams/Quizzes/Quiz1_summer_2026.pdf",
      "notes": "Screenshots of an online quiz. Some text was cut off between screenshots: Question 1 use case 3 is missing, Question 5 item 2 ends in \"...\", and Question 5 item 3 is only partly visible."
    },
    "quiz-female-2026": {
      "label": "Quiz (Female section) — 2nd Semester 2026",
      "short": "Quiz F 2026",
      "order": 2,
      "file": "exams/Quizzes/Quiz_Female_2nd_2026.pdf",
      "notes": "Phone photos, fully readable."
    },
    "quiz-male-2026": {
      "label": "Quiz (Male section) — 2nd Semester 2026",
      "short": "Quiz M 2026",
      "order": 2,
      "file": "exams/Quizzes/Quiz_Male_2nd_2026.pdf",
      "notes": "Phone photos, fully readable."
    },
    "midterm-1st-2026": {
      "label": "Midterm Exam — 1st Semester 2026 (8 Nov 2026)",
      "short": "Midterm Nov 2026",
      "order": 6,
      "file": "exams/Midterm/Midterm_1st_2026(08-nov-2026)/",
      "notes": "Six phone photos (page1–page6.jpeg) of printed pages 2–7 of 7; the cover page is not included. The bottom of page 3 is cropped below Q2(c) part i, so a part ii may be missing."
    }
  },
  "chapters": [
    {
      "id": "ch1",
      "number": 1,
      "title": "From HCI to Ubiquitous Intelligence",
      "slides": "slides/Module1_HCAI_V2-UPDATED.pdf",
      "summary": "How human–computer interaction evolved into intelligent, pervasive, context-aware systems, and what makes AI human-centered.",
      "topics": [
        "HCI definition (ACM SIGCHI) and contributing disciplines",
        "Usability (ISO 9241-11) and the six usability goals: effectiveness, efficiency, safety, utility, learnability, memorability",
        "User experience (ISO 9241-210), desirable and undesirable UX goals, usability vs UX",
        "Design principles: visibility, feedback, constraints, consistency, affordance",
        "Shneiderman's Eight Golden Rules",
        "Interface evolution: CLI → GUI → NUI → UUI; modern interface types",
        "Ubiquitous computing (Weiser) and its four core principles: embedded computing, context awareness, seamless interaction, continuous availability",
        "Context-aware systems and context types: physical, user, computational, social, environmental",
        "What AI is (ML, DL, NLP, CV, robotics, expert systems) and how it shapes industries",
        "People vs computers, AI and unemployment, rationalism vs empiricism",
        "Human-Centered AI: process + product, supertools, Traditional AI vs HCAI",
        "HCAI design metaphors: tool/agent, teammate/tele-bot, assured autonomy/control center, social robot/active appliance",
        "Calm technology (Weiser & Brown), invisible computing and its challenges"
      ],
      "keyTerms": [
        "Usability",
        "UX",
        "Affordance",
        "Golden Rules",
        "Ubicomp",
        "Context awareness",
        "Calm technology",
        "HCAI",
        "Supertools",
        "Active appliance"
      ],
      "slideCount": 46
    },
    {
      "id": "ch2",
      "number": 2,
      "title": "Human-Centered Design for Intelligent Systems",
      "slides": "slides/Module2_HCAI_V2 UPDATED.pdf",
      "summary": "Processes, methods, frameworks, guidelines and principles for designing intelligent systems around what users need.",
      "topics": [
        "Design thinking: desirable (people), feasible (technology), viable (business)",
        "Principles of design thinking: human-centered, collaborative, iterative, optimistic, experimental",
        "The five phases (Empathize, Define, Ideate, Prototype, Test), non-linearity and how to manage it",
        "Each phase adapted for AI-adaptive systems (trust, data availability, automation levels, Wizard of Oz, trust calibration)",
        "User research methods: interviews, observation, questionnaires, focus groups",
        "Personas and scenarios",
        "Requirement types: functional, data, usability, user experience, environmental, ethical",
        "Contextual inquiry: context, partnership, interpretation, focus",
        "Shneiderman's two-dimensional HCAI framework (human control × computer automation) and application levels",
        "Reliable, safe, trustworthy; Google PAIR guidebook",
        "Microsoft AI-Human Interaction Guidelines and Google Responsible AI Guidelines",
        "Inclusive design, accessibility, participatory design, the HCAI process, designing for older adults"
      ],
      "keyTerms": [
        "Design thinking",
        "Empathize",
        "Wizard of Oz",
        "Contextual inquiry",
        "Requirements",
        "HCAI framework",
        "Risky autonomy",
        "PAIR",
        "Participatory design"
      ],
      "slideCount": 84
    },
    {
      "id": "ch3",
      "number": 3,
      "title": "Interaction Beyond the Screen (Post-GUI)",
      "slides": "slides/Module3_HCAI.pdf",
      "summary": "Designing and evaluating post-GUI interfaces for ubiquitous environments: voice, gesture, tangible, haptic, ambient, multimodal, VR/AR, wearables, robots and BCI.",
      "topics": [
        "GUI vs post-GUI interfaces; Tangible Bits (Ishii & Ullmer, 1997)",
        "Voice user interfaces: directed vs flexible dialogue, barge-in, challenges",
        "Gesture-based interfaces: touchless input, intention detection, feedback, challenges",
        "Tangible interfaces: physical–digital coupling, affordances, collaboration",
        "Haptic interfaces: vibration, pressure, force; vibrotactile, ultrahaptic, exoskeleton",
        "Ambient smart interfaces: context-aware, proactive, automation with override",
        "Multimodal interfaces and multi-sensor fusion; natural user interfaces (NUI)",
        "Adaptive and context-aware behavior: Sense → Interpret → Adapt → Learn; transparency, controllability, predictability, privacy",
        "VR, AR, wearables, robots and drones, brain-computer interfaces",
        "Evaluating post-GUI interfaces and choosing the right interface",
        "HCAI framework applied to post-GUI interfaces"
      ],
      "keyTerms": [
        "VUI",
        "Barge-in",
        "Gesture",
        "Tangible",
        "Haptic",
        "Ambient",
        "Multimodal",
        "Sense–Interpret–Adapt–Learn",
        "AR",
        "VR",
        "BCI"
      ],
      "slideCount": 67
    },
    {
      "id": "ch4",
      "number": 4,
      "title": "Context Awareness and Adaptive Intelligence",
      "slides": "slides/Module4_HCAI_V2.pdf",
      "summary": "What context is and where it comes from, how it is sensed and modelled, how adaptive and personalized systems use it, and how to handle user data and AI adaptation ethically.",
      "topics": [
        "Definition of context (Dey, 2001) and context sources: location, identity, activity, environment, device state, social context",
        "Typical context-aware pipeline: Sense → Interpret → Decide → Adapt → Learn & Improve",
        "Context sensing technologies: location, environmental, motion/activity, biometric sensors and interaction logging; sensor fusion",
        "Technical challenges in context sensing and HCI challenges in context-aware systems",
        "Context modeling: model-based (key-value, ontology, logic, object-oriented, spatial) vs data-driven (ML classifiers, Bayesian networks, HMMs, deep learning, RL) vs hybrid",
        "Adaptive interfaces: implicit input and continuous adaptation",
        "User models: demographic, behavioral, cognitive, social/collaborative",
        "Types of adaptation: content, presentation, navigation, interaction modality, proactive assistance",
        "Smart environments (smart home): benefits and tensions",
        "HCAI framework for adaptive systems; supertools vs autonomous agents; trust calibration",
        "Ethics: data ethics vs adaptation ethics, responsible data handling, five adaptation checks, fairness and reliability, ethical design checklist"
      ],
      "keyTerms": [
        "Context",
        "Sensor fusion",
        "Key-value",
        "Ontology",
        "Model-based",
        "Data-driven",
        "Hybrid",
        "Behavioral model",
        "Social/Collaborative model",
        "Content adaptation",
        "Presentation adaptation",
        "Proactive assistance",
        "Supertool",
        "Trust calibration",
        "Data minimization"
      ],
      "slideCount": 43
    },
    {
      "id": "ch5",
      "number": 5,
      "title": "Evaluation, Trust, and Human–AI Collaboration",
      "slides": "slides/Module5_HCAI_V2.pdf",
      "summary": "How to evaluate AI-driven systems before and after launch, how to make them explainable, accountable, accessible and appropriately trusted, and the levels of human–AI collaboration.",
      "topics": [
        "Requirements vs evaluation: same methods, different purpose",
        "Evaluation approaches: controlled, field, expert and analytics-based",
        "Heuristic evaluation (Nielsen) and its AI-specific extensions; bias audits",
        "Analytics: interaction logging, funnel analysis, behavioral cohort analysis, sentiment and feedback analysis",
        "Think-aloud, satisfaction questionnaires (SUS, UMUX, NASA-TLX) and focus groups",
        "Technical and human-centered challenges in evaluating AI systems",
        "Post-hoc vs prospective explainability; XAI techniques: feature importance, LIME, SHAP",
        "Accountability: human responsibility, audit trails, auditability, human oversight",
        "Accessibility: WCAG POUR (perceivable, operable, understandable, robust)",
        "Trust calibration: over-trust, under-trust, calibrated trust",
        "Bias testing, four governance levels, independent oversight",
        "Levels of human–AI collaboration, from information provider to assured autonomy"
      ],
      "keyTerms": [
        "Heuristic evaluation",
        "Bias audit",
        "A/B testing",
        "Field study",
        "Analytics",
        "Think-aloud",
        "SUS",
        "Post-hoc explanation",
        "Prospective explainability",
        "LIME",
        "SHAP",
        "Feature importance",
        "Audit trail",
        "POUR",
        "Trust calibration",
        "Governance"
      ],
      "slideCount": 40
    }
  ],
  "questions": [
    {
      "id": "midterm-1st-2026-q1a-1",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 1",
      "page": 1,
      "chapter": "ch1",
      "marks": "0.5 mark",
      "context": "Question 1 — Demonstrate your understanding of the principles of HCI and the evolution toward human-centered, intelligent, and ubiquitous systems by answering the following three (3) subquestions (a,b, and c). To be answered in (20) Minutes. [ ] / 10 Marks\na) Choose only ONE correct answer for each of the following. (4 marks)",
      "text": "A smart speaker lights up a ring as soon as it hears the wake word. Which design principle does this illustrate?",
      "options": [
        {
          "key": "A",
          "text": "Affordance"
        },
        {
          "key": "B",
          "text": "Feedback"
        },
        {
          "key": "C",
          "text": "Constraints"
        }
      ],
      "slideRefs": [
        "Module 1, p.12 – Design principles (Sharp et al.): visibility, feedback, constraints, consistency, affordance"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — Feedback.",
        "steps": [
          "Module 1, p.12 defines **Feedback** as \"sending back information about what action has been done and what has been accomplished. Includes audio, tactile, verbal, visual, or combinations.\"",
          "The lit ring is visual information sent back to tell the user \"I heard you\". That is feedback.",
          "Affordance is how an object's look shows how to use it, like a door handle. Constraints restrict possible actions. Neither fits a light that confirms an action."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-2",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 2",
      "page": 1,
      "chapter": "ch1",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "A photo-editing app provides an \"Undo\" option so users can try effects without worrying. Which of Shneiderman's Eight Golden Rules does this support?",
      "options": [
        {
          "key": "A",
          "text": "Prevent errors"
        },
        {
          "key": "B",
          "text": "Reduce short-term memory load"
        },
        {
          "key": "C",
          "text": "Permit easy reversal of actions"
        }
      ],
      "slideRefs": [
        "Module 1, p.13 – Shneiderman's Eight Golden Rules"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Permit easy reversal of actions.",
        "steps": [
          "Golden Rule 6, **Permit easy reversal of actions**: \"Allow users to undo actions to encourage exploration and reduce anxiety\" (Module 1, p.13).",
          "The question's \"try effects without worrying\" is the slide's \"encourage exploration and reduce anxiety\".",
          "Prevent errors stops mistakes from happening. Undo lets the user take an action back after it happens, so C is the right rule."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-3",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 3",
      "page": 1,
      "chapter": "ch1",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "A surgical robot moves exactly as the surgeon directs from a console. Which HCAI metaphor fits best?",
      "options": [
        {
          "key": "A",
          "text": "Tele-bot"
        },
        {
          "key": "B",
          "text": "Tool"
        },
        {
          "key": "C",
          "text": "Assured autonomy"
        }
      ],
      "slideRefs": [
        "Module 1, p.33 – HCAI design metaphors (Teammate vs. Tele-bot)",
        "Module 1, p.35 – Guess the Metaphor answers"
      ],
      "solution": {
        "correctOption": "A",
        "answer": "A — Tele-bot.",
        "steps": [
          "Module 1, p.33: **Tele-bot**: \"AI is remotely operated, acting as your hands in another place (**e.g., a surgeon controlling a surgical robot**).\" This is the slide's own example. Module 1, p.35 also gives \"A surgical robot moves exactly as a surgeon directs from a console\" → Tele-bot.",
          "Tool means AI acts only when you trigger it, like a hammer. Assured autonomy means the AI runs on its own with verified safety. The robot here is remotely operated and moves exactly as directed, so it is a tele-bot."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-4",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 4",
      "page": 1,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "In Shneiderman's two-dimensional framework, human control and computer automation are treated as:",
      "options": [
        {
          "key": "A",
          "text": "One dial, where more automation always means less human control"
        },
        {
          "key": "B",
          "text": "Two separate dimensions, so a system can be high on both at once"
        },
        {
          "key": "C",
          "text": "Opposing goals that designers must choose between"
        }
      ],
      "slideRefs": [
        "Module 2, p.41 – HCAI two-dimensional framework"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — Two separate dimensions, so a system can be high on both at once.",
        "steps": [
          "Module 2, p.41: \"**Two separate axes, not one dial**: Human Control and Computer Automation.\"",
          "\"A system can score high on both at once — that's the goal, not a contradiction.\" That is the HCAI goal quadrant.",
          "A and C describe the old one-dimensional view that the framework rejects."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-5",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 5",
      "page": 1,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "An AI system that approves or rejects bank loan applications belongs to which application level?",
      "options": [
        {
          "key": "A",
          "text": "Consequential applications"
        },
        {
          "key": "B",
          "text": "Recommender systems"
        },
        {
          "key": "C",
          "text": "Life-critical systems"
        }
      ],
      "slideRefs": [
        "Module 2, p.42 – HCAI framework application levels"
      ],
      "solution": {
        "correctOption": "A",
        "answer": "A — Consequential applications.",
        "steps": [
          "Module 2, p.42 lists three levels. **Consequential applications** are \"medical, legal, **financial** systems\", where errors cause \"real, lasting harm — a wrong diagnosis, **an unfair loan denial**.\"",
          "Recommender systems are low-stakes suggestions (search, shopping). Life-critical systems are things like self-driving cars and surgical robots, where an error can threaten life.",
          "A loan decision is financial and can cause lasting harm, but it does not threaten life, so it is consequential."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-6",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 6",
      "page": 1,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "Which statement correctly distinguishes the Microsoft and Google guidelines?",
      "options": [
        {
          "key": "A",
          "text": "Microsoft's guidelines focus on the development process, while Google's focus on interaction behavior"
        },
        {
          "key": "B",
          "text": "Both focus only on the visual design of AI interfaces"
        },
        {
          "key": "C",
          "text": "Microsoft's guidelines focus on how the AI behaves and communicates during interaction, while Google's focus on the development process behind the system"
        }
      ],
      "slideRefs": [
        "Module 2, p.45 – Microsoft AI-Human Interaction Guidelines",
        "Module 2, p.50 – Google Responsible AI Guidelines"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Microsoft's guidelines focus on how the AI behaves and communicates during interaction, while Google's focus on the development process behind the system.",
        "steps": [
          "The slides state the difference directly. Module 2, p.45: Microsoft's are \"focused on how an AI system should behave and communicate during interaction\". Module 2, p.50: Google's are \"focused more on the development process behind the system\".",
          "**Microsoft** (AI-Human **Interaction** Guidelines): make clear what the system can do, time services based on context, show contextually relevant info, match social norms, support efficient invocation/dismissal, learn from user behavior. All of these are about how the AI behaves with the user.",
          "**Google** (Responsible AI Guidelines): use a human-centered design approach, identify multiple assessment metrics, directly examine raw data, understand data/model limitations, test thoroughly, continue monitoring after deployment. All of these are steps in building the system.",
          "So Microsoft = interaction behavior and Google = development process. That is C. A swaps them, and B is wrong because neither list is about visual design."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-7",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 7",
      "page": 1,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "Which of the following is one of the Microsoft AI-Human Interaction Guidelines?",
      "options": [
        {
          "key": "A",
          "text": "Continue monitoring after deployment"
        },
        {
          "key": "B",
          "text": "Support efficient invocation and dismissal"
        },
        {
          "key": "C",
          "text": "Directly examine raw data"
        }
      ],
      "slideRefs": [
        "Module 2, p.45 – Microsoft AI-Human Interaction Guidelines",
        "Module 2, p.50 – Google Responsible AI Guidelines"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — Support efficient invocation and dismissal.",
        "steps": [
          "Microsoft guideline 7 on Module 2, p.45: \"**Support efficient invocation/dismissal**\".",
          "\"Continue monitoring after deployment\" (Google 6) and \"Directly examine raw data\" (Google 3) are both from the **Google** Responsible AI list (Module 2, p.50)."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1a-8",
      "source": "midterm-1st-2026",
      "ref": "Q1 (a) · Item 8",
      "page": 2,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (a) · Choose only ONE correct answer (4 marks)",
      "text": "An intelligent system lets users interact through voice, touch, or gesture according to their preferences and abilities. Which inclusive design principle is applied?",
      "options": [
        {
          "key": "A",
          "text": "Simple and intuitive"
        },
        {
          "key": "B",
          "text": "Tolerance for error"
        },
        {
          "key": "C",
          "text": "Flexibility in use"
        }
      ],
      "slideRefs": [
        "Module 2, p.67 – Inclusive design for intelligent systems"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Flexibility in use.",
        "steps": [
          "Module 2, p.67: **Flexibility in Use**: \"Accommodates wide range of preferences and abilities. **Multiple interaction modalities (voice, touch, gesture).**\"",
          "The question repeats both parts: \"preferences and abilities\" and \"voice, touch, or gesture\".",
          "Simple and intuitive is about being easy to understand. Tolerance for error is about minimising harm from accidental actions."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1b",
      "source": "midterm-1st-2026",
      "ref": "Q1 (b)",
      "page": 2,
      "chapter": "ch1",
      "marks": "4 marks",
      "context": "Question 1 · b) Matching",
      "text": "b) Match each concept in Column A with the most appropriate description in Column B. (4 marks)\nColumn B:\nA. Works alongside the user as a separate collaborator\nB. Communicates necessary information effectively regardless of ambient conditions or sensory abilities\nC. Similar operations and elements for similar tasks\nD. High human control, high computer automation\nE. A human actively monitors the system and can intervene\nF. The more visible functions are, the more likely users know what to do next\nG. The design is useful and marketable to people with diverse abilities\nH. High human control, low computer automation",
      "table": {
        "headers": [
          "Column A",
          "Matching letter from Column B"
        ],
        "rows": [
          [
            "Visibility",
            ""
          ],
          [
            "Consistency",
            ""
          ],
          [
            "Control center",
            ""
          ],
          [
            "Teammate",
            ""
          ],
          [
            "Manual work quadrant",
            ""
          ],
          [
            "HCAI goal quadrant",
            ""
          ],
          [
            "Equitable use",
            ""
          ],
          [
            "Perceptible information",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 1, p.12 – Design principles (visibility, consistency)",
        "Module 1, p.33 – HCAI design metaphors (teammate, control center)",
        "Module 2, p.41 – HCAI two-dimensional framework quadrants",
        "Module 2, p.67 – Inclusive design (equitable use, perceptible information)",
        "Module 1, p.35 – Guess the Metaphor answers (teammate, control center)"
      ],
      "solution": {
        "answer": "Visibility → **F** · Consistency → **C** · Control center → **E** · Teammate → **A** · Manual work quadrant → **H** · HCAI goal quadrant → **D** · Equitable use → **G** · Perceptible information → **B**",
        "steps": [
          "Each description in Column B is almost word for word from a slide, so match them by the slide wording.",
          "**Visibility → F** and **Consistency → C**: Module 1, p.12. Visibility: \"The more visible functions are, the more likely users will know what to do next.\" Consistency: \"similar operations and elements for similar tasks.\"",
          "**Control center → E** and **Teammate → A**: Module 1, p.33. Control center: \"A human monitors and can intervene through a dashboard.\" Teammate: \"AI works alongside you as a collaborative partner, with its own role.\"",
          "**Manual work quadrant → H** and **HCAI goal quadrant → D**: Module 2, p.41. Manual work is \"high control, low automation\". The HCAI goal is \"high control, high automation\".",
          "**Equitable use → G** and **Perceptible information → B**: Module 2, p.67. Equitable use: \"useful and marketable to people with diverse abilities.\" Perceptible information: \"communicates necessary information effectively regardless of ambient conditions or sensory abilities.\"",
          "All eight letters A–H are used exactly once."
        ],
        "table": {
          "headers": [
            "Column A",
            "Letter",
            "Slide wording"
          ],
          "rows": [
            [
              "Visibility",
              "**F**",
              "M1 p.12: more visible → users know what to do next"
            ],
            [
              "Consistency",
              "**C**",
              "M1 p.12: similar operations and elements for similar tasks"
            ],
            [
              "Control center",
              "**E**",
              "M1 p.33: a human monitors and can intervene"
            ],
            [
              "Teammate",
              "**A**",
              "M1 p.33: works alongside you as a collaborative partner"
            ],
            [
              "Manual work quadrant",
              "**H**",
              "M2 p.41: high control, low automation"
            ],
            [
              "HCAI goal quadrant",
              "**D**",
              "M2 p.41: high control, high automation"
            ],
            [
              "Equitable use",
              "**G**",
              "M2 p.67: useful and marketable to people with diverse abilities"
            ],
            [
              "Perceptible information",
              "**B**",
              "M2 p.67: regardless of ambient conditions or sensory abilities"
            ]
          ]
        }
      }
    },
    {
      "id": "midterm-1st-2026-q1c-1",
      "source": "midterm-1st-2026",
      "ref": "Q1 (c) · Item 1",
      "page": 2,
      "chapter": "ch1",
      "marks": "0.5 mark",
      "context": "Question 1 — Demonstrate your understanding of the principles of HCI and the evolution toward human-centered, intelligent, and ubiquitous systems by answering the following three (3) subquestions (a,b, and c). To be answered in (20) Minutes. [ ] / 10 Marks\nc) State whether each of the following statements is True or False. (2 marks)",
      "text": "1. A spam filter that decides on its own which emails the user never sees is an example of the Agent metaphor. ( ......... )",
      "options": [
        {
          "key": "A",
          "text": "True"
        },
        {
          "key": "B",
          "text": "False"
        }
      ],
      "slideRefs": [
        "Module 1, p.33 – HCAI design metaphors (Tool vs. Agent)",
        "Module 1, p.35 – Guess the Metaphor answers"
      ],
      "solution": {
        "correctOption": "A",
        "answer": "True.",
        "steps": [
          "Module 1, p.33: **Agent**: \"AI acts with its own initiative, like a delegate making calls on your behalf.\" A **Tool** \"only acts when you trigger it.\" Module 1, p.35 gives this same spam filter as its Agent example: \"Decides and acts on its own, without you asking each time.\"",
          "The spam filter \"decides on its own\" what the user never sees. The user did not trigger each decision, so the AI is acting on its own initiative for the user. That is the Agent metaphor, so the statement is **True**."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1c-2",
      "source": "midterm-1st-2026",
      "ref": "Q1 (c) · Item 2",
      "page": 2,
      "chapter": "ch1",
      "marks": "0.5 mark",
      "context": "Question 1 (c) · True or False (2 marks)",
      "text": "2. Shneiderman's golden rule \"Keep users in control\" mainly aims to make users depend fully on automation. ( ......... )",
      "options": [
        {
          "key": "A",
          "text": "True"
        },
        {
          "key": "B",
          "text": "False"
        }
      ],
      "slideRefs": [
        "Module 1, p.13 – Shneiderman's Eight Golden Rules (rule 7)"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "False.",
        "steps": [
          "Golden Rule 7 on Module 1, p.13: **Keep users in control**: \"Experienced users want to feel in charge; support internal locus of control.\"",
          "The rule aims to keep the user in charge, which is the opposite of depending fully on automation. So the statement is **False**."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1c-3",
      "source": "midterm-1st-2026",
      "ref": "Q1 (c) · Item 3",
      "page": 2,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (c) · True or False (2 marks)",
      "text": "3. According to Google's Responsible AI Guidelines, an AI system should be judged mainly on a single metric such as accuracy. ( ......... )",
      "options": [
        {
          "key": "A",
          "text": "True"
        },
        {
          "key": "B",
          "text": "False"
        }
      ],
      "slideRefs": [
        "Module 2, p.51 – Google Responsible AI Guidelines: multiple assessment metrics"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "False.",
        "steps": [
          "Google guideline 2 on Module 2, p.51: \"**Multiple assessment metrics**: Don't judge the system on one number alone (like accuracy) — evaluate it from several angles, including fairness and safety.\"",
          "Judging the system on a single metric goes against this guideline, so the statement is **False**."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q1c-4",
      "source": "midterm-1st-2026",
      "ref": "Q1 (c) · Item 4",
      "page": 2,
      "chapter": "ch2",
      "marks": "0.5 mark",
      "context": "Question 1 (c) · True or False (2 marks)",
      "text": "4. Inclusive design assumes that the \"average user\" does not exist and treats human diversity as a design input. ( ......... )",
      "options": [
        {
          "key": "A",
          "text": "True"
        },
        {
          "key": "B",
          "text": "False"
        }
      ],
      "slideRefs": [
        "Module 2, p.71 – Inclusive design: no \"average user\", diversity as a design input",
        "Module 2, p.67 – Inclusive design principles"
      ],
      "solution": {
        "correctOption": "A",
        "answer": "True.",
        "steps": [
          "Module 2, p.71 says this almost word for word: \"assume that the **'average user' doesn't exist**\" and \"inclusive AI design treats **human diversity as a design input** rather than an edge case.\"",
          "So the statement is **True**."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q2a",
      "source": "midterm-1st-2026",
      "ref": "Q2 (a)",
      "page": 3,
      "chapter": "ch4",
      "marks": "2 marks",
      "context": "Question 2 — Describe how human–computer interaction principles extend to context-aware and AI-driven environments by answering the following four subquestions (a,b,c, and d). To be answered in (25) Minutes. [ ] / 10 Marks",
      "text": "a) List all stages of the adaptive and context-aware behavior cycle (pipeline of adaptive systems) in their correct order, and briefly state what happens in each stage. (2 marks)",
      "slideRefs": [
        "Module 4, p.10 – Typical context-aware system pipeline",
        "Module 4, p.2 – Adaptive and context-aware behavior: Sense, Interpret, Adapt, Learn",
        "Module 3, p.48 – Adaptive and context-aware behavior"
      ],
      "solution": {
        "answer": "**Sense → Interpret → Decide → Adapt → Learn & Improve**, repeated as a continuous feedback loop.",
        "steps": [
          "The question says \"all stages\" of the **pipeline**, so use the full pipeline on Module 4, p.10 (\"Typical Context-Aware System Pipeline\"). It has five stages:",
          "1. **Sense**: collect context data from sensors, GPS, cameras and user behavior.",
          "2. **Interpret**: understand the context. AI/ML and context models infer the current situation (for example location: at university, activity: walking).",
          "3. **Decide**: determine the right action. Rules, models or learning algorithms choose the best response (send a notification, adjust settings, recommend content).",
          "4. **Adapt**: personalize the system by delivering the content, service or interface change.",
          "5. **Learn & Improve**: use feedback and outcomes to refine the models and improve future adaptation. This closes the **continuous feedback loop** back to Sense.",
          "Module 3, p.48 and Module 4, p.2 give the shorter four-step cycle **Sense → Interpret → Adapt → Learn**, with Decide inside Interpret/Adapt. If your lecturer only expects four, that order is the one to write; the five-stage pipeline adds Decide between Interpret and Adapt."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q2b",
      "source": "midterm-1st-2026",
      "ref": "Q2 (b)",
      "page": 3,
      "chapter": "ch4",
      "marks": "2 marks",
      "context": "Question 2 · b)",
      "text": "b) Read the scenario below. (2 marks)\nSara opens the campus navigation app CampusGo on her way to class. The app detects through GPS that she is near the Engineering building, and the accelerometer shows that she is walking quickly. Her phone battery is at 10%. Her profile shows that she prefers routes without stairs. The app suggests a short, step-free route and switches to a low-power display mode.\n\nIdentify four context sources that CampusGo uses, and give the evidence from the scenario for each.",
      "table": {
        "headers": [
          "Context source",
          "Evidence from the scenario"
        ],
        "rows": [
          [
            "",
            ""
          ],
          [
            "",
            ""
          ],
          [
            "",
            ""
          ],
          [
            "",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 4, p.6 – Context sources (location, identity, activity, environment, device state, social)",
        "Module 4, p.11 – Context sensing technologies (GPS, accelerometers)"
      ],
      "solution": {
        "answer": "**Location** (GPS: near the Engineering building) · **Activity** (accelerometer: walking quickly) · **Device state** (battery at 10%) · **Identity** (profile: prefers routes without stairs)",
        "steps": [
          "Module 4, p.6 lists six context sources: Location, Identity, Activity, Environment, Device State and Social Context. Find one sentence in the scenario for four of them.",
          "\"Detects through GPS that she is near the Engineering building\" → **Location**: \"physical position, GPS coordinates… proximity to objects\".",
          "\"The accelerometer shows that she is walking quickly\" → **Activity**: \"what the user is doing: walking, driving…\". Module 4, p.11 names accelerometers as motion and activity sensors.",
          "\"Her phone battery is at 10%\" → **Device State**: \"battery level, network connectivity…\". This is why the app switches to low-power display mode.",
          "\"Her profile shows that she prefers routes without stairs\" → **Identity**: \"who the user is, their profile, role, preferences, and history\". This is why the route is step-free.",
          "Environment and Social Context are not used: the scenario says nothing about temperature, noise or people nearby."
        ],
        "table": {
          "headers": [
            "Context source",
            "Evidence"
          ],
          "rows": [
            [
              "Location",
              "GPS shows she is near the Engineering building"
            ],
            [
              "Activity",
              "Accelerometer shows she is walking quickly"
            ],
            [
              "Device state",
              "Phone battery is at 10% → low-power display mode"
            ],
            [
              "Identity (profile/preferences)",
              "Profile says she prefers routes without stairs → step-free route"
            ]
          ]
        }
      }
    },
    {
      "id": "midterm-1st-2026-q2c",
      "source": "midterm-1st-2026",
      "ref": "Q2 (c) i",
      "page": 3,
      "chapter": "ch4",
      "marks": "3 marks",
      "context": "Question 2 · c)",
      "text": "c) Read the scenario below. (3 marks)\nA university is building a smart library system that recommends study rooms to students. Requirement 1: The system must never recommend a room that is closed, reserved, or full. Requirement 2: It should also rank the available rooms according to each student's personal preferences and past booking behavior.\n\ni. Which context modeling approach is most suitable for each of the two requirements above? Justify each choice.",
      "notes": "Only part i is visible in the photo. The bottom edge of the page is cropped, so a part ii may be missing.",
      "slideRefs": [
        "Module 4, p.13 – Context modeling approaches: model-based vs. data-driven",
        "Module 4, p.14 – Model-based and data-driven techniques",
        "Module 4, p.15 – Which approach is better? (smart library example, hybrid approach)"
      ],
      "solution": {
        "answer": "Requirement 1 → **Model-based** (fixed rules). Requirement 2 → **Data-driven** (machine learning). Together the system is a **hybrid** approach.",
        "steps": [
          "This is the exact smart-library example on Module 4, p.15.",
          "**Requirement 1 → model-based.** \"Never recommend a closed, reserved or full room\" is a clear, fixed rule that must always hold. Module 4, p.15: model-based approaches are useful \"when rules are clear, predictable behavior is important, and decisions must be understandable.\" The slide's example: \"Use model-based rules to exclude rooms that are closed, reserved, or exceed permitted occupancy.\"",
          "**Requirement 2 → data-driven.** Each student's preferences differ and must be learned from past bookings. Module 4, p.15: data-driven approaches are useful \"when contextual relationships are complex, user preferences vary\". Module 4, p.13: they \"learn contextual patterns from data\" and \"can improve through training and new data\". The slide's example: \"Use machine learning to rank the remaining rooms based on the student's preferences and historical behavior.\"",
          "Combined, this is the **hybrid approach** (Module 4, p.15): rules give predictability, and machine learning gives flexibility. The slide adds that the student can still review the recommendations and choose another room."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q2d-i",
      "source": "midterm-1st-2026",
      "ref": "Q2 (d) i",
      "page": 4,
      "chapter": "ch4",
      "marks": "1 mark",
      "context": "Question 2 · d)",
      "text": "d) Read the scenario below. (3 marks)\nA family installs an adaptive smart climate system that senses occupancy and activity, then automatically changes the room temperature. The system does not show what it has detected or why it makes each change. Ahmed noticed that the system made several wrong adjustments in the first week. He has now switched off the automatic mode and controls the temperature manually. Ahmed's father relies on the system completely. He no longer checks the temperature, and he did not notice when a faulty sensor made the system keep his room too cold for several days.\n\ni. Identify the type of trust problem shown by Ahmed and the type shown by his father. (1 mark)",
      "slideRefs": [
        "Module 4, p.26 – Trust calibration in adaptive systems (over-trust and under-trust risks)",
        "Module 2, p.27 – Testing for AI-adaptive systems: trust calibration",
        "Module 2, p.28 – Trust calibration: over-trust and under-trust examples",
        "Module 5, p.31 – Trust calibration in AI systems (recalled from Module 4)"
      ],
      "solution": {
        "answer": "Ahmed → **under-trust**. His father → **over-trust**.",
        "steps": [
          "Both terms come from Module 4, p.26, \"Trust Calibration in Adaptive Systems\". Calibrated trust means relying on the system \"the right amount, not too much or too little\" (Module 2, p.27).",
          "**Ahmed: under-trust.** The slide: \"Frequent false positives or **poorly explained adaptations erode trust, causing users to disable useful features and revert to manual control**.\" Ahmed saw wrong adjustments, the system never explained itself, and he switched off automatic mode to control it manually.",
          "**His father: over-trust.** The slide: \"When systems appear too competent, users may **become complacent and fail to monitor for errors**.\" He relies on it completely, stopped checking, and missed the faulty sensor for days."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q2d-ii",
      "source": "midterm-1st-2026",
      "ref": "Q2 (d) ii",
      "page": 4,
      "chapter": "ch4",
      "marks": "2 marks",
      "context": "Question 2 · d) smart climate system (Ahmed and his father)",
      "text": "ii. Propose two design features that would help calibrate both users' trust. (2 marks)",
      "slideRefs": [
        "Module 4, p.26 – Trust calibration in adaptive systems (show current status, mental models, stop actions)",
        "Module 5, p.31 – Trust calibration in AI systems (recalled from Module 4)"
      ],
      "solution": {
        "answer": "Any two of the trust-calibration features, for example: (1) **Show current status and explain each change** (\"Occupancy detected, 2 people. Lowering to 22 °C because the room is in use\"). (2) **Allow easy override and undo**, plus an alert when a reading looks wrong (\"Bedroom has been at 16 °C for 2 days — check sensor?\").",
        "steps": [
          "Module 4, p.26 gives three features that build appropriate trust: **show current status**, **provide mental models** (explain the adaptation logic), and **allow stop actions** (halt, override or undo).",
          "**Feature 1: show what it detected and why.** A display or app panel shows the sensed occupancy and activity and a one-line reason for each temperature change. For Ahmed, the changes are no longer unexplained, so his trust can come back. For his father, he can see what the system thinks and spot when it is wrong.",
          "**Feature 2: easy override and undo, with error alerts.** Ahmed can correct one bad adjustment without switching off automatic mode completely. For his father, an alert when the temperature stays outside the normal range, or when a sensor reading looks faulty, prompts him to check instead of relying blindly.",
          "Why this fixes **both** problems: transparency raises Ahmed's too-low trust, and status plus alerts lower the father's too-high trust, so both end up relying on the system the right amount.",
          "Other valid answers: a confidence indicator on each change, or a short weekly summary of what the system changed and why."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q3a",
      "source": "midterm-1st-2026",
      "ref": "Q3 (a)",
      "page": 5,
      "chapter": "ch2",
      "marks": "2 marks",
      "context": "Question 3 — Apply human-centered design methods to the case below by answering the following five subquestions (a,b,c,d, and e). To be answered in (25) Minutes. [ ] / 10 Marks",
      "text": "Case Study: MediRemind\nA health-tech team is designing MediRemind, a context-aware system that helps older adults who live alone take their medication on time. The system uses three things: 1) A smart pill box that detects when it is opened; 2) A voice assistant; and 3) The user's phone. The team follows the Design Thinking process.\n\na) Empathize. Choose two user research methods that the team should use, and justify each choice in the context of MediRemind. At least one method must reveal what users actually do at home. (2 marks)",
      "slideRefs": [
        "Module 2, p.34 – User research methods (interviews, observation, questionnaires, focus groups)",
        "Module 2, p.39 – Contextual inquiry for smart environments",
        "Module 2, p.14 – Empathize for AI-adaptive systems"
      ],
      "solution": {
        "answer": "(1) **Observation / contextual inquiry** in the users' homes: shows what they actually do (where the pill box is kept, when they take pills). (2) **Interviews**: reveal how they feel about reminders and how much control they want to keep.",
        "steps": [
          "Module 2, p.34 lists four methods: interviews (\"hear what they say\"), **observation** (\"**see what they do**\", including contextual inquiry), questionnaires and focus groups.",
          "**Method 1: observation / contextual inquiry at home.** The question requires a method that shows what users actually **do** at home, and observation is the slide's \"see what they do\" method. Visiting older adults in their own homes (Module 2, p.39: \"Go to the user's workplace/home\") shows where the pill box sits, their daily routine, and whether they can hear a voice assistant or see the phone.",
          "**Method 2: interviews.** Module 2, p.14 says Empathize for AI-adaptive systems must also uncover how users feel about handing tasks to automation, and that control expectations often have to be asked directly. Its own example: \"Interviewing older adults about a health-monitoring system reveals they want alerts sent to them, not automatic actions taken on their behalf.\" For MediRemind, interviews reveal what kind of reminder feels acceptable and who should be told if a dose is missed.",
          "Using both is triangulation (Module 2, p.34): what users say plus what they do.",
          "Questionnaires or focus groups are weaker choices here: they cannot show behaviour at home, and older adults living alone are hard to gather in groups."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q3b",
      "source": "midterm-1st-2026",
      "ref": "Q3 (b)",
      "page": 5,
      "chapter": "ch2",
      "marks": "2 marks",
      "context": "Question 3 · Case Study: MediRemind (see Q3 a)",
      "text": "b) Contextual inquiry. During home visits, the team carries out the actions below. Identify the contextual inquiry principle (Context, Partnership, Interpretation, or Focus) that each action reflects. (2 marks)",
      "table": {
        "headers": [
          "Action",
          "Principle"
        ],
        "rows": [
          [
            "1. The researcher asks the user to lead her through her morning routine, treating her as a co-investigator.",
            ""
          ],
          [
            "2. The researcher studies only how users respond to medication reminders, not their general phone use.",
            ""
          ],
          [
            "3. The team visits users in their own homes to see where they keep the pill box and how they use it.",
            ""
          ],
          [
            "4. The researcher says, \"So you take your pills after breakfast because you eat first. Is that right?\" to check that her understanding is correct.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 2, p.39 – Contextual inquiry for smart environments (Context, Partnership, Interpretation, Focus)"
      ],
      "solution": {
        "answer": "1 → **Partnership** · 2 → **Focus** · 3 → **Context** · 4 → **Interpretation**",
        "steps": [
          "Module 2, p.39 defines the four principles. Match each action to the slide wording.",
          "1 → **Partnership**: \"Collaborate with users as **co-investigators**, letting them guide you through their experience.\" The user leads the researcher through her routine.",
          "2 → **Focus**: \"Maintain a clear research focus on specific aspects of the human-AI interaction being studied.\" Only medication reminders are studied.",
          "3 → **Context**: \"Go to the user's workplace/**home** to see how they interact with smart devices in their actual environment.\"",
          "4 → **Interpretation**: \"Share and **validate your observations with users on the spot** to ensure accurate understanding.\" The researcher checks \"Is that right?\"",
          "Each principle is used once."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q3c",
      "source": "midterm-1st-2026",
      "ref": "Q3 (c)",
      "page": 5,
      "chapter": "ch2",
      "marks": "2 marks",
      "context": "Question 3 · Case Study: MediRemind (see Q3 a)",
      "text": "c) Requirements. Classify each of the following MediRemind requirements as Functional, Data, Usability, User Experience, or Environmental. (2 marks)",
      "table": {
        "headers": [
          "Requirement",
          "Type"
        ],
        "rows": [
          [
            "1. The system records the time the pill box is opened and keeps a 30-day history.",
            ""
          ],
          [
            "2. Reminders should feel calm and supportive, not alarming.",
            ""
          ],
          [
            "3. The system shall give a voice reminder when the pill box has not been opened by the scheduled time.",
            ""
          ],
          [
            "4. The system must work in a dim bedroom at night and in a noisy kitchen.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 2, p.38 – Discovering requirements for intelligent systems"
      ],
      "solution": {
        "answer": "1 → **Data** · 2 → **User Experience** · 3 → **Functional** · 4 → **Environmental**",
        "steps": [
          "Use the requirement types on Module 2, p.38.",
          "1 → **Data**: \"What data is captured, stored, and processed.\" Opening times are captured and a 30-day history is stored.",
          "2 → **User Experience**: \"How the system feels to users — trust, satisfaction, engagement.\" The key word is \"feel\" (calm and supportive). It is not Usability, which is about how easy the system is to learn and use.",
          "3 → **Functional**: \"What the AI system should do.\" The word \"shall\" plus an action (give a voice reminder when the box is not opened) marks a function.",
          "4 → **Environmental**: \"Context of use — where, when, and how the system is accessed.\" A dim bedroom at night and a noisy kitchen are the physical conditions of use.",
          "Usability is the one type not used."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q3d",
      "source": "midterm-1st-2026",
      "ref": "Q3 (d)",
      "page": 6,
      "chapter": "ch2",
      "marks": "2 marks",
      "context": "Question 3 · Case Study: MediRemind (see Q3 a)",
      "text": "d) Prototype. The AI voice assistant has not been built yet, but the team wants to test how older adults respond to spoken reminders and conversations. Name a suitable low-fidelity prototyping method, and describe how the team would run it for MediRemind. (2 marks)",
      "slideRefs": [
        "Module 2, p.25 – Prototype for AI-adaptive systems (Wizard of Oz)"
      ],
      "solution": {
        "answer": "**Wizard of Oz.** A hidden team member speaks the reminders and replies (through a speaker placed by the pill box) while the older adult believes the voice assistant is real.",
        "steps": [
          "Module 2, p.25: you cannot sketch what an AI will say before it is built. The low-fidelity method for this is **Wizard of Oz**: \"a human secretly supplies the AI's responses while the user believes they're talking to a real AI.\" It counts as low-fidelity because it is \"fast, cheap, and nothing real is actually built yet.\"",
          "**How to run it for MediRemind:** put a simple speaker (or a phone acting as the \"assistant\") next to the pill box in the user's home or a home-like room.",
          "A hidden team member (the \"wizard\") watches when the box is opened and, at the scheduled time, speaks a reminder through the speaker, for example \"It's 9 o'clock — time for your morning tablet.\" When the user answers (\"I already took it\", \"Remind me later\"), the wizard replies live as the assistant would.",
          "The team records how users react: whether they hear and understand the voice, whether the tone feels calm, and what they say back. Afterwards they may tell the participant that a person was behind the voice.",
          "Card sorting, the other low-fidelity method on the slide, groups AI recommendations. It cannot test spoken conversations, so it fits less well here."
        ]
      }
    },
    {
      "id": "midterm-1st-2026-q3e",
      "source": "midterm-1st-2026",
      "ref": "Q3 (e)",
      "page": 6,
      "chapter": "ch2",
      "marks": "2 marks",
      "context": "Question 3 · Case Study: MediRemind (see Q3 a)",
      "text": "e) Test. Testing produced the two findings below. For each finding, state which Design Thinking phase the team should go back to, and explain why. (2 marks)",
      "table": {
        "headers": [
          "Finding",
          "Phase to go back to and why"
        ],
        "rows": [
          [
            "1. Users liked the voice reminder, but many could not find the \"I've taken it\" confirmation button on the phone screen.",
            ""
          ],
          [
            "2. Several users ignored the reminders entirely. In interviews they explained that they wanted fewer interruptions, not more, and preferred a quiet cue such as the pill box lighting up.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 2, p.11 – Design Thinking process is non-linear (small jump vs. big jump)",
        "Module 2, p.12 – Managing non-linearity: match the jump to the problem"
      ],
      "solution": {
        "answer": "1 → back to **Prototype** (small jump: the idea is right, only the button design needs fixing). 2 → back to **Empathize** (big jump: the team misunderstood what users actually need).",
        "steps": [
          "Module 2, p.11 gives two kinds of jump back from Test, with examples that match these two findings almost exactly.",
          "**Finding 1 → Prototype.** \"Small jump (Test → Prototype): The idea is right, but the design needs a small fix. Example: Users like the reminder feature but find the button confusing — team reworks the prototype only.\" Users liked the voice reminder, so the idea works. Only the hard-to-find button needs redesigning.",
          "**Finding 2 → Empathize.** \"Big jump (Test → Empathize): The team misunderstood the user's actual need. Example: Users ignore the reminder feature entirely because they wanted fewer notifications, not more — team goes back to talk to users again.\" Here the core assumption (more reminders help) was wrong, so the team must understand users' real needs again before redesigning.",
          "Module 2, p.12 sums it up: \"surface issue → small jump (Prototype); wrong understanding → big jump (Empathize).\""
        ],
        "table": {
          "headers": [
            "Finding",
            "Go back to",
            "Why"
          ],
          "rows": [
            [
              "1. Can't find \"I've taken it\" button",
              "**Prototype**",
              "Idea is right; surface design problem → small jump"
            ],
            [
              "2. Ignored reminders, want fewer interruptions",
              "**Empathize**",
              "Team misunderstood the real need → big jump"
            ]
          ]
        }
      }
    },
    {
      "id": "final-2026-q1-1",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 1",
      "page": 1,
      "chapter": "ch3",
      "context": "QUESTION 1\n[CLO 1.1] – Fundamental concepts and evolution of ubiquitous and intelligent computing systems.\nPart 1. Choose the correct answer for each item and write the corresponding answer code in the table below. Only one choice is accepted. [10 marks]",
      "text": "When designing beyond-GUI systems that mix touch, voice, gesture, and smart adaptivity, which principle best helps maintain usability??",
      "options": [
        {
          "key": "A",
          "text": "Ensuring clear feedback and consistent mappings across modalities for similar actions"
        },
        {
          "key": "B",
          "text": "Preventing users from switching between modalities during a task"
        },
        {
          "key": "C",
          "text": "Allowing each modality to behave independently without coordination"
        }
      ],
      "slideRefs": [
        "Module 3, p.43 – Multimodal: why it matters",
        "Module 1, p.12 – Design principles",
        "Module 1, p.13 – Eight Golden Rules"
      ],
      "solution": {
        "correctOption": "A",
        "answer": "A — Ensuring clear feedback and consistent mappings across modalities for similar actions.",
        "steps": [
          "A system that mixes touch, voice, gesture and adaptivity is a **multimodal post-GUI interface** (Module 3).",
          "The classic design principles still apply beyond the screen: **Feedback** (tell users what their action did) and **Consistency** (similar operations for similar tasks). Shneiderman notes the Eight Golden Rules remain valid for HCAI systems.",
          "Module 3 warns that in multimodal systems \"recognition errors in any one channel can confuse the whole interaction\", so modalities must be coordinated and give clear feedback. That rules out **C**.",
          "One stated benefit of multimodality is that \"if one channel is unavailable, another can be used\". Blocking modality switching (**B**) throws that away.",
          "So **A** is the principle that keeps the system usable."
        ]
      }
    },
    {
      "id": "final-2026-q1-2",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 2",
      "page": 1,
      "chapter": "ch3",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "A museum installs an interactive table where visitors move physical blocks representing historical eras; the system detects block positions and shows related media on a nearby display. Which interface type is being primarily used?",
      "options": [
        {
          "key": "A",
          "text": "Gesture interface"
        },
        {
          "key": "B",
          "text": "Tangible interface"
        },
        {
          "key": "C",
          "text": "Smart interface"
        }
      ],
      "slideRefs": [
        "Module 3, pp.22–24 – Tangible Interfaces"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — Tangible interface.",
        "steps": [
          "A **tangible interface** lets users interact with digital information \"by grasping, moving, arranging, or manipulating physical objects that are linked to digital representations or effects\".",
          "It follows the tangible flow: user manipulates a physical object (moves an era block) → system senses the action (detects position) → digital information changes (related media shown).",
          "The slide's own example is almost identical: \"A student moves physical blocks on a tabletop, and the system updates the corresponding digital model.\"",
          "It is not **gesture** (A), because the input is the position of physical objects, not hand or body movement in the air. It is not an **ambient/smart** interface (C), because visitors act deliberately and are not being sensed passively."
        ]
      }
    },
    {
      "id": "final-2026-q1-3",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 3",
      "page": 1,
      "chapter": "ch1",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "Touch interfaces on smartphones and tablets primarily changed interaction by:",
      "options": [
        {
          "key": "A",
          "text": "Removing the concept of applications from computing"
        },
        {
          "key": "B",
          "text": "Requiring hardware keyboards for all input"
        },
        {
          "key": "C",
          "text": "Replacing pointer-based interaction with direct finger-based manipulation"
        }
      ],
      "slideRefs": [
        "Module 1, p.16 – Evolution of user interfaces",
        "Module 1, p.17 – Modern interface types"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Replacing pointer-based interaction with direct finger-based manipulation.",
        "steps": [
          "Interface evolution: the **GUI** era (1980s–90s) used windows, icons, menus and a pointer (mouse). The **NUI** era (2000s–10s) brought \"Touch, gesture, voice\" and the \"Mobile revolution\".",
          "Module 1 describes Touch & Gesture interfaces as \"Direct manipulation through touchscreens\": the finger acts on the object itself instead of moving a pointer.",
          "A is false because apps remained central on smartphones. B is the opposite of what happened, since touchscreens replaced hardware keyboards with on-screen input.",
          "So the answer is **C**."
        ]
      }
    },
    {
      "id": "final-2026-q1-4",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 4",
      "page": 1,
      "chapter": "ch3",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "In a VR application that uses full-body tracking, what is the main benefit of tracking multiple joints (such as knees, elbows, and hips) instead of only tracking the head and hands?",
      "options": [
        {
          "key": "A",
          "text": "It significantly reduces the computation needed for rendering graphics"
        },
        {
          "key": "B",
          "text": "It enables more realistic avatar movement that mirrors the user's body"
        },
        {
          "key": "C",
          "text": "It eliminates the need for controllers or data gloves"
        }
      ],
      "slideRefs": [
        "Module 3, p.50 – Virtual Reality",
        "Module 3, p.51 – VR interaction modalities"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — It enables more realistic avatar movement that mirrors the user's body.",
        "steps": [
          "VR gives \"the illusion of participation in a synthetic environment\" through head-mounted displays, data gloves and **full-body tracking**.",
          "Module 3 explains **embodied interaction**: \"Users feel physically present in the virtual world through multisensory feedback and **avatar representation**.\" Tracking more joints lets the avatar copy the whole body, which strengthens that embodiment.",
          "A is wrong because tracking more joints adds computation. C is wrong because the slides list full-body movement alongside handheld controllers and gloves; it does not replace them."
        ]
      }
    },
    {
      "id": "final-2026-q1-5",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 5",
      "page": 1,
      "chapter": "ch3",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "Which wearable interface projects information directly into the user's field of vision, often enabling augmented reality?",
      "options": [
        {
          "key": "A",
          "text": "Fitness tracker"
        },
        {
          "key": "B",
          "text": "Smartwatch"
        },
        {
          "key": "C",
          "text": "Smart glasses"
        }
      ],
      "slideRefs": [
        "Module 3, pp.54–55 – Wearable Interfaces",
        "Module 3, pp.52–53 – Augmented Reality"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Smart glasses.",
        "steps": [
          "The wearable categories slide labels **smart glasses** as \"Information in your view\".",
          "The AR slide lists \"Head-up display (AR glasses)\" as an AR device, because AR \"superimposes digital elements\" onto what the user sees.",
          "Fitness trackers handle \"Activity and wellbeing\" and smartwatches handle \"Notifications, health tracking\". Neither projects into the field of vision."
        ]
      }
    },
    {
      "id": "final-2026-q1-6",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 6",
      "page": 2,
      "chapter": "ch1",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "Why does Shneiderman favor active appliances over social robots?",
      "options": [
        {
          "key": "A",
          "text": "They are more human-like"
        },
        {
          "key": "B",
          "text": "They are cheaper to manufacture"
        },
        {
          "key": "C",
          "text": "They focus on performing useful tasks clearly rather than mimicking social behavior"
        }
      ],
      "slideRefs": [
        "Module 1, p.33 – HCAI design metaphors",
        "Module 3, p.56 – Robots and drones"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — They focus on performing useful tasks clearly rather than mimicking social behavior.",
        "steps": [
          "This is HCAI design metaphor 4, **Social Robot vs. Active Appliance** (category: *Presence*).",
          "A **social robot** is \"designed to mimic human social behavior\". An **active appliance** \"just does its job quietly, with embedded intelligence, no social pretense\".",
          "Module 3 adds that many social-robot startups (Jibo, Anki, Mayfield Robotics) closed in 2019, while the active-appliance metaphor, \"designing functional devices without anthropomorphic pretense\", has been more successful.",
          "A describes social robots, not appliances. B (cost) is not the reason given in the slides."
        ]
      }
    },
    {
      "id": "final-2026-q1-7",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 7",
      "page": 2,
      "chapter": "ch3",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "Which of the following is a common real-world use of non-invasive BCIs?",
      "options": [
        {
          "key": "A",
          "text": "Reading exact words from a person's mind"
        },
        {
          "key": "B",
          "text": "Wirelessly transferring memories between people"
        },
        {
          "key": "C",
          "text": "Controlling a computer cursor or typing with thoughts"
        }
      ],
      "slideRefs": [
        "Module 3, p.58 – Brain-Computer Interfaces",
        "Module 3, p.59 – BCI research demonstrations"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Controlling a computer cursor or typing with thoughts.",
        "steps": [
          "A BCI provides \"a communication pathway between a person's brain waves and an external device\". Non-invasive BCIs use electrodes on the scalp (headsets, caps).",
          "The BCI examples slide shows two **non-invasive EEG** systems: the **P300 Speller** (selecting letters, i.e. typing) and **EEG Cursor Control** (moving a cursor up and down).",
          "The same slide says: \"BCI research demonstrates specific trained control tasks — not general mind reading.\" That rules out A and B."
        ]
      }
    },
    {
      "id": "final-2026-q1-8",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 8",
      "page": 2,
      "chapter": "ch3",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "Which metric evaluates how well a system understands whether you are pointing at a screen versus waving at a friend?",
      "options": [
        {
          "key": "A",
          "text": "Physical comfort metrics"
        },
        {
          "key": "B",
          "text": "Voice recognition accuracy"
        },
        {
          "key": "C",
          "text": "Context-awareness accuracy"
        }
      ],
      "slideRefs": [
        "Module 3, p.61 – Evaluating post-GUI interfaces",
        "Module 3, p.19 – Gesture: the system must detect intention"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Context-awareness accuracy.",
        "steps": [
          "Module 3 lists **post-GUI specific metrics**: gesture/voice recognition accuracy, embodiment and presence, physical comfort and fatigue, social acceptability, and **context-awareness accuracy**.",
          "Pointing at a screen and waving at a friend are similar arm movements. Telling them apart means understanding the *situation* (who or what the movement is aimed at). The gesture slides say the system \"must distinguish a deliberate gesture from ordinary movement, such as casual hand waving\".",
          "Measuring how well the system reads the situation is **context-awareness accuracy**. Physical comfort (A) measures fatigue, and voice recognition (B) has nothing to do with this scenario."
        ]
      }
    },
    {
      "id": "final-2026-q1-9",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 9",
      "page": 2,
      "chapter": "ch3",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "When designing an interface, asking \"What is the context of use\" helps determine:",
      "options": [
        {
          "key": "A",
          "text": "The color scheme of the interface"
        },
        {
          "key": "B",
          "text": "Where, when, and under what conditions the interface will be used"
        },
        {
          "key": "C",
          "text": "The programming language for development"
        }
      ],
      "slideRefs": [
        "Module 3, p.62 – Choosing the right interface",
        "Module 2, p.38 – Requirements",
        "Module 1, p.5 – Usability (ISO 9241-11)"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — Where, when, and under what conditions the interface will be used.",
        "steps": [
          "\"What is the context of use?\" is question 2 in **Choosing the Right Interface**. The slide's examples: collocated group work may need shareable surfaces, and on-the-move tasks need wearable or voice interfaces.",
          "Module 2 defines environmental requirements the same way: \"Context of use – where, when, and how the system is accessed\". ISO's usability definition also includes \"a specified context of use\".",
          "Colour scheme (A) and programming language (C) are implementation details, not context."
        ]
      }
    },
    {
      "id": "final-2026-q1-10",
      "source": "final-2026",
      "ref": "Q1 · Part 1 · Item 10",
      "page": 2,
      "chapter": "ch2",
      "context": "QUESTION 1 · Part 1 (multiple choice)",
      "text": "If a smart home system automatically turns off lights when you leave a room but also lets you easily override it with a voice command, this best demonstrates:",
      "options": [
        {
          "key": "A",
          "text": "Low automation and low control"
        },
        {
          "key": "B",
          "text": "High human control and high automation working together"
        },
        {
          "key": "C",
          "text": "High automation but low human control"
        }
      ],
      "slideRefs": [
        "Module 2, p.41 – HCAI two-dimensional framework",
        "Module 3, p.63 – HCAI framework applied to post-GUI",
        "Module 4, p.24 – HCAI framework for adaptive systems"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — High human control and high automation working together.",
        "steps": [
          "Shneiderman's **two-dimensional HCAI framework** treats human control and computer automation as two separate axes, so a system can be high on both.",
          "Lights turning off automatically when you leave puts it high on **automation**. Being able to override easily by voice puts it high on **human control**.",
          "High + high is the **HCAI goal** quadrant. Module 3 lists \"Smart VUI + user override\" in that quadrant and \"Smart home without override\" under *risky autonomy*, which is option C."
        ]
      }
    },
    {
      "id": "final-2026-q2-p1",
      "source": "final-2026",
      "ref": "Q2 · Part 1",
      "page": 3,
      "marks": "5 marks",
      "chapter": "ch3",
      "context": "QUESTION 2\n[CLO 2.1] – Apply human-centered design methods to develop intelligent and context-aware user experiences.",
      "text": "Part 1.\nScenario:\nYou are designing a smart music app for car drivers. The app uses AI to adjust the volume, bass level, and playlist based on driving conditions. However, the driver must always remain in control for safety.\nThe app does the following:\n1. Detects that the car is entering a highway (higher speed, more engine noise).\n2. Concludes that the driver might have trouble hearing soft music.\n3. Automatically increases the volume slightly and switches to a more energetic playlist.\n4. After the trip, the app asks the driver: \"Did you like the automatic changes? If not, you can turn off highway mode in settings.\"\n5. Over time, the app remembers which drivers prefer manual control and stops auto-adjusting for them.\n\nQuestion:\nBased on the four steps of adaptive and context-aware behavior— sense, interpret, adapt, learn —identify which step corresponds to each of the actions (1 through 5 above).",
      "table": {
        "headers": [
          "Action",
          "Step",
          "Justification"
        ],
        "rows": [
          [
            "1. Detects highway entry (speed, noise)",
            "",
            ""
          ],
          [
            "2. Concludes driver may have trouble hearing",
            "",
            ""
          ],
          [
            "3. Increases volume, changes playlist",
            "",
            ""
          ],
          [
            "4. Asks driver for feedback after the trip",
            "",
            ""
          ],
          [
            "5. Remembers preference to avoid auto-adjusting",
            "",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 3, p.48 – Adaptive and context-aware behavior",
        "Module 4, p.2 – Adaptive and context-aware behavior (Sense, Interpret, Adapt, Learn, recalled from Module 3)"
      ],
      "solution": {
        "answer": "1 Sense · 2 Interpret · 3 Adapt · 4 Learn · 5 Learn",
        "table": {
          "headers": [
            "Action",
            "Step",
            "Justification"
          ],
          "rows": [
            [
              "1. Detects highway entry (speed, noise)",
              "Sense",
              "Gathers raw data from sensors and microphones: speed and engine-noise level."
            ],
            [
              "2. Concludes driver may have trouble hearing",
              "Interpret",
              "Uses AI to understand the context: a noisy highway means soft music won't be heard."
            ],
            [
              "3. Increases volume, changes playlist",
              "Adapt",
              "Modifies the system's response (volume, bass, playlist) to fit the interpreted context."
            ],
            [
              "4. Asks driver for feedback after the trip",
              "Learn",
              "Collects user feedback so the model can be refined over time."
            ],
            [
              "5. Remembers preference to avoid auto-adjusting",
              "Learn",
              "Uses interaction history to refine behavior and stops adapting for drivers who prefer manual control."
            ]
          ]
        },
        "steps": [
          "Recall the four steps from Module 3. **Sense**: gather data from sensors, cameras, microphones and behavior patterns. **Interpret**: use AI/ML to understand context and intent. **Adapt**: modify interface behavior, content or responses. **Learn**: refine models over time based on user feedback and interaction history.",
          "Action 1 only *collects* signals (speed, noise), so it is **Sense**.",
          "Action 2 draws a *conclusion* from those signals, so it is **Interpret**.",
          "Action 3 *changes what the system does*, so it is **Adapt**.",
          "Actions 4 and 5 both feed back into future behavior. Asking for feedback and remembering preferences match \"refine models over time based on user feedback and interaction history\", so both are **Learn**. With 5 actions and 4 steps, one step has to appear twice.",
          "Tip: action 4 also shows **controllability** (the driver can turn off highway mode), which fits the scenario's \"driver must always remain in control\"."
        ]
      }
    },
    {
      "id": "final-2026-q2-p2",
      "source": "final-2026",
      "ref": "Q2 · Part 2",
      "page": 4,
      "marks": "5 marks",
      "chapter": "ch3",
      "context": "QUESTION 2 cont.\n[CLO 2.1] – Apply human-centered design methods to develop intelligent and context-aware user experiences.",
      "text": "Part 2. For each of the four steps (Sense, Interpret, Adapt, Learn), choose one human-centered AI principle (Privacy, Transparency, Controllability, Predictability) that is most critical for that step. Explain in one simple sentence why that principle matters for that specific step.\nYou must use each of the four principles at least once across the four steps—meaning one principle will be used twice (applied to two different steps). State clearly which principle you are applying twice.",
      "table": {
        "headers": [
          "Step",
          "Chosen Principle",
          "Why it matters (one sentence)"
        ],
        "rows": [
          [
            "",
            "",
            ""
          ],
          [
            "",
            "",
            ""
          ],
          [
            "",
            "",
            ""
          ],
          [
            "",
            "",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 3, p.48 – Adaptive and context-aware behavior: Sense, Interpret, Adapt, Learn and the four HCAI principles",
        "Module 4, p.2 – Adaptive and context-aware behavior (Sense, Interpret, Adapt, Learn, recalled from Module 3)"
      ],
      "solution": {
        "answer": "Sense → **Privacy** · Interpret → **Transparency** · Adapt → **Controllability** · Learn → **Predictability** + **Controllability**. The principle used twice is **Controllability** (Adapt and Learn).",
        "table": {
          "headers": [
            "Step",
            "Chosen Principle",
            "Why it matters (one sentence)"
          ],
          "rows": [
            [
              "Sense",
              "Privacy",
              "The app collects data such as speed, engine noise and listening habits, so this sensing must respect the driver's consent and protect their data."
            ],
            [
              "Interpret",
              "Transparency",
              "The driver should understand WHAT the app concluded (\"you may not hear soft music on the highway\") and WHY, before it changes anything."
            ],
            [
              "Adapt",
              "Controllability",
              "The driver must be able to override, adjust or disable the automatic volume and playlist changes at any time, because the driver must stay in control for safety."
            ],
            [
              "Learn",
              "Predictability + Controllability (used twice)",
              "What the app learns should make its future behavior consistent and easy to anticipate, and the driver should control what it learns (for example, turning off highway mode so it stops auto-adjusting)."
            ]
          ]
        },
        "steps": [
          "The four HCAI design principles for adaptive systems (Module 3, p.48 / Module 4, p.2). **Transparency**: users understand WHAT the system is adapting and WHY. **Controllability**: users can override, adjust or disable adaptive behaviors at any time. **Predictability**: adaptive changes are consistent and comprehensible. **Privacy**: sensing and data collection respect consent and data protection.",
          "Give each step the principle that fits it best. **Sense** is where data is collected, so **Privacy**. **Interpret** is where the system reaches a conclusion the user must be able to understand, so **Transparency**. **Adapt** is where the system changes things on its own, so the driver must be able to override it: **Controllability**. **Learn** changes future behavior over time, so it must stay consistent: **Predictability**.",
          "That uses all four principles once. To use one principle twice, as the question asks, give one step a second principle. **Controllability** fits Learn too: Part 1, action 4 lets the driver turn off highway mode, and action 5 stops auto-adjusting for drivers who prefer manual control. So the doubled principle is **Controllability** (Adapt and Learn).",
          "Write the doubled principle clearly in your answer, for example: \"Controllability is applied twice: at Adapt and at Learn.\"",
          "Other reasonable answers can earn marks too, as long as all four principles appear and you state which one is used twice. For example, Transparency could also be the second principle at Adapt (explain each change as it happens)."
        ]
      }
    },
    {
      "id": "final-2026-q3-1",
      "source": "final-2026",
      "ref": "Q3 · Item 1",
      "page": 5,
      "chapter": "ch4",
      "context": "QUESTION 3\n[CLO 1.2] – Describe how human–computer interaction principles extend to context-aware and AI-driven environments.\nShort Answers: Hint (Social/Collaborative, Behavioral) [10 marks]",
      "text": "1. An e-commerce website shows you products that say, \"People who bought this laptop also bought a wireless mouse and a laptop bag.\" You have not bought anything yet, but the site uses data from thousands of other shoppers.\nQuestion:\nWhich user model is the website using?\nAnswer:",
      "slideRefs": [
        "Module 4, p.21 – User modeling for personalization: social/collaborative models"
      ],
      "solution": {
        "answer": "**Social/Collaborative model**",
        "steps": [
          "Module 4 lists four user models: demographic, behavioral, cognitive and social/collaborative.",
          "Social/Collaborative models use \"group membership, social connections, **collaborative filtering**, and peer behavior\" to inform recommendations.",
          "\"People who bought this laptop also bought...\" is collaborative filtering. The clue is that **you have not bought anything yet**, so the site is using **other shoppers' behavior**, not your own.",
          "It is not a behavioral model, because a behavioral model needs **your own** interaction history."
        ]
      }
    },
    {
      "id": "final-2026-q3-2",
      "source": "final-2026",
      "ref": "Q3 · Item 2",
      "page": 5,
      "chapter": "ch4",
      "context": "QUESTION 3 · Short Answers: Hint (Social/Collaborative, Behavioral)",
      "text": "2. A news app remembers that you always read sports articles in the morning and crime news in the evening. It starts showing sports news first at 7 AM and crime news first at 8 PM.\nQuestion:\nWhich user model is the app using?\nAnswer:",
      "slideRefs": [
        "Module 4, p.21 – User modeling for personalization: behavioral models"
      ],
      "solution": {
        "answer": "**Behavioral model**",
        "steps": [
          "Behavioral models use \"interaction history, click patterns, dwell time, search queries, and navigation paths\" to reveal **implicit preferences and habits**.",
          "The app learns from **your own reading history** (sports in the morning, crime news in the evening) and reorders the news to match that habit.",
          "It is not social/collaborative, because no data from other users is involved."
        ]
      }
    },
    {
      "id": "final-2026-q3-3",
      "source": "final-2026",
      "ref": "Q3 · Item 3",
      "page": 5,
      "chapter": "ch4",
      "context": "QUESTION 3 · Short Answers",
      "text": "3. A smart home system represents the current context as:\n\"location=living room\", \"time=evening\", \"occupancy=2 people\", \"temperature=22°C\".\nIt uses simple pairs of attributes and values to store this information.\nQuestion:\nWhich model-based approach is being used?\nAnswer:",
      "slideRefs": [
        "Module 4, p.14 – Context modeling approaches: key-value pairs"
      ],
      "solution": {
        "answer": "**Key-value pairs** (key-value model)",
        "steps": [
          "Model-based approaches in Module 4: key-value pairs, ontology models, logic-based models, object-oriented models and spatial models.",
          "Key-value pairs are \"the simplest form, attributes mapped to values (e.g., location = office)\".",
          "\"location=living room\", \"time=evening\", \"occupancy=2 people\", \"temperature=22°C\" are exactly attribute=value pairs, and the question itself says \"simple pairs of attributes and values\"."
        ]
      }
    },
    {
      "id": "final-2026-q3-4",
      "source": "final-2026",
      "ref": "Q3 · Item 4",
      "page": 5,
      "chapter": "ch4",
      "context": "QUESTION 3 · Short Answers",
      "text": "4. A museum guide app defines classes such as Room, Exhibit, Visitor, and Sensor. Each room contains exhibits, and each visitor has a current location. The system uses relationships like \"Room contains Exhibit\" and \"Visitor isLocatedIn Room\".\nQuestion:\nWhich model-based approach is being used?\nAnswer:",
      "slideRefs": [
        "Module 4, p.14 – Context modeling approaches: ontology models"
      ],
      "solution": {
        "answer": "**Ontology model** (ontology-based model)",
        "steps": [
          "Ontology models are \"formal vocabularies defining **context types and relationships** (OWL-based)\".",
          "Room, Exhibit, Visitor and Sensor are the context types (classes). \"Room contains Exhibit\" and \"Visitor isLocatedIn Room\" are named **relationships** between them.",
          "Not object-oriented: that model is about encapsulating entities with attributes and **inheritance**, which the scenario does not mention. Not spatial: that model represents geometric relationships and proximity, while here the relationships are named facts."
        ]
      }
    },
    {
      "id": "final-2026-q3-5",
      "source": "final-2026",
      "ref": "Q3 · Item 5",
      "page": 5,
      "chapter": "ch1",
      "context": "QUESTION 3 · Short Answers",
      "text": "5. A hospital uses two different AI systems for diagnosing X-rays:\nSystem A: Analyzes the X-ray, shows a heatmap of suspicious areas, provides three possible diagnoses with confidence scores, and waits for the doctor to click \"accept\" or \"reject\" before saving any result.\nSystem B: Analyzes the X-ray, writes a final diagnosis directly into the patient's record, and the sends an alert to the doctor only if the diagnosis is critical. The doctor can later correct the record, but the system does not ask for approval first.\nQuestion:\nAccording to Shneiderman's preference for \"amplify, augment, empower, and enhance human capabilities\" over replacing human judgment, which system is better?\nAnswer:",
      "slideRefs": [
        "Module 1, p.24 – People vs computers / supertools",
        "Module 1, p.31 – Traditional AI vs Human-Centered AI",
        "Module 1, p.27 – AI incidents (IBM Watson)",
        "Module 2, pp.41–42 – HCAI framework & application levels"
      ],
      "solution": {
        "answer": "System A is better. It amplifies the doctor's judgment instead of replacing it.",
        "steps": [
          "HCAI \"rejects the goal of replicating human intelligence and instead aims to **amplify, augment, and empower** human performance through **supertools**\". The goal is \"high human control **and** high automation\".",
          "Module 1's clinical decision support example draws the line clearly. **Traditional AI**: the system outputs a diagnosis and \"machine decides alone\". **Human-Centered AI**: \"AI provides suggestions with evidence. Clinician reviews and makes the final decision — Human decides, AI assists.\"",
          "**System A** matches HCAI. The heatmap and confidence scores give **transparency/explainability**, three options support the doctor's judgment, and nothing is saved until the doctor accepts or rejects (**human in control**).",
          "**System B** matches Traditional AI. The machine decides alone and writes straight into the record without approval. On the two-dimensional framework that is low control with high automation, the **risky autonomy** quadrant.",
          "Medical diagnosis is a **consequential application** where errors cause real harm, so it \"needs meaningful human review **before** the AI's output is acted on\". System B only allows correction afterwards. The IBM Watson for Oncology incident shows what goes wrong when AI \"decides on its own\".",
          "Conclusion: **System A**."
        ]
      }
    },
    {
      "id": "final-2026-q4-p1",
      "source": "final-2026",
      "ref": "Q4 · Part 1",
      "page": 6,
      "marks": "10 marks",
      "chapter": "ch5",
      "context": "QUESTION 4\n[CLO 2.3] – Evaluate usability, effectiveness, accessibility, and ethical performance of intelligent systems through user testing and feedback.",
      "text": "Part 1. For each of the following scenarios, select the MOST suitable evaluation technique from the list provided below. Write only the name of the technique.\nEvaluation Techniques for AI Systems (for recall)\n• Heuristic Evaluation\n• Usability Testing\n• A/B Testing\n• Analytics\n• Field Study\n• Bias Audits",
      "table": {
        "headers": [
          "Scenario",
          "Evaluation Technique"
        ],
        "rows": [
          [
            "Developers of an AI hiring tool want to check if the system unfairly rejects candidates from certain postal codes.",
            ""
          ],
          [
            "A fitness app with an AI coach is released to 100 real users who use it during their daily workouts for two weeks. Researchers observe how the AI performs in real-world conditions.",
            ""
          ],
          [
            "A team wants to see if users prefer an AI-generated movie recommendation list sorted by popularity vs. by predicted rating. They show two versions to different user groups simultaneously.",
            ""
          ],
          [
            "A small team of UX experts reviews an AI-powered voice assistant against a checklist of known usability principles (e.g., consistency, error prevention).",
            ""
          ],
          [
            "An AI email spam filter's developers track how many emails are marked as spam, how many are opened, and how many false positives occur over one month.",
            ""
          ],
          [
            "A design team brings 8 typical users into a lab to test an AI photo-editing tool. They watch users remove backgrounds and ask them to rate ease of use.",
            ""
          ],
          [
            "An AI chatbot for customer support is deployed in a live call center. Real agents and customers interact with it for a week while the team collects feedback and observes unexpected issues.",
            ""
          ],
          [
            "A company wants to know whether an AI-powered search bar increases sales compared to the old keyword-based search. They randomly show one version to half of website visitors for one week.",
            ""
          ],
          [
            "An AI system that generates medical summaries is checked for consistently mispronouncing or omitting symptoms for a specific dialect group.",
            ""
          ],
          [
            "An AI meeting transcription service records how many transcriptions are started, completed, edited by users, and abandoned before finishing.",
            ""
          ]
        ]
      },
      "solution": {
        "answer": "1 Bias Audits · 2 Field Study · 3 A/B Testing · 4 Heuristic Evaluation · 5 Analytics · 6 Usability Testing · 7 Field Study · 8 A/B Testing · 9 Bias Audits · 10 Analytics",
        "table": {
          "headers": [
            "Scenario",
            "Evaluation Technique",
            "Clue"
          ],
          "rows": [
            [
              "1. AI hiring tool, unfair rejection by postal code",
              "**Bias Audits**",
              "Checking whether the AI treats one group of people unfairly."
            ],
            [
              "2. AI fitness coach, 100 real users, daily workouts for two weeks",
              "**Field Study**",
              "Real users, real setting, observed over time (\"real-world conditions\")."
            ],
            [
              "3. Popularity vs predicted-rating lists shown to two groups at once",
              "**A/B Testing**",
              "Two versions shown to different groups at the same time and compared."
            ],
            [
              "4. UX experts check a voice assistant against usability principles",
              "**Heuristic Evaluation**",
              "Experts, not users, inspect the design against a checklist of principles."
            ],
            [
              "5. Spam filter: counts of spam, opened mail and false positives over a month",
              "**Analytics**",
              "Automatically logged usage numbers tracked over time."
            ],
            [
              "6. 8 typical users in a lab test a photo-editing tool and rate ease of use",
              "**Usability Testing**",
              "Users do tasks in a controlled lab while the team watches and asks for ratings."
            ],
            [
              "7. Chatbot deployed in a live call center for a week",
              "**Field Study**",
              "Deployed in the real environment with real agents and customers, watching for unexpected issues."
            ],
            [
              "8. AI search vs old keyword search, random half of visitors, sales compared",
              "**A/B Testing**",
              "Random split of live traffic between two versions, compared on one metric (sales)."
            ],
            [
              "9. Medical summaries omit symptoms for one dialect group",
              "**Bias Audits**",
              "The system works worse for one group of users."
            ],
            [
              "10. Transcriptions started, completed, edited and abandoned",
              "**Analytics**",
              "Counting logged user actions, with no observation or experiment."
            ]
          ]
        },
        "steps": [
          "These techniques come from Module 5. Page 9 gives the four approaches (controlled, field, expert, analytics-based), and page 10 lists the methods in each.",
          "**Heuristic Evaluation** (pp.9, 11): experts inspect the system against established usability principles, without users. **Usability Testing** (a controlled evaluation, p.9): users do tasks under planned conditions while researchers watch and measure. **A/B Testing** (p.10; Module 2, p.25): two versions are compared with actual users to see which performs better. **Analytics** (pp.9, 13): usage data is collected and analyzed, often during real-world use. **Field Study** (p.9): the system is evaluated in its natural environment, in everyday situations. **Bias Audits** (p.12): a systematic check of \"whether an AI system produces unfair results for different user groups\".",
          "Look for the deciding words. \"Experts\" + \"checklist\" → heuristic evaluation. \"Lab\" + \"typical users\" → usability testing. \"Two versions\" / \"half of visitors\" → A/B testing. \"Track how many…\" / \"records how many…\" → analytics. \"Real users\" / \"live\" / \"real-world conditions\" → field study. \"Unfairly\" / \"a specific group\" → bias audit.",
          "Module 5, p.19 helps separate the close ones: analytics shows real behavior but gives \"no why data\", while field studies capture the \"natural context\" but are hard to control."
        ]
      },
      "slideRefs": [
        "Module 5, pp.9–10 – Evaluation approaches and the methods in each",
        "Module 5, p.11 – Heuristic evaluation for AI",
        "Module 5, p.12 – Bias audit",
        "Module 5, p.13 – Analytical methods",
        "Module 5, p.19 – Comparing evaluation methods",
        "Module 2, p.25 – A/B testing with live recommendations"
      ]
    },
    {
      "id": "midterm-2026-q1a-1",
      "source": "midterm-2026",
      "ref": "Q1 (a) · Item 1",
      "page": 1,
      "chapter": "ch2",
      "context": "CLO 1.1\nQuestion 1. (Total marks: 10)\na. Choose the best answer (if any) to complete the meaning of the following statements. Only one choice is accepted. [each 1 mark]. [5 marks]",
      "text": "What is the main reason researchers try to ask users about moments when the system surprised, confused, or delighted them?",
      "options": [
        {
          "key": "A",
          "text": "To measure raw model accuracy against benchmark data."
        },
        {
          "key": "B",
          "text": "To make invisible AI behavior observable through user experience evidence."
        },
        {
          "key": "C",
          "text": "To replace system logs with subjective opinions entirely."
        },
        {
          "key": "D",
          "text": "To eliminate the need for prototypes in adaptive systems."
        }
      ],
      "slideRefs": [
        "Module 2, p.39 – Contextual inquiry for smart environments"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — To make invisible AI behavior observable through user experience evidence.",
        "steps": [
          "This comes from **contextual inquiry for smart environments** (Module 2).",
          "The slide's \"Challenge for AI Contexts\": \"Intelligent systems often work invisibly (e.g., smart thermostats learning patterns). Researchers must find ways to **make the AI's behavior visible** during inquiry, asking users about moments when the system surprised, confused, or delighted them.\"",
          "A is a technical benchmark, not user research. C and D are too extreme: the method adds evidence, it doesn't replace logs or prototypes."
        ]
      }
    },
    {
      "id": "midterm-2026-q1a-2",
      "source": "midterm-2026",
      "ref": "Q1 (a) · Item 2",
      "page": 1,
      "chapter": "ch2",
      "context": "Question 1 (a) · multiple choice",
      "text": "A company allows users to download their raw profile data, but it never explains how that data shapes recommendations or decisions. Which concern is still unresolved?",
      "options": [
        {
          "key": "A",
          "text": "Data ownership"
        },
        {
          "key": "B",
          "text": "Algorithmic transparency"
        },
        {
          "key": "C",
          "text": "Informed consent"
        },
        {
          "key": "D",
          "text": "Power asymmetry"
        }
      ],
      "slideRefs": [
        "Module 2, p.38 – Ethical requirements",
        "Module 1, p.31 – Traditional AI vs HCAI",
        "Module 1, p.42 – Challenges of invisible AI"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — Algorithmic transparency.",
        "steps": [
          "Letting users **download their raw data** gives them access to what is stored about them, so data ownership (A) is already addressed.",
          "The missing piece is any explanation of **how** the data shapes recommendations or decisions. That is transparency, one of the **ethical requirements** in Module 2 (privacy, fairness, **transparency**, accountability).",
          "Module 1 makes the same point. Traditional AI accepts \"black-box models\", while HCAI requires \"transparency and explainability\". The invisible-AI challenge asks: \"how do users understand what it is doing?\"",
          "So the unresolved concern is **algorithmic transparency**. Informed consent and power asymmetry concern agreeing to data collection and imbalance of control, not explaining decisions."
        ]
      }
    },
    {
      "id": "midterm-2026-q1a-3",
      "source": "midterm-2026",
      "ref": "Q1 (a) · Item 3",
      "page": 1,
      "chapter": "ch2",
      "context": "Question 1 (a) · multiple choice",
      "text": "Which sequence best matches the HCAI process?",
      "options": [
        {
          "key": "A",
          "text": "Usability testing → user observation → iterative refinement → stakeholder engagement → continuing evaluation"
        },
        {
          "key": "B",
          "text": "User observation → stakeholder engagement → usability testing → iterative refinement → continuing evaluation"
        },
        {
          "key": "C",
          "text": "Stakeholder engagement → user observation → continuing evaluation → usability testing → iterative refinement"
        },
        {
          "key": "D",
          "text": "User observation → usability testing → stakeholder engagement → iterative refinement → continuing evaluation"
        }
      ],
      "slideRefs": [
        "Module 1, p.30 – HCAI has two parts: process and product",
        "Module 2, p.75 – Participatory AI design: a practical process"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B — User observation → stakeholder engagement → usability testing → iterative refinement → continuing evaluation.",
        "steps": [
          "The earlier version of the Module 2 slides stated the **HCAI Process** (Shneiderman, 2022) as: \"User observation + stakeholder engagement + usability testing + iterative refinement + continuing evaluation\". The updated deck no longer has this sentence; the pages in the note are the closest ones.",
          "Only option **B** keeps that exact order.",
          "Memory aid: first **observe** users, then **involve** stakeholders, then **test**, then **refine**, and keep **evaluating** after launch."
        ]
      }
    },
    {
      "id": "midterm-2026-q1a-4",
      "source": "midterm-2026",
      "ref": "Q1 (a) · Item 4",
      "page": 1,
      "chapter": "ch2",
      "context": "Question 1 (a) · multiple choice",
      "text": "Which scenario most strongly reflects design thinking rather than traditional innovation?",
      "options": [
        {
          "key": "A",
          "text": "Leadership defines the solution first, then hands it to teams for execution without user testing."
        },
        {
          "key": "B",
          "text": "The team identifies feasibility and viability, then finalizes the first acceptable answer."
        },
        {
          "key": "C",
          "text": "The team observes users, prototypes multiple ideas, and refines the concept based on feedback."
        },
        {
          "key": "D",
          "text": "The team optimizes an existing process using only internal performance metrics."
        }
      ],
      "slideRefs": [
        "Module 2, pp.5–8 – Desirable / feasible / viable",
        "Module 2, p.9 – Principles of design thinking",
        "Module 2, p.10 – Five phases"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — The team observes users, prototypes multiple ideas, and refines the concept based on feedback.",
        "steps": [
          "Principles of design thinking: **human-centered** (start from people's needs), **collaborative**, **iterative** (cycles of prototyping, testing, refinement), optimistic, **experimental** (learning through making and testing).",
          "C covers the phases: observe users (**Empathize**), prototype multiple ideas (**Ideate/Prototype**), refine from feedback (**Test** and iterate).",
          "A skips users and testing. B checks feasibility and viability but ignores **desirability** (people) and stops at the first answer with no iteration. D uses only internal metrics with no users at all."
        ]
      }
    },
    {
      "id": "midterm-2026-q1a-5",
      "source": "midterm-2026",
      "ref": "Q1 (a) · Item 5",
      "page": 1,
      "chapter": "ch2",
      "context": "Question 1 (a) · multiple choice",
      "text": "Which option most clearly separates usability requirements from environmental requirements in an intelligent system?",
      "options": [
        {
          "key": "A",
          "text": "Usability requirements specify the lighting, noise, and hardware context; environmental requirements specify ease of use and learnability."
        },
        {
          "key": "B",
          "text": "Usability requirements focus on how easily people can interact with the system; environmental requirements focus on the operating context, such as physical, organizational, and technical conditions."
        },
        {
          "key": "C",
          "text": "Usability requirements focus on algorithm performance; environmental requirements focus on data quality."
        },
        {
          "key": "D",
          "text": "Usability requirements are only about aesthetics; environmental requirements are only about ethics."
        }
      ],
      "slideRefs": [
        "Module 2, p.38 – Discovering requirements for intelligent systems"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B.",
        "steps": [
          "Module 2 requirement types. **Usability**: \"How easy the intelligent system is to learn and use effectively.\" **Environmental**: \"Context of use – where, when, and how the system is accessed.\"",
          "B matches both definitions. The physical, organizational and technical conditions are the parts of the operating context.",
          "A swaps the two definitions. C mixes in functional and data requirements. D is wrong because ethics belongs to *ethical* requirements and usability is not only about looks."
        ]
      }
    },
    {
      "id": "midterm-2026-q1b",
      "source": "midterm-2026",
      "ref": "Q1 (b)",
      "page": 2,
      "marks": "5 marks",
      "chapter": "ch5",
      "context": "CLO 1.1 · Question 1",
      "text": "b. Match the following scenarios to the best possible Term.\n1. Privacy   2. Controllability   3. Interactive exploration\n4. Local explanations   5. Fairness   6. Transparency",
      "table": {
        "headers": [
          "Scenario",
          "Term"
        ],
        "rows": [
          [
            "A doctor sees \"High Risk\" for a patient and clicks to reveal this specific case used 72% weight on cholesterol levels from last month's test.",
            ""
          ],
          [
            "A content-ranking AI changes what a user sees every day, yet the platform never reveals whether the ranking is based on clicks, location, social ties, or past behavior.",
            ""
          ],
          [
            "A smart speaker stores voice clips that may reveal family routines, visits, or private conversations, even though the user only intended to use it for simple commands.",
            ""
          ],
          [
            "A home assistant keeps learning from family behavior, but users cannot pause learning, roll back a bad model update, or disable specific features.",
            ""
          ],
          [
            "Traffic engineers adjust virtual road parameters in a simulator and immediately see predicted congestion changes before real deployment.",
            ""
          ]
        ]
      },
      "solution": {
        "answer": "1 **Local explanations** · 2 **Transparency** · 3 **Privacy** · 4 **Controllability** · 5 **Interactive exploration** · (**Fairness** is not used)",
        "table": {
          "headers": [
            "Scenario",
            "Term",
            "Clue"
          ],
          "rows": [
            [
              "Doctor clicks \"High Risk\" and sees this case used 72% weight on cholesterol",
              "**4. Local explanations**",
              "Explains one specific decision for one case (\"this specific case\")."
            ],
            [
              "Content-ranking AI never reveals what the ranking is based on",
              "**6. Transparency**",
              "Users can't see WHAT the system uses or WHY it shows them things."
            ],
            [
              "Smart speaker stores voice clips that reveal routines and private talk",
              "**1. Privacy**",
              "Personal data is collected and kept beyond what the user intended."
            ],
            [
              "Home assistant: users can't pause learning, roll back an update or disable features",
              "**2. Controllability**",
              "Users can't override, adjust or disable the adaptive behavior."
            ],
            [
              "Traffic engineers change parameters in a simulator and instantly see predicted congestion",
              "**3. Interactive exploration**",
              "Users change inputs themselves and immediately see how the AI's predictions change (\"what if\")."
            ]
          ]
        },
        "steps": [
          "There are 6 terms for 5 scenarios, so one term is left over. Match the clearest ones first.",
          "**Privacy, Controllability and Transparency** are in your slides (Module 3, p.48 / Module 4, p.2): privacy = sensing and data collection must respect consent and data protection; controllability = users can override, adjust or disable adaptive behaviors; transparency = users understand WHAT the system is adapting and WHY. That settles scenarios 3, 4 and 2.",
          "**Local explanations** are on Module 5, p.26: LIME (\"Local Explanation\") answers \"Why **this particular** prediction?\" for one case. The doctor's \"this specific case used 72% weight on cholesterol\" is exactly that.",
          "**Interactive exploration** is not named in your slides. It means users change inputs and see the predicted result straight away. The closest slide idea is prospective explainability (Module 5, pp.23–24), which \"shows options and consequences before the user acts\". The traffic simulator scenario does this before real deployment.",
          "**Fairness** (how the AI treats different groups; Module 5, p.32) fits none of the scenarios, so it is the unused term."
        ]
      },
      "slideRefs": [
        "Module 5, p.26 – XAI techniques: LIME (local explanation)",
        "Module 5, pp.23–24 – Prospective vs post-hoc explainability",
        "Module 5, p.32 – Bias testing to enhance fairness",
        "Module 4, p.28 – Ethical principles for HCAI systems",
        "Module 3, p.48 – HCAI principles: transparency, controllability, predictability, privacy"
      ]
    },
    {
      "id": "midterm-2026-q2a",
      "source": "midterm-2026",
      "ref": "Q2 (a)",
      "page": 2,
      "marks": "3 marks",
      "chapter": "ch3",
      "context": "CLO 1.2\nQuestion 2. (Total marks: 10)",
      "text": "a. By recalling Voice User Interfaces (VUIs), what is the most appropriate VUI interaction style for this scenario and briefly explain how.\n\nScenario: A smart kitchen appliance responds to natural commands like \"Preheat oven to 350°F and set timer for 45 minutes\" without requiring users to follow a strict sequence of prompts. Users can interrupt mid-response (\"Wait, make it 400°F instead\") and the system seamlessly adjusts while handling background noise from cooking. The interaction feels conversational rather than robotic.\n\nInteraction Style: ............\nExplain: ............",
      "slideRefs": [
        "Module 3, pp.12–16 – Voice User Interfaces"
      ],
      "solution": {
        "answer": "Interaction style: **flexible (conversational / natural-language) dialogue with barge-in**, not directed dialogue.",
        "steps": [
          "Module 3: VUI interaction \"may be **directed**, where the system guides the user step by step, or **flexible**, where the user expresses a complete request more naturally\".",
          "Here the user gives a complete multi-part request in one sentence (preheat **and** set timer) \"without requiring users to follow a strict sequence of prompts\". That is **flexible** dialogue.",
          "Interrupting mid-response (\"Wait, make it 400°F instead\") is **barge-in**: \"Users may be able to interrupt the system while it is speaking.\"",
          "How it works: user speaks → system recognizes speech → interprets intent (oven, 350°F, 45 min) → performs action → gives spoken feedback. A barge-in restarts the cycle with the corrected value.",
          "Why it fits: cooking needs **hands-free, eyes-free** interaction (the slides' good-use example is a kitchen timer). Handling background noise addresses the VUI challenge of \"speech misrecognition... in noisy environments\"."
        ]
      }
    },
    {
      "id": "midterm-2026-q2b",
      "source": "midterm-2026",
      "ref": "Q2 (b)",
      "page": 3,
      "marks": "3 marks",
      "chapter": "ch3",
      "context": "CLO 1.2 · Question 2",
      "text": "b. By recalling Gesture-based Systems, what is the most appropriate gesture-based system example for this scenario and briefly explain how.\n\nScenario: A smart home entertainment system displays a floating holographic hand that exactly mirrors the user's raised palm movements as they swipe left to skip songs or curl fingers into a fist to pause playback, providing immediate visual confirmation before the audio changes.\n\nInteraction Style: ............\nExplain: ............",
      "slideRefs": [
        "Module 3, pp.17–21 – Gesture-based interfaces",
        "Module 1, p.17 – Touch & Gesture (Kinect, Leap Motion)"
      ],
      "solution": {
        "answer": "A **touchless, mid-air hand-gesture system based on hand tracking** (camera/depth-sensor tracking, Leap Motion style) with **immediate visual feedback**.",
        "steps": [
          "A gesture-based interface lets users interact \"through hand, arm, or body movements\". The system captures movement with **cameras, depth sensors, or motion tracking** and interprets it as input.",
          "Flow in the scenario: user performs gesture (swipe left / make a fist) → system detects movement (tracks the raised palm) → recognizes the intended gesture → executes the action (skip / pause) → provides feedback (holographic hand).",
          "Key characteristics shown. **Touchless**: no remote or screen is touched. **Body movement becomes input**: each hand shape maps to a command. **Intention detection**: the raised palm marks a deliberate gesture, not casual hand waving. **Immediate feedback**: the mirrored hand confirms the gesture was understood *before* the audio changes.",
          "Module 1 gives Kinect and Leap Motion as examples of gesture interfaces. Leap Motion-style hand tracking fits finger-level gestures like a fist."
        ]
      }
    },
    {
      "id": "midterm-2026-q2c",
      "source": "midterm-2026",
      "ref": "Q2 (c)",
      "page": 3,
      "marks": "3 marks",
      "chapter": "ch3",
      "context": "CLO 1.2 · Question 2",
      "text": "c. By recalling Tangible Interfaces, what is the main idea of tangible interfaces for this scenario and briefly explain how.\n\nScenario: Students stack different wooden blocks on a table. When they add a round block, a screen shows animated windows on a 3D building. Removing a block makes the digital part disappear with table vibration.\n\nInteraction Style: ............\nExplain: ............",
      "slideRefs": [
        "Module 3, p.7 – Tangible Bits",
        "Module 3, pp.22–26 – Tangible Interfaces"
      ],
      "solution": {
        "answer": "Main idea: **physical–digital coupling**. Physical objects (the blocks) are directly linked to digital information (parts of the 3D building).",
        "steps": [
          "A tangible interface lets users interact with digital information \"by grasping, moving, arranging, or manipulating physical objects that are linked to digital representations or effects\". This is Ishii & Ullmer's *Tangible Bits* idea of giving digital information a physical form.",
          "Flow: user manipulates a physical object (adds or removes a block) → system senses the action → digital information changes (animated windows appear or disappear) → user gets **physical or digital feedback** (screen animation and table vibration).",
          "Characteristics shown. **Hands-on interaction** with real blocks. **Physical affordances**: the block's shape (round) determines its meaning. **Collaboration**: several students build together. **Flexible sequencing**: blocks can be added in any order."
        ]
      }
    },
    {
      "id": "midterm-2026-q2d",
      "source": "midterm-2026",
      "ref": "Q2 (d)",
      "page": 3,
      "marks": "1 mark",
      "chapter": "ch3",
      "context": "CLO 1.2 · Question 2",
      "text": "d. Define Ambient and Smart Interfaces. Be specific, no detailed answer is required.\nAnswer:",
      "slideRefs": [
        "Module 3, p.32 – Ambient Smart Interfaces",
        "Module 3, p.11 – the five approaches"
      ],
      "solution": {
        "answer": "An ambient smart interface is a **context-aware system that senses what is happening in the environment and responds automatically or subtly, often without requiring direct user input**, so computing feels embedded in the environment rather than confined to a screen.",
        "steps": [
          "Use the slide's definition word for word. That is what \"be specific\" asks for.",
          "Optional example if space allows: a smart thermostat detects occupancy and temperature patterns, then adjusts the room automatically.",
          "Memory aid from the slides: Ambient → \"I notice\" (information through subtle changes in the surroundings, like calm technology)."
        ]
      }
    },
    {
      "id": "midterm-2026-q3a",
      "source": "midterm-2026",
      "ref": "Q3 (a)",
      "page": 4,
      "chapter": "ch3",
      "context": "CLO 2.1\nQuestion 3: Short Answers (Total marks: 10)",
      "text": "a. A museum exhibit lets visitors \"feel\" virtual shapes in mid-air by directing ultrasound waves that create pressure points on their palms as they wave hands through empty space.\n\nQuestion: Which type of haptic interface is used here?\nAnswer:",
      "slideRefs": [
        "Module 3, pp.27–30 – Haptic Interfaces",
        "Module 3, p.64 – Summary (vibrotactile, ultrahaptic, exoskeleton)"
      ],
      "solution": {
        "answer": "**Ultrahaptics**: mid-air (contactless) ultrasonic haptic feedback.",
        "steps": [
          "A haptic interface \"communicates information through the sense of touch by applying vibration, **pressure**, resistance, or force\".",
          "Module 3's summary names three haptic technologies: **vibrotactile**, **ultrahaptic** and **exoskeleton**.",
          "Here nothing is held or worn. Ultrasound waves create **pressure points in mid-air** on the palms, so it is **ultrahaptic**. Vibrotactile would need a vibrating device (phone, controller), and an exoskeleton is a worn frame applying force."
        ]
      }
    },
    {
      "id": "midterm-2026-q3b",
      "source": "midterm-2026",
      "ref": "Q3 (b)",
      "page": 4,
      "chapter": "ch3",
      "context": "CLO 2.1 · Question 3: Short Answers",
      "text": "b. A player thinks \"jump\" and their game character leaps without using hands or voice—the headset reads brain signals to control movement in virtual worlds.\n\nQuestion: Which spatial computing technology is primarily used?\nAnswer:",
      "slideRefs": [
        "Module 3, pp.58–59 – Brain-Computer Interfaces"
      ],
      "solution": {
        "answer": "**Brain-Computer Interface (BCI)**, a non-invasive EEG headset.",
        "steps": [
          "A BCI provides \"a communication pathway between a person's brain waves and an external device\". Electrodes in headsets detect neural activity during thinking, moving and so on.",
          "Clues: no hands, no voice, and \"the headset reads brain signals\". That is BCI input. The slides' gaming examples include Brainball and \"flying virtual planes... with thought\".",
          "The virtual world is the output, but the technology that controls the character is the **BCI** (Module 3 groups it with VR/AR under \"Computing around and through the human\")."
        ]
      }
    },
    {
      "id": "midterm-2026-q3c",
      "source": "midterm-2026",
      "ref": "Q3 (c)",
      "page": 4,
      "chapter": "ch3",
      "context": "CLO 2.1 · Question 3: Short Answers",
      "text": "c. A furniture store app lets customers point their phone at their living room floor. A virtual red sofa appears exactly where the phone points, showing its real size (7 feet long). The customer walks around it and sees how it looks from all angles against their actual walls and carpet.\n\nQuestion: Which spatial computing technology is demonstrated?\nAnswer:",
      "slideRefs": [
        "Module 3, pp.52–53 – Augmented Reality"
      ],
      "solution": {
        "answer": "**Augmented Reality (AR)**.",
        "steps": [
          "AR \"superimposes digital elements onto physical devices and objects\" using a smartphone camera, GPS or head-up displays.",
          "The virtual sofa is **overlaid on the real room** seen through the phone camera, so the user still sees their actual walls and carpet.",
          "It is not VR, which replaces the surroundings with a computer-generated environment. It matches the slides' consumer AR examples (virtual try-ons). Showing real size relates to the AR design point that \"modeling accuracy\" matters."
        ]
      }
    },
    {
      "id": "midterm-2026-q3d",
      "source": "midterm-2026",
      "ref": "Q3 (d)",
      "page": 4,
      "chapter": "ch3",
      "context": "CLO 2.1 · Question 3: Short Answers",
      "text": "d. A smart car dashboard let's drivers say, \"Navigate to airport\" (voice), then tap the screen to select \"avoid tolls\" (touch), while the steering wheel vibrates (haptic) to warn about sharp turns ahead. A heads-up display projects the route directly onto the windshield (visual).\n\nQuestion: What makes this a multimodal interface, and name TWO specific input modalities used by the driver?\nAnswer:",
      "slideRefs": [
        "Module 3, pp.39–43 – Multimodal Interfaces"
      ],
      "solution": {
        "answer": "It is multimodal because it **combines several input and output modalities** (speech, touch, haptic, visual) in one interaction. The driver's two **input** modalities are **voice/speech** and **touch**.",
        "steps": [
          "Definition: multimodal interfaces \"enrich user experiences by multiplying the way information is experienced and controlled through using different modalities: touch, sight, sound, and speech\".",
          "Inputs (what the driver does): **voice** (\"Navigate to airport\") and **touch** (tapping \"avoid tolls\").",
          "Outputs (what the system does): **haptic** steering-wheel vibration and a **visual** heads-up display (AR on the windshield). These are not driver inputs, so don't list them as the two input modalities.",
          "Benefit: \"if one channel is unavailable, another can be used\". The driver's eyes stay on the road while voice and haptics carry information."
        ]
      }
    },
    {
      "id": "midterm-2026-q3e",
      "source": "midterm-2026",
      "ref": "Q3 (e)",
      "page": 5,
      "chapter": "ch3",
      "context": "CLO 2.1 · Question 3: Short Answers",
      "text": "e. A music streaming app notices you're running (via phone accelerometer) and automatically switches from your chill playlist to your workout beats. When you sit down at a coffee shop (location + motion detected), it changes to your study playlist without you touching the phone.\n\nQuestion: What makes this interface both adaptive AND context-aware? Name the TWO specific context signals the app uses to make these automatic changes.\nAnswer:",
      "slideRefs": [
        "Module 3, p.48 – Adaptive and context-aware behavior",
        "Module 1, p.20 – Context types",
        "Module 3, p.34 – Ambient interfaces: proactive, adaptive",
        "Module 4, p.6 – Context sources (activity)",
        "Module 4, p.11 – Motion and activity sensors (accelerometers)"
      ],
      "solution": {
        "answer": "It is **context-aware** because it senses the user's situation, and **adaptive** because it changes its own behavior (the playlist) automatically, without user input. The two context signals are **motion/activity from the phone's accelerometer** and **location**.",
        "steps": [
          "Context-aware systems \"adapt behavior based on situational information\" such as location, time and activity.",
          "Map it to Sense → Interpret → Adapt. **Sense**: accelerometer motion and location. **Interpret**: \"running\" vs \"sitting at a coffee shop\". **Adapt**: switch to workout or study playlist.",
          "Signal 1: **motion / physical activity** (accelerometer → running vs sitting still). Signal 2: **location** (being at a coffee shop). Both are physical/user context types.",
          "It works \"without you touching the phone\", which is the proactive behavior of ambient smart interfaces."
        ]
      }
    },
    {
      "id": "quiz1-summer-2026-q1",
      "source": "quiz1-summer-2026",
      "ref": "Question 1",
      "page": 1,
      "marks": "2 points",
      "chapter": "ch2",
      "text": "Below are three use cases for discovering requirements for intelligent systems. For each one, identify a single primary requirement attribute it best demonstrates.\n\n1. A weather prediction AI must ingest 30 years of hourly satellite images, temperature logs, and barometric pressure readings from 500 global stations, and it must continuously update its training set with fresh data every 6 hours.\nRequirement attribute:\n\n2. A self-driving delivery vehicle must function flawlessly in dense city traffic, heavy snowfall, and underground parking garages with no GPS signal, while its sensors adapt automatically to low light and reflective wet surfaces.\nRequirement attribute:\n\n3. [Use case 3 is not visible in the scan]",
      "notes": "Use case 3 is missing from the screenshot, so only items 1 and 2 are solved.",
      "slideRefs": [
        "Module 2, p.38 – Discovering requirements for intelligent systems"
      ],
      "solution": {
        "answer": "1 → **Data** requirement · 2 → **Environmental** requirement · 3 → not visible in the scan",
        "steps": [
          "Recall the six requirement types for intelligent systems: functional, **data**, usability, user experience, **environmental**, ethical.",
          "Item 1 is all about *what data is captured, stored and processed*: 30 years of images and logs from 500 stations, updated every 6 hours. That is a **data** requirement.",
          "Item 2 is about *where, when and under what conditions* the system must work: dense traffic, snow, garages without GPS, low light, wet surfaces. That is an **environmental** requirement (context of use).",
          "Item 3 can't be answered because the scan doesn't include it."
        ]
      }
    },
    {
      "id": "quiz1-summer-2026-q2",
      "source": "quiz1-summer-2026",
      "ref": "Question 2",
      "page": 2,
      "marks": "2 points",
      "chapter": "ch1",
      "text": "Below are two use cases. For each one, identify which core principle of Ubiquitous Computing it best demonstrates\n\n1. Your smart thermostat lowers the temperature when it detects no one is home via your phone's location, and it pre heats the house right before your usual arrival time without any manual setting.\nPrinciple:\n\n2. Your smart door lock works offline via battery powered local logic even when the internet goes down, and it re syncs all access logs with the cloud as soon as the connection returns.\nPrinciple:",
      "slideRefs": [
        "Module 1, p.19 – Core principles of ubiquitous computing"
      ],
      "solution": {
        "answer": "1 → **Context Awareness** · 2 → **Continuous Availability**",
        "steps": [
          "The four core principles of ubicomp: Embedded Computing (\"computing is inside things\"), **Context Awareness** (\"computing understands the situation\"), Seamless Interaction (\"computing does not interrupt you\"), **Continuous Availability** (\"computing is available wherever you need it\").",
          "Item 1: the thermostat senses **location** (no one home) and **time/routine** (usual arrival) and acts on that situation. That is **context awareness**: systems \"sense and respond to user location, activity, time\".",
          "Item 2: the lock keeps working when the internet is down and syncs when it returns, so it is available whenever needed. That is **continuous availability**."
        ]
      }
    },
    {
      "id": "quiz1-summer-2026-q3",
      "source": "quiz1-summer-2026",
      "ref": "Question 3",
      "page": 3,
      "marks": "2 points",
      "chapter": "ch1",
      "text": "Below are two use cases, covering different industries. For each one, identify which industry it belongs to and briefly explain how AI is shaping that industry.\n\n1. An adaptive learning platform tracks each student's incorrect answers and instantly generates extra practice problems on their weak topics, so every learner gets a personalized study path without teacher intervention.\nIndustry:\nHow AI shapes it:\n\n2. Your banking app analyzes your spending patterns and sends a real time alert when an unusual transaction occurs overseas, while also automatically categorizing your monthly expenses into budgets without manual entry.\nIndustry:\nHow AI shapes it:",
      "slideRefs": [
        "Module 1, p.23 – How AI is shaping our future"
      ],
      "solution": {
        "answer": "1 → **Education**: adaptive learning and personalized curricula · 2 → **Finance**: fraud detection and automated money management",
        "steps": [
          "Use Module 1's \"How AI is shaping our future\" industry list.",
          "Item 1, **Education**: AI enables \"adaptive learning, automated tutoring, intelligent assessment, personalized curricula\". The platform tracks errors (assessment) and builds a personalized study path.",
          "Item 2, **Finance**: AI enables \"fraud detection, credit scoring, robo-advisors\". The unusual-overseas-transaction alert is **fraud detection**, and the automatic budgeting is AI-driven financial assistance."
        ]
      }
    },
    {
      "id": "quiz1-summer-2026-q4",
      "source": "quiz1-summer-2026",
      "ref": "Question 4",
      "page": 4,
      "marks": "1 point",
      "chapter": "ch2",
      "text": "Below is a use case. Identify a key characteristic(s) of Design Thinking it best demonstrates.\n\n1. A food delivery app team creates a rough paper prototype of a new \"reorder favourites\" button, tests it with five users, fails miserably when everyone taps the wrong spot, then tweaks and retests a new version the very next day without any coding.\nKey characteristic(s):",
      "slideRefs": [
        "Module 2, p.9 – Principles of design thinking",
        "Module 2, pp.11–12 – Non-linearity"
      ],
      "solution": {
        "answer": "**Iterative** and **Experimental**, and also human-centered because it is tested with real users.",
        "steps": [
          "Principles of design thinking: human-centered, collaborative, **iterative** (\"cycles of prototyping, testing, and refinement\"), optimistic, **experimental** (\"learning through making and testing\").",
          "Prototype → test → fail → tweak → retest the next day is a quick **iteration** cycle.",
          "Building a cheap paper prototype to learn from failure is **experimental**. Module 2's tip \"keep prototypes cheap — cheap prototypes make jumping back low-cost\" applies here.",
          "In terms of non-linearity, this is a *small jump* (Test → Prototype): the idea is right and only the design needs fixing."
        ]
      }
    },
    {
      "id": "quiz1-summer-2026-q5",
      "source": "quiz1-summer-2026",
      "ref": "Question 5",
      "page": 5,
      "marks": "8 points",
      "chapter": "ch1",
      "text": "Below are eight use cases. For each use case, identify which of Shneiderman's Eight Golden Rules it best illustrates.\n(Rules may be used only once.)\n\n1. Every \"Save\" icon looks like a floppy disk and sits in the top-left corner, so users never have to search for it when switching screens.\nRule:\n\n2. The booking website lets you change text size, switch to high-contrast mode, and navigate entirely with a keyboard...\nRule:\n\n3. [Start of item cut off in scan] ... a green checkmark and a message saying \"Order #1024 confirmed\" appear within one [rest cut off in scan]\nRule:\n\n4. At the end of a multi-step checkout, a clear \"Thank you for your purchase\" summary page appears with an order number, so you know the transaction is fully complete.\nRule:\n\n5. The form disables the \"Next\" button until you fill in all required fields and shows a red hint near any missing entry, so you cannot submit incomplete data.\nRule:\n\n6. Every email you send stays in \"Outbox\" for 10 seconds with an \"Undo\" button, so you can cancel it immediately if you notice a mistake.\nRule:\n\n7. The video player shows permanent pause, play, volume, and progress-bar controls, so you can skip, replay, or stop any content whenever you want.\nRule:\n\n8. Instead of asking for a 16 digit card number all at once, the form splits it into four groups of four digits and shows the expiry date as a dropdown calendar, so you don't have to remember multiple pieces of information.\nRule:",
      "notes": "Item 3 is only partly visible in the screenshots. Its answer is still certain, because each rule is used once and \"Offer informative feedback\" is the only rule left.",
      "slideRefs": [
        "Module 1, p.13 – Shneiderman's Eight Golden Rules"
      ],
      "solution": {
        "answer": "1 Consistency · 2 Universal usability · 3 Informative feedback · 4 Dialogs yield closure · 5 Prevent errors · 6 Easy reversal · 7 Keep users in control · 8 Reduce short-term memory load",
        "table": {
          "headers": [
            "Item",
            "Golden Rule",
            "Why"
          ],
          "rows": [
            [
              "1",
              "Strive for consistency",
              "Same icon, same place on every screen (consistent visual layout)."
            ],
            [
              "2",
              "Seek universal usability",
              "Text size, high contrast and keyboard navigation serve users of different abilities."
            ],
            [
              "3",
              "Offer informative feedback",
              "A checkmark plus an order-confirmed message right after the action."
            ],
            [
              "4",
              "Design dialogs to yield closure",
              "A clear end to the multi-step sequence (beginning, middle, end)."
            ],
            [
              "5",
              "Prevent errors",
              "Disabling Next makes the error of submitting incomplete data impossible."
            ],
            [
              "6",
              "Permit easy reversal of actions",
              "Undo within 10 seconds."
            ],
            [
              "7",
              "Keep users in control",
              "Permanent controls let the user decide what happens, whenever they want."
            ],
            [
              "8",
              "Reduce short-term memory load",
              "Chunking digits and a date picker mean less to remember."
            ]
          ]
        },
        "steps": [
          "List the Eight Golden Rules: (1) strive for consistency, (2) seek universal usability, (3) offer informative feedback, (4) design dialogs to yield closure, (5) prevent errors, (6) permit easy reversal of actions, (7) keep users in control, (8) reduce short-term memory load.",
          "Match the easy items first, using the keyword in each scenario: \"same place every screen\" → consistency, \"Undo\" → reversal, \"disables Next\" → prevent errors, \"don't have to remember\" → memory load.",
          "Item 2 (text size, contrast, keyboard) caters to \"diverse users across abilities\", so universal usability. Item 4 (\"fully complete\") is closure. Item 7 (control whenever you want) is user control.",
          "Rules can be used only once, so the rule left for item 3 is **informative feedback**, which also matches its visible text (a confirmation message shown right after ordering)."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q1-1",
      "source": "quiz-female-2026",
      "ref": "Q1 · Item 1",
      "page": 1,
      "chapter": "ch1",
      "context": "CLO 1.1, 1.2, 1.3 (Total marks: 5)\nQuestion 1. Choose the best answer. Only one choice per question. [5 marks]",
      "text": "What is the main goal of Human-Centered AI (HCAI)?",
      "options": [
        {
          "key": "A",
          "text": "Replacing human decision-making with fully autonomous systems."
        },
        {
          "key": "B",
          "text": "Maximizing automation speed and removing the need for user input."
        },
        {
          "key": "C",
          "text": "Amplifying human capabilities while keeping humans in control."
        }
      ],
      "slideRefs": [
        "Module 1, p.24 – Key insight",
        "Module 1, p.30 – HCAI process + product",
        "Module 1, p.31 – Traditional AI vs HCAI"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Amplifying human capabilities while keeping humans in control.",
        "steps": [
          "HCAI \"aims to amplify, augment, and empower human performance through supertools\". The product is built for \"high human control and high automation working together\".",
          "A and B describe Traditional AI (\"autonomous systems replacing humans\", \"focus on automation\")."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q1-2",
      "source": "quiz-female-2026",
      "ref": "Q1 · Item 2",
      "page": 1,
      "chapter": "ch1",
      "context": "Question 1 · multiple choice",
      "text": "Which statement best describes the idea of Calm Technology?",
      "options": [
        {
          "key": "A",
          "text": "Technology that constantly demands the user's full attention."
        },
        {
          "key": "B",
          "text": "Technology that informs the user gently, moving between the center and the periphery of attention."
        },
        {
          "key": "C",
          "text": "Technology that completely replaces user decisions with automatic ones."
        }
      ],
      "slideRefs": [
        "Module 1, p.39 – Calm Technology",
        "Module 1, p.42 – Challenges (user control and override)"
      ],
      "solution": {
        "correctOption": "B",
        "answer": "B.",
        "steps": [
          "Weiser & Brown (1996): \"Calm technology engages both the center and the periphery of our attention. It moves between the two, informing without overburdening.\"",
          "A is the opposite of calm. C goes against HCAI's insistence on keeping users in control, even in calm computing."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q1-3",
      "source": "quiz-female-2026",
      "ref": "Q1 · Item 3",
      "page": 1,
      "chapter": "ch1",
      "context": "Question 1 · multiple choice",
      "text": "A door handle is shaped so that users can immediately tell it should be pulled, and a button on a screen looks raised so users know to press it. Which HCI design principle do these examples illustrate?",
      "options": [
        {
          "key": "A",
          "text": "Feedback"
        },
        {
          "key": "B",
          "text": "Consistency"
        },
        {
          "key": "C",
          "text": "Affordance"
        }
      ],
      "slideRefs": [
        "Module 1, p.12 – Design principles",
        "Module 1, p.14 – Where design principles come from"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Affordance.",
        "steps": [
          "**Affordance**: \"An attribute of an object that allows people to know how to use it. A door handle affords pulling; a button affords pushing.\"",
          "Module 1 adds Gibson's example: \"A raised button suggests 'push.' A handle suggests 'pull.'\" Designers apply this to buttons that look clickable.",
          "Feedback happens *after* an action. Consistency is about similar elements behaving alike across the interface."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q1-4",
      "source": "quiz-female-2026",
      "ref": "Q1 · Item 4",
      "page": 1,
      "chapter": "ch4",
      "context": "Question 1 · multiple choice",
      "text": "What is the correct order of the stages in the Context-Awareness Pipeline?",
      "options": [
        {
          "key": "A",
          "text": "Sense → Adapt → Interpret → Learn"
        },
        {
          "key": "B",
          "text": "Interpret → Sense → Adapt → Learn"
        },
        {
          "key": "C",
          "text": "Sense → Interpret → Adapt → Learn"
        }
      ],
      "slideRefs": [
        "Module 4, p.10 – Typical context-aware system pipeline",
        "Module 4, p.2 – Adaptive and context-aware behavior: Sense, Interpret, Adapt, Learn",
        "Module 3, p.48 – Adaptive and context-aware behavior"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — Sense → Interpret → Adapt → Learn.",
        "steps": [
          "The term \"pipeline\" comes from Module 4 (\"Typical Context-Aware System Pipeline\"). Its four core steps are on Module 4, p.2, recalled from Module 3: (1) **Sense**: gather data. (2) **Interpret**: understand context and intent. (3) **Adapt**: modify behavior. (4) **Learn**: refine over time.",
          "Module 4, p.10 also shows a **Decide** stage between Interpret and Adapt, but Decide is not among the options. Of the three orders given, only C keeps Sense → Interpret → Adapt → Learn in that order.",
          "Logic check: you can't interpret before sensing, and you shouldn't adapt before interpreting."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q1-5",
      "source": "quiz-female-2026",
      "ref": "Q1 · Item 5",
      "page": 1,
      "chapter": "ch4",
      "context": "Question 1 · multiple choice",
      "text": "According to Shneiderman's two-dimensional HCAI framework for adaptive systems, where does the ideal HCAI goal sit?",
      "options": [
        {
          "key": "A",
          "text": "Low Human Control + Low Computer Automation"
        },
        {
          "key": "B",
          "text": "High Human Control + Low Computer Automation"
        },
        {
          "key": "C",
          "text": "High Human Control + High Computer Automation"
        }
      ],
      "slideRefs": [
        "Module 4, p.24 – HCAI framework for adaptive systems",
        "Module 2, p.41 – HCAI two-dimensional framework"
      ],
      "solution": {
        "correctOption": "C",
        "answer": "C — High Human Control + High Computer Automation.",
        "steps": [
          "\"Two-dimensional HCAI framework for adaptive systems\" is the title of Module 4, p.24 (first introduced in Module 2, p.41).",
          "The four quadrants: Manual operation (high control, low automation), **HCAI goal (high control, high automation)**, Poor outcomes (low, low), Risky autonomy (low control, high automation).",
          "Module 4's examples: HCAI goal = \"Nest + user override\", \"Adaptive with user control\". Risky autonomy = \"Fully autonomous smart home, no override capability\".",
          "A is \"poor outcomes\" and B is \"manual operation\"."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q2a",
      "source": "quiz-female-2026",
      "ref": "Q2 (a)",
      "page": 2,
      "marks": "2 marks",
      "chapter": "ch1",
      "context": "CLO 1.1, 1.2\nQuestion 2. Answer the following short-answer questions. (Total marks: 5)",
      "text": "a. List TWO of Shneiderman's Eight Golden Rules for user interface design.",
      "slideRefs": [
        "Module 1, p.13 – Shneiderman's Eight Golden Rules"
      ],
      "solution": {
        "answer": "Any two, e.g. **Strive for consistency** and **Prevent errors**.",
        "steps": [
          "All eight to choose from: (1) Strive for consistency. (2) Seek universal usability. (3) Offer informative feedback. (4) Design dialogs to yield closure. (5) Prevent errors. (6) Permit easy reversal of actions. (7) Keep users in control. (8) Reduce short-term memory load.",
          "For full marks, add a few words on each: consistency means the same actions, terms and layout everywhere; preventing errors means designing so users can't make serious errors, plus offering recovery."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q2b",
      "source": "quiz-female-2026",
      "ref": "Q2 (b)",
      "page": 2,
      "marks": "2 marks",
      "chapter": "ch1",
      "context": "Question 2 · short answer",
      "text": "b. What is the difference between Traditional AI and Human-Centered AI (HCAI)? Mention TWO differences.",
      "slideRefs": [
        "Module 1, p.31 – Traditional AI vs Human-Centered AI",
        "Module 1, p.26 – Rationalism vs Empiricism"
      ],
      "solution": {
        "answer": "(1) Traditional AI aims to **replicate human intelligence and replace humans** with autonomous systems, while HCAI aims to **amplify human abilities** with supertools. (2) In Traditional AI **the machine makes the decisions** (black boxes are acceptable), while in HCAI **humans stay in control with AI support**, and transparency and explainability are required.",
        "steps": [
          "Take any two rows from Module 1's comparison table. Traditional AI vs Human-Centered AI:",
          "Aims to replicate human intelligence ↔ aims to amplify human abilities.",
          "Autonomous systems replacing humans ↔ supertools empowering humans.",
          "Algorithm-centered design ↔ user-centered design process.",
          "Evaluation by technical metrics ↔ evaluation by human performance.",
          "Decisions made by the machine ↔ humans in control with AI support.",
          "Focus on automation ↔ focus on automation AND control (human-in-the-loop).",
          "Black-box models acceptable ↔ transparency and explainability required.",
          "Background: Traditional AI follows **rationalism** (machine decides alone) and HCAI follows **empiricism** (human decides, machine assists)."
        ]
      }
    },
    {
      "id": "quiz-female-2026-q2c",
      "source": "quiz-female-2026",
      "ref": "Q2 (c)",
      "page": 2,
      "marks": "1 mark",
      "chapter": "ch1",
      "context": "Question 2 · short answer",
      "text": "c. Define a context-aware system in one sentence, and give an example of context that such a system might use.",
      "slideRefs": [
        "Module 1, p.20 – Context-aware systems",
        "Module 4, p.5 – What is context? (Dey, 2001)",
        "Module 4, p.6 – Context sources"
      ],
      "solution": {
        "answer": "A context-aware system is a system that **adapts its behavior based on situational information** about the user and their surroundings. Example of context: the user's **location** (physical context), such as a phone switching to vibrate in a meeting or GPS navigation adapting to your route.",
        "steps": [
          "Definition from Module 1: \"Context-Aware Systems: Systems that adapt behavior based on situational information.\"",
          "Any one context type with an example works: **physical** (location, time, temperature, light), **user** (identity, preferences, history, activity), **computational** (network, nearby devices), **social** (who is nearby, roles), **environmental** (noise level, weather)."
        ]
      }
    },
    {
      "id": "quiz-male-2026-q1a",
      "source": "quiz-male-2026",
      "ref": "Q1 · Part A",
      "page": 1,
      "marks": "1 mark",
      "chapter": "ch1",
      "context": "QUESTION 1-CLO: 1.1 & PLO:K1. [5 MARKS]",
      "text": "Part A: By recalling the usability goals, suggest the possible goals for each scenario below.",
      "table": {
        "headers": [
          "Scenario",
          "Term"
        ],
        "rows": [
          [
            "A university is designing a self-service kiosk for students to register for courses, pay fees, and print timetables during the first week of semester. The kiosk must be easy for new users, support infrequent users, and prevent mistakes that could affect registration.",
            ""
          ],
          [
            "A new employee uses a company HR portal for the first time to update personal details, enroll in health insurance, and download a salary slip during onboarding.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 1, p.6 – Usability goals"
      ],
      "solution": {
        "answer": "Kiosk → **Learnability, Memorability, Safety** · HR portal → **Learnability** (plus effectiveness)",
        "table": {
          "headers": [
            "Scenario",
            "Usability goal(s)",
            "Clue"
          ],
          "rows": [
            [
              "University kiosk",
              "Learnability · Memorability · Safety",
              "\"easy for new users\" → learnability; \"support infrequent users\" → memorability; \"prevent mistakes\" → safety"
            ],
            [
              "HR portal (first-time employee)",
              "Learnability (main); Effectiveness",
              "used \"for the first time\", so the user must learn it quickly; it must let them complete all three onboarding tasks"
            ]
          ]
        },
        "steps": [
          "The six usability goals (Sharp et al.): effectiveness, efficiency, safety, utility, learnability, memorability.",
          "Match each requirement phrase to its goal. Learnability = \"how easy... to learn so users can start working quickly\". Memorability = \"how easy... to remember how to use the system once learned\" (key for infrequent users). Safety = \"prevent users from making dangerous errors and allow recovery\".",
          "The HR portal's main clue is \"for the first time\", so **learnability**."
        ]
      }
    },
    {
      "id": "quiz-male-2026-q1b",
      "source": "quiz-male-2026",
      "ref": "Q1 · Part B",
      "page": 1,
      "marks": "1 mark",
      "chapter": "ch1",
      "context": "QUESTION 1-CLO: 1.1 & PLO:K1.",
      "text": "Part B: Suggest the best possible design principle for the below examples.",
      "table": {
        "headers": [
          "Example",
          "Design Principle"
        ],
        "rows": [
          [
            "A microwave oven has a button labeled \"Start,\" a handle that clearly looks like it should be pulled, and a touchscreen that lights up only after a tray is inserted.",
            ""
          ],
          [
            "During online banking, after a user clicks \"Transfer Money,\" the screen immediately shows a spinning icon, then a confirmation message, and the balance updates after the transfer is completed.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 1, p.12 – Design principles"
      ],
      "solution": {
        "answer": "Microwave → **Affordance** (main), with visibility and constraints also present · Online banking → **Feedback**",
        "steps": [
          "The five design principles: visibility, feedback, constraints, consistency, affordance.",
          "Microwave: the decisive phrase is a handle that \"clearly looks like it should be pulled\", which is textbook **affordance** (\"A door handle affords pulling\"). For a fuller answer, the \"Start\" label supports **visibility** and the touchscreen working only after a tray is inserted is a **constraint** (restricting actions to prevent errors).",
          "Banking: spinning icon → confirmation → updated balance is \"sending back information about what action has been done and what has been accomplished\", so **feedback**."
        ]
      }
    },
    {
      "id": "quiz-male-2026-q1c",
      "source": "quiz-male-2026",
      "ref": "Q1 · Part C",
      "page": 1,
      "marks": "3 marks",
      "chapter": "ch1",
      "context": "QUESTION 1-CLO: 1.1 & PLO:K1.",
      "text": "Part C: By recalling the comparison between Traditional AI and Human-Centered AI, determine the most appropriate term for each use case presented below.",
      "table": {
        "headers": [
          "Use case",
          "Term"
        ],
        "rows": [
          [
            "An AI assistant helps a doctor draft treatment suggestion, but the doctor can review, edit, and override every recommendation, and the system explains why each suggestion was made.",
            ""
          ],
          [
            "An AI system screens thousands of loan applications and automatically approves or rejects them based only on historical repayment data, with no explanation shown to staff or applicants.",
            ""
          ],
          [
            "An AI tool recommends which job candidates to shortlist, but it also shows confidence levels, highlights possible bias risks, and asks the recruiter to confirm the final decision.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 1, p.31 – Traditional AI vs Human-Centered AI",
        "Module 2, p.42 – Consequential applications"
      ],
      "solution": {
        "answer": "1 → **Human-Centered AI** · 2 → **Traditional AI** · 3 → **Human-Centered AI**",
        "table": {
          "headers": [
            "Use case",
            "Term",
            "Evidence from the comparison"
          ],
          "rows": [
            [
              "Doctor's treatment assistant",
              "Human-Centered AI",
              "Humans in control with AI support (review/edit/override); transparency and explainability (explains why)."
            ],
            [
              "Loan screening",
              "Traditional AI",
              "Decisions made by the machine; autonomous system replacing humans; black-box model (no explanation)."
            ],
            [
              "Job-candidate shortlisting",
              "Human-Centered AI",
              "Human-in-the-loop (recruiter confirms); transparency (confidence levels, bias risks)."
            ]
          ]
        },
        "steps": [
          "Ask two questions for each case. **Who makes the final decision?** **Is the reasoning visible?**",
          "If the human decides and the AI explains, it is HCAI (\"Human decides, AI assists\").",
          "If the machine decides alone and is a black box, it is Traditional AI (\"Machine decides alone\").",
          "The loan case is also a *consequential application* that should have \"meaningful human review before the AI's output is acted on\"."
        ]
      }
    },
    {
      "id": "quiz-male-2026-q2a",
      "source": "quiz-male-2026",
      "ref": "Q2 · Part A",
      "page": 2,
      "marks": "2 marks",
      "chapter": "ch4",
      "context": "QUESTION 2-CLO:2.1 & PLO:S1: [5 MARKS]",
      "text": "Part A: For each of the following adaptive system scenarios, identify whether the context modeling approach is model-based or data-driven.",
      "table": {
        "headers": [
          "Scenario",
          "Approach"
        ],
        "rows": [
          [
            "A smart museum app changes the displayed artwork descriptions based on the visitor's age, language preference, current location inside the museum, and how long they have paused near each exhibit. The app also predicts what content to show next from patterns collected across many previous visitors.",
            ""
          ],
          [
            "A hospital's adaptive ward dashboard uses a predefined structure to represent context such as patient status, nurse role, room type, and urgency level. The system reasons for these context elements using explicit rules, and the designer can explain why each interface change happens.",
            ""
          ]
        ]
      },
      "slideRefs": [
        "Module 4, p.13 – Context modeling approaches: model-based vs data-driven",
        "Module 4, p.16 – Model-based, data-driven and hybrid examples"
      ],
      "solution": {
        "answer": "Smart museum app → **Data-driven** · Hospital ward dashboard → **Model-based**",
        "table": {
          "headers": [
            "Scenario",
            "Approach"
          ],
          "rows": [
            [
              "Smart museum app (predicts what to show from patterns across many previous visitors)",
              "**Data-driven**"
            ],
            [
              "Hospital adaptive ward dashboard (predefined structure, explicit rules, explainable)",
              "**Model-based**"
            ]
          ]
        },
        "steps": [
          "Model-based: \"represent context using **predefined structures, relationships, or rules**\", built from human-defined knowledge, and \"generally easier to explain\".",
          "Data-driven: \"**learn contextual patterns from data**\" (historical data and sensor observations) using ML.",
          "Museum: the deciding phrase is \"predicts what content to show next from **patterns collected across many previous visitors**\", which is learning from historical data, so **data-driven**. Age, language and location are only the context inputs.",
          "Hospital: \"predefined structure\", \"explicit rules\" and \"the designer can explain why each interface change happens\" match all three model-based traits, so **model-based**."
        ]
      }
    },
    {
      "id": "quiz-male-2026-q2b",
      "source": "quiz-male-2026",
      "ref": "Q2 · Part B",
      "page": 2,
      "marks": "3 marks",
      "chapter": "ch4",
      "context": "QUESTION 2-CLO:2.1 & PLO:S1: [5 MARKS]",
      "text": "Part B: For each of the following examples, identify the type of adaptation used in the AI system.\n1. An online learning app recommends a chapter about \"loops\" because the student has not studied it yet.\n2. A news app changes its layout from a full desktop view to a simple vertical view when opened on a phone.\n3. A navigation app automatically suggests the fastest route home before the user even searches for directions.\nInstructions:\nWrite the correct type of adaptation for each example.\n1. ............\n2. ............\n3. ............",
      "slideRefs": [
        "Module 4, p.22 – Types of adaptation in AI systems"
      ],
      "solution": {
        "answer": "1 **Content adaptation** · 2 **Presentation adaptation** · 3 **Proactive assistance**",
        "steps": [
          "Module 4's five types of adaptation: content, presentation, navigation, interaction modality and proactive assistance.",
          "1. Recommending the \"loops\" chapter changes **what information is shown** based on the learner's progress (current task), so **content adaptation**.",
          "2. Switching from a full desktop layout to a simple vertical view on a phone changes **how the information appears**. The slide lists \"layout changes for device context\" under **presentation adaptation**.",
          "3. Suggesting the fastest route home **before the user searches** is \"anticipating user needs and offering help before explicit requests\", so **proactive assistance**."
        ]
      }
    }
  ]
};
