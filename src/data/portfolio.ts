/**
 * Centralized portfolio content.
 * EDIT ME: replace placeholder links (marked TODO) with real URLs.
 * Nothing here should claim unverified achievements — keep statuses honest.
 */

export const identity = {
  name: "Md. Shahdath Hussain",
  monogram: "MSH",
  roles: [
    "EEE student",
    "Active researcher",
    "Embedded systems engineer",
    "Industrial automation",
    "AI & robotics",
    "Web developer",
  ],
  headlineA: "I wire it, code it,",
  headlineB: "and teach it to think.",
  tagline:
    "EEE Undergraduate at CUET | Web Developer with 6 Years of Experience | AI, Robotics & Reinforcement Learning",
  intro:
    "I'm an Electrical and Electronic Engineering student at CUET with approximately six years of experience in web development. Having spent years building for the web, I'm now expanding into artificial intelligence, reinforcement learning, robotics, and intelligent control systems — combining software development with engineering fundamentals to build systems that solve meaningful real-world problems.",
  status: "Currently exploring: Reinforcement Learning, Robotics, Deep Learning & Embedded Systems",
  openTo: [
    { title: "Internships", body: "Robotics, AI, automation and embedded systems" },
    {
      title: "Research positions",
      body: "Reinforcement learning, robotics, robot navigation, NLP and deep learning",
    },
    {
      title: "Freelance projects",
      body: "Web development, autonomous agents, robotics, AI and machine learning",
    },
  ],
  email: "shahedshahadat0123@gmail.com",
  github: "https://github.com/shahedtheboss",
  linkedin: "https://www.linkedin.com/in/shahadat-hussain-shahed/",
  youtube: "https://www.youtube.com/@shahedtheboss",
};

export const identityCard = [
  { label: "Degree", value: "Electrical & Electronic Engineering" },
  {
    label: "Institution",
    value: "Chittagong University of Engineering and Technology, Bangladesh",
  },
  { label: "Experience", value: "Web Dev, ML, RL, Embedded Systems, Electronics" },
  { label: "Focus", value: "AI, Robotics & Intelligent Control" },
];

export const aboutThemes = [
  {
    title: "Web Development",
    body: "Approximately six years of building for the web — websites, applications, and practical software problems solved end to end.",
  },
  {
    title: "Engineering Foundations",
    body: "Electrical and electronic engineering fundamentals: control systems, automation, and the physical principles behind engineered systems.",
  },
  {
    title: "Intelligent Systems",
    body: "Machine learning, neural networks, reinforcement learning, robotics, and autonomous decision-making.",
  },
  {
    title: "Research Mindset",
    body: "Studying research papers, reproducing existing approaches, testing hypotheses, and gradually developing independent research questions.",
  },
];

export const researchInterests = [
  {
    key: "A",
    title: "Reinforcement Learning & Autonomous Robotics",
    body: "How agents learn effective behavior through interaction with their environments.",
    topics: [
      "Deep Q-Networks (DQN)",
      "Policy optimization & actor-critic methods",
      "Reward design & exploration strategies",
      "Autonomous navigation & obstacle avoidance",
      "Learning-based control",
    ],
  },
  {
    key: "B",
    title: "Intelligent Control Systems",
    body: "How machine learning can complement classical control theory and engineering knowledge.",
    topics: [
      "Learning-based control",
      "Adaptive & intelligent control",
      "Optimization of control decisions",
      "Model-based + learning-based hybrids",
    ],
  },
  {
    key: "C",
    title: "Computer Vision & Industrial AI",
    body: "Machine learning and visual perception applied to engineering and manufacturing problems.",
    topics: [
      "Image classification & visual inspection",
      "Industrial defect detection",
      "Sensor-based decision-making",
      "AI-assisted quality control",
      "Vision + automation integration",
    ],
  },
  {
    key: "D",
    title: "AI-Driven Industrial Automation",
    body: "Intelligent software working with PLCs, sensors, actuators, and industrial processes.",
    topics: [
      "Vision-guided inspection & rejection",
      "PLC-based automation",
      "Embedded AI systems",
      "Intelligent monitoring & control",
    ],
  },
];

export type ResearchWork = {
  title: string;
  /** "Paper under review" is shown as in progress (amber). */
  status: "Paper under review" | "Presented";
  venue: string;
  venueLabel: string;
  summary: string;
  tags: string[];
  links: { label: string; href: string }[];
  /** Sheet shown beside the paper: its first page. */
  sheet: "robotica" | "bengali";
  /** What the Cite button copies. Only published records: never a paper still under review. */
  cite: { label: string; bibtex: string };
};

