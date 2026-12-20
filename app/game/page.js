'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadProfile } from '@/lib/player';
import GameStage from '@/components/GameStage';

export default function GamePage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const saved = loadProfile();
    if (!saved.name) return router.replace('/');
    setProfile(saved);
  }, [router]);

  return profile && <GameStage name={profile.name} mode={profile.mode} />;
}
