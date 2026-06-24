import type {
  User,
  Program,
  DayLesson,
  Quiz,
  UserProgress,
  Certificate,
  ActivityItem,
  Testimonial,
  AdminStats,
} from "@/types";

// ── Mock User ─────────────────────────────
export const mockUser: User = {
  id: "u_001",
  name: "Alex Rahman",
  email: "alex@example.com",
  avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Alex",
  role: "student",
  createdAt: "2026-05-01T00:00:00Z",
  streak: 7,
  totalCompleted: 12,
};

// ── Mock Programs ─────────────────────────
export const mockPrograms: Program[] = [
  {
    id: "prog_001",
    slug: "ai-fundamentals-30",
    title: "AI Fundamentals in 30 Days",
    description:
      "Go from zero to fluent in AI concepts — LLMs, prompt engineering, agents, and more.",
    goal: "ai-learning",
    totalDays: 30,
    level: "beginner",
    category: "AI Learning",
    icon: "🤖",
    color: "from-blue-500 to-cyan-500",
    enrolled: 4210,
    rating: 4.9,
    tags: ["AI", "LLMs", "Prompt Engineering", "Agents"],
  },
  {
    id: "prog_002",
    slug: "productivity-mastery-21",
    title: "Productivity Mastery: 21 Days",
    description:
      "Build high-performance daily systems using proven frameworks like GTD and Deep Work.",
    goal: "productivity",
    totalDays: 21,
    level: "beginner",
    category: "Productivity",
    icon: "⚡",
    color: "from-amber-500 to-orange-500",
    enrolled: 3100,
    rating: 4.8,
    tags: ["GTD", "Deep Work", "Systems", "Focus"],
  },
  {
    id: "prog_003",
    slug: "growth-marketing-28",
    title: "Growth Marketing Blueprint",
    description:
      "28-day intensive covering SEO, paid ads, content strategy, and funnel optimization.",
    goal: "marketing",
    totalDays: 28,
    level: "intermediate",
    category: "Marketing",
    icon: "📈",
    color: "from-pink-500 to-rose-500",
    enrolled: 2750,
    rating: 4.7,
    tags: ["SEO", "Ads", "Content", "Funnels"],
  },
  {
    id: "prog_004",
    slug: "ux-design-foundations-14",
    title: "UX Design Foundations",
    description:
      "Learn user research, wireframing, Figma, and design systems in 14 focused days.",
    goal: "design",
    totalDays: 14,
    level: "beginner",
    category: "Design",
    icon: "🎨",
    color: "from-purple-500 to-violet-500",
    enrolled: 1980,
    rating: 4.8,
    tags: ["Figma", "UX", "Wireframing", "Research"],
  },
  {
    id: "prog_005",
    slug: "job-prep-accelerator-20",
    title: "Job Prep Accelerator",
    description:
      "Resume, LinkedIn, mock interviews, and offer negotiation — land your next role in 20 days.",
    goal: "job-prep",
    totalDays: 20,
    level: "beginner",
    category: "Job Prep",
    icon: "💼",
    color: "from-emerald-500 to-teal-500",
    enrolled: 2300,
    rating: 4.9,
    tags: ["Resume", "Interview", "LinkedIn", "Negotiation"],
  },
];

