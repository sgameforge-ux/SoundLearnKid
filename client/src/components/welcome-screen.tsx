import { useState } from "react";
import { Play, Volume2, Book, Gamepad2, ChevronRight, ChevronLeft } from "lucide-react";
import { AppSettings } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface WelcomeScreenProps {
  settings: AppSettings;
  onComplete: () => void;
  onLanguageChange: (language: 'ar' | 'en') => void;
}

export function WelcomeScreen({ settings, onComplete, onLanguageChange }: WelcomeScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      titleAr: "مرحباً بك في علم ابنك بصوتك",
      titleEn: "Welcome to Teach Your Child with Your Voice",
      descriptionAr: "تطبيق تعليمي تفاعلي يساعد طفلك على تعلم الكلمات باللغتين العربية والإنجليزية",
      descriptionEn: "An interactive educational app that helps your child learn words in both Arabic and English",
      icon: Book,
      color: "bg-primary"
    },
    {
      titleAr: "اختر اللغة المفضلة",
      titleEn: "Choose Your Preferred Language",
      descriptionAr: "يمكنك التبديل بين العربية والإنجليزية في أي وقت من الإعدادات",
      descriptionEn: "You can switch between Arabic and English anytime from settings",
      icon: Volume2,
      color: "bg-accent"
    },
    {
      titleAr: "تعلم مع البطاقات التعليمية",
      titleEn: "Learn with Educational Cards",
      descriptionAr: "بطاقات تفاعلية مع الصور والأصوات لتعليم الكلمات والمشاعر والأنشطة",
      descriptionEn: "Interactive cards with images and sounds to teach words, emotions, and activities",
      icon: Book,
      color: "bg-secondary"
    },
    {
      titleAr: "العب لعبة PECS الممتعة",
      titleEn: "Play the Fun PECS Game",
      descriptionAr: "لعبة تعليمية تساعد على ربط الصورة بالكلمة الصحيحة",
      descriptionEn: "Educational game that helps connect images with the correct words",
      icon: Gamepad2,
      color: "bg-orange-500"
    }
  ];

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleLanguageSelect = (language: 'ar' | 'en') => {
    onLanguageChange(language);
    handleNext();
  };

  const IconComponent = currentStepData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-0 overflow-hidden">
        <CardContent className="p-0">
          {/* Progress Indicator */}
          <div className="bg-muted p-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                {settings.language === 'ar' ? 'خطوة' : 'Step'} {currentStep + 1} {settings.language === 'ar' ? 'من' : 'of'} {steps.length}
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-8 text-center space-y-6">
            {/* Icon */}
            <div className={`w-24 h-24 ${currentStepData.color} rounded-full mx-auto flex items-center justify-center`}>
              <IconComponent className="w-12 h-12 text-white" />
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-foreground">
              {settings.language === 'ar' ? currentStepData.titleAr : currentStepData.titleEn}
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
              {settings.language === 'ar' ? currentStepData.descriptionAr : currentStepData.descriptionEn}
            </p>

            {/* Language Selection (Step 2) */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <p className="text-base font-medium text-foreground">
                  {settings.language === 'ar' ? 'اختر اللغة:' : 'Choose Language:'}
                </p>
                <div className="flex justify-center gap-4">
                  <Button
                    size="lg"
                    onClick={() => handleLanguageSelect('ar')}
                    className="font-bold text-lg px-8 py-4"
                    data-testid="select-arabic"
                  >
                    العربية
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => handleLanguageSelect('en')}
                    className="font-bold text-lg px-8 py-4"
                    data-testid="select-english"
                  >
                    English
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          {currentStep !== 1 && (
            <div className="px-8 pb-8 flex justify-between items-center">
              <Button
                variant="ghost"
                onClick={handlePrevious}
                disabled={isFirstStep}
                className="flex items-center gap-2"
                data-testid="welcome-previous"
              >
                <ChevronLeft className={cn("w-4 h-4", settings.language === 'ar' && "rtl-flip")} />
                {settings.language === 'ar' ? 'السابق' : 'Previous'}
              </Button>

              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      "w-3 h-3 rounded-full transition-all duration-300",
                      index === currentStep ? "bg-primary scale-125" : "bg-border"
                    )}
                  />
                ))}
              </div>

              <Button
                onClick={handleNext}
                className="flex items-center gap-2"
                data-testid="welcome-next"
              >
                {isLastStep ? (
                  <>
                    <Play className="w-4 h-4" />
                    {settings.language === 'ar' ? 'ابدأ التعلم' : 'Start Learning'}
                  </>
                ) : (
                  <>
                    {settings.language === 'ar' ? 'التالي' : 'Next'}
                    <ChevronRight className={cn("w-4 h-4", settings.language === 'ar' && "rtl-flip")} />
                  </>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}