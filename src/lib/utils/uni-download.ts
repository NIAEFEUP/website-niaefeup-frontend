export type DevicePlatform = 'ios' | 'android' | 'other';

export const UNI_APP_STORE_URL = 'https://apps.apple.com/pt/app/uni/id1585951339';
export const UNI_GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=pt.up.fe.ni.uni';
export const UNI_SMART_LINK_PATH = '/getuni';

/**
 * Detects whether the current visitor is on iOS, Android, or another platform (Desktop / Unknown).
 * Optional parameters allow deterministic unit testing without browser globals.
 */
export function detectDevicePlatform(
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
  maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints : 0,
  platform = typeof navigator !== 'undefined' ? navigator.platform : ''
): DevicePlatform {
  if (!userAgent) return 'other';

  if (/android/i.test(userAgent) && !/windows phone/i.test(userAgent)) {
    return 'android';
  }

  const isLegacyIos = /iPad|iPhone|iPod/i.test(userAgent);
  const isIpadOs = (/Macintosh/i.test(userAgent) || platform === 'MacIntel') && maxTouchPoints > 1;

  if (isLegacyIos || isIpadOs) {
    return 'ios';
  }

  return 'other';
}

/**
 * Returns the direct store URL for mobile platforms, or null for Desktop / Unknown.
 */
export function getUniStoreUrl(platform: DevicePlatform): string | null {
  if (platform === 'ios') return UNI_APP_STORE_URL;
  if (platform === 'android') return UNI_GOOGLE_PLAY_URL;
  return null;
}

/**
 * Returns the human-readable store name for mobile platforms, or null for Desktop / Unknown.
 */
export function getUniStoreName(platform: DevicePlatform): string | null {
  if (platform === 'ios') return 'App Store';
  if (platform === 'android') return 'Google Play';
  return null;
}