// ── Mock Lesson (Day 3) ───────────────────
export const mockLesson: DayLesson = {
  id: "day_003",
  programId: "prog_001",
  dayNumber: 3,
  title: "How Large Language Models Work",
  subtitle: "Understanding transformers, tokens, and attention mechanisms",
  whyItMatters:
    "LLMs are the backbone of every AI tool you'll use — from ChatGPT to Copilot. Understanding how they work gives you the intuition to prompt them better, identify their limitations, and build on top of them confidently.",
  whatYouLearn: [
    "What a token is and why it matters for LLM prompts",
    "How the transformer architecture processes language",
    "Why context window size affects AI behavior",
    "The role of temperature and sampling in outputs",
    "Common failure modes of LLMs and how to avoid them",
  ],
  steps: [
    {
      step: 1,
      title: "From Text to Tokens",
      content:
        "LLMs don't read words — they read tokens. A token is roughly 4 characters or ¾ of a word. 'EloyBrain' becomes 2 tokens: 'Eloy' + 'Brain'. Why does this matter? Because every model has a token limit (context window), and billing is per token. Short, precise prompts = faster + cheaper outputs.",
    },
    {
      step: 2,
      title: "The Transformer Architecture",
      content:
        "Transformers use 'attention' — a mechanism that lets the model weigh how relevant each word is to every other word in the input. When you write 'The bank by the river was steep', attention helps the model understand 'bank' means a riverbank, not a financial institution.",
    },
    {
      step: 3,
      title: "Context Windows Explained",
      content:
        "The context window is the model's short-term memory. GPT-4 Turbo has 128k tokens (~100k words). Older models had 4k. The larger the window, the more history and detail the model can reference — but also the more expensive each call. Always trim irrelevant context from long prompts.",
    },
    {
      step: 4,
      title: "Temperature & Sampling",
      content:
        "Temperature controls creativity vs. precision. Temperature=0 gives deterministic, focused answers (great for code). Temperature=1 gives diverse, creative outputs (great for brainstorming). Most APIs default to 0.7 — a middle ground. Adjust based on your use case.",
    },
    {
      step: 5,
      title: "Common Failure Modes",
      content:
        "LLMs hallucinate (confidently make things up), lose coherence over long outputs, struggle with math, and have knowledge cutoffs. Key mitigation: ground your prompts with real data, use retrieval-augmented generation (RAG) for factual tasks, and always validate critical outputs.",
    },
  ],
  estimatedMinutes: 12,
  status: "current",
};

// ── Mock Quiz ─────────────────────────────
export const mockQuiz: Quiz = {
  id: "quiz_003",
  dayId: "day_003",
  dayNumber: 3,
  programId: "prog_001",
  passingScore: 70,
  cooldownMinutes: 5,
  questions: [
    {
      id: "q1",
      type: "mcq",
      question: "What is a 'token' in the context of Large Language Models?",
      options: [
        { id: "a", text: "A single word in the input text" },
        { id: "b", text: "Roughly 4 characters or ¾ of a word" },
        { id: "c", text: "A complete sentence unit" },
        { id: "d", text: "A network request to the AI API" },
      ],
      correctAnswer: "b",
      explanation:
        "A token is roughly 4 characters or ¾ of a word. LLMs process text as tokens, not words, which affects context window limits and API costs.",
    },
    {
      id: "q2",
      type: "true-false",
      question:
        "A higher temperature setting (closer to 1) makes LLM outputs more deterministic and precise.",
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswer: "false",
      explanation:
        "False. Higher temperature = more creative and diverse outputs. Lower temperature (closer to 0) = more deterministic and focused.",
    },
    {
      id: "q3",
      type: "mcq",
      question: "What is the primary purpose of the 'attention mechanism' in transformers?",
      options: [
        { id: "a", text: "To reduce the computational cost of training" },
        { id: "b", text: "To weigh how relevant each word is to every other word" },
        { id: "c", text: "To store long-term memory between sessions" },
        { id: "d", text: "To convert text to numerical embeddings" },
      ],
      correctAnswer: "b",
      explanation:
        "The attention mechanism lets the model understand word relationships — helping it distinguish context like 'bank' (river) vs 'bank' (financial).",
    },
    {
      id: "q4",
      type: "mcq",
      question: "Which approach best mitigates LLM hallucinations for factual tasks?",
      options: [
        { id: "a", text: "Increasing the temperature setting" },
        { id: "b", text: "Using a larger context window" },
        { id: "c", text: "Retrieval-Augmented Generation (RAG)" },
        { id: "d", text: "Reducing the number of tokens in the prompt" },
      ],
      correctAnswer: "c",
      explanation:
        "RAG grounds LLM outputs by retrieving real, up-to-date information before generating a response, significantly reducing hallucination on factual queries.",
    },
    {
      id: "q5",
      type: "true-false",
      question:
        "A larger context window allows the model to reference more historical conversation and detail.",
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswer: "true",
      explanation:
        "True. The context window is the model's working memory. Larger windows (e.g., 128k tokens) allow referencing much more history, but at higher cost.",
    },
  ],
};