/** Research outputs shown above the research interests. Keep statuses honest. */
export const researchWork: ResearchWork[] = [
  {
    title:
      "A Pre-registered Multi-Seed Comparison of Deep Q-Network-Family Agents and Guided Rainbow for Simulated Mobile-Robot Navigation",
    status: "Paper under review",
    venue: "Robotica",
    venueLabel: "Submitted to Robotica · with Homayun Kabir",
    summary:
      "Under one identical setup, how do DQN, Double DQN, Dueling Double DQN and Rainbow DQN differ in learning speed, success, safety and generalisation for mapless LiDAR navigation of a TurtleBot3, and how much does a decaying scripted guide help? 125 pre-registered runs across five Gazebo worlds.",
    tags: ["Deep RL", "ROS 2", "Gazebo", "TurtleBot3", "Pre-registration", "Reproducibility"],
    links: [
      { label: "Code", href: "https://github.com/shahedtheboss/turtle-bot-research" },
      { label: "Data (Zenodo)", href: "https://doi.org/10.5281/zenodo.24313470" },
    ],
    sheet: "robotica",
    cite: {
      label: "Cite dataset",
      bibtex: `@misc{hussain2026turtlebot,
  author    = {Hussain, Md. Shahdath},
  title     = {shahedtheboss/turtle-bot-research: Paper 1: DQN-family comparison, code and results},
  publisher = {Zenodo},
  year      = {2026},
  doi       = {10.5281/zenodo.24313470},
  url       = {https://doi.org/10.5281/zenodo.24313470}
}`,
    },
  },
  {
    title:
      "When Language Leads the Look: A Calibrated Multimodal Ensemble for Bengali Disaster Classification",
    status: "Presented",
    venue: "IEEE ICCIT 2026",
    venueLabel:
      "Presented at IEEE ICCIT 2026 · Cox's Bazar, 18–20 December 2026 · with Mohammad Rahman",
    summary:
      "Eight-class multimodal disaster classification on Bengali caption–image posts (BanglaCalamityMMD). Cross-attention fusion of MuRIL text and EVA-02 vision features, a three-layer meta-learner, macro-F1 calibration and confidence-gated Bengali linguistic rules reach 0.9957 macro-F1, all on free Kaggle T4 GPUs.",
    tags: [
      "Multimodal Learning",
      "Bengali NLP",
      "Cross-attention Fusion",
      "Model Stacking",
      "Low-resource Languages",
    ],
    links: [{ label: "Code", href: "https://github.com/rafilovestosuffer/Cuet_ML_contest_2.0" }],
    sheet: "bengali",
    cite: {
      label: "Cite paper",
      bibtex: `@inproceedings{rahman2026language,
  author    = {Rahman, Mohammad and Hussain, Md. Shahdath},
  title     = {When Language Leads the Look: A Calibrated Multimodal Ensemble for {Bengali} Disaster Classification},
  booktitle = {2026 29th International Conference on Computer and Information Technology (ICCIT)},
  address   = {Cox's Bazar, Bangladesh},
  month     = dec,
  year      = {2026},
  note      = {Paper ID 2845}
}`,
    },
  },
];

export type SkillGroup = {
  title: string;
  level: "Currently Practicing" | "Working Knowledge" | "Engineering Foundations";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Web Development & Software Engineering",
    level: "Currently Practicing",
    skills: [
      "HTML, CSS & JavaScript",
      "Frontend development",
      "Responsive web design",
      "API integration",
      "Deployment & hosting",
      "Debugging & maintenance workflows",
      "Git & GitHub",
    ],
  },
  {
    title: "Machine Learning & Deep Learning",
    level: "Currently Practicing",
    skills: [
      "PyTorch",
      "Neural network fundamentals",
      "Supervised learning",
      "Tensor manipulation & model training",
      "Model evaluation & experimental analysis",
    ],
  },
  {
    title: "Reinforcement Learning",
    level: "Currently Practicing",
    skills: [
      "Q-learning fundamentals",
      "Deep Q-Networks (DQN)",
      "Bellman targets",
      "Experience replay",
      "Target networks",
      "Epsilon-greedy exploration",
      "Policy gradients & PPO",
    ],
  },
  {
    title: "Programming & Development",
    level: "Working Knowledge",
    skills: ["Python", "OOP fundamentals", "C/C++ basics", "Linux & Ubuntu", "Git & GitHub"],
  },
  {
    title: "Robotics & Simulation",
    level: "Working Knowledge",
    skills: [
      "ROS 2 fundamentals",
      "Robot navigation concepts",
      "Gazebo simulation workflows",
      "Sensor-to-action pipelines",
      "Obstacle avoidance",
      "Raspberry Pi",
      "ESP32",
      "Arduino",
    ],
  },
  {
    title: "Electrical & Electronic Engineering",
    level: "Engineering Foundations",
    skills: [
      "Circuit analysis & network theorems",
      "Analog & digital electronics",
      "Electrical machines & transformers",
      "Power systems & power electronics",
      "Signals & systems",
      "Control systems",
      "Microprocessors & microcontrollers",
      "Measurement & instrumentation",
      "Digital logic design",
    ],
  },
  {
    title: "Industrial Automation",
    level: "Engineering Foundations",
    skills: [
      "PLC programming",
      "Siemens TIA Portal",
      "Ladder logic",
      "HMI fundamentals",
      "Industrial sensors & automation",
      "Motor controls & drives",
      "SCADA & industrial communication",
    ],
  },
  {
    title: "Additional Tools",
    level: "Working Knowledge",
    skills: [
      "MATLAB/Simulink",
      "OpenCV & computer vision",
      "LaTeX & technical writing",
      "Circuit simulation",
      "Office software",
    ],
  },
];

