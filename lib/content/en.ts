import type { Content, Education, ExperienceItem, Profile, Project, SkillGroup, UI } from './types';

const profile: Profile = {
  name: 'Kanagat Sauranbay',
  role: 'ML / AI Engineer',
  location: 'Almaty, Kazakhstan',
  email: 'sauranbaykanagat@gmail.com',
  github: 'https://github.com/Kanaagaat',
  linkedin: 'https://www.linkedin.com/in/kanaagaat/',
  kaggle: 'https://www.kaggle.com/kanagatsauranbay',
  languages: 'Kazakh (native), Russian (fluent), English (B2 · IELTS 6.5)',
  interests: 'Recommender systems, image retrieval, LLM agents, deep learning systems',
  offScreen: 'Music, guitar, the gym, 150+ TV series — and a professional Reels scouter on IG',
};

const projects: Project[] = [
  {
    slug: 'aura-social-map',
    title: 'Aura',
    titleAccent: 'Social Map',
    category: 'Founder & Software Engineer',
    context: 'nFactorial Incubator 2026 · Jun → Jul 2026',
    accent: 'cobalt',
    summary:
      'A social-discovery app that helps people find people and events nearby — for coffee, sport, ideas and real conversation. Built and shipped during the nFactorial Incubator 2026.',
    problem:
      'People scroll past each other instead of meeting. Aura puts people and events nearby on a map, so joining a coffee, a workout or a meetup takes one tap.',
    part:
      'Built and shipped the product across Django/DRF, PostgreSQL, React Native and React, including interest-based compatibility scoring and structured venue & profile data.',
    outcome:
      'Selected for Demo Day — 25 of 80 participants — after the intensive 8-week nFactorial Incubator. Live at myaura.city.',
    tags: ['Python', 'Django REST', 'PostgreSQL', 'React Native', 'React'],
    links: [{ label: 'MYAURA.CITY', href: 'https://myaura.city' }],
    cardVisual: {
      label: 'PRODUCT · NFACTORIAL INCUBATOR 2026',
      visual: {
        kind: 'photo',
        src: '/images/aura-laptops.jpg',
        width: 1280,
        height: 960,
        alt: 'Kanagat and two friends at a café table holding laptops; the left laptop shows the Aura landing page',
      },
    },
    meta: [
      { label: 'TIMELINE', value: 'Jun → Jul 2026' },
      { label: 'ROLE', value: 'Founder & Software Engineer' },
      { label: 'STACK', value: 'Django/DRF · PostgreSQL · React Native · React', highlight: true },
      { label: 'STATUS', value: 'Live · Demo Day (25 of 80)' },
    ],
    caseStudy: {
      problemTitle: 'Don’t scroll. Meet.',
      problem: [
        'That is Aura’s tagline. The app shows people and events nearby on a map — coffee, sport, ideas and live conversation — so meeting up becomes easier than scrolling.',
        'Constraints: an intensive 8-week incubator ending in a Demo Day, and core matching logic that should not depend on paid AI APIs.',
      ],
      roleTitle: 'Founder — and the one shipping the code',
      role: [
        'Built and shipped a production social-discovery app across Django/DRF, PostgreSQL, React Native and React.',
        'Implemented interest-based compatibility scoring with Jaccard similarity over structured user-profile signals.',
        'Structured venue and profile data — categories, vibe tags, interests and activity — for mood-based discovery.',
        'Wrote feature specifications for AI coding agents, then reviewed every change, integrated it and validated releases.',
      ],
      decisions: [
        {
          label: 'MATCHING',
          title: 'Jaccard similarity, not a paid API',
          body: 'Compatibility is scored with Jaccard similarity over structured profile signals such as interests.',
          note: 'Trade-off: simple and explainable matching that costs nothing per request.',
        },
        {
          label: 'DATA MODEL',
          title: 'Structure first, recommendations later',
          body: 'Venues and profiles carry categories, vibe tags, interests and activity — enough for mood-based discovery now and recommendation experiments later.',
        },
        {
          label: 'STACK',
          title: 'One backend, mobile and web',
          body: 'Django REST Framework and PostgreSQL on the server; React Native for mobile and React for the web.',
        },
        {
          label: 'WORKFLOW',
          title: 'Specs in, reviewed code out',
          body: 'Features were decomposed into specifications for AI coding agents. I reviewed the outputs, integrated changes and validated releases.',
        },
      ],
      figures: [
        {
          visual: {
            kind: 'photo',
            src: '/images/kanagat-nfactorial.jpg',
            width: 960,
            height: 1280,
            alt: 'Kanagat standing next to the Aura Social Map poster at nFactorial Incubator 2026',
          },
          caption: 'Fig 1 — Aura’s poster at nFactorial Incubator 2026: the map, official events and meetups nearby.',
        },
        {
          visual: {
            kind: 'photo',
            src: '/images/aura-laptops.jpg',
            width: 1280,
            height: 960,
            alt: 'Three people at a café table holding laptops; the left laptop shows the Aura landing page',
          },
          caption: 'Fig 2 — Aura’s landing page on the laptop on the left.',
        },
      ],
      resultsTitle: 'Shipped, demoed, live',
      results: [
        'Aura was selected for Demo Day — one of 25 out of 80 participants — after the intensive 8-week nFactorial Incubator.',
        'The product is live at myaura.city.',
      ],
    },
  },
  {
    slug: 'freedom-ai-residency',
    title: 'Freedom AI Residency —',
    titleAccent: 'Kaggle Selection',
    category: 'Recommendation & image retrieval',
    context: 'Selection round · 244 participants',
    accent: 'cobalt',
    summary:
      'The selection round for the Freedom AI Residency: three private Kaggle competitions — music recommendation, museum image retrieval and question answering over a 1.7 GB JSON. Placed 19th of 244.',
    problem: 'Three unrelated ML problems, ten submissions a day each, and final standings decided on hidden private leaderboards.',
    part: 'Rebuilt validation for the music recommender after working out how the test users were selected; built a DINOv2 + SSCD copy-retrieval pipeline with LoRA and triplet-trained adapters.',
    outcome: '19th of 244. Music held 0.393 from public to private; museum retrieval rose from 0.570 to 0.957.',
    tags: ['Python', 'LightGBM', 'PyTorch', 'DINOv2', 'SSCD', 'LoRA'],
    links: [{ label: 'KAGGLE', href: 'https://www.kaggle.com/kanagatsauranbay' }],
    cardVisual: {
      label: 'SELECTION ROUND · PRIVATE LEADERBOARD',
      visual: {
        kind: 'rank',
        rank: '#19',
        caption: 'OF 244 · FINAL PRIVATE LB',
        tasks: [
          { name: 'MUSIC RECOMMENDATION', score: '0.393' },
          { name: 'MUSEUM IMAGE RETRIEVAL', score: '0.957', highlight: true },
          { name: 'MLB STRUCTURED QA', score: '0.680' },
        ],
      },
    },
    meta: [
      { label: 'PLACE', value: '19th of 244' },
      { label: 'FORMAT', value: '3 private Kaggle competitions' },
      { label: 'STACK', value: 'LightGBM · PyTorch · DINOv2 · SSCD · LoRA', highlight: true },
      { label: 'BEST TASK', value: 'Museum · 0.957 private' },
    ],
    caseStudy: {
      problemTitle: 'Three tasks, ten submissions a day',
      problem: [
        'The selection round for the Freedom AI Residency was three private Kaggle competitions from different corners of ML: recommend 50 tracks to each of 1,500 music-service users, find the original artwork for 1,000 museum photos among 19,000 images, and answer 220 baseball questions from a 1.7 GB JSON.',
        'Each competition allowed ten submissions a day and the final ranking was decided on a hidden private split, so most of the work was building offline checks that could be trusted.',
      ],
      roleTitle: 'Validation, models and fusion',
      role: [
        'Music: noticed that local validation scored exactly half of the leaderboard, traced it to the test users being selected by activity (about 150+ plays in two weeks) and rebuilt validation on the same cohort.',
        'Music: six candidate sources (repeats, ALS, genre trends, co-visitation, TIFU, item graphs with ItemKNN), 24 LightGBM models and reciprocal-rank fusion of two independent branches.',
        'Museum: DINOv2-L CLS descriptors combined with SSCD, a LoRA on the last DINOv2 blocks and rank-16 adapters trained on 7,312 protected triplets.',
        'Museum: 34 copy pairs confirmed with RootSIFT and homography, added as orthogonal tags.',
        'MLB: a deterministic resolver that streams the 1.7 GB JSON with ijson and scores candidate paths with an audit trail.',
      ],
      decisions: [
        {
          label: 'VALIDATION',
          title: 'Find out how the test set was built',
          body: 'Local scores were half the public ones. Instead of a calibration constant, I reconstructed the rule behind the 1,500 test users; after that, offline scores read directly as leaderboard scores.',
        },
        {
          label: 'METRIC',
          title: 'Set selection, not ranking',
          body: 'The official metric did not count the order inside the top 50 and capped repeat listens, so models were trained for expected reward per track rather than for NDCG.',
        },
        {
          label: 'ENSEMBLES',
          title: 'Fuse ranks, not scores',
          body: 'Two branches that share only the raw data overlap by 81% in their top 50. Fusing their ranks (RRF) beat blending percentile scores: 0.393 vs 0.390.',
        },
        {
          label: 'RETRIEVAL',
          title: 'Copy detection, not semantic search',
          body: 'Finding the same artwork on a mug or in a cropped photo needs copy descriptors and geometric checks, so DINOv2 was paired with SSCD and SIFT-verified pairs: 0.570 → 0.957.',
          note: 'MLB dropped from 0.826 public to 0.680 private: with no held-out set, I tuned answers on public feedback — a lesson in leaderboard overfitting.',
        },
      ],
      figures: [
        {
          visual: {
            kind: 'flow',
            steps: ['24.8M PLAYS · 314K USERS', ['BRANCH A · 6 SOURCES · 24 LGBM', 'BRANCH B · 3 SOURCES · 4 LGBM'], 'RRF FUSION · k = 4', 'TOP-50 TRACKS · 1,500 USERS'],
            highlight: 2,
          },
          caption: 'Fig 1 — the music pipeline: two independent branches fused by reciprocal rank.',
        },
        {
          visual: {
            kind: 'bars',
            unit: 'MUSEUM · HIT@3 ON THE LEADERBOARD',
            items: [
              { label: 'DINOv2-S BASELINE', value: 0.57, display: '0.570' },
              { label: '+ ADAPTERS & LoRA', value: 0.906, display: '0.906' },
              { label: 'FINAL · PRIVATE', value: 0.957, display: '0.957', accent: true },
            ],
          },
          caption: 'Fig 2 — museum retrieval, from a raw DINOv2 baseline to the final private score.',
        },
        {
          visual: {
            kind: 'rank',
            rank: '#19',
            caption: 'OF 244 · TOTAL 2.030',
            tasks: [
              { name: 'MUSIC RECOMMENDATION', score: '0.393' },
              { name: 'MUSEUM IMAGE RETRIEVAL', score: '0.957', highlight: true },
              { name: 'MLB STRUCTURED QA', score: '0.680' },
            ],
          },
          caption: 'Fig 3 — the final private leaderboard row.',
        },
      ],
      resultsTitle: '19th of 244',
      results: [
        '19th of 244 on the final private leaderboard, with a total of 2.030 across the three tasks.',
        'Music held 0.393 from public to private and museum retrieval reached 0.957 on private, so both offline checks transferred. MLB dropped by 0.146, and I can explain exactly why.',
      ],
    },
  },
  {
    slug: 'dentalflow',
    title: 'DentalFlow —',
    titleAccent: 'AI Dental Clinic Assistant',
    category: 'AI agents',
    context: 'In development · pre-launch',
    accent: 'tangerine',
    status: 'IN DEVELOPMENT',
    summary:
      'An AI assistant that answers dental-clinic patients on WhatsApp in Russian and Kazakh — services, prices, booking, rescheduling and cancellation — with an admin panel for the clinic. In development; the landing page is live.',
    problem: 'Patients write to clinics on WhatsApp, and every question about prices, free slots and bookings lands on the front desk.',
    part: 'Built the WhatsApp MVP and the clinic admin panel, with constrained LLM tool calls, a deterministic fallback and layered prompt-injection defences.',
    outcome: 'The MVP works end to end — booking, rescheduling, cancellation and reminders inside WhatsApp. Not launched yet.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel AI SDK', 'Meta Cloud API'],
    links: [{ label: 'LANDING', href: 'https://dentalflow-five-zeta.vercel.app' }],
    cardVisual: {
      label: 'WHATSAPP · SAMPLE DIALOGUE',
      visual: {
        kind: 'chat',
        lines: [
          { from: 'user', text: 'Здравствуйте! Можно записаться на чистку в пятницу?' },
          { from: 'agent', text: 'Здравствуйте! В пятницу свободно 11:00 и 15:30. Какое время вам удобно?' },
          { from: 'user', text: '15:30' },
        ],
      },
    },
    meta: [
      { label: 'STATUS', value: 'In development · pre-launch' },
      { label: 'LANGUAGES', value: 'Russian · Kazakh' },
      { label: 'STACK', value: 'Next.js · TypeScript · PostgreSQL · Vercel AI SDK · Meta Cloud API', highlight: true },
      { label: 'CHANNEL', value: 'WhatsApp' },
    ],
    caseStudy: {
      problemTitle: 'The front desk lives in WhatsApp',
      problem: [
        'Patients message dental clinics on WhatsApp to ask what a service costs, when there is a free slot and whether they can move an appointment. Every one of those messages waits for someone at the front desk.',
        'Constraints: answers have to come from the clinic’s own prices and schedule, work in Russian and Kazakh, and one clinic must never see another clinic’s data.',
      ],
      roleTitle: 'Assistant, backend and admin panel',
      role: [
        'Built a working WhatsApp MVP with Russian/Kazakh service and price lookup, patient-aware booking, rescheduling and cancellation.',
        'Built the clinic admin panel, with multi-clinic data isolation and appointment-conflict checks.',
        'Implemented constrained LLM tool calls with a deterministic fallback.',
        'Added layered prompt-injection defences and automated WhatsApp reminder workflows.',
      ],
      decisions: [
        {
          label: 'TOOLS',
          title: 'Constrained tool calls',
          body: 'The model acts only through a fixed set of tools — services and prices, free slots, booking, rescheduling and cancellation — so answers come from the clinic’s data.',
        },
        {
          label: 'RELIABILITY',
          title: 'A deterministic fallback',
          body: 'A deterministic path sits behind the LLM, so the assistant still behaves predictably when the model can’t be relied on.',
        },
        {
          label: 'DATA',
          title: 'One app, many clinics',
          body: 'Data is isolated per clinic, and appointment-conflict checks stop two patients from getting the same slot.',
        },
        {
          label: 'SECURITY',
          title: 'Layered prompt-injection defences',
          body: 'Messages pass through normalisation, heuristics, an LLM classifier, untrusted-data handling, authorisation checks and an output guard.',
          note: 'The same layered guard protects the AI agent on this site.',
        },
      ],
      figures: [
        {
          visual: {
            kind: 'chat',
            lines: [
              { from: 'user', text: 'Здравствуйте! Можно записаться на чистку в пятницу?' },
              { from: 'agent', text: 'Здравствуйте! В пятницу свободно 11:00 и 15:30. Какое время вам удобно?' },
              { from: 'user', text: '15:30' },
              { from: 'agent', text: 'Записал вас на пятницу, 15:30. Напомню за 2 часа до приёма.' },
            ],
          },
          caption: 'Fig 1 — a sample booking dialogue in Russian (illustrative).',
        },
        {
          visual: {
            kind: 'flow',
            steps: ['WHATSAPP MESSAGE', 'META CLOUD API', 'PROMPT-INJECTION GUARD', ['LLM + CONSTRAINED TOOLS', 'DETERMINISTIC FALLBACK'], 'POSTGRESQL · ADMIN PANEL'],
            highlight: 3,
          },
          caption: 'Fig 2 — how a patient message travels through the system.',
        },
      ],
      resultsTitle: 'Where it stands',
      results: [
        'The WhatsApp MVP works end to end: Russian/Kazakh service and price lookup, patient-aware booking, rescheduling, cancellation and automated reminders.',
        'Not launched yet: the clinic admin panel with multi-clinic data isolation and appointment-conflict checks is built, and the landing page is live at dentalflow-five-zeta.vercel.app.',
      ],
    },
  },
  {
    slug: 'gradientlab',
    title: 'GradientLab',
    titleAccent: 'Autograd Engine',
    category: 'Deep learning systems',
    context: 'Personal project',
    accent: 'lime',
    summary:
      'A reverse-mode automatic differentiation engine written from scratch — no torch.autograd — and validated against PyTorch.',
    problem: 'Frameworks hide backprop behind one .backward() call. I wanted to know exactly how gradients flow.',
    part: 'Implemented dynamic computation graphs and reverse-mode backprop for broadcasting, matrix multiplication, reductions and ReLU.',
    outcome: 'Gradients validated against finite differences and PyTorch in 23 automated tests; MLP demo cut MSE from 0.726 to 0.066.',
    tags: ['Python', 'NumPy', 'PyTorch', 'pytest', 'Jupyter'],
    links: [{ label: 'GITHUB', href: 'https://github.com/Kanaagaat/GradientLab' }],
    cardVisual: {
      label: 'MLP DEMO · MEAN SQUARED ERROR',
      visual: {
        kind: 'bars',
        unit: 'MSE · LOWER IS BETTER',
        items: [
          { label: 'BEFORE TRAINING', value: 0.726, display: '0.726' },
          { label: 'AFTER TRAINING', value: 0.066, display: '0.066', accent: true },
        ],
      },
    },
    meta: [
      { label: 'TYPE', value: 'Personal project' },
      { label: 'TESTS', value: '23 automated' },
      { label: 'STACK', value: 'Python · NumPy · PyTorch · pytest · Jupyter', highlight: true },
      { label: 'DEMO', value: 'MSE 0.726 → 0.066' },
    ],
    caseStudy: {
      problemTitle: 'Backprop, without the magic',
      problem: [
        'Deep learning frameworks hide automatic differentiation behind a single call. GradientLab rebuilds it to understand exactly how gradients move through broadcasting, matrix multiplication and reductions.',
        'Constraint: no torch.autograd — PyTorch is used only to check the answers.',
      ],
      roleTitle: 'Engine, tests and demo',
      role: [
        'Implemented dynamic computation graphs and reverse-mode backpropagation.',
        'Supported broadcasting, matrix multiplication, reductions and ReLU.',
        'Validated gradients against central finite differences and PyTorch across 23 automated tests.',
        'Packaged a reproducible notebook and an MLP demo.',
      ],
      decisions: [
        {
          label: 'GRAPH',
          title: 'Dynamic computation graphs',
          body: 'The graph is built as operations run, then traversed in reverse to accumulate gradients.',
        },
        {
          label: 'OPERATIONS',
          title: 'The hard ops first',
          body: 'Broadcasting, matrix multiplication and reductions are where gradient shapes go wrong — so they were implemented and tested explicitly.',
        },
        {
          label: 'VALIDATION',
          title: 'Two independent references',
          body: 'Every gradient is checked against central finite differences and against PyTorch — 23 automated tests with pytest.',
        },
        {
          label: 'REPRODUCIBILITY',
          title: 'Notebook + MLP demo',
          body: 'A reproducible Jupyter notebook trains a small MLP end to end on the engine.',
        },
      ],
      figures: [
        {
          visual: {
            kind: 'flow',
            steps: ['INPUT x', 'MATMUL  W·x', 'BROADCAST  + b', 'ReLU', 'MSE LOSS', '← BACKWARD PASS'],
            highlight: 5,
          },
          caption: 'Fig 1 — forward pass builds the graph; the backward pass walks it in reverse.',
        },
        {
          visual: {
            kind: 'bars',
            unit: 'MSE · LOWER IS BETTER',
            items: [
              { label: 'BEFORE', value: 0.726, display: '0.726' },
              { label: 'AFTER', value: 0.066, display: '0.066', accent: true },
            ],
          },
          caption: 'Fig 2 — the MLP demo reduced MSE from 0.726 to 0.066.',
        },
      ],
      resultsTitle: 'Correct gradients, working model',
      results: [
        'Gradients match central finite differences and PyTorch across 23 automated tests.',
        'The MLP demo reduced mean squared error from 0.726 to 0.066.',
      ],
    },
  },
  {
    slug: 'suspicious-route-detection',
    title: 'Suspicious Route',
    titleAccent: 'Pattern Detection',
    category: 'Anomaly detection',
    context: 'Decentrathon 4.0 Hackathon',
    accent: 'lime',
    summary:
      'A hackathon prototype: an unsupervised pipeline that surfaces suspicious segments in GPS trips and puts them on interactive maps (Decentrathon 4.0).',
    problem: 'Suspicious route behaviour was hidden inside 1.2M+ raw, unlabelled GPS records.',
    part: 'Engineered 15+ spatial/temporal features and combined Isolation Forest anomaly scores with DBSCAN clustering, tuned with silhouette analysis.',
    outcome: '~88% precision on labelled test trips, with anomaly heatmaps on interactive Folium maps.',
    tags: ['Python', 'pandas', 'scikit-learn', 'GeoPandas', 'Shapely', 'Folium'],
    links: [],
    cardVisual: {
      label: 'PIPELINE · DECENTRATHON 4.0',
      visual: {
        kind: 'flow',
        steps: [['1.2M+ GPS RECORDS', '15+ FEATURES'], 'ISOLATION FOREST + DBSCAN', '~88% PRECISION · FOLIUM MAPS'],
        highlight: 2,
      },
    },
    meta: [
      { label: 'EVENT', value: 'Decentrathon 4.0 Hackathon' },
      { label: 'DATA', value: '1.2M+ GPS records' },
      { label: 'STACK', value: 'pandas · scikit-learn · GeoPandas · Shapely · Folium', highlight: true },
      { label: 'RESULT', value: '~88% precision' },
    ],
    caseStudy: {
      problemTitle: 'Finding odd trips in 1.2M+ GPS points',
      problem: [
        'Raw GPS logs don’t come labelled as “suspicious”. The task was to surface unusual route behaviour and present it in a form stakeholders could actually review.',
      ],
      roleTitle: 'Data, features, models and maps',
      role: [
        'Cleaned 1.2M+ GPS records.',
        'Engineered 15+ spatial and temporal features: speed deltas, dwell time, heading changes and route deviation.',
        'Combined Isolation Forest anomaly scores with DBSCAN clustering and tuned it with silhouette analysis.',
        'Visualised suspicious segments and anomaly heatmaps on interactive Folium maps.',
      ],
      decisions: [
        {
          label: 'FEATURES',
          title: 'Movement, not just coordinates',
          body: 'Speed deltas, dwell time, heading changes and route deviation describe how a vehicle moves — which is where anomalies show up.',
        },
        {
          label: 'MODELS',
          title: 'Isolation Forest + DBSCAN',
          body: 'Isolation Forest scores how unusual each point is; DBSCAN groups points by density. Combining the two separates isolated noise from suspicious patterns.',
        },
        {
          label: 'TUNING',
          title: 'Silhouette analysis',
          body: 'Clustering parameters were tuned with silhouette analysis, then checked against labelled test trips.',
        },
        {
          label: 'OUTPUT',
          title: 'Maps people can read',
          body: 'Suspicious segments and anomaly heatmaps were rendered on interactive Folium maps for stakeholder review.',
        },
      ],
      figures: [
        {
          visual: {
            kind: 'flow',
            steps: ['1.2M+ RAW GPS RECORDS', 'CLEANING', '15+ SPATIAL / TEMPORAL FEATURES', ['ISOLATION FOREST', 'DBSCAN'], 'FOLIUM HEATMAPS'],
            highlight: 3,
          },
          caption: 'Fig 1 — the pipeline from raw GPS points to reviewable maps.',
        },
        {
          visual: {
            kind: 'bars',
            unit: 'PRECISION ON LABELLED TEST TRIPS',
            items: [{ label: 'PRECISION', value: 88, display: '~88%', accent: true }],
          },
          caption: 'Fig 2 — precision of flagged trips against the labelled test set.',
        },
      ],
      resultsTitle: 'What it achieved',
      results: [
        '~88% precision on labelled test trips.',
        'Suspicious segments and anomaly heatmaps visualised on interactive Folium maps for stakeholder review.',
      ],
    },
  },
  {
    slug: 'tactical-scholar',
    title: 'Tactical Scholar',
    titleAccent: 'AI Chess Platform',
    category: 'Game AI · full-stack',
    context: 'Personal project',
    accent: 'cobalt',
    summary:
      'A chess platform with an engine of adjustable strength (roughly 800–2000 ELO, estimated) and a post-game coach that explains your moves.',
    problem: 'Most engines are either unbeatable or silent. Players need an opponent at their level and feedback after the game.',
    part: 'Implemented minimax with alpha-beta pruning and piece-square evaluation, plus a post-game coach that classifies moves from Brilliant to Blunder.',
    outcome: 'Search time reduced by ~50% through cutoff optimisation; the coach suggests stronger continuations.',
    tags: ['Django REST', 'React', 'TypeScript', 'PostgreSQL', 'chess.js'],
    links: [
      { label: 'LIVE', href: 'https://chess-factorial.vercel.app' },
      { label: 'GITHUB', href: 'https://github.com/Kanaagaat/ChessFactorial' },
    ],
    cardVisual: {
      label: 'ENGINE · POST-GAME COACH',
      visual: { kind: 'scale', from: 'BRILLIANT', to: 'BLUNDER', stats: ['~800–2000 ELO', '−50% SEARCH TIME'] },
    },
    meta: [
      { label: 'ENGINE', value: 'Minimax + alpha-beta' },
      { label: 'STRENGTH', value: '~800–2000 ELO (est.)' },
      { label: 'STACK', value: 'Django REST · React · TypeScript · PostgreSQL · chess.js', highlight: true },
      { label: 'SPEED-UP', value: '~50% faster search' },
    ],
    caseStudy: {
      problemTitle: 'Play at your level, learn from every game',
      problem: [
        'A good training partner plays at your strength and tells you what went wrong afterwards. Tactical Scholar does both.',
      ],
      roleTitle: 'Engine, coach and platform',
      role: [
        'Implemented minimax with alpha-beta pruning and piece-square evaluation across ~800–2000 ELO.',
        'Reduced search time by ~50% through cutoff optimisation.',
        'Built a post-game coach that classifies moves from Brilliant to Blunder and suggests stronger continuations.',
      ],
      decisions: [
        {
          label: 'SEARCH',
          title: 'Minimax with alpha-beta pruning',
          body: 'Alpha-beta cuts branches that can’t change the result, so the engine searches deeper in the same time.',
        },
        {
          label: 'EVALUATION',
          title: 'Piece-square tables',
          body: 'Positions are scored by material and where each piece stands, which keeps evaluation fast.',
        },
        {
          label: 'PERFORMANCE',
          title: 'Cutoff optimisation',
          body: 'Optimising cutoffs reduced search time by about 50%.',
        },
        {
          label: 'COACHING',
          title: 'From Brilliant to Blunder',
          body: 'After the game every move is classified and weaker moves come with a stronger continuation.',
        },
      ],
      figures: [
        {
          visual: { kind: 'scale', from: 'BRILLIANT', to: 'BLUNDER', stats: ['~800–2000 ELO', '−50% SEARCH TIME'] },
          caption: 'Fig 1 — the coach grades every move on a scale from Brilliant to Blunder.',
        },
        {
          visual: {
            kind: 'flow',
            steps: ['REACT + CHESS.JS BOARD', 'DJANGO REST API', ['MINIMAX + ALPHA-BETA', 'POST-GAME COACH'], 'POSTGRESQL'],
            highlight: 2,
          },
          caption: 'Fig 2 — platform architecture.',
        },
      ],
      resultsTitle: 'Faster engine, useful feedback',
      results: [
        'The engine covers roughly 800–2000 ELO, and cutoff optimisation cut search time by ~50%.',
        'The post-game coach classifies moves and suggests stronger continuations.',
      ],
    },
  },
];

