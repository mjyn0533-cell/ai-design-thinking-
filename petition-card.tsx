'use client';

import { useState } from 'react';
import { 
  Petition, 
  CATEGORY_LABELS, 
  STATUS_LABELS, 
  STATUS_COLORS,
  Category
} from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  PenLine, 
  MapPin, 
  Clock, 
  ChevronRight,
  Star
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

interface PetitionCardProps {
  petition: Petition;
  onSign: (id: string) => void;
  onView: (petition: Petition) => void;
  isSigned: boolean;
}

export function PetitionCard({ petition, onSign, onView, isSigned }: PetitionCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const progress = Math.min((petition.signatureCount / petition.targetSignatures) * 100, 100);
  const isTargetReached = petition.signatureCount >= petition.targetSignatures;

  const handleSign = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSigned || petition.status !== 'collecting') return;
    
    setIsAnimating(true);
    onSign(petition.id);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <Card 
      className="p-4 hover:bg-secondary/30 transition-colors cursor-pointer border-border/50"
      onClick={() => onView(petition)}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs shrink-0">
              {CATEGORY_LABELS[petition.category]}
            </Badge>
            <Badge className={cn('text-xs shrink-0', STATUS_COLORS[petition.status])}>
              {STATUS_LABELS[petition.status]}
            </Badge>
            {petition.location && (
              <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span className="truncate max-w-[80px]">{petition.location.name}</span>
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
            {petition.title}
          </h3>

          {/* Content Preview */}
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {petition.content}
          </p>

          {/* Progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                <span className="text-primary font-semibold">{petition.signatureCount.toLocaleString()}</span>
                {' / '}
                {petition.targetSignatures.toLocaleString()}명 서명
              </span>
              <span className="text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatDistanceToNow(petition.createdAt, { addSuffix: true, locale: ko })}
              </span>
            </div>
            <Progress 
              value={progress} 
              className={cn(
                "h-1.5",
                isTargetReached && "bg-primary/20"
              )}
            />
          </div>

          {/* Response Preview */}
          {petition.response && (
            <div className="mt-3 p-2 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <span className="font-medium text-primary">{petition.response.department}</span>
                {petition.response.satisfactionScore && (
                  <span className="flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-chart-4 text-chart-4" />
                    {petition.response.satisfactionScore.toFixed(1)}
                  </span>
                )}
              </div>
              <p className="text-xs text-foreground/80 line-clamp-2">
                {petition.response.content}
              </p>
            </div>
          )}
        </div>

        {/* Sign Button */}
        <button
          onClick={handleSign}
          disabled={isSigned || petition.status !== 'collecting'}
          className={cn(
            'shrink-0 flex flex-col items-center gap-1 p-3 rounded-xl transition-all',
            petition.status === 'collecting' && !isSigned
              ? 'bg-primary/10 hover:bg-primary/20 text-primary'
              : 'bg-secondary text-muted-foreground',
            isAnimating && 'scale-110',
            isSigned && 'bg-primary/20'
          )}
          aria-label={isSigned ? '서명 완료' : '서명하기'}
        >
          <PenLine className={cn(
            'w-5 h-5 transition-transform',
            isAnimating && 'scale-125'
          )} />
          <span className="text-xs font-medium">
            {isSigned ? '서명됨' : '서명'}
          </span>
        </button>
      </div>
    </Card>
  );
}
