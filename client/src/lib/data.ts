import { EducationalCard, Achievement } from "@shared/schema";
import { GameQuestion, CategoryInfo } from "./types";

export const categories: CategoryInfo[] = [
  {
    id: "words",
    name: { ar: "كلمات أساسية", en: "Basic Words" },
    icon: "book",
    color: "bg-primary",
    totalCards: 20,
  },
  {
    id: "emotions",
    name: { ar: "المشاعر", en: "Emotions" },
    icon: "smile",
    color: "bg-accent",
    totalCards: 15,
  },
  {
    id: "activities",
    name: { ar: "الأنشطة اليومية", en: "Daily Activities" },
    icon: "clock",
    color: "bg-orange-500",
    totalCards: 15,
  },
];

export const educationalCards: EducationalCard[] = [
  // Basic Words
  {
    id: "card-book",
    arabicWord: "كتاب",
    englishWord: "Book",
    category: "words",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 75,
  },
  {
    id: "card-pen",
    arabicWord: "قلم",
    englishWord: "Pen",
    category: "words",
    imageUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 60,
  },
  {
    id: "card-water",
    arabicWord: "ماء",
    englishWord: "Water",
    category: "words",
    imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 90,
  },
  {
    id: "card-apple",
    arabicWord: "تفاحة",
    englishWord: "Apple",
    category: "words",
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 85,
  },

  // Emotions
  {
    id: "card-happy",
    arabicWord: "سعيد",
    englishWord: "Happy",
    category: "emotions",
    imageUrl: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 85,
  },
  {
    id: "card-sad",
    arabicWord: "حزين",
    englishWord: "Sad",
    category: "emotions",
    imageUrl: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 45,
  },

  // Activities
  {
    id: "card-eat",
    arabicWord: "أكل",
    englishWord: "Eat",
    category: "activities",
    imageUrl: "https://images.unsplash.com/photo-1515169067868-5387ec356754?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 70,
  },
  {
    id: "card-sleep",
    arabicWord: "نوم",
    englishWord: "Sleep",
    category: "activities",
    imageUrl: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    progress: 95,
  },
];

export const gameQuestions: GameQuestion[] = [
  {
    id: "q1",
    imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    correctAnswer: "apple",
    category: "words",
    options: [
      { arabicWord: "تفاحة", englishWord: "Apple", isCorrect: true },
      { arabicWord: "موز", englishWord: "Banana", isCorrect: false },
      { arabicWord: "برتقال", englishWord: "Orange", isCorrect: false },
      { arabicWord: "عنب", englishWord: "Grapes", isCorrect: false },
    ],
  },
  {
    id: "q2",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
    correctAnswer: "book",
    category: "words",
    options: [
      { arabicWord: "كتاب", englishWord: "Book", isCorrect: true },
      { arabicWord: "قلم", englishWord: "Pen", isCorrect: false },
      { arabicWord: "طاولة", englishWord: "Table", isCorrect: false },
      { arabicWord: "كرسي", englishWord: "Chair", isCorrect: false },
    ],
  },
];

export const achievements: Achievement[] = [
  {
    id: "first-words",
    titleAr: "الكلمات الأولى",
    titleEn: "First Words",
    descriptionAr: "تعلم 5 كلمات جديدة",
    descriptionEn: "Learn 5 new words",
    icon: "star",
    isUnlocked: false,
  },
  {
    id: "streak-master",
    titleAr: "سيد التسلسل",
    titleEn: "Streak Master",
    descriptionAr: "5 أيام متتالية من التعلم",
    descriptionEn: "5 consecutive days of learning",
    icon: "award",
    isUnlocked: false,
  },
  {
    id: "game-champion",
    titleAr: "بطل اللعبة",
    titleEn: "Game Champion",
    descriptionAr: "فوز بـ 10 ألعاب PECS",
    descriptionEn: "Win 10 PECS games",
    icon: "trophy",
    isUnlocked: false,
  },
];

export const translations = {
  app: {
    title: { ar: "علم ابنك بصوتك", en: "Teach Your Child with Your Voice" },
    subtitle: { ar: "تعلم بالصوت والصورة", en: "Learn with Sound and Images" },
  },
  navigation: {
    cards: { ar: "البطاقات التعليمية", en: "Educational Cards" },
    game: { ar: "لعبة PECS", en: "PECS Game" },
    progress: { ar: "التقدم", en: "Progress" },
  },
  settings: {
    title: { ar: "الإعدادات", en: "Settings" },
    language: { ar: "اللغة", en: "Language" },
    audioControl: { ar: "التحكم بالصوت", en: "Audio Control" },
    audioEnabled: { ar: "تشغيل الصوت", en: "Audio Enabled" },
    volume: { ar: "مستوى الصوت", en: "Volume Level" },
    dataManagement: { ar: "إدارة البيانات", en: "Data Management" },
    resetProgress: { ar: "إعادة تعيين التقدم", en: "Reset Progress" },
    help: { ar: "المساعدة", en: "Help" },
    tutorial: { ar: "مشاهدة الشرح", en: "Watch Tutorial" },
    contact: { ar: "التواصل", en: "Contact" },
    developer: { ar: "تطوير", en: "Developed by" },
    developerName: { ar: "بجاوي زكرياء", en: "Begaoui Zakaria" },
  },
  game: {
    title: { ar: "لعبة PECS", en: "PECS Game" },
    subtitle: { ar: "اربط الصورة بالكلمة الصحيحة", en: "Match the image with the correct word" },
    score: { ar: "النقاط", en: "Score" },
    level: { ar: "المستوى", en: "Level" },
    selectCorrect: { ar: "اختر الكلمة الصحيحة:", en: "Choose the correct word:" },
    listenAudio: { ar: "استمع للصوت", en: "Listen to Audio" },
    nextQuestion: { ar: "السؤال التالي", en: "Next Question" },
  },
  progress: {
    title: { ar: "تقدم التعلم", en: "Learning Progress" },
    subtitle: { ar: "متابعة إنجازات طفلك", en: "Track your child's achievements" },
    overall: { ar: "التقدم العام", en: "Overall Progress" },
    wordsLearned: { ar: "كلمة متعلمة", en: "Words Learned" },
    gamesPlayed: { ar: "لعبة مكتملة", en: "Games Completed" },
    streakDays: { ar: "يوم متتالي", en: "Consecutive Days" },
    ofTotal: { ar: "من أصل", en: "out of" },
    thisWeek: { ar: "هذا الأسبوع", en: "this week" },
    learning: { ar: "من التعلم", en: "of learning" },
    categoryProgress: { ar: "التقدم حسب الفئة", en: "Progress by Category" },
    recentAchievements: { ar: "الإنجازات الأخيرة", en: "Recent Achievements" },
  },
};