export type ProjectCategory =
  "robotics" | "mlops" | "ml" | "embedded" | "web" | "automation" | "content";

export type Project = {
  title: string;
  category: ProjectCategory;
  /** teamRepo: lives in a teammate's GitHub account. */
  kind?: "industrialVisit" | "video" | "teamRepo";
  categoryLabel: string;
  status: "Completed" | "Completed · Paper Under Review" | "In Progress" | "Planned";
  summary: string;
  details: string[];
  tech: string[];
  image:
    | "robot"
    | "vision"
    | "automation"
    | "ml"
    | "web"
    | "rfid"
    | "chat"
    | "restaurant"
    | "oled"
    | "rocket"
    | "frozenlake"
    | "bengaliDisaster"
    | "youtubeCollage"
    | "roboticArm"
    | "chabagan"
    | "rainbowExplainer"
    | "mlops"
    | "secom"
    | "digits"
    | "distance"
    | "emp"
    | "todo"
    | "plc"
    | "powerStationVisit"
    | "transcomVisit";
  link?: string;
};

/** Project sections in display order; also drives the header's Projects dropdown. */
export const projectCategories: { key: ProjectCategory; label: string }[] = [
  { key: "robotics", label: "Robotics and Reinforcement Learning" },
  { key: "mlops", label: "MLOps and GenAI" },
  { key: "ml", label: "Machine Learning" },
  { key: "embedded", label: "Embedded Systems and Electronics" },
  { key: "web", label: "Web Development" },
  { key: "automation", label: "Industrial Automation" },
  { key: "content", label: "AI/ML Education & Content Creation" },
];

