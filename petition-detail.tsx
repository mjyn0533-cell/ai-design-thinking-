'use client';

import { useState } from 'react';
import {
  Petition,
  CATEGORY_LABELS,
  STATUS_LABELS,
  STATUS_COLORS,
  PetitionStatus,
} from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  MapPin,
  Clock,
  PenLine,
  ThumbsUp,
  ThumbsDown,
  Star,
  CheckCircle2,
  Circle,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow, format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface PetitionDetailProps {
  petition: Petition | null;
  isOpen: boolean;
  onClose: () => void;
  onSign: (id: string) => void;
  isSigned: boolean;
}

const statusSteps: { status: PetitionStatus; label: string }[] = [
  { status: 'collecting', label: '서명 수집' },
  { status: 'submitted', label: '접수 완료' },
  { status: 'reviewing', label: '검토 중' },
  { status: 'answered', label: '답변 완료' },
  { status: 'resolved', label: '해결 완료' },
];

export function PetitionDetail({
  petition,
  isOpen,
  onClose,
  onSign,
  isSigned,
}: PetitionDetailProps) {
  const [localSatisfaction, setLocalSatisfaction] = useState<'satisfied' | 'unsatisfied' | null>(null);

  if (!petition) return null;

  const progress = Math.min((petition.signatureCount / petition.targetSignatures) * 100, 100);
  const isTargetReached = petition.signatureCount >= petition.targetSignatures;
  const currentStepIndex = statusSteps.findIndex((s) => s.status === petition.status);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl overflow-y-auto">
        <SheetHeader className="text-left pb-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{CATEGORY_LABELS[petition.category]}</Badge>
            <Badge className={STATUS_COLORS[petition.status]}>
              {STATUS_LABELS[petition.status]}
            </Badge>
          </div>
          <SheetTitle className="text-xl leading-tight text-balance">{petition.title}</SheetTitle>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {format(petition.createdAt, 'yyyy년 M월 d일', { locale: ko })}
            </span>
            {petition.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {petition.location.name}
              </span>
            )}
          </div>
        </SheetHeader>

        <div className="space-y-6 pb-24">
          {/* Content */}
          <div className="prose prose-invert prose-sm max-w-none">
            <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">
              {petition.content}
            </p>
          </div>

          {/* Signature Progress */}
          <div className="bg-secondary/50 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">서명 현황</span>
              <span className="text-sm">
                <span className="text-primary font-bold text-lg">
                  {petition.signatureCount.toLocaleString()}
                </span>
                <span className="text-muted-foreground">
                  {' / '}
                  {petition.targetSignatures.toLocaleString()}명
                </span>
              </span>
            </div>
            <Progress value={progress} className="h-3 mb-3" />
            <p className="text-xs text-muted-foreground">
              {isTargetReached
                ? '✅ 목표 서명을 달성하여 학교 측에 공식 전달되었습니다.'
                : `목표까지 ${(petition.targetSignatures - petition.signatureCount).toLocaleString()}명의 서명이 더 필요합니다.`}
            </p>
          </div>

          {/* Status Tracking */}
          <div className="bg-secondary/50 rounded-2xl p-4">
            <h4 className="text-sm font-medium mb-4">진행 상태 트래킹</h4>
            <div className="relative">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                return (
                  <div key={step.status} className="flex items-start gap-3 relative">
                    {/* Line */}
                    {index < statusSteps.length - 1 && (
                      <div
                        className={cn(
                          'absolute left-[11px] top-6 w-0.5 h-8',
                          index < currentStepIndex ? 'bg-primary' : 'bg-border'
                        )}
                      />
                    )}
                    {/* Icon */}
                    <div
                      className={cn(
                        'shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors',
                        isCompleted
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary border-2 border-border'
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Circle className="w-3 h-3 text-muted-foreground" />
                      )}
                    </div>
                    {/* Label */}
                    <div className={cn('pb-8', index === statusSteps.length - 1 && 'pb-0')}>
                      <span
                        className={cn(
                          'text-sm font-medium',
                          isCurrent ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'
                        )}
                      >
                        {step.label}
                      </span>
                      {isCurrent && (
                        <p className="text-xs text-muted-foreground mt-0.5">현재 단계</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Official Response */}
          {petition.response && (
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-primary">공식 답변</h4>
                <span className="text-xs text-muted-foreground">
                  {format(petition.response.respondedAt, 'yyyy.M.d', { locale: ko })}
                </span>
              </div>
              <p className="text-sm text-foreground/90 mb-3 leading-relaxed">
                {petition.response.content}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  담당: {petition.response.department}
                </span>
                {petition.response.satisfactionScore && (
                  <span className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-chart-4 text-chart-4" />
                    <span className="font-medium">{petition.response.satisfactionScore.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">
                      ({petition.response.satisfactionVotes}명 평가)
                    </span>
                  </span>
                )}
              </div>

              {/* Satisfaction Voting */}
              {petition.status === 'answered' && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2">이 답변에 만족하시나요?</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={localSatisfaction === 'satisfied' ? 'default' : 'secondary'}
                      className="flex-1"
                      onClick={() => setLocalSatisfaction('satisfied')}
                    >
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      만족
                    </Button>
                    <Button
                      size="sm"
                      variant={localSatisfaction === 'unsatisfied' ? 'destructive' : 'secondary'}
                      className="flex-1"
                      onClick={() => setLocalSatisfaction('unsatisfied')}
                    >
                      <ThumbsDown className="w-4 h-4 mr-1" />
                      불만족
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fixed Sign Button */}
        {petition.status === 'collecting' && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
            <Button
              className="w-full h-14 text-base font-semibold"
              onClick={() => onSign(petition.id)}
              disabled={isSigned}
            >
              <PenLine className="w-5 h-5 mr-2" />
              {isSigned ? '이미 서명하셨습니다' : '이 청원에 서명하기'}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
