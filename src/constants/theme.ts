
import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
   light: {
    text: '#282333',
    background: '#F7F4FC',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EDE7FA',
    textSecondary: '#827B8D',

    primary: '#7553B7',
    primaryDark: '#5B3A9E',
    primaryLight: '#A78BFA',
    primarySoft: '#C4B5FD',

    success: '#45A982',
    expense: '#DC6B83',
    border: '#E8E2F0',
  },
  dark: {
    text: '#F5F0FC',
    background: '#191520',
    backgroundElement: '#25202F',
    backgroundSelected: '#382C4D',
    textSecondary: '#B5AABD',

    primary: '#A78BFA',
    primaryDark: '#C4B5FD',
    primaryLight: '#B9A3FA',
    primarySoft: '#7553B7',

    success: '#65C99E',
    expense: '#F08BA0',
    border: '#40364D',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