const projectList: Project[] = [
  {
    title: "AI/ML & Robotics Explainer Videos on YouTube",
    category: "content",
    kind: "video",
    categoryLabel: "YouTube · Educational Video · Motion Graphics",
    status: "Completed",
    summary:
      "Short explainers and project walkthroughs that make reinforcement learning, robotics and AI ideas easy to follow, with motion graphics built in code.",
    details: [
      '"I trained a TurtleBot3 to navigate autonomously": my Rainbow DQN navigation research, explained',
      '"One line of math from 1957 taught an AI to beat Atari games": the Bellman equation behind DQN',
      '"The Future of AI": a short on where AI and robotics are heading',
      "Programmatic motion graphics with React, TypeScript and Remotion",
    ],
    tech: ["YouTube", "Remotion", "React", "Motion Design", "Science Communication"],
    image: "youtubeCollage",
    link: "https://www.youtube.com/@shahedtheboss",
  },
  {
    title: "DQN-Based Robot Navigation & Obstacle Avoidance Research",
    category: "robotics",
    categoryLabel: "Reinforcement Learning · Robotics · ROS 2",
    status: "Completed · Paper Under Review",
    summary:
      "A pre-registered, multi-seed comparison of DQN-family agents learning mapless LiDAR navigation for a TurtleBot3 in ROS 2 and Gazebo. The study is complete and the paper is under review.",
    details: [
      "DQN, Double DQN, Dueling DQN and Rainbow DQN implemented from scratch in PyTorch",
      "125 training runs: 5 agents × 5 worlds × 5 seeds, frozen by git-tagged pre-registration",
      "Parallel headless Gazebo training in simulated time, faster than real time",
      "Statistics: IQM, bootstrap CIs, Wilson intervals, effect sizes, Holm-corrected tests",
      "Results and trained models released on Zenodo (DOI 10.5281/zenodo.24313470)",
    ],
    tech: ["Python", "PyTorch", "DQN", "Rainbow DQN", "ROS 2", "Gazebo"],
    image: "robot",
    link: "https://github.com/shahedtheboss/turtle-bot-research",
  },
  {
    title: "Rocket Landing with PPO from Scratch",
    category: "robotics",
    categoryLabel: "Reinforcement Learning · PPO · Gymnasium",
    status: "In Progress",
    summary:
      "Building Proximal Policy Optimization piece by piece in PyTorch to land a rocket in LunarLander-v3. The policy, value network and advantage estimates work; the clipped update and training loop come next.",
    details: [
      "Policy network that samples one of four engine actions from an 8-number state",
      "Value network and GAE advantages, checked against cases worked out by hand",
      "Next: the clipped objective, then the full training loop",
      "Planned: results over 3 seeds, compared with a random pilot",
    ],
    tech: ["Python", "PyTorch", "Gymnasium", "PPO", "GAE"],
    image: "rocket",
    link: "https://github.com/shahedtheboss/rocket-landing-ppo",
  },
  {
    title: "Deep Q-Learning on FrozenLake",
    category: "robotics",
    categoryLabel: "Reinforcement Learning · PyTorch · Gymnasium",
    status: "Completed",
    summary:
      "A hands-on Deep Q-Network implementation on Gymnasium's 4×4 FrozenLake, built to understand how an agent learns to reach a goal while avoiding holes through trial and error.",
    details: [
      "Epsilon-greedy exploration vs. exploitation",
      "Experience replay with random mini-batches",
      "Target network for stable Q-value targets",
      "Reward and epsilon history plots",
    ],
    tech: ["Python", "PyTorch", "Gymnasium", "DQN"],
    image: "frozenlake",
    link: "https://github.com/shahedtheboss/frozen-lake-dqn",
  },
  {
    title: "Vision-Guided Robotic Arm in ROS 2",
    category: "robotics",
    categoryLabel: "Robotics · ROS 2 · Gazebo",
    status: "In Progress",
    summary:
      "A simulated 3-joint robotic arm with a gripper and camera in ROS 2 and Gazebo, set up and extended step by step as groundwork for learning-based grasping.",
    details: [
      "Arm, gripper and camera running in Gazebo, driven through ros2_control controllers",
      "Joint trajectory control and forward kinematics",
      "Debugged rendering, controller and collision-model issues",
      "Next: reinforcement learning for vision-guided pick-and-place",
    ],
    tech: ["ROS 2", "Gazebo", "ros2_control", "Python"],
    image: "roboticArm",
  },
  {
    title: "Self-Healing ML Platform with Drift-Triggered Retraining",
    category: "mlops",
    categoryLabel: "MLOps · Monitoring · Kubernetes",
    status: "Planned",
    summary:
      "A model running as a live service that detects its own degradation and fixes it — with a drift simulator that corrupts incoming data and a dashboard showing the system detect, retrain and recover.",
    details: [
      "Validated data ingestion (Great Expectations / Pandera) and a Feast feature store",
      "Airflow / Prefect / Kubeflow pipelines with MLflow tracking and model registry",
      "FastAPI / BentoML serving on Kubernetes, monitored with Prometheus, Grafana & Evidently",
      "Automatic retrain, shadow-deploy and canary release with rollback on drift",
    ],
    tech: ["MLflow", "Feast", "Airflow", "FastAPI", "Kubernetes", "Evidently", "Grafana"],
    image: "mlops",
  },
  {
    title: "CHA-BAGAN OPS AI — AI Incident Commander (Hackathon Finalist)",
    category: "mlops",
    categoryLabel: "AIOps · LLM Agents · SRE",
    status: "Completed",
    summary:
      "Built in 24 hours at the AI Builders Hackathon 2026 grand finale by a team of four that ranked 1st of 270 in the preliminary round: an incident commander for a payments service mesh that measures user impact, attributes failures to a specific change with evidence, and recovers safely with humans in the loop.",
    details: [
      "User-visible SLI, 30-day error budget and a four-tier burn-rate ladder over telemetry replay",
      "Attribution to the exact change, field and owner, with evidence, ruled-out causes and stated gaps",
      "Bounded AI agent using allowlisted read-only tools; recovery passes a coded safety chain with human approval",
      "GitOps-safe remediation through revert-PR sagas, with every step recorded as an event",
      "At code freeze: 187 backend tests, 27/27 evaluation scenarios and 37/37 red-team attacks blocked",
      "My role: frontend, web backend and mobile app",
    ],
    tech: ["Python", "FastAPI", "React", "LLM Agents", "GitOps", "SLO/SLI"],
    image: "chabagan",
  },
  {
    title: "Multimodal Bengali Disaster Classification (1st Place, CUET ML Contest 2.0)",
    category: "ml",
    kind: "teamRepo",
    categoryLabel: "Multimodal Learning · Bengali NLP · Computer Vision",
    status: "Completed",
    summary:
      "A caption-plus-image classifier for eight disaster types in Bengali social and news posts. It won first place on both leaderboards, and the paper was presented at IEEE ICCIT 2026.",
    details: [
      "MuRIL, BanglaBERT and EVA-02-Large encoders under one frozen 5-fold protocol",
      "Cross-attention multimodal fusion lifted macro-F1 from 0.9767 (text only) to 0.9921",
      "Gradient-boosted stacking, Dirichlet blending and per-class log-bias calibration",
      "Confidence-gated Bengali linguistic rules; 0.9957 macro-F1, ranked 1st",
    ],
    tech: ["PyTorch", "Transformers", "MuRIL", "EVA-02", "LightGBM", "Kaggle"],
    image: "bengaliDisaster",
    link: "https://github.com/rafilovestosuffer/Cuet_ML_contest_2.0",
  },
  {
    title: "AI-Assisted Industrial Bottle Inspection & Rejection",
    category: "ml",
    categoryLabel: "Industrial Automation · Machine Vision · PLC",
    status: "Planned",
    summary:
      "Integrating visual inspection with an automated rejection mechanism — where electrical engineering, industrial automation, and AI meet.",
    details: [
      "Defect detection from images",
      "Communication between an AI-processing unit and a PLC",
      "Sensor-triggered inspection & conveyor control",
      "Automated rejection of defective products",
    ],
    tech: ["Raspberry Pi", "PLC", "Machine Vision", "Sensors & Actuators"],
    image: "automation",
  },
  {
    title: "Breast Cancer Classification Using PyTorch",
    category: "ml",
    categoryLabel: "Machine Learning · PyTorch · Model Evaluation",
    status: "Completed",
    summary:
      "An educational supervised-learning experiment on the scikit-learn breast cancer dataset — preprocessing, scaling, and training a neural-network classifier.",
    details: [
      "Feature preprocessing, splitting & scaling",
      "Neural network design with PyTorch",
      "Training loop with loss function & optimizer",
      "Model performance evaluation",
    ],
    tech: ["Python", "PyTorch", "scikit-learn", "NumPy"],
    image: "ml",
    link: "https://github.com/shahedtheboss/breast-cancer-classification",
  },
  {
    title: "Smart Quality Inspector — Industrial Defect Detection",
    category: "ml",
    categoryLabel: "Computer Vision · PyTorch · Industrial AI",
    status: "Planned",
    summary:
      "A machine-learning system for identifying defective products and unusual visual patterns in industrial inspection scenarios.",
    details: [
      "Image preprocessing & CNN-based feature extraction",
      "Model training and evaluation",
      "Precision, recall, F1-score & confusion-matrix analysis",
      "A simple image-upload demo interface",
    ],
    tech: ["Python", "PyTorch", "CNN", "OpenCV"],
    image: "vision",
  },
  {
    title: "Semiconductor Defect Detection (SECOM)",
    category: "ml",
    categoryLabel: "Machine Learning · Kaggle · Sensor Data",
    status: "Completed",
    summary:
      "Sensor-based semiconductor defect detection on the SECOM dataset — 590 sensor features, heavy missing data and only ~6.6% defective samples. Best public leaderboard ROC-AUC: 0.79887.",
    details: [
      "Handling missing values in high-dimensional sensor data",
      "Tackling severe class imbalance",
      "Feature selection experiments",
      "Comparing multiple classifiers by ROC-AUC",
    ],
    tech: ["Python", "scikit-learn", "pandas", "Kaggle"],
    image: "secom",
    link: "https://github.com/shahedtheboss/SECOM_kaggle_comp",
  },
  {
    title: "Handwritten Digit Recognition with a PyTorch CNN",
    category: "ml",
    categoryLabel: "Deep Learning · PyTorch · Kaggle",
    status: "Completed",
    summary:
      "A CNN built from scratch in PyTorch for the Kaggle Digit Recognizer competition, classifying 28×28 handwritten digits — best public leaderboard accuracy 99.392%.",
    details: [
      "Convolutional layers with batch normalization",
      "Pooling and dropout for generalization",
      "Data augmentation",
      "Trained on 42,000 images, predicted 28,000",
    ],
    tech: ["Python", "PyTorch", "CNN", "Kaggle"],
    image: "digits",
    link: "https://github.com/shahedtheboss/digit-recognizer-CNN-kaggle",
  },
  {
    title: "Real-Time RFID Access Logging System",
    category: "embedded",
    categoryLabel: "Embedded Systems · ESP32 · Next.js",
    status: "Completed",
    summary:
      "An RFID-based access logger: an ESP32 reads tags while a full-stack Next.js dashboard records and displays access events in real time.",
    details: [
      "RFID tag reading on an ESP32",
      "Real-time logging of access events",
      "Full-stack Next.js dashboard",
      "Embedded firmware meeting full-stack web development",
    ],
    tech: ["ESP32", "C++", "Next.js", "JavaScript"],
    image: "rfid",
    link: "https://github.com/shahedtheboss/Real-Time-RFID-Access-Logging-System-with-ESP32-Next.js-Full-Stack-Dashboard",
  },
  {
    title: "Bistro92 — Smart Food Ordering System",
    category: "embedded",
    categoryLabel: "Embedded Systems · ESP32 · Firebase",
    status: "Completed",
    summary:
      "A smart food-ordering system built around an ESP32 with an OLED display and a Firebase backend.",
    details: [
      "ESP32 firmware written in C++",
      "OLED display for order feedback",
      "Firebase backend for order data",
      "Physical interface for placing orders",
    ],
    tech: ["ESP32", "C++", "OLED", "Firebase"],
    image: "oled",
    link: "https://github.com/shahedtheboss/bistro92",
  },
  {
    title: "LED Distance Detector Without a Microcontroller",
    category: "embedded",
    categoryLabel: "Electronics · 555 Timer · Ultrasonic Sensing",
    status: "Completed",
    summary:
      "An ultrasonic distance-detection circuit built with a 555 timer IC and discrete components, giving visual and audible alerts when an object approaches — no programmable microcontroller involved.",
    details: [
      "Ultrasonic sensor for object detection",
      "555 timer-based signal processing",
      "LED and buzzer alerts",
      "Built and tested on real hardware",
    ],
    tech: ["555 Timer", "Ultrasonic Sensor", "Analog Electronics"],
    image: "distance",
    link: "https://github.com/shahedtheboss/distance-detector-without-microcontroller",
  },
  {
    title: "Interactive Rainbow DQN Explainer",
    category: "web",
    categoryLabel: "Interactive Teaching Site · Reinforcement Learning",
    status: "Completed",
    summary:
      "An interactive website that explains the parts of Rainbow DQN to readers with little RL background, at research level rather than code level.",
    details: [
      "Covers NoisyNet, prioritized replay, n-step returns and C51, with DQN, Double DQN and Dueling DQN as background",
      "Interactive comparisons, such as ε-greedy decay against NoisyNet exploration",
      "Paper-style math typesetting, with each formula read out in plain language and as Python",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Math typesetting"],
    image: "rainbowExplainer",
    link: "https://github.com/shahedtheboss/rainbow-dqn-research-visualization",
  },
  {
    title: "Next Restaurant App",
    category: "web",
    categoryLabel: "Web Development · Next.js · Full Stack",
    status: "Completed",
    summary:
      "A complete full-stack restaurant and food-ordering web application, from authentication and ordering through to deployment.",
    details: [
      "Next.js and React frontend",
      "Node.js backend with MongoDB",
      "User authentication and ordering flow",
      "Deployed on Vercel",
    ],
    tech: ["Next.js", "React", "Node.js", "MongoDB", "Vercel"],
    image: "restaurant",
    link: "https://github.com/shahedtheboss/nextrestaurantapp",
  },
  {
    title: "Covid Tracker",
    category: "web",
    categoryLabel: "Web Development · React · Live Data",
    status: "Completed",
    summary:
      "A worldwide and country-wise COVID-19 tracker app built with React, presenting live statistics that can be explored by country.",
    details: [
      "Live case-data fetching",
      "Worldwide and country-wise views",
      "React state and filtering",
      "Responsive data display",
    ],
    tech: ["React", "JavaScript", "CSS"],
    image: "web",
    link: "https://github.com/shahedtheboss/covidtracker",
  },
  {
    title: "WhatsApp Clone",
    category: "web",
    categoryLabel: "Web Development · React · Messaging",
    status: "Completed",
    summary:
      "A global messaging application built with React — Google authentication and a chat interface modelled on WhatsApp.",
    details: [
      "Google authentication",
      "Chat interface modelled on WhatsApp",
      "Conversation and message flow",
      "Responsive layout",
    ],
    tech: ["React", "JavaScript", "CSS"],
    image: "chat",
    link: "https://github.com/shahedtheboss/whatsapp-clone",
  },
  {
    title: "EMP — Mathematics Coaching Website",
    category: "web",
    categoryLabel: "Web Development · MERN · Next.js",
    status: "Completed",
    summary:
      "A website for a mathematics coaching private limited company, built with the MERN stack and Next.js.",
    details: [
      "React-based frontend",
      "MERN-stack architecture",
      "Next.js pages",
      "Client website for a coaching business",
    ],
    tech: ["React", "Next.js", "Node.js", "MongoDB"],
    image: "emp",
    link: "https://github.com/shahedtheboss/emp",
  },
  {
    title: "To-Do List App (2021)",
    category: "web",
    categoryLabel: "Web Development · HTML · CSS · JavaScript",
    status: "Completed",
    summary:
      "A simple, clean and responsive to-do list built on June 11, 2021 — one of my very first web projects, made without any frameworks.",
    details: [
      "Add, complete and delete tasks",
      "DOM manipulation and event handling",
      "Responsive on mobile and desktop",
      "Deployed on Netlify",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    image: "todo",
    link: "https://github.com/shahedtheboss/todolist_2021",
  },
  {
    title: "PLC Ladder Logic Projects",
    category: "automation",
    categoryLabel: "Industrial Automation · PLC · Ladder Logic",
    status: "Completed",
    summary:
      "Ladder-logic projects from the 80-hour Industrial Automation training at IICT, CUET (EDGE Project, Bangladesh Computer Council).",
    details: [
      "PLC programming with ladder logic",
      "Siemens TIA Portal simulation",
      "Industrial control exercises",
      "Part of the Digital Skills 4 Students initiative",
    ],
    tech: ["PLC", "Ladder Logic", "Siemens TIA Portal"],
    image: "plc",
    link: "https://github.com/shahedtheboss/PLC-Ladder-Logic-Projects",
  },
  {
    title: "Chittagong Power Station — Industrial Visit",
    category: "automation",
    kind: "industrialVisit",
    categoryLabel: "Industrial Visit · Power Station",
    status: "Completed",
    summary:
      "An industrial visit to Chittagong Power Station, documented through site photos and a PLC boiler troubleshooting presentation.",
    details: [],
    tech: ["Power Generation", "PLC", "Industrial Automation"],
    image: "powerStationVisit",
    link: "https://lnkd.in/p/gtieb4-y",
  },
  {
    title: "Transcom Beverages — Industrial Visit",
    category: "automation",
    kind: "industrialVisit",
    categoryLabel: "Industrial Visit · Beverage Manufacturing",
    status: "Completed",
    summary:
      "An industrial visit to Transcom Beverages Ltd., documented through photos of the production equipment and factory premises.",
    details: [],
    tech: ["Beverage Manufacturing", "Industrial Automation"],
    image: "transcomVisit",
    link: "https://lnkd.in/p/gi-ctSwu",
  },
];
/** Display order: planned projects always come last within their section. */
export const projects: Project[] = [
  ...projectList.filter((p) => p.status !== "Planned"),
  ...projectList.filter((p) => p.status === "Planned"),
];

/** Stable anchor for a project card. `image` is unique per project (covered by a test). */
export const projectId = (p: Project) => `project-${p.image}`;

/**
 * Which projects show a skill in use, by project `image` key. List a project only when its own
 * details or tech name the skill; skills with no entry stay plain, which is the honest label.
 */
export const skillEvidence: Record<string, Project["image"][]> = {
  "HTML, CSS & JavaScript": ["rainbowExplainer", "todo"],
  "Frontend development": ["chabagan", "restaurant", "emp"],
  "Responsive web design": ["chat", "todo"],
  "API integration": ["web", "rfid"],
  "Deployment & hosting": ["restaurant", "todo"],
  PyTorch: ["robot", "bengaliDisaster", "digits", "frozenlake", "ml"],
  "Neural network fundamentals": ["digits", "ml"],
  "Supervised learning": ["ml", "digits", "secom"],
  "Tensor manipulation & model training": ["digits", "bengaliDisaster"],
  "Model evaluation & experimental analysis": ["robot", "secom", "bengaliDisaster"],
  "Deep Q-Networks (DQN)": ["robot", "frozenlake"],
  "Experience replay": ["frozenlake"],
  "Target networks": ["frozenlake"],
  "Epsilon-greedy exploration": ["frozenlake"],
  "Policy gradients & PPO": ["rocket"],
  Python: ["robot", "chabagan", "secom", "digits"],
  "C/C++ basics": ["rfid", "oled"],
  "ROS 2 fundamentals": ["robot", "roboticArm"],
  "Robot navigation concepts": ["robot"],
  "Gazebo simulation workflows": ["robot", "roboticArm"],
  "Sensor-to-action pipelines": ["robot"],
  "Obstacle avoidance": ["robot"],
  ESP32: ["rfid", "oled"],
  "Analog & digital electronics": ["distance"],
  "PLC programming": ["plc"],
  "Siemens TIA Portal": ["plc"],
  "Ladder logic": ["plc"],
};

export const experience: {
  title: string;
  period: string;
  kind: string;
  body: string;
  /** Where a visitor can check it. */
  link?: { label: string; href: string };
}[] = [
  {
    title: "Independent Web Development",
    period: "~6 Years",
    kind: "Development Experience",
    body: "A sustained technical background building websites and web applications — frontend and backend implementation, deployment, debugging, and maintenance across personal and collaborative projects.",
    link: { label: "See the code on GitHub", href: "https://github.com/shahedtheboss" },
  },
  {
    title: "MERN Stack Mentorship",
    period: "2021 – 2023",
    kind: "Teaching Experience",
    body: "Tutored thousands of students live in MERN-stack web development at an educational platform.",
  },
  {
    title: "Freelancing",
    period: "4+ Years",
    kind: "Freelance Experience",
    body: "Worked as a full-stack web developer on Freelancer, Upwork and Fiverr for over four years, delivering client websites and web applications end to end.",
  },
  {
    title: "Industrial Automation Training",
    period: "Completed",
    kind: "Technical Training",
    body: "Hands-on training with Siemens TIA Portal, PLC programming and simulation, ladder logic, HMI systems, sensors and pneumatic systems, and conveyor automation — including a conveyor bottle-separation design exercise.",
    link: { label: "See the certificate", href: "#certifications" },
  },
  {
    title: "Industrial Visits",
    period: "Completed",
    kind: "Industrial Exposure",
    body: "Observed AI-assisted bottle rejection, HMI and conveyor systems, servo motors and sensors, PLC-based industrial control, boiler and turbine protection concepts, and control-room workflows at manufacturing and power-generation facilities.",
  },
];

export type Certification = {
  key:
    | "mlContest"
    | "pytorchBootcamp"
    | "industrialAutomation"
    | "sciblitz"
    | "mieRobolution"
    | "datathon"
    | "aiBuildersHackathon"
    | "iccit2026";
  /** Short result shown as a label on the certificate. Must be backed by the entry itself. */
  highlight?: string;
  award: string;
  title: string;
  issuer: string;
  period?: string;
  body: string;
};

export const certifications: Certification[] = [
  {
    key: "mlContest",
    highlight: "1st prize",
    award: "1st Prize",
    title: "CUET ML Contest 2.0",
    issuer: "IEEE Computer Society CUET Student Branch Chapter",
    body: "Secured first prize in the CUET ML Contest 2.0, organized by the IEEE Computer Society CUET Student Branch Chapter.",
  },
  {
    key: "iccit2026",
    highlight: "Paper presented",
    award: "Certificate of Presentation",
    title: "IEEE ICCIT 2026 — Paper Presentation",
    issuer:
      "29th International Conference on Computer and Information Technology · IEEE Bangladesh Section",
    period: "December 18–20, 2026 · Long Beach Hotel, Cox's Bazar",
    body: 'Paper 2845, "When Language Leads the Look: A Calibrated Multimodal Ensemble for Bengali Disaster Classification", co-authored with Mohammad Rahman and presented at the conference.',
  },
  {
    key: "aiBuildersHackathon",
    highlight: "1st of 270 in prelims",
    award: "Finalist, 1st of 270 teams in the preliminary round",
    title: "AI Builders Hackathon 2026 — 24H Grand Finale",
    issuer: "MU CSE Society · MU CSE FEST 2026 · Powered by Phitron",
    period: "December 4–5, 2026 · Metropolitan University, Sylhet",
    body: "Ranked 1st among 270 teams in the preliminary round, then reached the 24-hour grand finale as one of the top 50 and built CHA-BAGAN OPS AI, an AI incident commander for a payments service mesh.",
  },
  {
    key: "pytorchBootcamp",
    highlight: "100% grade",
    award: "Certificate of Excellence",
    title: "PyTorch Bootcamp",
    issuer: "OpenCV University · OpenCV.org",
    period: "October 19, 2026",
    body: "Completed the PyTorch Bootcamp with a 100% grade, issued by OpenCV.org and signed by Dr. Satya Malick (CEO) and Dr. Gary Bradski (President).",
  },
  {
    key: "industrialAutomation",
    award: "Training Completion · 80 hours",
    title: "Industrial Automation Training",
    issuer: "IICT, CUET · EDGE Project, Bangladesh Computer Council (ICT Division)",
    period: "Apr – May 2026 · 80 hours",
    body: 'Completed the 80-hour "Industrial Automation" training under the Digital Skills 4 Students initiative, conducted by the Institute of Information and Communication Technology (IICT), CUET.',
  },
  {
    key: "sciblitz",
    award: "Certificate of Appreciation",
    title: "3 Minute Thesis (3MT) — SciBlitz 1.0",
    issuer: "IEEE CUET Student Branch",
    body: "Recognised for presenting scholarly work in the 3 Minute Thesis segment of SciBlitz 1.0, communicating research concisely and effectively.",
  },
  {
    key: "mieRobolution",
    award: "Certificate of Participation",
    title: "Techathon — MIE ROBOLUTION 1.0",
    issuer: "Department of Mechatronics & Industrial Engineering, CUET",
    period: "May 8 – 10, 2025",
    body: "Took part in the Techathon at MIE ROBOLUTION 1.0 as a member of team Quantum Flex.",
  },
  {
    key: "datathon",
    award: "Certificate of Participation",
    title: "Datathon — CUET CSE Fest 2025",
    issuer: "Department of CSE, CUET · Delineate",
    period: "2025",
    body: "Participated in the Datathon as a member of team Al-Wakeel, working on data analysis, problem-solving, and solution development.",
  },
];

export const journey = [
  {
    step: "01",
    title: "Start of Programming",
    body: "Started learning C programming in junior high in 2017.",
    status: "completed",
  },
  {
    step: "02",
    title: "Web Development",
    body: "Began teaching myself web development in 2020, and have been building and learning with it ever since.",
    status: "completed",
  },
  {
    step: "03",
    title: "Python & ML",
    body: "Picked up Python basics and machine-learning fundamentals in 2024.",
    status: "completed",
  },
  {
    step: "04",
    title: "EEE Foundations",
    body: "Electrical & electronic engineering fundamentals at CUET.",
    status: "completed",
  },
  {
    step: "05",
    title: "PyTorch & Neural Networks",
    body: "Implementing and training neural networks.",
    status: "completed",
  },
  {
    step: "06",
    title: "Reinforcement Learning",
    body: "Q-learning and Deep Q-Networks.",
    status: "completed",
  },
  {
    step: "07",
    title: "ROS 2 & Navigation",
    body: "Robot-navigation systems and simulation.",
    status: "completed",
  },
  {
    step: "08",
    title: "Building & Implementing RL Projects",
    body: "Building and implementing further reinforcement-learning projects.",
    status: "completed",
  },
  {
    step: "09",
    title: "Paper Reproduction",
    body: "Reproducing research and running experiments.",
    status: "in-progress",
  },
  {
    step: "10",
    title: "MLOps & Production Engineering",
    body: "Serving, monitoring and retraining models in production.",
    status: "in-progress",
  },
  {
    step: "11",
    title: "Advanced RL & Control",
    body: "Future exploration of intelligent control.",
    status: "ahead",
  },
];

export const education = {
  institution: "Chittagong University of Engineering and Technology (CUET)",
  program: "B.Sc. in Electrical and Electronic Engineering (EEE)",
  status: "Undergraduate student",
  graduation: "Expected graduation: 2028",
};
