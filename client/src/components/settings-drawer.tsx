import { useState } from "react";
import { X, RefreshCw, PlayCircle, MessageCircle, Shield, Settings, ArrowLeft } from "lucide-react";
import { AppSettings, UserProgress } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { ParentPasswordModal } from "@/components/parent-password-modal";
import { ParentManagement } from "@/components/parent-management";
import { cn } from "@/lib/utils";
import { translations } from "@/lib/data";

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
  onResetData: () => void;
  progress: UserProgress;
}

export function SettingsDrawer({ 
  isOpen, 
  onClose, 
  settings, 
  onSettingsChange,
  onResetData,
  progress 
}: SettingsDrawerProps) {
  const [isResetting, setIsResetting] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showParentManagement, setShowParentManagement] = useState(false);
  const t = translations.settings;

  const handleLanguageChange = (language: 'ar' | 'en') => {
    onSettingsChange({ ...settings, language });
    
    // Update document direction and language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  };

  const handleAudioToggle = (audioEnabled: boolean) => {
    onSettingsChange({ ...settings, audioEnabled });
  };

  const handleVolumeChange = (volume: number[]) => {
    onSettingsChange({ ...settings, volume: volume[0] });
  };

  const handleResetData = async () => {
    const confirmed = window.confirm(
      settings.language === 'ar' 
        ? 'هل أنت متأكد من إعادة تعيين جميع البيانات؟'
        : 'Are you sure you want to reset all data?'
    );
    
    if (confirmed) {
      setIsResetting(true);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate async operation
      onResetData();
      setIsResetting(false);
    }
  };

  const handleTutorialClick = () => {
    // Open tutorial video - could be a modal or external link
    window.open('https://youtube.com/watch?v=tutorial-video', '_blank');
  };

  const handleParentSettingsClick = () => {
    setShowPasswordModal(true);
  };

  const handlePasswordSuccess = () => {
    setShowPasswordModal(false);
    setShowParentManagement(true);
  };

  const handleBackFromParentManagement = () => {
    setShowParentManagement(false);
  };

  const handleCloseDrawer = () => {
    setShowParentManagement(false);
    setShowPasswordModal(false);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={onClose}
          data-testid="drawer-overlay"
        />
      )}

      {/* Drawer */}
      <div 
        className={cn(
          "fixed top-0 h-full w-80 bg-card shadow-2xl z-50 slide-in p-6 overflow-y-auto",
          settings.language === 'ar' ? 'right-0' : 'left-0',
          isOpen && 'open'
        )}
        data-testid="settings-drawer"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {showParentManagement && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackFromParentManagement}
                className="p-2 rounded-lg"
                data-testid="back-from-parent"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <h2 className="text-2xl font-bold text-foreground">
              {showParentManagement 
                ? (settings.language === 'ar' ? 'إدارة ولي الأمر' : 'Parent Management')
                : t.title[settings.language]
              }
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCloseDrawer}
            className="p-2 rounded-lg"
            data-testid="close-drawer"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {showParentManagement ? (
          <ParentManagement
            settings={settings}
            progress={progress}
            onBack={handleBackFromParentManagement}
          />
        ) : (
          <div className="space-y-6">
          {/* Language Toggle */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-foreground block">
              {t.language[settings.language]}
            </label>
            <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
              <Button
                variant={settings.language === 'ar' ? 'default' : 'ghost'}
                onClick={() => handleLanguageChange('ar')}
                className="font-semibold"
                data-testid="lang-ar"
              >
                العربية
              </Button>
              <Button
                variant={settings.language === 'en' ? 'default' : 'ghost'}
                onClick={() => handleLanguageChange('en')}
                className="font-semibold"
                data-testid="lang-en"
              >
                English
              </Button>
            </div>
          </div>

          {/* Audio Controls */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-foreground block">
              {t.audioControl[settings.language]}
            </label>
            <div className="p-4 bg-muted rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">
                  {t.audioEnabled[settings.language]}
                </span>
                <Switch
                  checked={settings.audioEnabled}
                  onCheckedChange={handleAudioToggle}
                  data-testid="audio-toggle"
                />
              </div>
              <div className="space-y-2">
                <span className="font-medium block">
                  {t.volume[settings.language]}
                </span>
                <Slider
                  value={[settings.volume]}
                  onValueChange={handleVolumeChange}
                  max={100}
                  step={5}
                  className="w-full"
                  disabled={!settings.audioEnabled}
                  data-testid="volume-slider"
                />
                <div className="text-xs text-muted-foreground text-center">
                  {settings.volume}%
                </div>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-foreground block">
              {t.dataManagement[settings.language]}
            </label>
            <Button
              variant="destructive"
              onClick={handleResetData}
              disabled={isResetting}
              className="w-full p-4 font-semibold"
              data-testid="reset-data"
            >
              <RefreshCw className={cn("w-5 h-5 mr-2", isResetting && "animate-spin")} />
              {t.resetProgress[settings.language]}
            </Button>
          </div>

          {/* Tutorial */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-foreground block">
              {t.help[settings.language]}
            </label>
            <Button
              variant="outline"
              onClick={handleTutorialClick}
              className="w-full p-4 font-semibold border-blue-200 text-blue-600 hover:bg-blue-50"
              data-testid="tutorial-btn"
            >
              <PlayCircle className="w-5 h-5 mr-2" />
              {t.tutorial[settings.language]}
            </Button>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <label className="text-lg font-semibold text-foreground block">
              {t.contact[settings.language]}
            </label>
            <Button
              variant="outline"
              asChild
              className="w-full p-4 font-semibold border-green-200 text-green-600 hover:bg-green-50"
              data-testid="contact-whatsapp"
            >
              <a 
                href="https://wa.me/213772021226" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                +213772021226
              </a>
            </Button>
          </div>

          {/* Parent Settings Section */}
          <Separator className="my-6" />
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-orange-500" />
              {settings.language === 'ar' ? 'إعدادات ولي الأمر' : 'Parent Settings'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {settings.language === 'ar' 
                ? 'إدارة البطاقات والألعاب ومتابعة تقدم الطفل'
                : 'Manage cards, games, and track child progress'
              }
            </p>
            <Button
              variant="default"
              onClick={handleParentSettingsClick}
              className="w-full p-4 font-semibold bg-orange-500 hover:bg-orange-600 text-white"
              data-testid="parent-settings-access"
            >
              <Shield className="w-5 h-5 mr-2" />
              {settings.language === 'ar' ? 'الدخول إلى إعدادات ولي الأمر' : 'Access Parent Settings'}
            </Button>
          </div>

          {/* Developer Credit */}
          <div className="text-center pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              {t.developer[settings.language]}
            </p>
            <p className="font-semibold text-foreground">
              {t.developerName[settings.language]}
            </p>
          </div>
        </div>
        )}
      </div>
      
      <ParentPasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSuccess={handlePasswordSuccess}
        settings={settings}
      />
    </>
  );
}
