'use client';

import { useState } from 'react';
import { mockPetitions } from '@/lib/mock-data';
import { Petition, CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  ZoomIn, 
  ZoomOut, 
  Layers,
  Navigation,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CampusMapViewProps {
  onViewPetition: (petition: Petition) => void;
}

// Simulated campus locations
const campusLocations = [
  { id: 'library', name: '중앙 도서관', x: 50, y: 30 },
  { id: 'plaza', name: '중앙 광장', x: 45, y: 50 },
  { id: 'engineering', name: '공학관', x: 70, y: 45 },
  { id: 'dorm', name: '기숙사', x: 25, y: 65 },
  { id: 'gate', name: '후문', x: 85, y: 70 },
  { id: 'cafeteria', name: '학생회관', x: 40, y: 70 },
];

export function CampusMapView({ onViewPetition }: CampusMapViewProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  // Get petitions with location
  const locationPetitions = mockPetitions.filter((p) => p.location);

  // Group petitions by approximate location
  const petitionsByArea = locationPetitions.reduce((acc, petition) => {
    const key = petition.location?.name || 'unknown';
    if (!acc[key]) acc[key] = [];
    acc[key].push(petition);
    return acc;
  }, {} as Record<string, Petition[]>);

  return (
    <div className="space-y-4">
      {/* Map Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            캠퍼스 민원 지도
          </h2>
          <p className="text-sm text-muted-foreground">
            위치 기반 민원을 한눈에 확인하세요
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="secondary"
            size="icon"
            className="w-8 h-8"
            onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="w-8 h-8"
            onClick={() => setZoom(Math.min(2, zoom + 0.25))}
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Map Container */}
      <Card className="relative overflow-hidden bg-secondary/30 aspect-[4/3]">
        <div
          className="absolute inset-0 transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
        >
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Campus Outline (simplified) */}
          <div className="absolute inset-8 border-2 border-dashed border-border/50 rounded-3xl" />

          {/* Location Markers */}
          {campusLocations.map((loc) => {
            const petitionsHere = petitionsByArea[loc.name] || [];
            const hasIssues = petitionsHere.length > 0;

            return (
              <button
                key={loc.id}
                className={cn(
                  'absolute transform -translate-x-1/2 -translate-y-1/2 transition-all',
                  'flex flex-col items-center gap-1 group'
                )}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                onClick={() => setSelectedLocation(selectedLocation === loc.id ? null : loc.id)}
              >
                <div
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110',
                    hasIssues 
                      ? 'bg-destructive text-destructive-foreground animate-pulse' 
                      : 'bg-card text-foreground'
                  )}
                >
                  {hasIssues ? (
                    <span className="text-sm font-bold">{petitionsHere.length}</span>
                  ) : (
                    <MapPin className="w-5 h-5" />
                  )}
                </div>
                <span className="text-xs font-medium bg-background/90 px-2 py-0.5 rounded-full shadow-sm">
                  {loc.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-sm rounded-lg p-2 text-xs">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded bg-destructive" />
            <span className="text-muted-foreground">민원 있음</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-card border border-border" />
            <span className="text-muted-foreground">민원 없음</span>
          </div>
        </div>
      </Card>

      {/* Location Petitions List */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Layers className="w-4 h-4" />
          위치별 민원 ({locationPetitions.length}건)
        </h3>
        {Object.entries(petitionsByArea).map(([location, petitions]) => (
          <Card key={location} className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-medium">{location}</span>
              <Badge variant="secondary" className="ml-auto">
                {petitions.length}건
              </Badge>
            </div>
            <div className="space-y-2">
              {petitions.map((petition) => (
                <div
                  key={petition.id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors"
                  onClick={() => onViewPetition(petition)}
                >
                  <span className="text-lg">{CATEGORY_ICONS[petition.category]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{petition.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {petition.signatureCount.toLocaleString()}명 서명
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}

        {locationPetitions.length === 0 && (
          <Card className="p-6 text-center">
            <Info className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              위치가 태그된 민원이 없습니다.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
