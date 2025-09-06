import { useState } from "react";
import { Plus, Edit, Trash2, BarChart3, Settings, BookOpen, Gamepad2 } from "lucide-react";
import { AppSettings, UserProgress, EducationalCard } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { educationalCards, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ParentManagementProps {
  settings: AppSettings;
  progress: UserProgress;
  onBack: () => void;
}

export function ParentManagement({ settings, progress, onBack }: ParentManagementProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = {
    totalCards: educationalCards.length,
    completedCards: Math.floor(educationalCards.length * 0.6),
    averageProgress: Math.round(educationalCards.reduce((acc, card) => acc + card.progress, 0) / educationalCards.length),
    weakAreas: ['emotions'],
    strongAreas: ['words', 'activities']
  };

  const recentActivity = [
    {
      type: 'card_completed',
      cardName: settings.language === 'ar' ? 'كتاب' : 'Book',
      timestamp: '2 hours ago',
      progress: 100
    },
    {
      type: 'game_played',
      score: 150,
      timestamp: '4 hours ago',
      level: 3
    },
    {
      type: 'streak_achieved',
      days: 7,
      timestamp: '1 day ago'
    }
  ];

  return (
    <div className="space-y-6" data-testid="parent-management">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            {settings.language === 'ar' ? 'إدارة ولي الأمر' : 'Parent Management'}
          </h2>
          <p className="text-muted-foreground">
            {settings.language === 'ar' 
              ? 'إدارة البطاقات والألعاب ومتابعة تقدم الطفل'
              : 'Manage cards, games, and track child progress'
            }
          </p>
        </div>
        <Button
          variant="outline"
          onClick={onBack}
          data-testid="back-to-settings"
        >
          {settings.language === 'ar' ? 'العودة' : 'Back'}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview" data-testid="tab-overview">
            <BarChart3 className="w-4 h-4 mr-2" />
            {settings.language === 'ar' ? 'نظرة عامة' : 'Overview'}
          </TabsTrigger>
          <TabsTrigger value="cards" data-testid="tab-cards">
            <BookOpen className="w-4 h-4 mr-2" />
            {settings.language === 'ar' ? 'البطاقات' : 'Cards'}
          </TabsTrigger>
          <TabsTrigger value="games" data-testid="tab-games">
            <Gamepad2 className="w-4 h-4 mr-2" />
            {settings.language === 'ar' ? 'الألعاب' : 'Games'}
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary" data-testid="total-cards-stat">
                  {stats.totalCards}
                </div>
                <p className="text-sm text-muted-foreground">
                  {settings.language === 'ar' ? 'إجمالي البطاقات' : 'Total Cards'}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-accent" data-testid="completed-cards-stat">
                  {stats.completedCards}
                </div>
                <p className="text-sm text-muted-foreground">
                  {settings.language === 'ar' ? 'بطاقات مكتملة' : 'Completed Cards'}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-secondary" data-testid="average-progress-stat">
                  {stats.averageProgress}%
                </div>
                <p className="text-sm text-muted-foreground">
                  {settings.language === 'ar' ? 'متوسط التقدم' : 'Average Progress'}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-500" data-testid="streak-days-stat">
                  {progress.streakDays}
                </div>
                <p className="text-sm text-muted-foreground">
                  {settings.language === 'ar' ? 'أيام متتالية' : 'Streak Days'}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Performance Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  {settings.language === 'ar' ? 'النشاط الأخير' : 'Recent Activity'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        {activity.type === 'card_completed' && (
                          <p className="font-medium">
                            {settings.language === 'ar' 
                              ? `أكمل بطاقة "${activity.cardName}"`
                              : `Completed card "${activity.cardName}"`
                            }
                          </p>
                        )}
                        {activity.type === 'game_played' && (
                          <p className="font-medium">
                            {settings.language === 'ar' 
                              ? `لعب لعبة PECS (${activity.score} نقطة)`
                              : `Played PECS game (${activity.score} points)`
                            }
                          </p>
                        )}
                        {activity.type === 'streak_achieved' && (
                          <p className="font-medium">
                            {settings.language === 'ar' 
                              ? `حقق ${activity.days} أيام متتالية`
                              : `Achieved ${activity.days} day streak`
                            }
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  {settings.language === 'ar' ? 'تحليل الأداء' : 'Performance Analysis'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-accent mb-2">
                    {settings.language === 'ar' ? 'نقاط القوة' : 'Strong Areas'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {stats.strongAreas.map((area) => (
                      <Badge key={area} variant="default">
                        {categories.find(cat => cat.id === area)?.name[settings.language]}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-orange-500 mb-2">
                    {settings.language === 'ar' ? 'يحتاج تحسين' : 'Needs Improvement'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {stats.weakAreas.map((area) => (
                      <Badge key={area} variant="secondary">
                        {categories.find(cat => cat.id === area)?.name[settings.language]}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Cards Management Tab */}
        <TabsContent value="cards" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              {settings.language === 'ar' ? 'إدارة البطاقات التعليمية' : 'Educational Cards Management'}
            </h3>
            <Button data-testid="add-new-card">
              <Plus className="w-4 h-4 mr-2" />
              {settings.language === 'ar' ? 'إضافة بطاقة' : 'Add Card'}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {categories.map((category) => {
              const categoryCards = educationalCards.filter(card => card.category === category.id);
              return (
                <Card key={category.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{category.name[settings.language]}</span>
                      <Badge variant="outline">{categoryCards.length} cards</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {categoryCards.map((card) => (
                        <div key={card.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{card.arabicWord} / {card.englishWord}</p>
                            <div className="w-20 bg-muted rounded-full h-2 mt-1">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${card.progress}%` }}
                              />
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost" data-testid={`edit-card-${card.id}`}>
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="ghost" data-testid={`delete-card-${card.id}`}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Games Management Tab */}
        <TabsContent value="games" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              {settings.language === 'ar' ? 'إدارة ألعاب PECS' : 'PECS Games Management'}
            </h3>
            <Button data-testid="add-new-question">
              <Plus className="w-4 h-4 mr-2" />
              {settings.language === 'ar' ? 'إضافة سؤال' : 'Add Question'}
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {settings.language === 'ar' ? 'إحصائيات الألعاب' : 'Game Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="total-games-played">
                    {progress.gamesPlayed}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {settings.language === 'ar' ? 'ألعاب ملعوبة' : 'Games Played'}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent" data-testid="total-score">
                    {progress.totalScore}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {settings.language === 'ar' ? 'إجمالي النقاط' : 'Total Score'}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">
                    85%
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {settings.language === 'ar' ? 'معدل الصحيح' : 'Accuracy Rate'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                {settings.language === 'ar' ? 'إدارة الأسئلة' : 'Question Management'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">
                      {settings.language === 'ar' ? 'ما هذه الصورة؟' : 'What is this image?'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {settings.language === 'ar' ? 'فئة: كلمات أساسية' : 'Category: Basic Words'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}