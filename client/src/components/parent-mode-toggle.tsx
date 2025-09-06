import { useState } from "react";
import { Shield, Baby, Settings, Eye } from "lucide-react";
import { AppSettings } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface ParentModeToggleProps {
  settings: AppSettings;
  isParentMode: boolean;
  onParentModeChange: (isParentMode: boolean) => void;
  onSettingsOpen: () => void;
}

export function ParentModeToggle({ 
  settings, 
  isParentMode, 
  onParentModeChange,
  onSettingsOpen 
}: ParentModeToggleProps) {
  const [showModeSelector, setShowModeSelector] = useState(false);

  const handleModeToggle = () => {
    if (isParentMode) {
      // Switching to child mode - ask for confirmation
      const confirmed = window.confirm(
        settings.language === 'ar' 
          ? 'هل تريد التبديل إلى وضع الطفل؟ سيتم إخفاء إعدادات الوالدين.'
          : 'Switch to child mode? Parent settings will be hidden.'
      );
      if (confirmed) {
        onParentModeChange(false);
        setShowModeSelector(false);
      }
    } else {
      // Switching to parent mode - show mode selector
      setShowModeSelector(true);
    }
  };

  const confirmParentMode = () => {
    onParentModeChange(true);
    setShowModeSelector(false);
  };

  if (showModeSelector) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center space-y-6">
            <div className="w-16 h-16 bg-orange-500 rounded-full mx-auto flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {settings.language === 'ar' ? 'وضع الوالدين' : 'Parent Mode'}
              </h3>
              <p className="text-muted-foreground">
                {settings.language === 'ar' 
                  ? 'للوصول إلى الإعدادات والتحكم في التطبيق'
                  : 'Access settings and app controls'
                }
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowModeSelector(false)}
                className="flex-1"
                data-testid="cancel-parent-mode"
              >
                {settings.language === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button
                onClick={confirmParentMode}
                className="flex-1"
                data-testid="confirm-parent-mode"
              >
                {settings.language === 'ar' ? 'تأكيد' : 'Confirm'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {/* Mode Indicator */}
      <div className={cn(
        "px-3 py-1 rounded-full text-sm font-medium transition-all",
        isParentMode 
          ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
          : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      )}>
        <div className="flex items-center gap-1">
          {isParentMode ? (
            <>
              <Shield className="w-3 h-3" />
              <span>{settings.language === 'ar' ? 'والد' : 'Parent'}</span>
            </>
          ) : (
            <>
              <Baby className="w-3 h-3" />
              <span>{settings.language === 'ar' ? 'طفل' : 'Child'}</span>
            </>
          )}
        </div>
      </div>

      {/* Parent Controls */}
      {isParentMode && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onSettingsOpen}
          className="p-2 rounded-lg"
          data-testid="parent-settings"
        >
          <Settings className="w-5 h-5" />
        </Button>
      )}

      {/* Mode Toggle */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleModeToggle}
        className="p-2 rounded-lg"
        data-testid="mode-toggle"
      >
        <Eye className="w-5 h-5" />
      </Button>
    </div>
  );
}