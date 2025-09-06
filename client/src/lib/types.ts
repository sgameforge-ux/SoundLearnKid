export interface GameQuestion {
  id: string;
  imageUrl: string;
  correctAnswer: string;
  options: Array<{
    arabicWord: string;
    englishWord: string;
    isCorrect: boolean;
  }>;
  category: string;
}

export interface Translation {
  ar: string;
  en: string;
}

export interface CategoryInfo {
  id: string;
  name: Translation;
  icon: string;
  color: string;
  totalCards: number;
}