const skills: SkillGroup[] = [
  {
    title: 'Machine & Deep Learning',
    star: 'cobalt',
    items: ['PyTorch', 'scikit-learn', 'LightGBM', 'pandas', 'NumPy', 'DINOv2', 'LoRA', 'Metric learning', 'ALS', 'ItemKNN', 'Isolation Forest', 'DBSCAN', 'Feature engineering', 'Temporal validation'],
    shownIn: [
      { text: 'Freedom AI Residency', slug: 'freedom-ai-residency' },
      { text: 'Route Detection', slug: 'suspicious-route-detection' },
      { text: 'GradientLab', slug: 'gradientlab' },
    ],
  },
  {
    title: 'AI & LLM',
    star: 'tangerine',
    items: ['LLM APIs', 'Vercel AI SDK', 'Constrained tool calling', 'AI agents', 'Prompt-injection defense', 'AI coding agents'],
    shownIn: [
      { text: 'DentalFlow', slug: 'dentalflow' },
      { text: 'Aura', slug: 'aura-social-map' },
      { text: 'the AI agent on this site' },
    ],
  },
  {
    title: 'Backend Engineering',
    star: 'ink',
    items: ['Django REST Framework', 'FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'REST APIs', 'ETL pipelines'],
    shownIn: [
      { text: 'Aura', slug: 'aura-social-map' },
      { text: 'Tactical Scholar', slug: 'tactical-scholar' },
      { text: 'Kazakhtelecom ETL' },
    ],
  },
  {
    title: 'Languages',
    star: 'cobalt',
    items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'C++', 'Java'],
    shownIn: [{ text: 'SQL over 1M+ records at Kazakhtelecom' }, { text: 'TypeScript in DentalFlow', slug: 'dentalflow' }],
  },
  {
    title: 'Geo & Data Tools',
    star: 'tangerine',
    items: ['GeoPandas', 'Shapely', 'Folium', 'Matplotlib', 'Jupyter'],
    shownIn: [{ text: 'Route Detection', slug: 'suspicious-route-detection' }],
  },
  {
    title: 'Tools & Deployment',
    star: 'ink',
    items: ['Git', 'Linux', 'pytest', 'Railway', 'Vercel'],
    shownIn: [
      { text: 'GradientLab tests', slug: 'gradientlab' },
      { text: 'this site on Vercel' },
    ],
  },
];

