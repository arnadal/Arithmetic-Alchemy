'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadProfile, useConfig, useMusic } from '@/lib/player';
import GameStage from '@/components/GameStage';

export default function GamePage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [run, setRun] = useState(0);
  const cfg = useConfig(run);
  useMusic('/ambient-game.mp3', cfg?.gameMusic);

  // Next keeps hidden pages alive, so drop the old game when leaving. This stops one class's orders showing with another's bottles.
  useEffect(() => {
    const saved = loadProfile();
    if (!saved.name) return router.replace('/');
    setProfile(saved);
    return () => setProfile(null);
  }, [router]);

  return profile && cfg && <GameStage key={run} name={profile.name} cls={profile.cls ?? cfg.defaultClass} cfg={cfg} onRestart={() => setRun(run + 1)} />;
}
