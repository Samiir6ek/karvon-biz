const STORAGE_KEY = "karvon-progress-v1";

type ProgressState = {
  completedLessons: string[];
  passedQuizzes?: number[];
  quizScores?: Record<number, number>;
};

function readState(): ProgressState {
  if (typeof window === "undefined") return { completedLessons: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedLessons: [] };
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.completedLessons)) return parsed;
    return { completedLessons: [] };
  } catch {
    return { completedLessons: [] };
  }
}

function writeState(state: ProgressState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("karvon-progress-change"));
}

export function getCompletedLessons(): string[] {
  return readState().completedLessons;
}

export function isLessonComplete(lessonId: string): boolean {
  return readState().completedLessons.includes(lessonId);
}

export function markLessonComplete(lessonId: string): void {
  const state = readState();
  if (!state.completedLessons.includes(lessonId)) {
    state.completedLessons.push(lessonId);
    writeState(state);
  }
}

export function unmarkLessonComplete(lessonId: string): void {
  const state = readState();
  if (state.completedLessons.includes(lessonId)) {
    state.completedLessons = state.completedLessons.filter((id) => id !== lessonId);
    writeState(state);
  }
}

export function trackCompletionCount(
  completed: string[],
  trackId: number
): number {
  return completed.filter((id) => id.startsWith(`${trackId}.`)).length;
}

export function isQuizPassed(trackId: number): boolean {
  return (readState().passedQuizzes ?? []).includes(trackId);
}

export function markQuizPassed(trackId: number, score: number): void {
  const state = readState();
  const passed = state.passedQuizzes ?? [];
  const scores = state.quizScores ?? {};
  state.quizScores = { ...scores, [trackId]: score };
  if (!passed.includes(trackId)) {
    state.passedQuizzes = [...passed, trackId];
  }
  writeState(state);
}

export function getQuizScore(trackId: number): number {
  return readState().quizScores?.[trackId] ?? 5;
}

export const PROGRESS_EVENT = "karvon-progress-change";
