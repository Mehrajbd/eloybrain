// ==========================================
// EloyBrain — Core TypeScript Types
// ==========================================

export type LearningGoal =
  | "ai-learning"
  | "productivity"
  | "marketing"
  | "design"
  | "job-prep";

export type SkillLevel = "beginner" | "intermediate" | "advanced";

export type QuestionType = "mcq" | "true-false" | "short-answer";

export type DayStatus = "locked" | "unlocked" | "completed" | "current";

export type UserRole = "student" | "admin";

// ── User ───────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  streak: number;
  totalCompleted: number;
}

// ── Program / Course ───────────────────────
export interface Program {
  id: string;
  slug: string;
  title: string;
  description: string;
  goal: LearningGoal;
  totalDays: number;
  level: SkillLevel;
  category: string;
  icon: string;
  color: string;
  enrolled: number;
  rating: number;
  tags: string[];
}

// ── Day / Lesson ───────────────────────────
export interface LessonStep {
  step: number;
  title: string;
  content: string;
}

export interface DayLesson {
  id: string;
  programId: string;
  dayNumber: number;
  title: string;
  subtitle: string;
  whyItMatters: string;
  whatYouLearn: string[];
  steps: LessonStep[];
  estimatedMinutes: number;
  status: DayStatus;
}

// ── Quiz ───────────────────────────────────
export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  options?: QuizOption[];
  correctAnswer: string;
  explanation: string;
}

export interface Quiz {
  id: string;
  dayId: string;
  dayNumber: number;
  programId: string;
  questions: QuizQuestion[];
  passingScore: number;
  cooldownMinutes: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  score: number;
  passed: boolean;
  answers: Record<string, string>;
  attemptedAt: string;
}

// ── Progress ───────────────────────────────
export interface UserProgress {
  userId: string;
  programId: string;
  currentDay: number;
  completedDays: number[];
  streak: number;
  longestStreak: number;
  completionPercentage: number;
  lastActiveDate: string;
  enrolledAt: string;
  quizAttempts: QuizAttempt[];
}

// ── Certificate ────────────────────────────
export interface Certificate {
  id: string;
  userId: string;
  programId: string;
  programTitle: string;
  userName: string;
  uniqueCode: string;
  issuedAt: string;
  shareUrl: string;
}

// ── Activity ───────────────────────────────
export interface ActivityItem {
  id: string;
  type: "lesson_completed" | "quiz_passed" | "quiz_failed" | "streak_milestone";
  title: string;
  description: string;
  date: string;
  score?: number;
}

// ── Testimonial ────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  program: string;
}

// ── Onboarding ─────────────────────────────
export interface OnboardingData {
  goal: LearningGoal;
  level: SkillLevel;
  dailyMinutes: number;
  recommendedProgram?: Program;
}

// ── Admin Analytics ────────────────────────
export interface AdminStats {
  totalUsers: number;
  activeToday: number;
  quizPassRate: number;
  completionRate: number;
  totalPrograms: number;
  certificatesIssued: number;
}

// ── Navigation ─────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  badge?: number;
}