// ── Mock User Progress ────────────────────
export const mockProgress: UserProgress = {
  userId: "u_001",
  programId: "prog_001",
  currentDay: 3,
  completedDays: [1, 2],
  streak: 7,
  longestStreak: 12,
  completionPercentage: 7,
  lastActiveDate: new Date().toISOString(),
  enrolledAt: "2026-06-01T00:00:00Z",
  quizAttempts: [
    {
      id: "att_001",
      quizId: "quiz_001",
      userId: "u_001",
      score: 100,
      passed: true,
      answers: {},
      attemptedAt: "2026-06-01T10:00:00Z",
    },
    {
      id: "att_002",
      quizId: "quiz_002",
      userId: "u_001",
      score: 80,
      passed: true,
      answers: {},
      attemptedAt: "2026-06-02T10:00:00Z",
    },
  ],
};

// ── Mock Certificate ──────────────────────
export const mockCertificate: Certificate = {
  id: "cert_001",
  userId: "u_001",
  programId: "prog_001",
  programTitle: "AI Fundamentals in 30 Days",
  userName: "Alex Rahman",
  uniqueCode: "EB-X4K9M2PQ",
  issuedAt: "2026-07-01T00:00:00Z",
  shareUrl: "https://eloybrain.com/verify/EB-X4K9M2PQ",
};

// ── Mock Activity Feed ────────────────────
export const mockActivity: ActivityItem[] = [
  {
    id: "act_001",
    type: "quiz_passed",
    title: "Quiz Passed — Day 2",
    description: "Scored 80% on 'Neural Networks Explained'",
    date: "2026-06-02T10:30:00Z",
    score: 80,
  },
  {
    id: "act_002",
    type: "lesson_completed",
    title: "Lesson Completed — Day 2",
    description: "Neural Networks Explained",
    date: "2026-06-02T10:00:00Z",
  },
  {
    id: "act_003",
    type: "streak_milestone",
    title: "🔥 7-Day Streak!",
    description: "You've been learning for 7 days straight. Keep it up!",
    date: "2026-06-02T00:00:00Z",
  },
  {
    id: "act_004",
    type: "quiz_passed",
    title: "Quiz Passed — Day 1",
    description: "Scored 100% on 'What Is AI?'",
    date: "2026-06-01T11:00:00Z",
    score: 100,
  },
];

// ── Mock Testimonials ─────────────────────
export const mockTestimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    role: "Product Manager at Stripe",
    avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Priya",
    content:
      "EloyBrain's day-wise structure is exactly what I needed. I tried 3 other platforms and never finished a course. Here, the quiz gates kept me accountable. Completed AI Fundamentals in 32 days!",
    rating: 5,
    program: "AI Fundamentals in 30 Days",
  },
  {
    id: "t2",
    name: "Marcus Chen",
    role: "Freelance Designer",
    avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Marcus",
    content:
      "The UX Design program changed how I think about my work. Short daily lessons that I could actually finish during lunch. The streak system made me look forward to opening the app every morning.",
    rating: 5,
    program: "UX Design Foundations",
  },
  {
    id: "t3",
    name: "Sarah O'Brien",
    role: "Marketing Lead at Shopify",
    avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sarah",
    content:
      "I was skeptical about day-wise learning at first, but the Growth Marketing Blueprint proved me wrong. The quizzes are tough but fair. Got a promotion 2 months after completing it.",
    rating: 5,
    program: "Growth Marketing Blueprint",
  },
  {
    id: "t4",
    name: "Daniel Okafor",
    role: "Software Engineer",
    avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Daniel",
    content:
      "Best structured learning experience I've had. The certificate is actually recognized — I added it to my LinkedIn and got 3 recruiter messages that week. Highly recommend Job Prep Accelerator.",
    rating: 5,
    program: "Job Prep Accelerator",
  },
  {
    id: "t5",
    name: "Aisha Ndiaye",
    role: "Startup Founder",
    avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Aisha",
    content:
      "I've used Coursera, Udemy, and Skillshare. EloyBrain is the only platform where I actually retained what I learned. The quiz-before-unlock mechanic is brilliant. Completed Productivity Mastery last month.",
    rating: 5,
    program: "Productivity Mastery: 21 Days",
  },
];