const experience: ExperienceItem[] = [
  {
    dates: 'JUN 2026 → JUL 2026 · NFACTORIAL INCUBATOR',
    title: 'Founder & Software Engineer — Aura Social Map',
    slug: 'aura-social-map',
    points: [
      'Built and shipped a social-discovery app with Django/DRF, PostgreSQL, React Native and React; selected for Demo Day as one of 25 out of 80 participants after an intensive 8-week incubator.',
      'Implemented interest-based compatibility scoring with Jaccard similarity; structured venue and profile data to support discovery and recommendation experiments.',
      'Wrote feature specifications for AI coding agents; reviewed every change, integrated it and validated releases.',
    ],
  },
  {
    dates: 'NOV 2025 → JAN 2026 · KAZAKHTELECOM',
    title: 'Data Mining Intern',
    points: [
      'Built Python scrapers for 5+ sources, reducing manual data collection by ~70%; automated ETL pipelines and recurring data-quality checks.',
      'Optimised SQL joins, aggregations and window queries over 1M+ records, cutting average runtime by ~40% through indexing and query restructuring.',
    ],
  },
  {
    dates: 'SELECTION ROUND · FREEDOM AI RESIDENCY',
    title: 'Freedom AI Residency — Kaggle Selection',
    slug: 'freedom-ai-residency',
    points: [
      '19th of 244 across three private Kaggle competitions: music recommendation, museum image retrieval and structured-data question answering.',
    ],
  },
  {
    dates: 'HACKATHON · DECENTRATHON 4.0',
    title: 'Suspicious Route Pattern Detection',
    slug: 'suspicious-route-detection',
    points: ['Hackathon prototype: anomaly detection over 1.2M+ GPS records with Isolation Forest + DBSCAN — ~88% precision on labelled test trips.'],
  },
];

