import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';

interface ScreenHeaderProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  iconColor?: string;
  onBack?: () => void;
  action?: React.ReactNode;
}

export function ScreenHeader({ 
  icon, 
  title, 
  subtitle, 
  iconColor = 'text-primary',
  onBack,
  action 
}: ScreenHeaderProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div className="space-y-1">
        {onBack && (
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
        )}
        <div className="flex items-center gap-3">
          <div className={iconColor}>
            {icon}
          </div>
          <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="text-sm text-muted-foreground">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
