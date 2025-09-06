import { Book, Gamepad2, Trophy, Sparkles } from "lucide-react";
import { AppSettings } from "@shared/schema";
import { cn } from "@/lib/utils";

type Tab = 'cards' | 'game' | 'progress';

interface ChildFriendlyNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  settings: AppSettings;
  isParentMode: boolean;
}

export function ChildFriendlyNav({ activeTab, onTabChange, settings, isParentMode }: ChildFriendlyNavProps) {
  const tabs = [
    {
      id: 'cards' as const,
      icon: Book,
      labelAr: 'البطاقات',
      labelEn: 'Cards',
      color: 'bg-primary',
      hoverColor: 'hover:bg-primary/20',
      description: { ar: 'تعلم كلمات جديدة', en: 'Learn new words' }
    },
    {
      id: 'game' as const,
      icon: Gamepad2,
      labelAr: 'اللعبة',
      labelEn: 'Game',
      color: 'bg-accent',
      hoverColor: 'hover:bg-accent/20',
      description: { ar: 'العب واربح نقاط', en: 'Play and earn points' }
    },
    {
      id: 'progress' as const,
      icon: Trophy,
      labelAr: 'إنجازاتي',
      labelEn: 'My Progress',
      color: 'bg-secondary',
      hoverColor: 'hover:bg-secondary/20',
      description: { ar: 'شاهد تقدمك', en: 'See your progress' }
    }
  ];

  return (
    <nav className="bg-card border-b border-border">
      <div className="max-w-4xl mx-auto px-4 py-2">
        {isParentMode ? (
          // Compact parent mode
          <div className="flex space-x-reverse space-x-8">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "py-3 px-4 border-b-2 font-semibold transition-all duration-200 flex items-center gap-2",
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                  data-testid={`tab-${tab.id}`}
                >
                  <IconComponent className="w-4 h-4" />
                  {settings.language === 'ar' ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        ) : (
          // Child-friendly mode with bigger buttons and animations
          <div className="grid grid-cols-3 gap-4 py-4">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "relative p-6 rounded-2xl transition-all duration-300 text-center group",
                    "transform hover:scale-105 hover:shadow-lg",
                    isActive 
                      ? `${tab.color} text-white shadow-xl scale-105` 
                      : `bg-muted ${tab.hoverColor} text-foreground`
                  )}
                  data-testid={`child-tab-${tab.id}`}
                >
                  {/* Sparkle effect for active tab */}
                  {isActive && (
                    <div className="absolute top-2 right-2">
                      <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                    </div>
                  )}
                  
                  {/* Icon */}
                  <div className={cn(
                    "w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-all",
                    isActive 
                      ? "bg-white/20" 
                      : "bg-primary/10 group-hover:bg-primary/20"
                  )}>
                    <IconComponent className={cn(
                      "w-6 h-6 transition-all",
                      isActive ? "text-white" : "text-primary"
                    )} />
                  </div>
                  
                  {/* Label */}
                  <div className="space-y-1">
                    <h3 className={cn(
                      "font-bold text-lg",
                      isActive ? "text-white" : "text-foreground"
                    )}>
                      {settings.language === 'ar' ? tab.labelAr : tab.labelEn}
                    </h3>
                    <p className={cn(
                      "text-sm",
                      isActive ? "text-white/80" : "text-muted-foreground"
                    )}>
                      {tab.description[settings.language]}
                    </p>
                  </div>
                  
                  {/* Pulse animation for active tab */}
                  {isActive && (
                    <div className="absolute inset-0 rounded-2xl bg-white/20 animate-ping" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}