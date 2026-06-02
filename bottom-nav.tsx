'use client';

import { useState } from 'react';
import { 
  Home, 
  MapPin, 
  TrendingUp, 
  Bell, 
  User,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onCreateClick: () => void;
}

const tabs = [
  { id: 'feed', label: '피드', icon: Home },
  { id: 'map', label: '캠퍼스맵', icon: MapPin },
  { id: 'trending', label: '트렌딩', icon: TrendingUp },
  { id: 'notifications', label: '알림', icon: Bell },
  { id: 'profile', label: '내정보', icon: User },
];

export function BottomNav({ activeTab, onTabChange, onCreateClick }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border">
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {tabs.slice(0, 2).map((tab) => (
          <NavButton
            key={tab.id}
            tab={tab}
            isActive={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
          />
        ))}
        
        {/* Center Create Button */}
        <button
          onClick={onCreateClick}
          className="relative -mt-6 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
          aria-label="새 청원 작성"
        >
          <Plus className="w-6 h-6" />
        </button>

        {tabs.slice(2).map((tab) => (
          <NavButton
            key={tab.id}
            tab={tab}
            isActive={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
          />
        ))}
      </div>
      {/* Safe area for iOS */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}

interface NavButtonProps {
  tab: { id: string; label: string; icon: React.ComponentType<{ className?: string }> };
  isActive: boolean;
  onClick: () => void;
}

function NavButton({ tab, isActive, onClick }: NavButtonProps) {
  const Icon = tab.icon;
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors',
        isActive 
          ? 'text-primary' 
          : 'text-muted-foreground hover:text-foreground'
      )}
      aria-label={tab.label}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs font-medium">{tab.label}</span>
    </button>
  );
}
