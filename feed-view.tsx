'use client';

import { useState } from 'react';
import { Petition, Category, PetitionStatus, CATEGORY_LABELS, STATUS_LABELS } from '@/lib/types';
import { mockPetitions } from '@/lib/mock-data';
import { PetitionCard } from './petition-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Filter,
  SortDesc,
  Flame,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface FeedViewProps {
  onSign: (id: string) => void;
  onViewPetition: (petition: Petition) => void;
  signedPetitions: string[];
}

type SortOption = 'trending' | 'recent' | 'signatures';
type FilterOption = Category | PetitionStatus | 'all';

export function FeedView({ onSign, onViewPetition, signedPetitions }: FeedViewProps) {
  const [sort, setSort] = useState<SortOption>('trending');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PetitionStatus | 'all'>('all');

  // Filter and sort petitions
  let petitions = [...mockPetitions];

  if (categoryFilter !== 'all') {
    petitions = petitions.filter((p) => p.category === categoryFilter);
  }

  if (statusFilter !== 'all') {
    petitions = petitions.filter((p) => p.status === statusFilter);
  }

  // Sort
  switch (sort) {
    case 'trending':
      // Trending = high signatures + recent
      petitions.sort((a, b) => {
        const scoreA = a.signatureCount * 0.7 + (1 / (Date.now() - a.createdAt.getTime())) * 1e12;
        const scoreB = b.signatureCount * 0.7 + (1 / (Date.now() - b.createdAt.getTime())) * 1e12;
        return scoreB - scoreA;
      });
      break;
    case 'recent':
      petitions.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      break;
    case 'signatures':
      petitions.sort((a, b) => b.signatureCount - a.signatureCount);
      break;
  }

  const sortOptions = [
    { value: 'trending', label: '트렌딩', icon: Flame },
    { value: 'recent', label: '최신순', icon: Clock },
    { value: 'signatures', label: '서명순', icon: CheckCircle2 },
  ] as const;

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-lg -mx-4 px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="sm" className="shrink-0">
                <SortDesc className="w-4 h-4 mr-1" />
                {sortOptions.find((s) => s.value === sort)?.label}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => setSort(option.value)}
                    className={cn(sort === option.value && 'bg-primary/10 text-primary')}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {option.label}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="h-4 w-px bg-border shrink-0" />

          {/* Category Filters */}
          <Badge
            variant={categoryFilter === 'all' ? 'default' : 'secondary'}
            className="cursor-pointer shrink-0"
            onClick={() => setCategoryFilter('all')}
          >
            전체
          </Badge>
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
            <Badge
              key={cat}
              variant={categoryFilter === cat ? 'default' : 'secondary'}
              className="cursor-pointer shrink-0"
              onClick={() => setCategoryFilter(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </Badge>
          ))}
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-2 mt-2 overflow-x-auto pb-1 scrollbar-hide">
          <Badge
            variant={statusFilter === 'all' ? 'default' : 'outline'}
            className="cursor-pointer shrink-0 text-xs"
            onClick={() => setStatusFilter('all')}
          >
            모든 상태
          </Badge>
          <Badge
            variant={statusFilter === 'collecting' ? 'default' : 'outline'}
            className="cursor-pointer shrink-0 text-xs"
            onClick={() => setStatusFilter('collecting')}
          >
            서명 중
          </Badge>
          <Badge
            variant={statusFilter === 'answered' ? 'default' : 'outline'}
            className="cursor-pointer shrink-0 text-xs"
            onClick={() => setStatusFilter('answered')}
          >
            답변 완료
          </Badge>
          <Badge
            variant={statusFilter === 'resolved' ? 'default' : 'outline'}
            className="cursor-pointer shrink-0 text-xs"
            onClick={() => setStatusFilter('resolved')}
          >
            해결됨
          </Badge>
        </div>
      </div>

      {/* Petition List */}
      <div className="space-y-3">
        {petitions.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>해당하는 청원이 없습니다.</p>
          </div>
        ) : (
          petitions.map((petition) => (
            <PetitionCard
              key={petition.id}
              petition={petition}
              onSign={onSign}
              onView={onViewPetition}
              isSigned={signedPetitions.includes(petition.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
