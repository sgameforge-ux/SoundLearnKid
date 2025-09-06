import { useState, useEffect } from "react";
import { Menu, Book, Smile, Clock } from "lucide-react";
import { AppSettings, UserProgress, GameState } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { EducationalCard } from "@/components/educational-card";
import { SettingsDrawer } from "@/components/settings-drawer";
import { PECSGame } from "@/components/pecs-game";
import { ProgressSection } from "@/components/progress-section";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useAudio } from "@/hooks/use-audio";
import { educationalCards, categories, translations } from "@/lib/data";
import { cn } from "@/lib/utils";

type Tab = 'cards' | 'game' | 'progress';

export default function Home() {
  const [settings, setSettings] = useLocalStorage<AppSettings>('app-settings', {
    language: 'ar',
    audioEnabled: true,
    volume: 80,
    darkMode: false,
  });

  const [progress, setProgress] = useLocalStorage<UserProgress>('user-progress', {
    wordsLearned: 25,
    gamesPlayed: 18,
    streakDays: 7,
    totalScore: 1250,
    categoryProgress: {
      words: 12,
      emotions: 8,
      activities: 5,
    },
  });

  const [gameState, setGameState] = useLocalStorage<GameState>('game-state', {
    currentScore: 150,
    currentLevel: 3,
    currentQuestion: 0,
    correctAnswers: 0,
    totalQuestions: 0,
  });

  const [activeTab, setActiveTab] = useState<Tab>('cards');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [playingAudioCard, setPlayingAudioCard] = useState<string | null>(null);

  const { isPlaying, playAudio, stopAudio } = useAudio();
  const t = translations;

  // Update document direction and language when settings change
  useEffect(() => {
    document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  const handleAudioPlay = (cardId: string) => {
    if (!settings.audioEnabled) return;

    setPlayingAudioCard(cardId);
    
    // Simulate audio URL - in real app, would get from card data or API
    const audioUrl = `https://example.com/audio/${cardId}.mp3`;
    playAudio(audioUrl, settings);

    // Reset playing state after simulated duration
    setTimeout(() => {
      setPlayingAudioCard(null);
    }, 2000);
  };

  const handleResetData = () => {
    // Reset all localStorage data
    setProgress({
      wordsLearned: 0,
      gamesPlayed: 0,
      streakDays: 0,
      totalScore: 0,
      categoryProgress: {
        words: 0,
        emotions: 0,
        activities: 0,
      },
    });

    setGameState({
      currentScore: 0,
      currentLevel: 1,
      currentQuestion: 0,
      correctAnswers: 0,
      totalQuestions: 0,
    });

    alert(settings.language === 'ar' ? 'تم إعادة تعيين البيانات بنجاح' : 'Data reset successfully');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'cards':
        return (
          <div className="space-y-8">
            {categories.map((category) => {
              const categoryCards = educationalCards.filter(card => card.category === category.id);
              
              if (categoryCards.length === 0) return null;

              const IconComponent = category.icon === 'book' ? Book : 
                                 category.icon === 'smile' ? Smile : Clock;

              return (
                <section key={category.id} className="space-y-4">
                  <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                    <div className={`w-8 h-8 ${category.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    {category.name[settings.language]}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryCards.map((card) => (
                      <EducationalCard
                        key={card.id}
                        card={card}
                        settings={settings}
                        onAudioPlay={handleAudioPlay}
                        isAudioPlaying={playingAudioCard === card.id && isPlaying}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        );
      
      case 'game':
        return (
          <PECSGame
            gameState={gameState}
            settings={settings}
            onGameStateChange={setGameState}
            onAudioPlay={handleAudioPlay}
          />
        );
      
      case 'progress':
        return (
          <ProgressSection
            progress={progress}
            settings={settings}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen" data-testid="home-page">
      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={setSettings}
        onResetData={handleResetData}
      />

      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="default"
              size="lg"
              onClick={() => setIsSettingsOpen(true)}
              className="p-3 rounded-xl"
              data-testid="menu-btn"
            >
              <Menu className="w-6 h-6" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {t.app.title[settings.language]}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t.app.subtitle[settings.language]}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Child Profile Placeholder */}
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-secondary-foreground rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-card border-b border-border px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-reverse space-x-8">
            {(['cards', 'game', 'progress'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "py-4 px-2 border-b-2 font-semibold transition-colors",
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
                data-testid={`tab-${tab}`}
              >
                {t.navigation[tab][settings.language]}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6">
        {renderTabContent()}
      </main>
    </div>
  );
}