const education: Education = {
  school: 'Kazakh-British Technical University (KBTU)',
  dates: '2024 → 2028 · ALMATY, KAZAKHSTAN',
  degree: 'B.Sc. in Information Systems · 3rd year',
  coursework: ['Machine Learning', 'Statistics', 'Linear Algebra', 'Algorithms & Data Structures', 'Databases', 'Deep Learning · studying now'],
};

const ui: UI = {
  meta: {
    title: 'Kanagat Sauranbay — ML / AI Engineer',
    description:
      'Portfolio of Kanagat Sauranbay, ML / AI engineer and Information Systems student at KBTU in Almaty: recommendation and image retrieval, a WhatsApp AI assistant, anomaly detection, an autograd engine and Aura Social Map.',
    ogDescription: 'ML models and LLM agents — and the backends around them. 19th of 244 in the Freedom AI Residency selection; Aura Social Map at nFactorial Demo Day.',
  },
  nav: {
    projects: 'Projects',
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    experienceMobile: 'Experience & education',
    contact: 'Let’s talk',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  hero: {
    badge: 'ML / AI Engineer · Almaty',
    lines: ['Curious mind.', 'Useful AI.', 'Thoughtful systems.'],
    intro: [
      'I’m ',
      ', an ML / AI engineer and 3rd-year Information Systems student at KBTU. I build ML models — recommendations, image retrieval, anomaly detection — and LLM agents with the backends around them. I took ',
      'Aura Social Map',
      ' to nFactorial Demo Day (25 of 80) and worked with data at Kazakhtelecom.',
    ],
    explore: 'Explore my projects →',
    email: 'EMAIL ↗',
    photoAlt: 'Kanagat Sauranbay next to the Aura Social Map poster at nFactorial Incubator 2026, arms crossed, smiling',
    stickerSchool: 'KBTU → 2028',
    stickerDegree: 'B.Sc. Information Systems',
    currentlyLabel: 'CURRENTLY',
    currently: 'open to junior ML / AI engineer roles · full-time, 40–50 h/week',
  },
  projects: {
    eyebrow: '01 — Selected work',
    title: 'Things I’ve built, measured and shipped',
    lede: 'From recommendation and image-retrieval models to an autograd engine, a WhatsApp AI assistant and a shipped social app. Each one lists the problem, my part in it and the result.',
    leadLabel: 'LEAD PROJECT',
    leadStats: ['DEMO DAY · 25 OF 80', '8-WEEK INCUBATOR', 'LIVE · MYAURA.CITY'],
    problem: 'Problem',
    part: 'My part',
    outcome: 'Outcome',
    result: 'Result',
    status: 'Status',
    viewCaseStudy: 'View case study →',
    viewProject: 'VIEW PROJECT →',
    caseStudySoon: 'Case study coming soon',
    moreTitle: 'More experiments live on GitHub',
    moreText: 'Web apps, an escrow platform, Minesweeper in C++ and smaller experiments.',
    moreAsk: 'Not sure where to start? Ask the agent which project fits what you’re hiring for.',
    askAgent: 'ASK THE AGENT →',
  },
  about: {
    eyebrow: '02 — About',
    title: ['I like problems that need a model ', 'and', ' a system'],
    paragraphs: [
      'What pulls me into AI is the moment a fuzzy problem becomes something you can measure — an anomaly score, a compatibility metric, a gradient check. What pulls me into backend work is everything after that: the API that has to stay predictable and the data that has to stay correct.',
      'I learn by building: an autograd engine to understand backprop, Kaggle recommenders to understand validation, a chess engine to understand search, a real product to understand shipping. At Kazakhtelecom I saw how much real data work is scraping, cleaning and making queries fast.',
      'Right now I’m looking for a junior ML / AI engineer role — full-time, 40–50 hours a week. DentalFlow, a WhatsApp AI assistant for dental clinics, is my side project.',
    ],
    focusLabel: 'FOCUS',
    focus: 'Recommendation, image retrieval & LLM agents',
    offScreenLabel: 'OFF–SCREEN',
    driveLabel: 'DRIVE',
    drive: 'Be among the best, and grow next to them',
    languagesLabel: 'LANGUAGES',
    sunsetAlt: 'Selfie of Kanagat in glasses at sunset on a mountain ridge',
    sunsetCaption: 'Off-screen: sunsets from the mountains',
    mountainsAlt: 'Kanagat with three women holding baursaks on a forest trail by a mountain river',
    mountainsCaption: 'Trail days, with baursaks',
  },
  skills: {
    eyebrow: '03 — Skills',
    title: 'Tools, and where I’ve actually used them',
    shownIn: 'Shown in',
    note: 'Listed by evidence, not by level — no percentage bars here. Anything I’ve only read about stays off the list.',
  },
  experience: {
    eyebrow: '04 — Experience',
    title: 'Where I’ve been learning',
    educationEyebrow: '05 — Education',
    educationTitle: 'Education',
    coursework: 'RELEVANT COURSEWORK',
  },
  contact: {
    title: 'Have something interesting in mind?',
    lede: 'I’m looking for junior ML / AI engineer roles and internships — full-time, 40–50 hours a week — and I’m always up for a side project or a good technical argument.',
    emailMe: 'Email me →',
    copy: 'COPY ADDRESS',
    copied: 'COPIED ✓',
    copiedStatus: 'Email address copied to clipboard',
    askAgent: 'ASK MY AI AGENT *',
  },
  footer: { backToTop: 'BACK TO TOP ↑' },
  caseStudy: {
    allProjects: '← ALL PROJECTS',
    label: 'CASE STUDY',
    githubProfile: 'GitHub profile ↗',
    problem: '01 — PROBLEM & CONTEXT',
    role: '02 — MY ROLE',
    decisions: '03 — APPROACH & KEY TECHNICAL DECISIONS',
    decisionsTitle: 'The decisions that actually mattered',
    visuals: '04 — VISUALS',
    visualsTitle: 'How it looks from the inside',
    results: '05 — RESULTS',
    next: '06 — NEXT PROJECT',
    nextButton: 'Next project →',
    back: '← BACK TO ALL PROJECTS',
  },
  chat: {
    launcher: 'Ask my AI agent',
    title: 'Kanagat’s AI agent',
    subtitle: 'ANSWERS ABOUT MY WORK · CAN MAKE MISTAKES',
    intro:
      'Hi! I’m the AI agent on Kanagat’s portfolio. Ask me about Kanagat’s projects, experience, skills or how to get in touch — in English, Russian or Kazakh.',
    suggestions: [
      'What did Kanagat do in the Freedom AI selection?',
      'What ML experience does Kanagat have?',
      'Is Kanagat open to junior roles?',
      'Tell me about DentalFlow',
    ],
    placeholder: 'Ask about projects, stack, experience…',
    inputLabel: 'Your question',
    send: 'Send',
    typing: 'Agent is typing',
    close: 'Close chat',
    error: 'The agent couldn’t answer right now. Email sauranbaykanagat@gmail.com instead, or',
    retry: 'try again',
  },
};

export const en: Content = { profile, projects, skills, experience, education, ui };
