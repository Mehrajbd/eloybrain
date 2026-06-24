// ==========================================
// EloyBrain — App Constants
// ==========================================

export const APP_NAME = "EloyBrain";
export const APP_TAGLINE = "One Phase a Day. One Step Closer to Mastery.";
export const PASSING_SCORE = 70; // Default quiz passing percentage

export const LEARNING_GOALS = [
  {
    id: "ai-learning",
    label: "AI Learning",
    icon: "🤖",
    description: "Master AI concepts from fundamentals to advanced",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
  },
  {
    id: "productivity",
    label: "Productivity",
    icon: "⚡",
    description: "Build systems that 10x your output",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "📈",
    description: "Growth marketing & digital strategy",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
  },
  {
    id: "design",
    label: "Design",
    icon: "🎨",
    description: "UI/UX design principles & workflows",
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
  },
  {
    id: "job-prep",
    label: "Job Prep",
    icon: "💼",
    description: "Interview skills & career readiness",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
  },
] as const;

export const SKILL_LEVELS = [
  {
    id: "beginner",
    label: "Beginner",
    description: "New to this topic",
    icon: "🌱",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    description: "Some experience",
    icon: "🌿",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Deep knowledge",
    icon: "🌳",
  },
] as const;

export const TIME_COMMITMENTS = [5, 10, 15, 20, 30, 45, 60];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { 
    label: "Programs", 
    href: "/programs",
    dropdown: [
      { label: "AI Fundamentals", href: "/programs" },
      { label: "Machine Learning", href: "/programs" },
      { label: "Data Science", href: "/programs" },
    ]
  },
  { 
    label: "Pages", 
    href: "#",
    dropdown: [
      { label: "Instructors", href: "/#about" },
      { label: "Membership", href: "/#pricing" },
      { label: "Success Stories", href: "/#testimonials" },
      { label: "Events", href: "/#programs" },
      { label: "FAQ", href: "/#faq" },
      { label: "Career", href: "/#footer" },
      { label: "Blog", href: "#" },
      { label: "Single Post", href: "#" },
    ]
  },
  { label: "Contact Us", href: "/contact" },
];

export const DASHBOARD_NAV = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "My Learning", href: "/learn/1", icon: "BookOpen" },
  { label: "Progress", href: "/progress", icon: "TrendingUp" },
  { label: "Certificate", href: "/certificate", icon: "Award" },
  { label: "Profile", href: "/profile", icon: "User" },
];

export const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: "BarChart3" },
  { label: "Content", href: "/admin/content", icon: "FileText" },
  { label: "Users", href: "/admin/users", icon: "Users" },
  { label: "Analytics", href: "/admin/analytics", icon: "TrendingUp" },
];

export const PLATFORM_STATS = [
  { label: "Active Learners", value: "12,400+", icon: "Users" },
  { label: "Programs", value: "50+", icon: "BookOpen" },
  { label: "Completion Rate", value: "94%", icon: "TrendingUp" },
  { label: "Certificates Issued", value: "3,200+", icon: "Award" },
];
