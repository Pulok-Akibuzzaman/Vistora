export interface SopTemplateSection {
  step: string
  heading: string
  guidance: string
}

export interface SopTemplate {
  id: string
  title: string
  track:
    | 'PhD Research'
    | 'Master’s Research'
    | 'Coursework MS'
    | 'Industry Pivot'
    | 'Cover Letter'
    | 'Academic CV'
    | 'Personal Statement'
  subfield: string
  targetLength: string
  tag: string
  sourceUrl?: string
  sourceLabel?: string
  summary: string
  keyTips: string[]
  structure: SopTemplateSection[]
  prefill: {
    program: string
    university: string
    interests: string
    background: string
    why: string
    goals: string
  }
  templateText: string
}

export const CS_SOP_NOTION_URL =
  'https://cs-sop.notion.site/CS-PhD-Statements-of-Purpose-df39955313834889b7ac5411c37b958d'

export const CS_SOP_ARCHIVE_URL = 'https://cs-sop.org'

export const SOP_TEMPLATES: SopTemplate[] = [
  {
    id: 'cs-phd-ai-ml',
    title: 'CS PhD — AI, Machine Learning & Foundation Models',
    track: 'PhD Research',
    subfield: 'AI & Machine Learning',
    targetLength: '~900–1,050 words · 2 pages max',
    tag: 'CS-SOP CORE',
    summary:
      'Designed for competitive ML/AI PhD admissions. Emphasizes algorithmic insights, mathematical rigor, empirical ablations, and specific faculty alignment over generic tool lists.',
    keyTips: [
      'Avoid sounding like a library consumer ("I trained a model in PyTorch"); explain what limitation you diagnosed and what algorithmic idea solved it.',
      'Highlight concrete metrics, failure-mode analyses, or theoretical bounds from 1–2 deep research projects.',
      'Name 2–3 faculty members whose recent papers align with your open research questions.',
    ],
    structure: [
      {
        step: '01',
        heading: 'Research Thesis & Subfield Hook (~120 words)',
        guidance:
          'State your specific research direction (e.g., sample-efficient reasoning, trustworthy multimodal learning), your current affiliation, and the core open problem driving your PhD application.',
      },
      {
        step: '02',
        heading: 'Primary Research Deep-Dive (~300 words)',
        guidance:
          'Present your strongest project: Problem gap -> Your independent hypothesis/method -> Technical hurdle -> Measured improvement or publication/preprint outcome.',
      },
      {
        step: '03',
        heading: 'Secondary Research & Technical Breadth (~220 words)',
        guidance:
          'Connect a second project or research internship that proves complementary depth (e.g., theoretical analysis, systems scaling, or human-centered evaluation).',
      },
      {
        step: '04',
        heading: 'PhD Research Agenda & Faculty Fit (~240 words)',
        guidance:
          'Articulate 2 concrete questions you plan to investigate during your PhD and connect them directly to specific labs and professors at the target department.',
      },
    ],
    prefill: {
      program: 'Ph.D. in Computer Science (Machine Learning & Reasoning)',
      university: 'Target University',
      interests:
        'Sample-efficient reasoning, uncertainty calibration, and mechanistic interpretability in foundation models',
      background:
        'Undergraduate/Master’s research on representation learning, ablation studies on out-of-distribution generalization, and statistical learning theory',
      why:
        'Alignment with specific faculty labs working on trustworthy ML and scalable inference, along with collaborative interdisciplinary AI groups',
      goals:
        'Conduct foundational ML research in an academic or industrial research lab and mentor future researchers',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: Ph.D. in Computer Science
Institution: [Target University]

My research goal is to build [specific capability, e.g., reliable and sample-efficient reasoning systems] that remain robust under [specific challenge, e.g., distribution shift and limited supervision]. While current [field, e.g., foundation models] achieve strong benchmark performance, they frequently fail when [concrete limitation you observed in your research]. Through a Ph.D. in Computer Science at [Target University], I aim to develop principled algorithms that address this limitation from both theoretical and empirical perspectives.

During my [undergraduate / Master’s] studies at [Your Institution], I investigated [Problem 1] under the supervision of [Advisor Name]. Existing approaches typically assumed [limiting assumption], which caused [failure mode or bottleneck]. To address this, I independently designed and implemented [your core methodological contribution]. A key technical challenge was [specific challenge, e.g., gradient instability / noisy supervision / memory overhead], which I resolved by [your solution]. Across [benchmark/dataset], this approach improved [metric] by [X%] over [baseline], resulting in [paper / workshop submission / technical report / open-source release].

To broaden my perspective on [complementary angle], I subsequently worked on [Project 2] with [Collaborator/Lab]. Rather than treating [model/component] as a black box, I analyzed [theoretical property / failure case / scaling behavior] and formulated [method or experimental framework]. This experience taught me how to isolate confounding variables through controlled ablations and translate empirical observations into testable hypotheses.

Looking ahead, I am excited to investigate two interconnected questions during my doctoral studies: (1) [Open Research Question 1], and (2) [Open Research Question 2]. Answering these questions requires bridging [Methodology A] with [Methodology B], which makes [Target University] an ideal environment for my Ph.D.

In particular, I am eager to collaborate with Prof. [Professor A], whose recent work on [specific paper or topic] closely aligns with my interest in [shared topic], as well as Prof. [Professor B], whose research on [specific topic] complements my background in [your strength]. With my foundation in [core skills/research], I am prepared to contribute immediately to the [Lab/Group Name] community and pursue a career advancing [long-term academic or research lab goal].`,
  },
  {
    id: 'cs-phd-systems',
    title: 'CS PhD — Distributed Systems, Compilers & Security',
    track: 'PhD Research',
    subfield: 'Systems & Security',
    targetLength: '~900 words · 1.5–2 pages',
    tag: 'SYSTEMS TRACK',
    summary:
      'Tailored for Systems, Networking, Databases, OS, and Security applicants. Centers on architectural trade-offs, bottlenecks, latency/throughput measurements, and real artifacts.',
    keyTips: [
      'Quantify engineering and research outcomes: tail latency (p99), throughput, memory footprint, or verified vulnerability classes.',
      'Explain the design trade-offs you rejected—systems reviewers value why you chose Architecture X over Alternative Y.',
      'Mention open-source artifacts, kernel/compiler patches, or production-scale workloads you tested on.',
    ],
    structure: [
      {
        step: '01',
        heading: 'Systems Problem & Core Thesis (~120 words)',
        guidance:
          'Frame the systems bottleneck (e.g., tail-latency amplification, disaggregated memory scheduling, isolation overhead) and your motivation to study it at the PhD level.',
      },
      {
        step: '02',
        heading: 'Flagship System / Artifact Built (~320 words)',
        guidance:
          'Describe the system you architected, the bottleneck you profiled, the key design trade-off, and quantitative benchmark wins.',
      },
      {
        step: '03',
        heading: 'Second Research / Engineering Investigation (~220 words)',
        guidance:
          'Showcase depth across another systems layer (e.g., verification, compiler passes, hardware-software co-design, or threat modeling).',
      },
      {
        step: '04',
        heading: 'Target Systems Group & Faculty Alignment (~220 words)',
        guidance:
          'Connect your background to 2–3 systems/security faculty and describe what systems you want to build next.',
      },
    ],
    prefill: {
      program: 'Ph.D. in Computer Science (Systems & Networking)',
      university: 'Target University',
      interests:
        'Low-latency distributed storage, hardware-software co-design, and formal verification for fault-tolerant cloud systems',
      background:
        'Built and benchmarked concurrent runtime components in C++/Rust, profiled p99 tail latency bottlenecks, and authored systems evaluations',
      why:
        'Strong systems research culture, open-source artifact infrastructure, and faculty expertise in distributed consensus and OS design',
      goals:
        'Lead next-generation systems research in academia or core infrastructure labs',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: Ph.D. in Computer Science
Institution: [Target University]

Modern computing infrastructure increasingly relies on [target domain, e.g., distributed ML clusters / serverless runtimes / trusted execution environments], where performance and correctness depend on resolving subtle interactions across software and hardware layers. My research focuses on designing [core systems goal, e.g., predictable, fault-tolerant systems] that eliminate [specific bottleneck] without sacrificing [safety / programmability / isolation]. I am applying to the Computer Science Ph.D. program at [Target University] to build principled systems grounded in rigorous measurement and implementation.

My primary systems research began in [Lab / Course / Internship] with [Advisor/Mentor], where we examined [specific bottleneck, e.g., lock contention and p99 tail-latency spikes in distributed KV stores]. Profiling existing implementations revealed that [root cause diagnosed via tracing/profiling]. To overcome this, I architected [System Name] in [C++ / Rust / Go], introducing [key design mechanism] while avoiding the complexity of [alternative trade-off]. Evaluated across [cluster size / realistic workload], [System Name] reduced [latency/overhead metric] by [X%] and improved throughput by [Y×] compared to [baseline system].

In a complementary project on [Second Area, e.g., static analysis / eBPF tracing / secure enclaves], I investigated [problem statement]. Because [constraint, e.g., dynamic instrumentation introduced unacceptable overhead], I designed [lightweight mechanism or compiler pass] that preserved [invariant/property] across [test suite or real-world codebase]. Through debugging subtle concurrency races and building reproducible benchmarks, I learned how critical end-to-end measurement is to validating systems hypotheses.

At [Target University], I hope to explore [Future Research Direction 1, e.g., deterministic scheduling for heterogeneous accelerators] and [Future Research Direction 2]. I am particularly drawn to Prof. [Professor A]’s recent system [Project Name], which demonstrates [key insight], and Prof. [Professor B]’s work on [topic]. With my background in low-level implementation, performance profiling, and empirical systems evaluation, I look forward to building impactful open-source systems research in your department.`,
  },
  {
    id: 'cs-phd-theory',
    title: 'CS PhD — Theory of Computation & Algorithms',
    track: 'PhD Research',
    subfield: 'Theory & Algorithms',
    targetLength: '~800–950 words · 1.5–2 pages',
    tag: 'THEORY TRACK',
    summary:
      'Built for Theoretical Computer Science, Algorithms, Cryptography, and Formal Verification applicants. Highlights proof techniques, reductions, and mathematical maturity.',
    keyTips: [
      'Use crisp mathematical language: clearly distinguish upper bounds, hardness reductions, and open conjectures.',
      'Even unpublished manuscripts or reading-course proofs carry strong weight if you explain the core proof barrier you overcame.',
      'Avoid vague adjectives; state exact problem models (e.g., streaming, online with advice, sublinear-time, differential privacy).',
    ],
    structure: [
      {
        step: '01',
        heading: 'Theoretical Focus & Motivation (~110 words)',
        guidance:
          'Define the subarea (e.g., approximation algorithms, fine-grained complexity, cryptography) and why its mathematical structure fascinates you.',
      },
      {
        step: '02',
        heading: 'Main Theoretical Result & Proof Insight (~300 words)',
        guidance:
          'State the problem model, why standard techniques failed, and the key proof idea/reduction you developed.',
      },
      {
        step: '03',
        heading: 'Supporting Research / Advanced Coursework (~200 words)',
        guidance:
          'Describe a second theoretical project, REU, or graduate seminar reading work showing mathematical breadth.',
      },
      {
        step: '04',
        heading: 'Open Questions & Theory Group Fit (~200 words)',
        guidance:
          'Identify concrete open theoretical questions and match them to faculty in the target theory group.',
      },
    ],
    prefill: {
      program: 'Ph.D. in Computer Science (Theoretical Computer Science)',
      university: 'Target University',
      interests:
        'Approximation and online algorithms, sublinear-time property testing, and algorithmic game theory',
      background:
        'Undergraduate thesis proving improved competitive ratios / hardness reductions, graduate coursework in randomized algorithms and complexity theory',
      why:
        'Renowned theory faculty working on optimization, complexity barriers, and interactive seminars',
      goals:
        'Pursue an academic research career proving foundational algorithmic bounds and mentoring students',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: Ph.D. in Computer Science
Institution: [Target University]

What draws me to Theoretical Computer Science is the ability to formalize messy computational phenomena and establish sharp boundaries between what is efficiently solvable and what is inherently intractable. My research interests center on [specific theory subarea, e.g., approximation algorithms, fine-grained complexity, and learning-augmented online optimization]. I am applying to the Ph.D. program at [Target University] to investigate foundational questions in [subarea] and contribute rigorous algorithmic and complexity-theoretic tools.

My primary research experience began under Prof. [Advisor Name] at [Your Institution], where we studied [exact problem name and model]. Prior work had established [known upper/lower bound], leaving a gap of [specific gap]. Standard [technique, e.g., LP rounding / potential-function analysis] broke down because [structural obstacle]. By introducing [key mathematical insight, e.g., a randomized rounding coupling / dual-fitting charging scheme], I proved [main theorem: improved bound or reduction], narrowing the gap to [result]. Working through the proof refinements taught me how to isolate the true combinatorial bottleneck behind an algorithmic barrier.

In parallel, through [second project / REU / independent reading under Prof. Name], I explored [second theory topic, e.g., streaming lower bounds via communication complexity]. Investigating [specific conjecture or lemma] deepened my fluency with [probabilistic method / spectral graph theory / cryptographic reductions] and strengthened my ability to communicate formal arguments cleanly.

During my Ph.D., I am eager to examine [Open Problem 1] and explore connections between [Area A] and [Area B]. [Target University] stands out for its vibrant theory group: Prof. [Professor A]’s work on [specific paper/topic] directly relates to the structural barriers I encountered in my thesis, and Prof. [Professor B]’s research on [topic] offers an exciting complementary lens. I hope to contribute my mathematical preparation and persistence to advancing theoretical computer science in your group.`,
  },
  {
    id: 'cs-phd-hci',
    title: 'CS PhD — Human-Computer Interaction & Social Computing',
    track: 'PhD Research',
    subfield: 'HCI & Social Computing',
    targetLength: '~950 words · 2 pages',
    tag: 'HCI & DESIGN',
    summary:
      'Designed for HCI, CSCW, Accessibility, and Human-AI Interaction candidates. Balances technical prototyping with rigorous user-study methodology and empirical findings.',
    keyTips: [
      'Show the closed loop: Human need / qualitative insight -> System design -> Controlled evaluation / field deployment.',
      'Specify your methodological toolkit (mixed-methods studies, thematic coding, controlled A/B lab studies, accessibility audits).',
      'Highlight how human findings changed the technical architecture—not just UI polish.',
    ],
    structure: [
      {
        step: '01',
        heading: 'Human-Centered Computing Vision (~120 words)',
        guidance:
          'State the human-technology gap you care about (e.g., accessible learning tools, transparent human-AI collaboration) and why HCI research is the lens to solve it.',
      },
      {
        step: '02',
        heading: 'Formative Study + Interactive System (~320 words)',
        guidance:
          'Walk through one end-to-end HCI project: formative interviews/observations -> interactive prototype built -> empirical user evaluation results.',
      },
      {
        step: '03',
        heading: 'Second Study / Interdisciplinary Collaboration (~220 words)',
        guidance:
          'Demonstrate versatility across qualitative/quantitative methods or domain partnerships (education, healthcare, accessibility).',
      },
      {
        step: '04',
        heading: 'PhD Directions & Lab Fit (~220 words)',
        guidance:
          'Propose future socio-technical systems you want to study and name specific HCI faculty and labs.',
      },
    ],
    prefill: {
      program: 'Ph.D. in Computer Science (Human-Computer Interaction)',
      university: 'Target University',
      interests:
        'Human-AI co-creation, educational technology, and inclusive interfaces for non-native English learners',
      background:
        'Designed and built interactive web prototypes, conducted IRB-approved mixed-methods user studies with thematic coding and statistical evaluation',
      why:
        'Interdisciplinary HCI group combining interactive systems engineering with qualitative and quantitative user research',
      goals:
        'Design equitable, human-centered AI tools in academia or applied research labs',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: Ph.D. in Computer Science (HCI)
Institution: [Target University]

As AI-powered tools become embedded in [domain, e.g., education, creative work, or accessibility], technical capability alone rarely guarantees human utility. My research sits at the intersection of [Human-Computer Interaction and Interactive AI], focusing on how to design interfaces that preserve [user agency / transparency / accessibility] for [target community]. Through a Ph.D. at [Target University], I aim to build and empirically evaluate socio-technical systems that empower real users.

In my primary research project with [Advisor/Lab], I investigated [specific user challenge] experienced by [user population]. Rather than jumping directly to implementation, I first conducted [formative interviews / contextual inquiry with N participants], identifying [key behavioral insight]. Guided by these findings, I engineered [System Name] using [tech stack], introducing [novel interaction mechanism]. In a follow-up [within-subjects / field] study with [N] participants, [System Name] improved [task outcome / comprehension / confidence metric] (p < [value]) while revealing nuanced trade-offs around [qualitative finding].

To deepen my empirical toolkit, I also contributed to [Project 2] examining [topic, e.g., algorithmic transparency / collaborative workflows]. Using [mixed-methods analysis / thematic coding / log telemetry], I learned how subtle interface affordances shape user trust and over-reliance—insights that continue to guide how I scope research prototypes.

At [Target University], I want to investigate [Future HCI Research Question 1] and design adaptive interfaces for [Future Context 2]. I am particularly inspired by Prof. [Professor A]’s work on [paper/system] in the [Lab Name] and Prof. [Professor B]’s research on [topic]. My combined experience in full-stack prototyping and empirical user evaluation prepares me to contribute thoughtfully to your HCI community.`,
  },
  {
    id: 'cs-ms-research',
    title: 'MS in Computer Science — Research / Thesis & Industry Pivot',
    track: 'Master’s Research',
    subfield: 'MS / Coursework Track',
    targetLength: '~750–900 words · 1.5 pages',
    tag: 'MS ADMISSIONS',
    summary:
      'Ideal for Master’s applicants (and software engineers pivoting back into graduate school or PhD-prep). Connects technical rigor in engineering or coursework to focused graduate goals.',
    keyTips: [
      'Master’s admissions committees value clear specialization (1–2 tracks) over trying to mention every CS subfield.',
      'If coming from industry, frame production engineering challenges as research questions (scalability, reliability, model drift).',
      'Explain clearly why a Master’s degree—not self-study or another job—is essential for your next step.',
    ],
    structure: [
      {
        step: '01',
        heading: 'Career Trajectory & Specialization Focus (~110 words)',
        guidance:
          'Summarize your academic/professional foundation and the exact graduate specialization you are targeting.',
      },
      {
        step: '02',
        heading: 'Academic & Capstone Technical Depth (~260 words)',
        guidance:
          'Highlight your strongest undergraduate capstone, thesis, or coursework project with measurable engineering/research outcomes.',
      },
      {
        step: '03',
        heading: 'Applied Engineering / Internship Impact (~220 words)',
        guidance:
          'Translate industry or lab experience into problem-solving maturity and identify the theoretical/research gaps motivating your MS.',
      },
      {
        step: '04',
        heading: 'Why This MS Program & Post-MS Goals (~200 words)',
        guidance:
          'Name specific graduate courses, labs, or thesis tracks at the university and connect them to your career trajectory.',
      },
    ],
    prefill: {
      program: 'M.Sc. in Computer Science',
      university: 'Target University',
      interests:
        'Applied machine learning systems, scalable backend architecture, and data-intensive computing',
      background:
        'B.Sc. in Computer Science & Engineering with capstone implementation, internships, and production software delivery',
      why:
        'Rigorous graduate curriculum, thesis research options, and specialized labs matching my technical goals',
      goals:
        'Lead R&D engineering teams or transition into doctoral research in scalable AI systems',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: M.Sc. in Computer Science
Institution: [Target University]

Building [real-world system or capstone project] showed me that the hardest engineering challenges quickly turn into fundamental computer science questions. After completing my [Bachelor’s degree in CSE] at [Your Institution] and working on [key project/role], I am applying to the M.Sc. in Computer Science program at [Target University] to deepen my theoretical foundation and specialize in [Specialization, e.g., AI Systems and Distributed Computing].

During my undergraduate studies, my capstone project focused on [Project Title], where I designed [architecture / algorithm] to solve [problem]. Facing [technical constraint, e.g., high inference latency / noisy data], I evaluated [Approach A vs. Approach B], ultimately implementing [solution] and achieving [measurable metric]. Alongside coursework in [Algorithms, Operating Systems, Databases, Machine Learning], this project taught me how to reason rigorously from first principles before writing code.

Subsequently, as a [Software Engineering Intern / Research Assistant] at [Organization], I worked on [production system or research pipeline]. While optimizing [specific component], I encountered [open technical limitation, e.g., trade-offs between throughput and consistency / model drift under real-world traffic]. Solving these problems at scale convinced me that I need structured graduate-level training in [specific advanced topics] rather than ad-hoc tooling alone.

The M.Sc. program at [Target University] aligns closely with these goals. I am particularly excited to take graduate courses such as [Course 1] and [Course 2], and to explore [thesis / directed research] with faculty such as Prof. [Professor Name] in [Lab/Area]. Upon completing my Master’s degree, I plan to [target career outcome: architect high-reliability AI systems in industry R&D / pursue Ph.D. research].`,
  },
  {
    id: 'sop-industry-pivot',
    title: 'SOP — Non-Traditional / Industry-to-Research Transition',
    track: 'Industry Pivot',
    subfield: 'Industry-to-Grad Pivot',
    targetLength: '~850–950 words · 2 pages',
    tag: 'CAREER PIVOT',
    summary:
      'Modeled on successful CS-SOP profiles from applicants who transitioned from industry engineering or adjacent STEM majors into top CS graduate programs.',
    keyTips: [
      'Own your trajectory positively: explain what unique perspective your prior domain or engineering years bring to CS research.',
      'Provide concrete proof of CS readiness (open-source contributions, independent research papers, self-built systems, or bridge coursework).',
      'Connect past domain experience directly to a compelling future research niche.',
    ],
    structure: [
      {
        step: '01',
        heading: 'Origin Story & Pivot Thesis (~130 words)',
        guidance:
          'Briefly explain your original background and the decisive technical problem that pulled you toward Computer Science research.',
      },
      {
        step: '02',
        heading: 'Proof of CS & Research Readiness (~280 words)',
        guidance:
          'Highlight concrete technical/research work you initiated (independent projects, research collaborations, or quantitative modeling) to bridge into CS.',
      },
      {
        step: '03',
        heading: 'Transferable Strengths from Industry/Adjacent Field (~220 words)',
        guidance:
          'Show how domain expertise or production discipline makes you a sharper researcher than a typical applicant.',
      },
      {
        step: '04',
        heading: 'Program Fit & Long-Term Impact (~220 words)',
        guidance:
          'Connect your interdisciplinary edge to faculty labs at the target department.',
      },
    ],
    prefill: {
      program: 'M.Sc. / Ph.D. in Computer Science',
      university: 'Target University',
      interests:
        'Interdisciplinary computing, applied ML reliability, and domain-specific software systems',
      background:
        'Industry engineering / STEM analytical training paired with independent CS research projects and open-source technical contributions',
      why:
        'Collaborative cross-disciplinary labs welcoming applied engineering maturity alongside formal CS theory',
      goals:
        'Bridge rigorous computer science research with high-stakes real-world domain deployments',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: [M.Sc. / Ph.D.] in Computer Science
Institution: [Target University]

My path to Computer Science began in [Prior Discipline / Industry Role], where I repeatedly encountered [domain bottleneck] that existing off-the-shelf software could not solve. Rather than treating computing merely as an auxiliary tool, I found myself increasingly drawn to the underlying algorithmic and systems questions—motivating my transition into formal graduate research in [Target CS Subfield] at [Target University].

To build a rigorous computer science foundation, I proactively undertook [independent research with Prof. Name / advanced CS coursework in Algorithms, Systems, and ML / open-source systems development]. In [Flagship CS Project], I tackled [specific CS problem] by designing [method or architecture]. Overcoming [technical obstacle] taught me how to formulate formal abstractions, benchmark competing baselines, and validate claims rigorously—demonstrating my readiness for graduate-level CS work.

At the same time, my [X years in industry / background in prior field] gives me a distinct research perspective. Having seen how [models/systems] fail under real-world operational constraints such as [latency, data scarcity, user trust, or regulatory edge cases], I ask research questions grounded in tangible impact while appreciating the discipline of reproducible engineering.

At [Target University], I hope to combine this practical rigor with deep theoretical inquiry in [Target Research Area]. I am especially drawn to Prof. [Professor A]’s research on [topic] and the interdisciplinary work in [Lab Name]. Following graduate study, I aim to advance [long-term research or R&D vision] at the intersection of Computer Science and [domain/impact area].`,
  },
  {
    id: 'cs-ms-data-nlp',
    title: 'CS / Data Science MS — NLP, LLMs & Applied Analytics',
    track: 'Master’s Research',
    subfield: 'Data Science & NLP',
    targetLength: '~750–900 words · 1.5–2 pages',
    tag: 'CS-SOP CORE',
    sourceUrl: CS_SOP_NOTION_URL,
    sourceLabel: 'CS-SOP Notion Archive',
    summary:
      'Tailored for Data Science and NLP Master’s applicants. Balances statistical modeling, retrieval/LLM evaluation, and domain-specific data engineering.',
    keyTips: [
      'Highlight data quality, evaluation metrics (F1, BLEU, human eval), and error analysis rather than just model names.',
      'Explain why you need graduate-level coursework in statistical learning, NLP, or causal inference.',
      'Connect your past projects to 2 specific labs or faculty members at the target university.',
    ],
    structure: [
      { step: '01', heading: 'Analytical Motivation', guidance: 'A concrete data or language problem that sparked your interest.' },
      { step: '02', heading: 'Flagship NLP / Data Project', guidance: 'Dataset design, modeling choices, and quantitative evaluation.' },
      { step: '03', heading: 'Curriculum & Faculty Fit', guidance: 'Specific courses, labs, and capstone opportunities.' },
      { step: '04', heading: 'Career Trajectory', guidance: 'Applied scientist, ML engineer, or PhD preparation goals.' },
    ],
    prefill: {
      program: 'M.S. in Data Science / Natural Language Processing',
      university: '[Target University]',
      interests: 'Natural Language Processing, Retrieval-Augmented Generation, Evaluation & Alignment',
      background: 'Built end-to-end NLP pipelines, conducted error analysis on multilingual datasets, and benchmarked transformer models',
      why: 'Strong faculty in computational linguistics and hands-on data science capstone',
      goals: 'Lead applied NLP research and build reliable language technologies',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: M.S. in Data Science / NLP
Institution: [Target University]

Working with real-world text and behavioral data taught me that predictive accuracy alone rarely guarantees reliability. During [undergraduate project / internship], I observed how [specific NLP/data failure mode] degraded downstream decisions—motivating me to pursue the M.S. in [Program] at [Target University].

In my flagship project, [Project Name], I designed a pipeline for [task] using [methods]. By introducing [evaluation metric / ablation / data curation step], I improved [metric] by [X%] while identifying key edge cases in [failure mode]. This experience solidified my interest in [NLP / Statistical ML / Causal Inference].

At [Target University], I aim to deepen my theoretical foundation through courses such as [Course 1] and [Course 2], and contribute to Prof. [Professor Name]’s research on [topic]. After graduation, I plan to work as an Applied Scientist developing trustworthy, data-centric AI systems.`,
  },
  {
    id: 'cs-phd-robotics',
    title: 'CS / Robotics — Autonomous Systems, Vision & Control',
    track: 'PhD Research',
    subfield: 'Robotics & Vision',
    targetLength: '~900–1,050 words · 2 pages max',
    tag: 'CS-SOP CORE',
    sourceUrl: CS_SOP_NOTION_URL,
    sourceLabel: 'CS-SOP Notion Archive',
    summary:
      'Built for Robotics, Computer Vision, and Embodied AI applicants. Emphasizes perception-action loops, sim-to-real transfer, and hardware/simulation validation.',
    keyTips: [
      'Detail both algorithmic formulation (SLAM, MPC, RL, 3D vision) and physical/simulation testing.',
      'Mention sensor modalities, latency constraints, and failure recovery.',
      'Name specific robotics labs, testbeds, and faculty advisors.',
    ],
    structure: [
      { step: '01', heading: 'Embodied Intelligence Hook', guidance: 'Why perception-action systems in the physical world matter to you.' },
      { step: '02', heading: 'Research & Hardware Experience', guidance: '1–2 deep robotics/vision projects with metrics.' },
      { step: '03', heading: 'Lab & Advisor Alignment', guidance: 'Specific professors and robotic platforms at the target school.' },
      { step: '04', heading: 'Long-Term Vision', guidance: 'Safe, generalizable autonomous systems.' },
    ],
    prefill: {
      program: 'Ph.D. in Robotics / Computer Science',
      university: '[Target University]',
      interests: '3D Computer Vision, Sim-to-Real Transfer, Robot Learning & Control',
      background: 'Developed perception and control pipelines in ROS2/Isaac Gym and validated on physical mobile manipulators',
      why: 'World-class robotics testbeds and interdisciplinary faculty in embodied AI',
      goals: 'Advance safe, adaptable autonomous robots for real-world environments',
    },
    templateText: `STATEMENT OF PURPOSE

Applicant: [Your Full Name]
Target Program: Ph.D. in Robotics / Computer Science
Institution: [Target University]

Bridging perception and physical action remains one of the most compelling challenges in computing. While working on [robotic platform / vision system], I saw firsthand how brittle sim-to-real assumptions become under real-world sensor noise—driving my goal to pursue a Ph.D. at [Target University].

In [Research Project], I developed [perception/control method] to address [specific bottleneck]. Tested across [simulation + hardware setup], the approach reduced [error/latency] by [X%]. Through this work, I learned to debug across the full stack—from mathematical formulation to real-time C++/ROS2 deployment.

I am eager to join Prof. [Professor Name]’s group at [Target University] to investigate [specific research direction], leveraging [Lab Name]’s [hardware/testbed]. Long term, I aim to lead research on reliable embodied intelligence.`,
  },
  {
    id: 'cover-letter-research',
    title: 'Graduate Research / Lab Position Cover Letter',
    track: 'Cover Letter',
    subfield: 'Cover Letter',
    targetLength: '~300–400 words · 1 page',
    tag: 'COVER LETTER',
    sourceUrl: 'https://capd.mit.edu/resources/cover-letters/',
    sourceLabel: 'MIT CAPD Cover Letter Guide',
    summary:
      'Concise, high-impact cover letter for contacting professors, research labs, or applying to research assistantships and fellowships.',
    keyTips: [
      'Open with the exact position/lab and a specific paper or project of theirs that connects to your work.',
      'Keep it to 3–4 short paragraphs on a single page.',
      'Quantify your technical and research contributions clearly.',
    ],
    structure: [
      { step: '01', heading: 'Salutation & Hook', guidance: 'State the role/lab and why their recent work resonates.' },
      { step: '02', heading: 'Relevant Research Fit', guidance: '1–2 concrete projects matching the lab’s methodology.' },
      { step: '03', heading: 'Value & Closing', guidance: 'Express enthusiasm for an interview and reference attached CV.' },
    ],
    prefill: {
      program: 'Graduate Research Assistant / Lab Position',
      university: '[Target University / Lab Name]',
      interests: 'Research collaboration, experimental validation, and software engineering',
      background: '2 years of undergraduate research, Python/PyTorch systems, and published/submitted workshop paper',
      why: 'Direct alignment with the lab’s recent publications and open-source benchmarks',
      goals: 'Contribute immediately to ongoing experiments and co-author impactful research',
    },
    templateText: `COVER LETTER

[Your Full Name]
[Your Email] | [Your Phone] | [GitHub / Portfolio Link]
[Date]

Dear Prof. [Last Name] / Hiring Committee,

I am writing to express my strong interest in the [Research Assistant / PhD / Lab Position] in [Lab Name] at [University/Organization]. Having closely followed your group’s recent work on [specific paper or topic], I am excited by the opportunity to contribute my background in [your core skill/research area].

During my [degree/role] at [Current Institution], I worked on [Project Name], where I [designed/implemented/evaluated] [method/system] and achieved [quantifiable result]. This experience strengthened my proficiency in [tools/languages] and taught me how to run rigorous, reproducible experiments.

I would welcome the opportunity to discuss how my skills align with [Lab Name]’s upcoming projects. Thank you for your time and consideration; my CV is attached for your review.

Sincerely,
[Your Full Name]`,
  },
  {
    id: 'cover-letter-tech',
    title: 'Software Engineering / Tech Internship Cover Letter',
    track: 'Cover Letter',
    subfield: 'Cover Letter',
    targetLength: '~300–400 words · 1 page',
    tag: 'COVER LETTER',
    sourceUrl: 'https://careerservices.fas.harvard.edu/resources/create-a-strong-resume-and-cover-letter/',
    sourceLabel: 'Harvard FAS Cover Letter Guide',
    summary:
      'Action-oriented cover letter for software engineering, data science, or product internships and new-grad roles.',
    keyTips: [
      'Mirror key technical requirements from the job description without repeating your resume verbatim.',
      'Highlight shipping velocity, system reliability, or measurable user/performance impact.',
      'End with a confident, polite call to action.',
    ],
    structure: [
      { step: '01', heading: 'Role & Company Fit', guidance: 'Name the exact role and what excites you about their product.' },
      { step: '02', heading: 'Engineering Impact', guidance: 'Highlight 1–2 shipped projects with metrics.' },
      { step: '03', heading: 'Teamwork & Closing', guidance: 'Show collaboration skills and readiness to contribute.' },
    ],
    prefill: {
      program: 'Software Engineering Intern / New Grad',
      university: '[Target Company]',
      interests: 'Full-stack engineering, distributed systems, and scalable user-facing products',
      background: 'Built TypeScript/React and Python/Node.js applications, improved API latency by 35%',
      why: 'Admire the company’s engineering culture and high-scale product challenges',
      goals: 'Deliver reliable production code and learn from senior engineers',
    },
    templateText: `COVER LETTER

[Your Full Name]
[Your Email] | [LinkedIn / GitHub]
[Date]

Dear Hiring Team at [Company Name],

I am excited to apply for the [Role Title] position at [Company Name]. As a [Computer Science student / engineer] passionate about building reliable, user-centric software, I have long admired [Company Name]’s work on [specific product or engineering challenge].

In my recent project, [Project / Internship Name], I architected [feature/system] using [Tech Stack], reducing [latency/errors] by [X%] and serving [Y users]. Collaborating in an agile team taught me the importance of clean abstractions, automated testing, and clear communication.

I am eager to bring this engineering discipline and problem-solving mindset to [Company Name]. Thank you for considering my application.

Best regards,
[Your Full Name]`,
  },
  {
    id: 'cv-academic-research',
    title: 'Academic & Research CV (PhD / Master’s Applications)',
    track: 'Academic CV',
    subfield: 'Academic CV',
    targetLength: '1–2 pages · Reverse chronological',
    tag: 'ACADEMIC CV',
    sourceUrl: 'https://www.overleaf.com/latex/templates/tagged/cv',
    sourceLabel: 'Overleaf Academic CV Templates',
    summary:
      'Structured academic Curriculum Vitae highlighting education, publications, research experience, teaching, awards, and technical skills.',
    keyTips: [
      'Put Education and Research Experience at the top; list publications in consistent citation format.',
      'Use strong action verbs and quantify outcomes (e.g., "Reduced inference latency by 40%").',
      'Keep formatting clean, scannable, and free of decorative graphics.',
    ],
    structure: [
      { step: '01', heading: 'Header & Education', guidance: 'Contact links, degrees, GPA, and relevant coursework.' },
      { step: '02', heading: 'Publications & Research', guidance: 'Papers, preprints, and research assistantships.' },
      { step: '03', heading: 'Projects, Teaching & Honors', guidance: 'Technical projects, TA roles, scholarships, and skills.' },
    ],
    prefill: {
      program: 'Ph.D. / M.S. Academic CV',
      university: '[Current University]',
      interests: 'Machine Learning, Systems, Academic Research & Teaching',
      background: 'B.Sc. in Computer Science (CGPA 3.85/4.00), Undergraduate Researcher, Teaching Assistant',
      why: 'Comprehensive academic record formatted for graduate admissions committees',
      goals: 'Secure admission and funding for graduate research',
    },
    templateText: `CURRICULUM VITAE

[YOUR FULL NAME]
[Email] | [Phone] | [Google Scholar / GitHub / Personal Website]

EDUCATION
[Target/Current University] — B.Sc. in Computer Science & Engineering (2022–2026)
• GPA: [X.XX / 4.00] | Honours: [Dean's List / Scholarship]
• Relevant Coursework: Algorithms, Operating Systems, Machine Learning, Databases

RESEARCH EXPERIENCE
Undergraduate Research Assistant — [Lab Name], [University] (2024–Present)
• Investigated [research topic] under Prof. [Name], designing [method/architecture].
• Achieved [X% improvement] over baseline on [benchmark]; co-authored [paper/preprint].

PUBLICATIONS & PREPRINTS
• [Authors]. "[Paper Title]." [Venue / Workshop / arXiv], [Year].

TECHNICAL SKILLS
• Languages: Python, TypeScript, C++, SQL
• Frameworks & Tools: PyTorch, React, Docker, Git, Linux

TEACHING & LEADERSHIP
• Teaching Assistant — [Course Name] ([Semester/Year]): Led lab sessions for [N] students.`,
  },
  {
    id: 'cv-industry-tech',
    title: 'Industry & Tech Resume / CV (ATS-Friendly)',
    track: 'Academic CV',
    subfield: 'Academic CV',
    targetLength: '1 page · Concise & metric-driven',
    tag: 'TECH CV',
    sourceUrl: 'https://careerservices.fas.harvard.edu/resources/create-a-strong-resume-and-cover-letter/',
    sourceLabel: 'Harvard Resume & CV Guide',
    summary:
      'Single-page, ATS-friendly industry CV focused on measurable engineering impact, internships, and production projects.',
    keyTips: [
      'Follow the Google XYZ formula: "Accomplished [X] as measured by [Y], by doing [Z]."',
      'Keep strictly to 1 page for early-career / internship roles.',
      'Group skills logically (Languages, Frameworks, Cloud/Tools).',
    ],
    structure: [
      { step: '01', heading: 'Header & Summary', guidance: 'Name, links, and 2-line target role summary.' },
      { step: '02', heading: 'Experience & Projects', guidance: 'Bullet points with quantifiable metrics.' },
      { step: '03', heading: 'Education & Skills', guidance: 'Degree, graduation date, and categorized tech stack.' },
    ],
    prefill: {
      program: 'Software Engineer / ML Engineer CV',
      university: '[Current University]',
      interests: 'Full-Stack Development, Cloud Infrastructure, Applied AI',
      background: 'Software Engineering Intern, built 3 production web apps, solved 300+ algorithmic problems',
      why: 'Clean, scannable 1-page format optimized for technical recruiters',
      goals: 'Land a software engineering or applied AI role',
    },
    templateText: `CURRICULUM VITAE

[YOUR FULL NAME]
[Email] | [LinkedIn] | [GitHub] | [Portfolio]

EXPERIENCE
Software Engineering Intern — [Company Name] ([Dates])
• Built [feature/service] using [React / Node.js / Python], improving [metric] by [X%].
• Automated [workflow/testing], cutting deployment time from [A] to [B].

PROJECTS
[Project Name] — [Tech Stack]
• Engineered [core functionality] supporting [N] concurrent users with [latency/uptime].

EDUCATION
[University Name] — B.Sc. in Computer Science (Expected [Month Year])

TECHNICAL SKILLS
• Languages: TypeScript, Python, Java, SQL
• Frameworks & Cloud: React, Next.js, Node.js, PostgreSQL, Docker, AWS`,
  },
  {
    id: 'ps-scholarship-uk-eu',
    title: 'Personal Statement — Chevening / Erasmus / UK Master’s',
    track: 'Personal Statement',
    subfield: 'Personal Statement',
    targetLength: '~500–800 words · Narrative & impact',
    tag: 'PERSONAL STATEMENT',
    sourceUrl: 'https://www.ucas.com/applying/applying-to-university/writing-your-personal-statement',
    sourceLabel: 'UCAS Personal Statement Guide',
    summary:
      'Designed for UK/European Master’s programs and competitive scholarships (Chevening, Erasmus Mundus, Commonwealth). Balances academic motivation, leadership, and societal impact.',
    keyTips: [
      'Show clear leadership, initiative, and community/industry impact—not just grades.',
      'Explain why this specific country/program is essential for your post-study goals.',
      'Use concrete personal stories rather than abstract clichés.',
    ],
    structure: [
      { step: '01', heading: 'Personal Motivation', guidance: 'The defining experience that shaped your purpose.' },
      { step: '02', heading: 'Academic & Leadership Proof', guidance: '2 concrete examples of initiative and resilience.' },
      { step: '03', heading: 'Program Fit & Future Impact', guidance: 'How the degree empowers your contribution back home or globally.' },
    ],
    prefill: {
      program: 'M.Sc. in Computer Science / Global Scholarship',
      university: '[Target UK/EU University]',
      interests: 'AI for Social Good, Educational Technology, Ethical Computing',
      background: 'Led university coding bootcamp for 120+ students and built accessible learning tools',
      why: 'International cohort, policy-tech intersection, and global alumni network',
      goals: 'Scale equitable digital education and AI literacy initiatives',
    },
    templateText: `PERSONAL STATEMENT

Applicant: [Your Full Name]
Program / Scholarship: [Target Program / Scholarship]

Growing up in [Context/City], I witnessed how unequal access to [education/technology/healthcare] limits human potential. That realization turned my curiosity about computing into a commitment to building accessible, human-centered technology.

Academically, my [degree] in [Field] gave me a strong foundation in [core subjects]. Beyond the classroom, I founded/led [Initiative/Club], mentoring [N] peers and organizing [event/project] that resulted in [measurable impact]. These experiences taught me how to lead diverse teams under real constraints.

Pursuing [Target Program] at [Target University] will equip me with [specific skills/perspectives] from world-leading faculty. Following graduation, I aim to [concrete 3–5 year impact goal], bridging technical innovation with lasting community benefit.`,
  },
  {
    id: 'ps-diversity-holistic',
    title: 'Personal Statement — Holistic / Diversity & Resilience Essay',
    track: 'Personal Statement',
    subfield: 'Personal Statement',
    targetLength: '~500–700 words · 1–1.5 pages',
    tag: 'PERSONAL STATEMENT',
    sourceUrl: 'https://grad.berkeley.edu/admissions/apply/statement-purpose/',
    sourceLabel: 'UC Berkeley Personal Statement Guide',
    summary:
      'For US graduate applications requiring a Personal History / Diversity Statement alongside the Statement of Purpose. Focuses on background, resilience, mentorship, and community.',
    keyTips: [
      'Do not repeat your technical SOP; focus on your personal journey, values, and community contributions.',
      'Highlight mentorship, outreach, or overcoming structural/personal barriers.',
      'Connect your lived perspective to how you will enrich the university community.',
    ],
    structure: [
      { step: '01', heading: 'Background & Perspective', guidance: 'Your personal journey and formative experiences.' },
      { step: '02', heading: 'Resilience & Mentorship', guidance: 'Challenges overcome and how you support others.' },
      { step: '03', heading: 'Community Contribution', guidance: 'How you will contribute to diversity and inclusion on campus.' },
    ],
    prefill: {
      program: 'Personal History / Diversity Statement',
      university: '[Target University]',
      interests: 'STEM Outreach, Inclusive Mentorship, Community Building',
      background: 'First-generation university student, mentored underrepresented peers in computing',
      why: 'Committed to fostering welcoming, collaborative research environments',
      goals: 'Promote equitable access to computing research and mentorship',
    },
    templateText: `PERSONAL STATEMENT

Applicant: [Your Full Name]
Institution: [Target University]

My journey into higher education was shaped by [personal/family/community context]. Navigating [specific challenge] early in my academic life taught me persistence, resourcefulness, and the transformative power of mentorship.

Throughout my undergraduate years, I made it a priority to pass those opportunities forward. As [mentor/organizer role], I supported [N] incoming students through [workshops/tutoring], helping them build confidence in [subject]. Seeing peers thrive reinforced my belief that excellence in research grows best in inclusive, supportive communities.

At [Target University], I look forward to contributing to [student organization / outreach program] while bringing my perspective to collaborative research.`,
  },
]
