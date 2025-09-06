import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { AppSettings } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ParentPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  settings: AppSettings;
}

export function ParentPasswordModal({ isOpen, onClose, onSuccess, settings }: ParentPasswordModalProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Default password - in real app, this would be configurable
  const PARENT_PASSWORD = "1234";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate password verification
    await new Promise(resolve => setTimeout(resolve, 500));

    if (password === PARENT_PASSWORD) {
      onSuccess();
      setPassword("");
      setError("");
    } else {
      setError(settings.language === 'ar' ? 'كلمة المرور غير صحيحة' : 'Incorrect password');
    }
    setIsLoading(false);
  };

  const handleClose = () => {
    setPassword("");
    setError("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <div className="text-center space-y-4 mb-6">
            <div className="w-16 h-16 bg-orange-500 rounded-full mx-auto flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">
                {settings.language === 'ar' ? 'إعدادات ولي الأمر' : 'Parent Settings'}
              </h3>
              <p className="text-muted-foreground mt-2">
                {settings.language === 'ar' 
                  ? 'أدخل كلمة المرور للوصول إلى إعدادات ولي الأمر'
                  : 'Enter password to access parent settings'
                }
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder={settings.language === 'ar' ? 'كلمة المرور' : 'Password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={cn(
                  "text-center text-lg font-mono tracking-wider",
                  error && "border-destructive"
                )}
                data-testid="parent-password-input"
                autoFocus
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </Button>
            </div>

            {error && (
              <p className="text-destructive text-sm text-center" data-testid="password-error">
                {error}
              </p>
            )}

            <div className="text-xs text-muted-foreground text-center bg-muted p-2 rounded">
              {settings.language === 'ar' 
                ? 'كلمة المرور الافتراضية: 1234'
                : 'Default password: 1234'
              }
            </div>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="flex-1"
                data-testid="cancel-parent-auth"
              >
                {settings.language === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button
                type="submit"
                disabled={!password.trim() || isLoading}
                className="flex-1"
                data-testid="confirm-parent-auth"
              >
                {isLoading 
                  ? (settings.language === 'ar' ? 'جاري التحقق...' : 'Verifying...')
                  : (settings.language === 'ar' ? 'دخول' : 'Enter')
                }
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}