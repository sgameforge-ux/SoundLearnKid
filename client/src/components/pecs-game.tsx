import { useState, useEffect } from "react";
import { Volume2, ArrowLeft } from "lucide-react";
import { GameState, AppSettings } from "@shared/schema";
import { GameQuestion } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { gameQuestions, translations } from "@/lib/data";

interface PECSGameProps {
  gameState: GameState;
  settings: AppSettings;
  onGameStateChange: (state: GameState) => void;
  onAudioPlay: (audioId: string) => void;
}

export function PECSGame({ 
  gameState, 
  settings, 
  onGameStateChange,
  onAudioPlay 
}: PECSGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState<GameQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [gamePhase, setGamePhase] = useState<'playing' | 'answered' | 'nextQuestion'>('playing');
  const [showResult, setShowResult] = useState(false);

  const t = translations.game;

  useEffect(() => {
    loadCurrentQuestion();
  }, [gameState.currentQuestion]);

  const loadCurrentQuestion = () => {
    if (gameState.currentQuestion < gameQuestions.length) {
      setCurrentQuestion(gameQuestions[gameState.currentQuestion]);
      setSelectedAnswer(null);
      setGamePhase('playing');
      setShowResult(false);
    }
  };

  const handleAnswerSelect = (answerKey: string, isCorrect: boolean) => {
    setSelectedAnswer(answerKey);
    setGamePhase('answered');
    setShowResult(true);

    const newState = {
      ...gameState,
      totalQuestions: gameState.totalQuestions + 1,
    };

    if (isCorrect) {
      newState.correctAnswers = gameState.correctAnswers + 1;
      newState.currentScore = gameState.currentScore + (10 * gameState.currentLevel);
    }

    onGameStateChange(newState);

    // Auto-advance after showing result
    setTimeout(() => {
      setGamePhase('nextQuestion');
    }, 2000);
  };

  const handleNextQuestion = () => {
    const nextQuestionIndex = gameState.currentQuestion + 1;
    
    if (nextQuestionIndex >= gameQuestions.length) {
      // Game completed
      const finalState = {
        ...gameState,
        currentQuestion: 0,
        currentLevel: gameState.currentLevel + 1,
      };
      onGameStateChange(finalState);
      alert(settings.language === 'ar' ? 'تم إنهاء المستوى!' : 'Level completed!');
    } else {
      onGameStateChange({
        ...gameState,
        currentQuestion: nextQuestionIndex,
      });
    }
  };

  const handleImageAudioPlay = () => {
    if (currentQuestion) {
      onAudioPlay(`question-${currentQuestion.id}`);
    }
  };

  if (!currentQuestion) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">
          {settings.language === 'ar' ? 'لا توجد أسئلة متاحة' : 'No questions available'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8" data-testid="pecs-game">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">
          {t.title[settings.language]}
        </h2>
        <p className="text-lg text-muted-foreground">
          {t.subtitle[settings.language]}
        </p>
      </div>

      <Card className="shadow-xl border-border">
        <CardContent className="p-8">
          {/* Score Display */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-4 bg-muted rounded-xl p-4">
              <div className="text-2xl font-bold text-primary">
                {t.score[settings.language]}: <span data-testid="game-score">{gameState.currentScore}</span>
              </div>
              <div className="w-px h-6 bg-border"></div>
              <div className="text-2xl font-bold text-accent">
                {t.level[settings.language]}: <span data-testid="game-level">{gameState.currentLevel}</span>
              </div>
            </div>
          </div>

          {/* Question Image */}
          <div className="text-center mb-8">
            <div className="inline-block bg-primary/10 rounded-2xl p-8">
              <img 
                src={currentQuestion.imageUrl}
                alt="Game question"
                className="w-48 h-48 object-cover rounded-xl shadow-lg mx-auto"
                data-testid="game-image"
              />
            </div>
            <p className="mt-4 text-xl text-muted-foreground">
              {t.selectCorrect[settings.language]}
            </p>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8" data-testid="game-options">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === `option-${index}`;
              const showCorrect = showResult && option.isCorrect;
              const showWrong = showResult && isSelected && !option.isCorrect;

              return (
                <button
                  key={index}
                  className={cn(
                    "game-card bg-card border-2 border-border rounded-xl p-6 text-center transition-all",
                    "hover:border-primary disabled:cursor-not-allowed",
                    isSelected && "selected",
                    showCorrect && "correct",
                    showWrong && "wrong"
                  )}
                  onClick={() => handleAnswerSelect(`option-${index}`, option.isCorrect)}
                  disabled={gamePhase !== 'playing'}
                  data-testid={`game-option-${index}`}
                >
                  <div className="text-2xl font-bold text-foreground mb-2">
                    {settings.language === 'ar' ? option.arabicWord : option.englishWord}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {settings.language === 'ar' ? option.englishWord : option.arabicWord}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Game Actions */}
          <div className="flex justify-center gap-4">
            <Button
              variant="secondary"
              onClick={handleImageAudioPlay}
              disabled={!settings.audioEnabled}
              className="flex items-center gap-2"
              data-testid="play-image-audio"
            >
              <Volume2 className="w-5 h-5" />
              {t.listenAudio[settings.language]}
            </Button>
            
            {gamePhase === 'nextQuestion' && (
              <Button
                variant="default"
                onClick={handleNextQuestion}
                className="flex items-center gap-2"
                data-testid="next-question"
              >
                <ArrowLeft className={cn("w-5 h-5", settings.language === 'ar' && "rtl-flip")} />
                {t.nextQuestion[settings.language]}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
