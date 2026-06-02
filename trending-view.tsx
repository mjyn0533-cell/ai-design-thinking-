'use client';

import { useState } from 'react';
import { mockPetitions, getTrendingKeywords, getStats } from '@/lib/mock-data';
import { Petition, CATEGORY_LABELS, STATUS_COLORS, STATUS_LABELS } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Flame, 
  BarChart3,
  FileText,
  Users,
  CheckCircle2,
  Clock,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrendingViewProps {
  onViewPetition: (petition: Petition) => void;
}

export function TrendingView({ onViewPetition }: TrendingViewProps) {
  const keywords = getTrendingKeywords();
  const stats = getStats();

  // Get top petitions by signature
  const topPetitions = [...mockPetitions]
    .sort((a, b) => b.signatureCount - a.signatureCount)
    .slice(0, 5);

  // Recently answered
  const recentlyAnswered = mockPetitions
    .filter((p) => p.response)
    .sort((a, b) => {
      if (!a.response || !b.response) return 0;
      return b.response.respondedAt.getTime() - a.response.respondedAt.getTime();
    })
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalPetitions}</p>
              <p className="text-xs text-muted-foreground">전체 청원</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-chart-4/5 border-chart-4/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-chart-4/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-chart-4" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalSignatures.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">총 서명수</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-success/5 border-success/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.resolvedCount}</p>
              <p className="text-xs text-muted-foreground">해결된 청원</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-info/5 border-info/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-info/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.activeCount}</p>
              <p className="text-xs text-muted-foreground">진행 중</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Trending Keywords */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-5 h-5 text-chart-5" />
          <h3 className="font-semibold">실시간 키워드</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {keywords.map((item, index) => (
            <Badge 
              key={item.keyword} 
              variant="secondary"
              className={cn(
                'px-3 py-1.5 cursor-pointer hover:bg-primary/20 transition-colors',
                index < 3 && 'bg-primary/10 text-primary'
              )}
            >
              <span className="text-xs opacity-60 mr-1">#{index + 1}</span>
              {item.keyword}
              <span className="ml-1.5 text-xs opacity-60">{item.count}</span>
            </Badge>
          ))}
        </div>
      </Card>

      {/* Top Petitions */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">인기 청원 TOP 5</h3>
        </div>
        <div className="space-y-3">
          {topPetitions.map((petition, index) => (
            <div
              key={petition.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors"
              onClick={() => onViewPetition(petition)}
            >
              <span
                className={cn(
                  'shrink-0 w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm',
                  index === 0 && 'bg-chart-4 text-chart-4-foreground',
                  index === 1 && 'bg-muted-foreground/30 text-foreground',
                  index === 2 && 'bg-chart-5/50 text-chart-5',
                  index > 2 && 'bg-secondary text-muted-foreground'
                )}
              >
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{petition.title}</p>
                <p className="text-xs text-muted-foreground">
                  {petition.signatureCount.toLocaleString()}명 서명
                </p>
              </div>
              <Badge className={cn('shrink-0 text-xs', STATUS_COLORS[petition.status])}>
                {STATUS_LABELS[petition.status]}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Recently Answered */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-success" />
          <h3 className="font-semibold">최근 답변된 청원</h3>
        </div>
        <div className="space-y-3">
          {recentlyAnswered.map((petition) => (
            <div
              key={petition.id}
              className="p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors"
              onClick={() => onViewPetition(petition)}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="font-medium text-sm line-clamp-1">{petition.title}</p>
                <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground" />
              </div>
              {petition.response && (
                <p className="text-xs text-muted-foreground line-clamp-2">
                  답변: {petition.response.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
