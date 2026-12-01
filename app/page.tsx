'use client';

import { useRouter } from 'next/navigation';
import { Menu } from '@/components/Menu';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { HIGHSCORE_STORAGE_KEY } from '@/lib/constants';

export default function HomePage() {
  const router = useRouter();
  const [highScore] = useLocalStorage<number>(HIGHSCORE_STORAGE_KEY, 0);

  return <Menu highScore={highScore} onPlay={() => router.push('/game')} />;
}
