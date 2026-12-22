import { AppThemeId } from '@/lib/types';

export interface ThemePreviewSpec {
  canvasBg: string;
  surfaceBg: string;
  borderColor: string;
  shadowStyle: string;
  primaryAccent: string;
  secondaryAccent: string;
  highlightAccent: string;
  textColor: string;
  mutedColor: string;
  swatches: [string, string, string];
}

export interface AppThemeTokens {
  layout: {
    settingsContainerWidth: string;
    settingsGrid: string;
    settingsLeftCol: string;
    settingsRightCol: string;
    showIntegratedHeaderSave: boolean;
  };
  surfaces: {
    canvas: string;
    card: string;
    cardMuted: string;
    divider: string;
    headerBand: string;
  };
  typography: {
    pageTitle: string;
    pageSubtitle: string;
    sectionTitle: string;
    rowTitle: string;
    rowDescription: string;
    metaText: string;
    kickerAccent: string;
  };
  badges: {
    iconWrapPrimary: string;
    iconWrapAmber: string;
    iconWrapBlue: string;
    iconWrapViolet: string;
    activeTag: string;
  };
  controls: {
    buttonPrimary: string;
    buttonSecondary: string;
    buttonPwa: string;
    buttonOutline: string;
    buttonDanger: string;
    segmentedTrack: string;
    segmentedActive: string;
    segmentedActiveAlt: string;
    segmentedInactive: string;
    statusActive: string;
    statusInactive: string;
    input: string;
  };
  nav: {
    header: string;
    linkActive: string;
    linkInactive: string;
    iconActive: string;
    iconInactive: string;
    showUnderline: boolean;
    ctaOutline: string;
    ctaSettingsActive: string;
    mobileBar: string;
    mobileLinkActive: string;
    mobileLinkInactive: string;
    mobileIconActive: string;
    mobileIconInactive: string;
  };
  progressStrip: {
    wrapper: string;
    starterPill: string;
    starterFrame: string;
    metricPill: string;
    platinumPill: string;
    platinumTrack: string;
    platinumFill: string;
    platinumText: string;
  };
  team: {
    emptySlot: string;
    filledSlot: string;
    analysisPanel: string;
    analysisInnerCard: string;
  };
  achievements: {
    statsBox: string;
    progressTrack: string;
    progressFill: string;
    cardEarned: string;
    cardPending: string;
    badgeFrame: string;
  };
}

export interface AppThemeDefinition {
  id: AppThemeId;
  name: string;
  subtitle: string;
  description: string;
  characteristics: [string, string, string];
  preview: ThemePreviewSpec;
  tokens: AppThemeTokens;
}

export const DEFAULT_APP_THEME: AppThemeId = 'minimalist';