// ── Mock Admin Stats ──────────────────────
export const mockAdminStats: AdminStats = {
  totalUsers: 12430,
  activeToday: 1847,
  quizPassRate: 78,
  completionRate: 94,
  totalPrograms: 50,
  certificatesIssued: 3218,
};

// ── Mock Admin Users ──────────────────────
export const mockAdminUsers = [
  { id: "u_001", name: "Alex Rahman", email: "alex@example.com", program: "AI Fundamentals", day: 3, streak: 7, joined: "2026-06-01" },
  { id: "u_002", name: "Priya Sharma", email: "priya@stripe.com", program: "AI Fundamentals", day: 30, streak: 30, joined: "2026-05-01" },
  { id: "u_003", name: "Marcus Chen", email: "marcus@design.co", program: "UX Design Foundations", day: 14, streak: 14, joined: "2026-05-10" },
  { id: "u_004", name: "Sarah O'Brien", email: "sarah@shopify.com", program: "Growth Marketing", day: 22, streak: 5, joined: "2026-05-15" },
  { id: "u_005", name: "Daniel Okafor", email: "daniel@dev.io", program: "Job Prep", day: 20, streak: 20, joined: "2026-05-20" },
  { id: "u_006", name: "Aisha Ndiaye", email: "aisha@startup.ng", program: "Productivity Mastery", day: 21, streak: 21, joined: "2026-05-25" },
  { id: "u_007", name: "James Kim", email: "james@corp.co", program: "AI Fundamentals", day: 8, streak: 4, joined: "2026-06-10" },
  { id: "u_008", name: "Lena Weber", email: "lena@design.de", program: "UX Design Foundations", day: 6, streak: 6, joined: "2026-06-12" },
];

// ── Mock Day Timeline ─────────────────────
export const mockDayTimeline = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  status: i < 5 ? "completed" : i === 5 ? "current" : "locked",
  logo: [
    "https://api.iconify.design/tdesign:precise-monitor.svg", // Day 1
    "https://api.iconify.design/logos:openai-icon.svg", // ChatGPT
    "https://api.iconify.design/logos:google-gemini.svg", // Gemini
    "https://api.iconify.design/logos:claude.svg", // Claude
    "https://api.iconify.design/simple-icons:midjourney.svg", // Midjourney (simple icon)
    "https://api.iconify.design/lucide:video.svg", // Synthesia (icon placeholder)
    "https://api.iconify.design/logos:perplexity-icon.svg", // Perplexity
    "https://api.iconify.design/logos:canva.svg", // Canva
    "https://api.iconify.design/logos:openai-icon.svg", // DALL-E 3
    "https://api.iconify.design/lucide:pen-tool.svg", // Jasper (icon placeholder)
    "https://api.iconify.design/logos:notion-icon.svg", // Notion AI
    "https://api.iconify.design/simple-icons:x.svg", // Grok (xAI)
    "https://api.iconify.design/logos:microsoft-copilot.svg", // Copilot
    "https://api.iconify.design/lucide:bar-chart-3.svg", // Fathom
    "https://api.iconify.design/logos:zapier-icon.svg", // Zapier
    "https://api.iconify.design/lucide:presentation.svg", // Beautiful.ai
  ][i] || "https://api.iconify.design/lucide:book-open.svg",
  title: [
    "What Is AI? (The Basics)",
    "ChatGPT: Mastering LLM Conversations",
    "Gemini: Google's Multi-Modal AI",
    "Claude: Anthropic's Natural Conversations",
    "Midjourney: AI Art Generation",
    "Synthesia: AI Video Creation",
    "Perplexity: The AI Search Engine",
    "Canva Magic Studio: AI-Powered Design",
    "DALL-E 3: Precise Image Creation",
    "Jasper: AI for Content Strategy",
    "Notion AI: Workplace Productivity",
    "Grok: Real-time X (Twitter) AI",
    "Microsoft Copilot: Daily AI Assistant",
    "Fathom: AI Meeting Summaries",
    "Zapier AI: Automation Workflow AI",
    "Beautiful.ai: Smart Presentation Design",
  ][i] ?? `Day ${i + 1} Lesson`,
}));
