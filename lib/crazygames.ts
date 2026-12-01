// lib/crazygames.ts
// Thin wrapper around the CrazyGames HTML5 SDK (v3).
// Every function is a safe no-op when the SDK is missing (Vercel, local dev, offline).

import { setAdMute } from './audio';

export type AdType = 'midgame' | 'rewarded';

export interface AdResult {
  watched: boolean;      // true only when the ad finished. Rewarded: grant the reward only if true.
  reason: string | null; // error code when watched is false, e.g. 'unfilled', 'adblock', 'adCooldown'
}

interface AdError {
  code: string;
  message: string;
}

interface CrazyGamesSDKv3 {
  init: () => Promise<void>;
  ad: {
    requestAd: (
      type: AdType,
      callbacks: {
        adStarted?: () => void;
        adFinished?: () => void;
        adError?: (error: AdError) => void;
      }
    ) => void;
    hasAdblock: () => Promise<boolean>;
  };
  game: {
    settings: { muteAudio: boolean };
    addSettingsChangeListener: (listener: (settings: { muteAudio: boolean }) => void) => void;
    gameplayStart: () => void;
    gameplayStop: () => void;
    loadingStart: () => void;
    loadingStop: () => void;
    happytime: () => void;
  };
}

declare global {
  interface Window {
    CrazyGames?: { SDK: CrazyGamesSDKv3 };
  }
}

function sdk(): CrazyGamesSDKv3 | null {
  if (typeof window === 'undefined') return null;
  return window.CrazyGames?.SDK ?? null;
}

let initialised = false;

/** Call once after the SDK script loads. Reports the platform mute setting. */
export async function initCrazyGames(onMuteChange: (muted: boolean) => void): Promise<void> {
  const s = sdk();
  if (!s || initialised) return;
  initialised = true;
  try {
    await s.init();
    onMuteChange(Boolean(s.game.settings.muteAudio));
    s.game.addSettingsChangeListener((settings) => onMuteChange(Boolean(settings.muteAudio)));
  } catch (error) {
    console.warn('CrazyGames SDK init failed', error);
  }
}

// ---------- Lifecycle events ----------

// The SDK throttles gameplayStart and gameplayStop. Track the state here so each call
// is only sent when the state actually changes.
let gameplayActive = false;

export function gameplayStart() {
  if (gameplayActive) return;
  gameplayActive = true;
  sdk()?.game.gameplayStart();
}

export function gameplayStop() {
  if (!gameplayActive) return;
  gameplayActive = false;
  sdk()?.game.gameplayStop();
}

export function loadingStart() {
  sdk()?.game.loadingStart();
}

export function loadingStop() {
  sdk()?.game.loadingStop();
}

export function happyTime() {
  sdk()?.game.happytime();
}

// ---------- Ads ----------

/**
 * Requests a video ad and resolves when it finishes or fails.
 * The caller must block the UI until this promise resolves.
 * Audio is muted only once the ad actually starts, not when it is requested.
 */
export function showAd(type: AdType): Promise<AdResult> {
  console.log('[ads] showAd called:', type, 'sdk present:', Boolean(sdk()));

  const s = sdk();
  if (!s) {
    console.warn('[ads] no SDK object, skipping request');
    return Promise.resolve({ watched: false, reason: 'no-sdk' });
  }

  return new Promise((resolve) => {
    let settled = false;

    const finish = (result: AdResult) => {
      if (settled) return;
      settled = true;
      console.log('[ads] finished:', type, result);
      setAdMute(false);
      resolve(result);
    };

    try {
      s.ad.requestAd(type, {
        adStarted: () => {
          console.log('[ads] adStarted:', type);
          setAdMute(true);
        },
        adFinished: () => finish({ watched: true, reason: null }),
        adError: (error) => {
          console.warn('[ads] adError:', type, error);
          finish({ watched: false, reason: error.code });
        },
      });
      console.log('[ads] requestAd sent:', type);
    } catch (error) {
      console.error('[ads] requestAd threw:', type, error);
      finish({ watched: false, reason: 'other' });
    }
  });
}

export async function hasAdblock(): Promise<boolean> {
  const s = sdk();
  if (!s) return false;
  try {
    return await s.ad.hasAdblock();
  } catch {
    return false;
  }
}
