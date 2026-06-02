'use client';

import { useState } from 'react';
import { mockPetitions } from '@/lib/mock-data';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { 
  User,
  Shield,
  Bell,
  PenLine,
  FileText,
  LogOut,
  ChevronRight,
  Moon,
  Smartphone,
  HelpCircle,
  Info,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProfileViewProps {
  signedPetitions: string[];
  createdPetitions: string[];
}

export function ProfileView({ signedPetitions, createdPetitions }: ProfileViewProps) {
  const [notifications, setNotifications] = useState(true);

  // Get actual petition objects
  const signedItems = mockPetitions.filter((p) => signedPetitions.includes(p.id));
  const createdItems = mockPetitions.filter((p) => createdPetitions.includes(p.id));

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">익명 사용자</h2>
            <div className="flex items-center gap-1 text-sm text-primary">
              <Shield className="w-4 h-4" />
              <span>학생 인증 완료</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{signedPetitions.length}</p>
            <p className="text-xs text-muted-foreground">서명한 청원</p>
          </div>
          <div className="text-center border-x border-border">
            <p className="text-2xl font-bold">{createdPetitions.length}</p>
            <p className="text-xs text-muted-foreground">작성한 청원</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">
              {signedItems.filter((p) => p.status === 'resolved').length}
            </p>
            <p className="text-xs text-muted-foreground">해결됨</p>
          </div>
        </div>
      </Card>

      {/* My Activities */}
      <Card className="divide-y divide-border">
        <div className="p-4">
          <h3 className="font-medium flex items-center gap-2">
            <PenLine className="w-4 h-4 text-primary" />
            내가 서명한 청원
          </h3>
        </div>
        {signedItems.length === 0 ? (
          <div className="p-6 text-center text-muted-foreground text-sm">
            아직 서명한 청원이 없습니다
          </div>
        ) : (
          signedItems.slice(0, 3).map((petition) => (
            <div key={petition.id} className="p-4 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{petition.title}</p>
                <p className="text-xs text-muted-foreground">
                  {petition.signatureCount.toLocaleString()}명 서명
                </p>
              </div>
              {petition.status === 'resolved' && (
                <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
              )}
            </div>
          ))
        )}
        {signedItems.length > 3 && (
          <div className="p-3">
            <Button variant="ghost" className="w-full text-sm">
              {signedItems.length - 3}개 더보기
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </Card>

      {/* Settings */}
      <Card className="divide-y divide-border">
        <div className="p-4">
          <h3 className="font-medium">설정</h3>
        </div>

        <SettingItem
          icon={Bell}
          label="알림 받기"
          description="서명한 청원의 진행 상황을 알림으로 받습니다"
        >
          <Switch
            checked={notifications}
            onCheckedChange={setNotifications}
          />
        </SettingItem>

        <SettingItem
          icon={Moon}
          label="다크 모드"
          description="어두운 테마를 사용합니다"
        >
          <Switch defaultChecked />
        </SettingItem>

        <SettingItem
          icon={Smartphone}
          label="앱 알림 설정"
          description="푸시 알림 권한을 관리합니다"
          hasArrow
        />
      </Card>

      {/* Support */}
      <Card className="divide-y divide-border">
        <SettingItem icon={HelpCircle} label="도움말" hasArrow />
        <SettingItem icon={Info} label="서비스 소개" hasArrow />
        <SettingItem
          icon={Shield}
          label="개인정보 처리방침"
          description="익명성 보장 및 데이터 처리 안내"
          hasArrow
        />
      </Card>

      {/* Privacy Notice */}
      <Card className="p-4 bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium mb-1">익명성 보장</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              귀하의 학번과 이름은 단방향 암호화(Hash)되어 저장됩니다.
              시스템 관리자를 포함한 그 누구도 귀하의 신원을 식별할 수 없습니다.
              안심하고 의견을 표현해주세요.
            </p>
          </div>
        </div>
      </Card>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground">
        캠퍼스보이스 v1.0.0
      </p>
    </div>
  );
}

interface SettingItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description?: string;
  hasArrow?: boolean;
  children?: React.ReactNode;
}

function SettingItem({ icon: Icon, label, description, hasArrow, children }: SettingItemProps) {
  return (
    <div className="p-4 flex items-center gap-3">
      <Icon className="w-5 h-5 text-muted-foreground shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
      {hasArrow && <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />}
    </div>
  );
}
