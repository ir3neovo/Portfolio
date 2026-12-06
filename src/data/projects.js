const projects = [
  {
    id: 1,
    title: "Full-Stack Booking Platform",
    tech: "PHP • MySQL • JavaScript • HTML/CSS",
    description:
      "Built a scheduling platform for students and professors with role-based accounts, appointment booking, notifications, and availability management.",
    github: "https://github.com/losst/MeetPoint",
  },

  {
    id: 2,
    title: "Quantifier Reasoning in LLMs",
    tech: "Python • BERT • Llama 3 • GPT-4",
    description:
      "Evaluated BERT, Llama 3, and GPT-4 across 200 test cases, including 60 commonsense truth judgments, 120 quantifier reasoning examples, and 20 scope ambiguity cases, to assess logical reasoning and reliance on real-world knowledge.",
    github:
      "https://github.com/ir3neovo/Evaluating-Logical-Reasoning-and-Commonsense-Reliance-in-LLMs",
  },

  {
    id: 3,
    title: "Online Ordering Database System",
    tech: "Java • SQL • Relational Databases",
    description:
      "Built an online ordering database with inventory, coupons, billing, and reporting features using SQL procedures and Java.",
  },

  {
    id: 4,
    title: "Operating System Projects",
    tech: "C • Linux • Pthreads",
    description:
      "Developed a command-line shell, process scheduler, PCB management system, and concurrent programming exercises.",
  },

  {
    id: 5,
    title: "MY LITTLE SPACE",
    tech: "HTML • CSS • JavaScript • Bootstrap • GitHub Pages",
    description:
      "Designed and deployed a responsive personal website featuring a recipe collection, interactive journal, and mini-games, with browser-based content management and a pastel-themed interface.",
    github: "https://github.com/ir3neovo/my-little-space",
    demo: "https://ir3neovo.github.io/my-little-space/",
  },

  
{
  id: 6,
  title: "Café Demand Forecasting",
  tech: "Python • scikit-learn • FastAPI • React • TypeScript • Render",
  description:
    "Developed and deployed a full-stack ML application to forecast hourly beverage demand across three cafés. Compared multiple models and implemented a Linear Regression pipeline with historical lag and rolling-average features, achieving a test MAE of 10.90 drinks per hour.",
  github: "https://github.com/ir3neovo/Cafe-Demand-forecasting",
  demo: "https://cafe-demand-dashboard.onrender.com/",
},

  {
    id: 7,
    title: "Tower Defense — First Stand",
    tech: "C++17 • SFML 3.1",
    description:
      "Built a tower defense game where players spend coins to place towers and choose whether to target healers or the enemy closest to the exit during a 12-enemy wave.",
    github: "https://github.com/ir3neovo/TowerDefense-CPP",
  },

  {
    id: 8,
    title: "Machine Checkup — Machine Failure Detection",
    tech: "Python • scikit-learn • pandas • NumPy • Matplotlib",
    description:
      "Independently tuned three classifiers on 10,000 synthetic AI4I observations. SVM and random forest achieved 83.8% held-out failure recall versus 57.4% for logistic regression at an illustrative 5% inspection budget. Improved experiment traceability with reproducible result exports.",
    github: "https://github.com/XuanziWang/ECE1513-machine-failure-detection",
  },
]

export default projects
