// Design System — Community Knowledge Hub Mobile
// Typography: Space Grotesk (body) + Syne (display) — matched to web app
// Palette: Deep slate sidebar, pure white content, indigo-violet accent

export const Colors = {
  // Primary accent — indigo-violet
  primary: '#4F46E5',
  primaryLight: '#818CF8',
  primaryPale: '#EEF2FF',

  // Backgrounds
  background: '#FFFFFF',
  surface: '#F8FAFC',
  surfaceElevated: '#FFFFFF',

  // Sidebar / nav
  sidebar: '#0F172A',
  sidebarText: '#94A3B8',
  sidebarTextActive: '#FFFFFF',

  // Text
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textInverse: '#FFFFFF',

  // Borders
  border: '#E2E8F0',
  borderLight: '#F1F5F9',

  // Status
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',

  // Domain colors
  dataEngineering: '#6366F1',
  productMgmt: '#EC4899',
  finance: '#10B981',
  growth: '#F59E0B',
};

export const Typography = {
  // Font families — loaded via expo-font
  displayFont: 'Syne_700Bold',
  bodyFont: 'SpaceGrotesk_400Regular',
  bodyMedium: 'SpaceGrotesk_500Medium',
  bodySemiBold: 'SpaceGrotesk_600SemiBold',
  bodyBold: 'SpaceGrotesk_700Bold',
  monoFont: 'SpaceMono_400Regular',

  // Sizes
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  '2xl': 30,
  '3xl': 36,
  '4xl': 44,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const Radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
};

export const Shadow = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};
