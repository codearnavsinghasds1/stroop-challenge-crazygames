'use client';

import Script from 'next/script';
import { initCrazyGames } from '@/lib/crazygames';
import { setPlatformMute } from '@/lib/audio';

const SDK_URL = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';

// Loads the SDK after the page is interactive. If the script is blocked or missing,
// the game still runs with no ads.
export function CrazyGamesSDK() {
  return (
    <Script
      src={SDK_URL}
      strategy="afterInteractive"
      onReady={() => {
        void initCrazyGames(setPlatformMute);
      }}
    />
  );
}