export const APP_THEMES: Record<AppThemeId, AppThemeDefinition> = {
  minimalist: {
    id: 'minimalist',
    name: 'Minimalista',
    subtitle: 'Clean e discreto',
    description:
      'Visual original do aplicativo com superfícies neutras, bordas suaves e foco absoluto na leitura.',
    characteristics: [
      'Bordas finas e discretas',
      'Fundo neutro sem distrações',
      'Espaçamento editorial limpo',
    ],
    preview: {
      canvasBg: '#F7F7F8',
      surfaceBg: '#FFFFFF',
      borderColor: '#E2E8F0',
      shadowStyle: '0 1px 2px rgba(15, 23, 42, 0.04)',
      primaryAccent: '#DC2626',
      secondaryAccent: '#0F172A',
      highlightAccent: '#E2E8F0',
      textColor: '#0F172A',
      mutedColor: '#64748B',
      swatches: ['#F7F7F8', '#0F172A', '#DC2626'],
    },
    tokens: {
      layout: {
        settingsContainerWidth: 'max-w-[920px]',
        settingsGrid: 'grid grid-cols-1',
        settingsLeftCol: '',
        settingsRightCol: '',
        showIntegratedHeaderSave: false,
      },
      surfaces: {
        canvas: 'bg-[#F7F7F8]',
        card: 'rounded-2xl border border-slate-200/90 bg-white',
        cardMuted: 'rounded-xl border border-slate-200/80 bg-slate-50/70',
        divider: 'divide-slate-100 border-slate-100',
        headerBand: 'border-b border-slate-100',
      },
      typography: {
        pageTitle: 'font-display text-2xl font-bold tracking-tight text-slate-900',
        pageSubtitle: 'mt-1 text-sm text-slate-500',
        sectionTitle: 'font-display text-base font-bold text-slate-900',
        rowTitle: 'text-sm font-semibold text-slate-900',
        rowDescription: 'mt-0.5 text-xs leading-relaxed text-slate-500',
        metaText: 'text-xs text-slate-500',
        kickerAccent: 'font-semibold text-red-700',
      },
      badges: {
        iconWrapPrimary: 'inline-flex items-center justify-center text-red-600 shrink-0',
        iconWrapAmber: 'inline-flex items-center justify-center text-amber-600 shrink-0',
        iconWrapBlue: 'inline-flex items-center justify-center text-blue-600 shrink-0',
        iconWrapViolet: 'inline-flex items-center justify-center text-red-600 shrink-0',
        activeTag:
          'rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700',
      },
      controls: {
        buttonPrimary:
          'rounded-xl bg-red-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60 transition-colors whitespace-nowrap',
        buttonSecondary:
          'rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap',
        buttonPwa:
          'rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap',
        buttonOutline:
          'rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:bg-slate-50 disabled:opacity-60 transition-colors whitespace-nowrap',
        buttonDanger:
          'rounded-lg bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap transition-colors',
        segmentedTrack:
          'inline-flex items-center gap-1 rounded-full bg-slate-100 p-1',
        segmentedActive: 'bg-white text-slate-900 shadow-sm',
        segmentedActiveAlt: 'bg-white text-slate-900 shadow-sm',
        segmentedInactive: 'text-slate-600 hover:text-slate-900',
        statusActive:
          'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/70',
        statusInactive:
          'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
        input:
          'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none transition-colors',
      },
      nav: {
        header:
          'border-b border-slate-200/90 bg-white/95 backdrop-blur-sm',
        linkActive: 'h-full text-red-700 font-semibold',
        linkInactive: 'h-full text-slate-600 hover:text-slate-900 font-medium',
        iconActive: 'text-red-600',
        iconInactive: 'text-slate-400',
        showUnderline: true,
        ctaOutline:
          'rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300 hover:bg-slate-50 transition-colors',
        ctaSettingsActive:
          'rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-semibold text-red-700 transition-colors',
        mobileBar:
          'border-t border-slate-200/90 bg-white/95 backdrop-blur-sm',
        mobileLinkActive: 'text-red-700 font-semibold',
        mobileLinkInactive: 'text-slate-500 hover:text-slate-900 font-medium',
        mobileIconActive: 'text-red-600',
        mobileIconInactive: 'text-slate-400',
      },
      progressStrip: {
        wrapper: 'border-b border-slate-200/90 bg-[#F8FAFC]',
        starterPill:
          'rounded-full border border-slate-200/90 bg-white pl-1.5 pr-3.5 py-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)]',
        starterFrame:
          'rounded-full border border-slate-200/80 bg-slate-50',
        metricPill:
          'rounded-full border border-slate-200/90 bg-white px-3 py-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)]',
        platinumPill:
          'rounded-full border border-slate-200/90 bg-white px-3 py-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)]',
        platinumTrack: 'bg-slate-100',
        platinumFill: 'bg-red-600',
        platinumText: 'text-red-700',
      },
      team: {
        emptySlot:
          'border border-dashed border-slate-300 bg-slate-50/50 hover:border-red-400 hover:bg-red-50/25',
        filledSlot:
          'border border-red-200/80 bg-red-50/20 hover:border-red-300',
        analysisPanel:
          'rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3',
        analysisInnerCard:
          'rounded-xl border border-slate-200/70 bg-white overflow-hidden',
      },
      achievements: {
        statsBox: 'rounded-xl border border-slate-200/80 bg-slate-50/60',
        progressTrack: 'bg-slate-100',
        progressFill: 'bg-red-600',
        cardEarned: 'bg-emerald-50/25',
        cardPending: 'bg-white hover:bg-slate-50/50',
        badgeFrame: 'rounded-xl border border-slate-200/90 bg-slate-50',
      },
    },
  },
  vibrant: {
    id: 'vibrant',
    name: 'Vibrante',
    subtitle: 'Expressivo e tátil',
    description:
      'Contornos marcantes inspirados em consoles portáteis, medalhões coloridos e painel em duas colunas.',
    characteristics: [
      'Contornos nítidos com profundidade tátil',
      'Cores Pokémon (carmesim, cobalto e âmbar)',
      'Painel amplo em grade de duas colunas',
    ],
    preview: {
      canvasBg: '#EDF3FA',
      surfaceBg: '#FFFFFF',
      borderColor: '#0F172A',
      shadowStyle: '0 3px 0 0 #0F172A',
      primaryAccent: '#D92D20',
      secondaryAccent: '#1D4ED8',
      highlightAccent: '#FBBF24',
      textColor: '#0F172A',
      mutedColor: '#475569',
      swatches: ['#D92D20', '#1D4ED8', '#FBBF24'],
    },
    tokens: {
      layout: {
        settingsContainerWidth: 'max-w-[1180px]',
        settingsGrid: 'grid grid-cols-1 lg:grid-cols-12 items-start',
        settingsLeftCol: 'lg:col-span-7',
        settingsRightCol: 'lg:col-span-5',
        showIntegratedHeaderSave: true,
      },
      surfaces: {
        canvas: 'bg-[#EDF3FA]',
        card: 'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_4px_0_0_#0F172A]',
        cardMuted:
          'rounded-xl border-2 border-slate-900/15 bg-slate-50/95',
        divider: 'divide-slate-200/80 border-slate-200/80',
        headerBand: 'border-b-2 border-slate-900/10 bg-slate-50/55',
      },
      typography: {
        pageTitle: 'font-display text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900',
        pageSubtitle: 'mt-1 text-sm text-slate-600',
        sectionTitle: 'font-display text-base font-bold text-slate-900',
        rowTitle: 'text-sm font-bold text-slate-900',
        rowDescription: 'mt-0.5 text-xs leading-relaxed text-slate-600',
        metaText: 'text-xs text-slate-600',
        kickerAccent:
          'inline-flex items-center rounded-md bg-red-700 px-2 py-0.5 text-[11px] font-bold text-white',
      },
      badges: {
        iconWrapPrimary:
          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-red-600 text-white shadow-[0_2px_0_0_#0F172A]',
        iconWrapAmber:
          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-amber-400 text-slate-950 shadow-[0_2px_0_0_#0F172A]',
        iconWrapBlue:
          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-blue-600 text-white shadow-[0_2px_0_0_#0F172A]',
        iconWrapViolet:
          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-slate-900 bg-indigo-600 text-white shadow-[0_2px_0_0_#0F172A]',
        activeTag:
          'rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700',
      },
      controls: {
        buttonPrimary:
          'rounded-full border-2 border-slate-900 bg-red-700 px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_2px_0_0_#0F172A] hover:bg-red-800 active:translate-y-[1px] active:shadow-none disabled:opacity-60 transition-all whitespace-nowrap',
        buttonSecondary:
          'rounded-full border-2 border-slate-900 bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-[0_2px_0_0_#0F172A] hover:bg-blue-700 active:translate-y-[1px] active:shadow-none transition-all whitespace-nowrap',
        buttonPwa:
          'rounded-full border-2 border-slate-900 bg-slate-900 px-5 py-2 text-xs font-bold text-white shadow-[0_2px_0_0_#1D4ED8] hover:bg-slate-800 active:translate-y-[1px] active:shadow-none transition-all whitespace-nowrap',
        buttonOutline:
          'rounded-full border-2 border-slate-900 bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-slate-50 active:translate-y-[1px] active:shadow-none disabled:opacity-60 transition-all whitespace-nowrap',
        buttonDanger:
          'rounded-full border-2 border-slate-900 bg-red-700 px-3 py-1 text-xs font-bold text-white hover:bg-red-800 whitespace-nowrap transition-colors',
        segmentedTrack:
          'inline-flex items-center gap-1 rounded-full border-2 border-slate-900 bg-slate-100 p-1',
        segmentedActive: 'bg-red-700 text-white shadow-xs',
        segmentedActiveAlt: 'bg-blue-600 text-white shadow-xs',
        segmentedInactive: 'text-slate-700 hover:text-slate-950',
        statusActive:
          'border-2 border-emerald-700 bg-emerald-50 text-emerald-900 hover:bg-emerald-100/80',
        statusInactive:
          'border-2 border-slate-900 bg-white text-slate-800 hover:bg-slate-50',
        input:
          'w-full rounded-xl border-2 border-slate-900/80 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none transition-colors',
      },
      nav: {
        header: 'border-b-2 border-slate-900 bg-white',
        linkActive:
          'rounded-full border-2 border-slate-900 bg-red-700 px-3.5 py-1.5 text-white font-bold shadow-[0_2px_0_0_#0F172A]',
        linkInactive:
          'rounded-full px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-950 font-semibold',
        iconActive: 'text-white',
        iconInactive: 'text-slate-500',
        showUnderline: false,
        ctaOutline:
          'rounded-full border-2 border-slate-900 bg-white px-4 py-1.5 text-xs font-bold text-slate-900 shadow-[0_2px_0_0_#0F172A] hover:bg-slate-50 active:translate-y-[1px] active:shadow-none transition-all',
        ctaSettingsActive:
          'rounded-full border-2 border-slate-900 bg-red-700 px-4 py-1.5 text-xs font-bold text-white shadow-[0_2px_0_0_#0F172A] transition-all',
        mobileBar: 'border-t-2 border-slate-900 bg-white',
        mobileLinkActive: 'text-red-700 font-bold',
        mobileLinkInactive: 'text-slate-600 hover:text-slate-950 font-semibold',
        mobileIconActive: 'text-red-700',
        mobileIconInactive: 'text-slate-500',
      },
      progressStrip: {
        wrapper: 'border-b-2 border-slate-900/15 bg-white/90 backdrop-blur-sm',
        starterPill:
          'rounded-full border-2 border-slate-900 bg-white pl-1.5 pr-3.5 py-1 shadow-[0_2px_0_0_#0F172A]',
        starterFrame:
          'rounded-full border-[1.5px] border-slate-900 bg-slate-50',
        metricPill:
          'rounded-xl border-2 border-slate-900/85 bg-white px-3 py-1',
        platinumPill:
          'rounded-xl border-2 border-slate-900 bg-amber-300/90 px-3 py-1 shadow-[0_2px_0_0_#0F172A]',
        platinumTrack: 'bg-amber-950/15',
        platinumFill: 'bg-slate-900',
        platinumText: 'text-slate-950',
      },
      team: {
        emptySlot:
          'border-2 border-dashed border-slate-300 bg-slate-50/80 hover:border-blue-600 hover:bg-blue-50/40',
        filledSlot:
          'border-2 border-emerald-700 bg-emerald-50/50 hover:bg-emerald-50/80',
        analysisPanel:
          'rounded-xl border-2 border-slate-900/15 bg-slate-50/80 p-4 space-y-3',
        analysisInnerCard:
          'rounded-xl border border-slate-200 bg-white overflow-hidden',
      },
      achievements: {
        statsBox:
          'rounded-xl border-2 border-slate-900/80 bg-slate-50/90',
        progressTrack:
          'border border-slate-900/80 bg-slate-200/70',
        progressFill: 'bg-amber-400',
        cardEarned:
          'rounded-2xl border-2 border-emerald-700 bg-white shadow-[0_3px_0_0_#0F172A] transition-colors',
        cardPending:
          'rounded-2xl border-2 border-slate-900 bg-white shadow-[0_3px_0_0_#0F172A] hover:bg-slate-50/50 transition-colors',
        badgeFrame:
          'rounded-xl border-2 border-slate-900/20 bg-slate-100',
      },
    },
  },
};

export const THEME_LIST: AppThemeDefinition[] = [
  APP_THEMES.minimalist,
  APP_THEMES.vibrant,
];

export function isValidAppThemeId(value: unknown): value is AppThemeId {
  return value === 'minimalist' || value === 'vibrant';
}

export function getThemeDefinition(themeId?: AppThemeId | null): AppThemeDefinition {
  if (themeId && isValidAppThemeId(themeId)) {
    return APP_THEMES[themeId];
  }
  return APP_THEMES[DEFAULT_APP_THEME];
}
