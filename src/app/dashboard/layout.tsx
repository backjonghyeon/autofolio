'use client';

import { useState, useEffect } from 'react';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { StorageService } from '@/lib/storage';
import { UserProfile } from '@/lib/types';
import { initialProfile } from '@/data/mockData';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  useEffect(() => {
    setProfile(StorageService.getProfile());
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <DashboardSidebar profile={profile} />
      <div className="flex-1 flex flex-col min-w-0">
        {children}
      </div>
    </div>
  );
}
