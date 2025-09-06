import { useState, useEffect } from "react";
import { Book, Smile, Clock, Heart, Star, Sparkles } from "lucide-react";
import { AppSettings, UserProgress, GameState } from "@shared/schema";
import { EducationalCard } from "@/components/educational-card";
import { SettingsDrawer } from "@/components/settings-drawer";
import { PECSGame } from "@/components/pecs-game";
import { ProgressSection } from "@/components/progress-section";
import { WelcomeScreen } from "@/components/welcome-screen";
import { ParentModeToggle } from "@/components/parent-mode-toggle";
import { ChildFriendlyNav } from "@/components/child-friendly-nav";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useAudio } from "@/hooks/use-audio";
import { useToast } from "@/hooks/use-toast";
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

  // New user flow states
  const [isFirstTime, setIsFirstTime] = useLocalStorage<boolean>('app-first-time', true);
  const [isParentMode, setIsParentMode] = useLocalStorage<boolean>('parent-mode', false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState<string | null>(null);
  
  const [activeTab, setActiveTab] = useState<Tab>('cards');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [playingAudioCard, setPlayingAudioCard] = useState<string | null>(null);

  const { isPlaying, playAudio, stopAudio } = useAudio();
  const { toast } = useToast();
  const t = translations;

  // Update document direction and language when settings change
  useEffect(() => {
    document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  // Welcome screen completion
  const handleWelcomeComplete = () => {
    setIsFirstTime(false);
    toast({
      title: settings.language === 'ar' ? '🎉 مرحباً بك!' : '🎉 Welcome!',
      description: settings.language === 'ar' 
        ? 'لنبدأ رحلة التعلم الممتعة!'
        : "Let's start your fun learning journey!",
    });
  };

  // Enhanced audio play with feedback
  const handleAudioPlay = (cardId: string) => {
    if (!settings.audioEnabled) return;

    setPlayingAudioCard(cardId);
    setShowSuccessAnimation(cardId);
    
    // Simulate audio URL - in real app, would get from card data or API
    const audioUrl = `https://example.com/audio/${cardId}.mp3`;
    playAudio(audioUrl, settings);

    // Show success feedback
    toast({
      title: settings.language === 'ar' ? '🔊 صوت رائع!' : '🔊 Great sound!',
      description: settings.language === 'ar' 
        ? 'استمع وتعلم الكلمة'
        : 'Listen and learn the word',
    });

    // Reset playing state after simulated duration
    setTimeout(() => {
      setPlayingAudioCard(null);
      setShowSuccessAnimation(null);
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

    toast({
      title: settings.language === 'ar' ? '✅ تم إعادة التعيين' : '✅ Reset Complete',
      description: settings.language === 'ar' 
        ? 'تم مسح جميع البيانات بنجاح'
        : 'All data has been successfully cleared',
    });
  };

  // Enhanced tab change with feedback
  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (!isParentMode) {
      // Show encouraging message for children
      const messages = {
        cards: { ar: '📚 دعنا نتعلم كلمات جديدة!', en: '📚 Let\'s learn new words!' },
        game: { ar: '🎮 وقت اللعب والتعلم!', en: '🎮 Time to play and learn!' },
        progress: { ar: '🏆 انظر كم تعلمت!', en: '🏆 See how much you\'ve learned!' }
      };
      toast({
        title: messages[tab][settings.language],
        description: '',
      });
    }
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
                  <h2 className={cn(
                    "text-2xl font-bold text-foreground flex items-center gap-3 transition-all",
                    !isParentMode && "text-3xl"
                  )}>
                    <div className={cn(
                      `w-8 h-8 ${category.color} rounded-lg flex items-center justify-center transition-all`,
                      !isParentMode && "w-10 h-10 shadow-lg"
                    )}>
                      <IconComponent className={cn(
                        "w-5 h-5 text-white",
                        !isParentMode && "w-6 h-6"
                      )} />
                    </div>
                    {category.name[settings.language]}
                    {!isParentMode && (
                      <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
                    )}
                  </h2>
                  <div className={cn(
                    "grid gap-6 transition-all",
                    isParentMode 
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      : "grid-cols-1 sm:grid-cols-2 gap-8"
                  )}>
                    {categoryCards.map((card) => (
                      <div
                        key={card.id}
                        className={cn(
                          "transition-all duration-300 relative",
                          showSuccessAnimation === card.id && "scale-105 animate-pulse"
                        )}
                      >
                        <EducationalCard
                          card={card}
                          settings={settings}
                          onAudioPlay={handleAudioPlay}
                          isAudioPlaying={playingAudioCard === card.id && isPlaying}
                        />
                        {showSuccessAnimation === card.id && (
                          <div className="absolute top-2 right-2">
                            <Heart className="w-6 h-6 text-red-500 animate-bounce" />
                          </div>
                        )}
                      </div>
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

  // Show welcome screen for first-time users
  if (isFirstTime) {
    return (
      <WelcomeScreen
        settings={settings}
        onComplete={handleWelcomeComplete}
        onLanguageChange={(language) => setSettings({ ...settings, language })}
      />
    );
  }

  return (
    <div className={cn(
      "min-h-screen transition-all duration-300",
      !isParentMode && "bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5"
    )} data-testid="home-page">
      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={setSettings}
        onResetData={handleResetData}
        progress={progress}
      />

      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={cn(
              "transition-all duration-300",
              !isParentMode && "scale-110"
            )}>
              <h1 className={cn(
                "font-bold text-foreground transition-all",
                isParentMode ? "text-2xl" : "text-3xl"
              )}>
                {t.app.title[settings.language]}
              </h1>
              <p className={cn(
                "text-muted-foreground transition-all",
                isParentMode ? "text-sm" : "text-base"
              )}>
                {t.app.subtitle[settings.language]}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Child Profile Placeholder */}
            <div className={cn(
              "bg-secondary rounded-full flex items-center justify-center transition-all cursor-pointer hover:scale-105",
              isParentMode ? "w-12 h-12" : "w-16 h-16 shadow-lg"
            )}
            onClick={() => setIsSettingsOpen(true)}
            data-testid="menu-btn"
            >
              <div className={cn(
                "bg-secondary-foreground rounded-full transition-all",
                isParentMode ? "w-6 h-6" : "w-8 h-8"
              )}></div>
            </div>
            
            {/* Parent Mode Toggle */}
            <ParentModeToggle
              settings={settings}
              isParentMode={isParentMode}
              onParentModeChange={setIsParentMode}
              onSettingsOpen={() => setIsSettingsOpen(true)}
            />
          </div>
        </div>
      </header>

      {/* Enhanced Navigation */}
      <ChildFriendlyNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        settings={settings}
        isParentMode={isParentMode}
      />

      {/* Main Content */}
      <main className={cn(
        "max-w-4xl mx-auto transition-all",
        isParentMode ? "p-6" : "p-8"
      )}>
        {renderTabContent()}
      </main>
    </div>
  );
}