import { z } from "zod";

// Educational Card Schema
export const educationalCardSchema = z.object({
  id: z.string(),
  arabicWord: z.string(),
  englishWord: z.string(),
  category: z.enum(["words", "emotions", "activities"]),
  imageUrl: z.string(),
  audioUrl: z.string().optional(),
  progress: z.number().min(0).max(100).default(0),
});

// User Progress Schema
export const userProgressSchema = z.object({
  wordsLearned: z.number().default(0),
  gamesPlayed: z.number().default(0),
  streakDays: z.number().default(0),
  totalScore: z.number().default(0),
  lastPlayDate: z.string().optional(),
  categoryProgress: z.object({
    words: z.number().default(0),
    emotions: z.number().default(0),
    activities: z.number().default(0),
  }),
});

// Game State Schema
export const gameStateSchema = z.object({
  currentScore: z.number().default(0),
  currentLevel: z.number().default(1),
  currentQuestion: z.number().default(0),
  correctAnswers: z.number().default(0),
  totalQuestions: z.number().default(0),
});

// App Settings Schema
export const appSettingsSchema = z.object({
  language: z.enum(["ar", "en"]).default("ar"),
  audioEnabled: z.boolean().default(true),
  volume: z.number().min(0).max(100).default(80),
  darkMode: z.boolean().default(false),
});

// Achievement Schema
export const achievementSchema = z.object({
  id: z.string(),
  titleAr: z.string(),
  titleEn: z.string(),
  descriptionAr: z.string(),
  descriptionEn: z.string(),
  icon: z.string(),
  unlockedAt: z.string().optional(),
  isUnlocked: z.boolean().default(false),
});

export type EducationalCard = z.infer<typeof educationalCardSchema>;
export type UserProgress = z.infer<typeof userProgressSchema>;
export type GameState = z.infer<typeof gameStateSchema>;
export type AppSettings = z.infer<typeof appSettingsSchema>;
export type Achievement = z.infer<typeof achievementSchema>;
