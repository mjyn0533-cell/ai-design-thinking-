'use client';

import { useState } from 'react';
import { Category, CATEGORY_LABELS } from '@/lib/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  MapPin,
  Camera,
  Send,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CreatePetitionProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (petition: {
    title: string;
    content: string;
    category: Category;
    location?: { name: string };
  }) => void;
}

export function CreatePetition({ isOpen, onClose, onCreate }: CreatePetitionProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>('other');
  const [locationName, setLocationName] = useState('');
  const [showLocation, setShowLocation] = useState(false);

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;

    onCreate({
      title: title.trim(),
      content: content.trim(),
      category,
      location: locationName ? { name: locationName } : undefined,
    });

    // Reset form
    setTitle('');
    setContent('');
    setCategory('other');
    setLocationName('');
    setShowLocation(false);
    onClose();
  };

  const isValid = title.trim().length > 0 && content.trim().length >= 10;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[95vh] rounded-t-3xl">
        <SheetHeader className="text-left pb-4">
          <SheetTitle className="text-xl">새 청원 작성</SheetTitle>
          <SheetDescription>
            학교에 전달하고 싶은 의견을 자유롭게 작성해주세요.
            <br />
            500명의 서명이 모이면 학교 측에 공식 전달됩니다.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 pb-24 overflow-y-auto">
          {/* Category Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">카테고리</Label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
                <Badge
                  key={cat}
                  variant={category === cat ? 'default' : 'secondary'}
                  className={cn(
                    'cursor-pointer px-3 py-1.5 text-sm transition-colors',
                    category === cat && 'bg-primary text-primary-foreground'
                  )}
                  onClick={() => setCategory(cat)}
                >
                  {CATEGORY_LABELS[cat]}
                </Badge>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium">
              제목
            </Label>
            <Input
              id="title"
              placeholder="청원 제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={50}
              className="h-12"
            />
            <p className="text-xs text-muted-foreground text-right">
              {title.length}/50
            </p>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content" className="text-sm font-medium">
              내용
            </Label>
            <Textarea
              id="content"
              placeholder="청원 내용을 자세히 작성해주세요.&#10;문제 상황과 원하는 해결 방안을 구체적으로 적어주시면 좋습니다."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              maxLength={1000}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground text-right">
              {content.length}/1000
            </p>
          </div>

          {/* Location (Optional) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">위치 태그 (선택)</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowLocation(!showLocation)}
              >
                {showLocation ? (
                  <X className="w-4 h-4 mr-1" />
                ) : (
                  <MapPin className="w-4 h-4 mr-1" />
                )}
                {showLocation ? '취소' : '위치 추가'}
              </Button>
            </div>
            {showLocation && (
              <Input
                placeholder="예: 공학관 3층 화장실, 중앙 도서관"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
              />
            )}
          </div>

          {/* Anonymous Notice */}
          <div className="bg-secondary/50 rounded-xl p-4">
            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-xs">🔒</span>
              익명 보장 안내
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              작성자 정보는 단방향 암호화되어 저장됩니다. 
              시스템 관리자를 포함한 그 누구도 작성자를 식별할 수 없습니다.
              안심하고 의견을 표현해주세요.
            </p>
          </div>
        </div>

        {/* Submit Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
          <Button
            className="w-full h-14 text-base font-semibold"
            onClick={handleSubmit}
            disabled={!isValid}
          >
            <Send className="w-5 h-5 mr-2" />
            청원 등록하기
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
