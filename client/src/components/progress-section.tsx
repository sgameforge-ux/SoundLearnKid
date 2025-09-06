import { Star, Award, Trophy } from "lucide-react";
import { UserProgress, AppSettings } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { categories, translations } from "@/lib/data";

interface ProgressSectionProps {
  progress: UserProgress;
  settings: AppSettings;
}

export function ProgressSection({ progress, settings }: ProgressSectionProps) {
  const t = translations.progress;

  const categoryProgressData = [
    {
      name: categories[0].name[settings.language],
      current: progress.categoryProgress.words,
      total: categories[0].totalCards,
      color: "bg-primary",
    },
    {
      name: categories[1].name[settings.language],
      current: progress.categoryProgress.emotions,
      total: categories[1].totalCards,
      color: "bg-accent",
    },
    {
      name: categories[2].name[settings.language],
      current: progress.categoryProgress.activities,
      total: categories[2].totalCards,
      color: "bg-secondary",
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: settings.language === 'ar' ? 'إكمال 10 كلمات!' : 'Completed 10 words!',
      timeAgo: settings.language === 'ar' ? 'منذ يومين' : '2 days ago',
      color: 'bg-accent',
    },
    {
      icon: Trophy,
      title: settings.language === 'ar' ? '5 أيام متتالية من التعلم' : '5 consecutive days of learning',
      timeAgo: settings.language === 'ar' ? 'منذ 3 أيام' : '3 days ago',
      color: 'bg-primary',
    },
    {
      icon: Star,
      title: settings.language === 'ar' ? 'أول لعبة PECS مكتملة' : 'First PECS game completed',
      timeAgo: settings.language === 'ar' ? 'منذ أسبوع' : '1 week ago',
      color: 'bg-secondary',
    },
  ];

  return (
    <div className="space-y-8" data-testid="progress-section">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">
          {t.title[settings.language]}
        </h2>
        <p className="text-lg text-muted-foreground">
          {t.subtitle[settings.language]}
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="shadow-xl border-border">
        <CardHeader>
          <CardTitle className="text-center">
            {t.overall[settings.language]}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary" data-testid="words-learned">
                  {progress.wordsLearned}
                </span>
              </div>
              <p className="font-semibold text-foreground">
                {t.wordsLearned[settings.language]}
              </p>
              <p className="text-sm text-muted-foreground">
                {t.ofTotal[settings.language]} 50
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-accent" data-testid="games-played">
                  {progress.gamesPlayed}
                </span>
              </div>
              <p className="font-semibold text-foreground">
                {t.gamesPlayed[settings.language]}
              </p>
              <p className="text-sm text-muted-foreground">
                {t.thisWeek[settings.language]}
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-secondary" data-testid="streak-days">
                  {progress.streakDays}
                </span>
              </div>
              <p className="font-semibold text-foreground">
                {t.streakDays[settings.language]}
              </p>
              <p className="text-sm text-muted-foreground">
                {t.learning[settings.language]}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Progress */}
      <Card className="shadow-xl border-border">
        <CardHeader>
          <CardTitle>{t.categoryProgress[settings.language]}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {categoryProgressData.map((category, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">
                    {category.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {category.current}/{category.total}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className={`${category.color} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${(category.current / category.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Achievements */}
      <Card className="shadow-xl border-border">
        <CardHeader>
          <CardTitle>{t.recentAchievements[settings.language]}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl"
                  data-testid={`achievement-${index}`}
                >
                  <div className={`w-12 h-12 ${achievement.color} rounded-full flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {achievement.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {achievement.timeAgo}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
