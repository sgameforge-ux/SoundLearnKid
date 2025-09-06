import { Volume2 } from "lucide-react";
import { EducationalCard as CardType, AppSettings } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EducationalCardProps {
  card: CardType;
  settings: AppSettings;
  onAudioPlay: (cardId: string) => void;
  isAudioPlaying: boolean;
}

export function EducationalCard({ 
  card, 
  settings, 
  onAudioPlay, 
  isAudioPlaying 
}: EducationalCardProps) {
  const currentWord = settings.language === 'ar' ? card.arabicWord : card.englishWord;
  const translationWord = settings.language === 'ar' ? card.englishWord : card.arabicWord;

  return (
    <Card className="card-hover overflow-hidden" data-testid={`card-${card.id}`}>
      <img 
        src={card.imageUrl} 
        alt={currentWord}
        className="w-full h-48 object-cover"
      />
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold text-foreground">
            {currentWord}
          </h3>
          <Button
            variant="secondary"
            size="sm"
            className="p-2 rounded-full"
            onClick={() => onAudioPlay(card.id)}
            disabled={!settings.audioEnabled}
            data-testid={`audio-button-${card.id}`}
          >
            <Volume2 
              className={cn(
                "w-5 h-5", 
                isAudioPlaying && "audio-playing"
              )} 
            />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mb-3">
          {translationWord}
        </p>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-accent h-2 rounded-full transition-all duration-500" 
            style={{ width: `${card.progress}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
