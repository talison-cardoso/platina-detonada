'use client';

import { Check, ChevronDown, Palette } from 'lucide-react';
import { useAppTheme } from '@/hooks/useAppTheme';
import { AppThemeDefinition } from '@/lib/themes';

interface ThemeSelectorSectionProps {
  compactMode?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
}

function ThemeMiniPreview({
  definition,
  isVibrantPreview,
}: {
  definition: AppThemeDefinition;
  isVibrantPreview: boolean;
}) {
  const { preview } = definition;

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-lg border p-2"
      style={{
        backgroundColor: preview.canvasBg,
        borderColor: isVibrantPreview ? '#0F172A' : '#E2E8F0',
        backgroundImage: isVibrantPreview
          ? 'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)'
          : undefined,
        backgroundSize: isVibrantPreview ? '8px 8px' : undefined,
      }}
    >
      {/* Mini Top Bar */}
      <div
        className="flex items-center justify-between rounded-md px-2 py-1"
        style={{
          backgroundColor: preview.surfaceBg,
          border: `${isVibrantPreview ? '1.5px' : '1px'} solid ${
            preview.borderColor
          }`,
          boxShadow: isVibrantPreview ? '0 1.5px 0 0 #0F172A' : undefined,
        }}
      >
        <div className="flex items-center gap-1">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: preview.primaryAccent }}
          />
          <span
            className="h-1 w-7 rounded-full"
            style={{ backgroundColor: preview.textColor }}
          />
        </div>
        <span
          className="h-2 w-6 rounded-full"
          style={{ backgroundColor: preview.primaryAccent }}
        />
      </div>

      {/* Mini Content Grid */}
      <div className="mt-1.5 grid grid-cols-12 gap-1.5">
        <div
          className="col-span-7 rounded-md p-1.5 space-y-1"
          style={{
            backgroundColor: preview.surfaceBg,
            border: `${isVibrantPreview ? '1.5px' : '1px'} solid ${
              preview.borderColor
            }`,
            boxShadow: isVibrantPreview ? '0 1.5px 0 0 #0F172A' : preview.shadowStyle,
          }}
        >
          <div className="flex items-center gap-1">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: preview.primaryAccent }}
            />
            <span
              className="h-1 w-10 rounded-full"
              style={{ backgroundColor: preview.textColor }}
            />
          </div>
          <div className="flex items-center gap-1">
            <span
              className="h-2 w-7 rounded-full"
              style={{ backgroundColor: preview.primaryAccent }}
            />
            <span
              className="h-2 w-6 rounded-full opacity-20"
              style={{ backgroundColor: preview.mutedColor }}
            />
          </div>
        </div>

        <div
          className="col-span-5 rounded-md p-1.5 space-y-1"
          style={{
            backgroundColor: preview.surfaceBg,
            border: `${isVibrantPreview ? '1.5px' : '1px'} solid ${
              preview.borderColor
            }`,
            boxShadow: isVibrantPreview ? '0 1.5px 0 0 #0F172A' : preview.shadowStyle,
          }}
        >
          <div className="flex items-center gap-1">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: preview.highlightAccent }}
            />
            <span
              className="h-1 w-7 rounded-full"
              style={{ backgroundColor: preview.textColor }}
            />
          </div>
          <span
            className="block h-2 w-full rounded-sm"
            style={{ backgroundColor: preview.secondaryAccent }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ThemeSelectorSection({
  compactMode = false,
  isOpen = true,
  onToggle,
}: ThemeSelectorSectionProps) {
  const { themeId, tokens, setTheme, availableThemes } = useAppTheme();
  const isVibrant = themeId === 'vibrant';
  const activeThemeName =
    availableThemes.find((item) => item.id === themeId)?.name ?? themeId;

  const headerPad = compactMode ? 'px-4 py-3' : 'px-5 py-4 sm:px-6';
  const bodyPad = compactMode ? 'p-3.5' : 'p-4 sm:p-5';

  return (
    <section
      aria-labelledby="settings-theme-heading"
      className={`${tokens.surfaces.card} overflow-hidden`}
    >
      {onToggle ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className={`w-full text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors ${
            isOpen ? tokens.surfaces.headerBand : ''
          } ${headerPad}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className={tokens.badges.iconWrapViolet} aria-hidden="true">
              <Palette className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="settings-theme-heading"
                className={tokens.typography.sectionTitle}
              >
                Estilo visual
              </h2>
              {!isOpen && (
                <p className="mt-0.5 text-xs text-slate-500 truncate">
                  Tema atual: {activeThemeName}
                </p>
              )}
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      ) : (
        <div
          className={`flex items-center justify-between gap-3 ${tokens.surfaces.headerBand} ${headerPad}`}
        >
          <div className="flex items-center gap-2.5">
            <span className={tokens.badges.iconWrapViolet} aria-hidden="true">
              <Palette className="h-4 w-4" />
            </span>
            <h2
              id="settings-theme-heading"
              className={tokens.typography.sectionTitle}
            >
              Estilo visual
            </h2>
          </div>
        </div>
      )}

      {isOpen && (
      <div className={`${onToggle ? `border-t ${tokens.surfaces.divider} ` : ''}${bodyPad}`}>
        <div
          role="radiogroup"
          aria-label="Selecionar estilo visual do aplicativo"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {availableThemes.map((item) => {
            const isSelected = themeId === item.id;
            const isItemVibrant = item.id === 'vibrant';

            const selectedCardClass = isVibrant
              ? 'border-2 border-slate-900 bg-blue-50/40 shadow-[0_3px_0_0_#1D4ED8]'
              : 'border-2 border-red-600 bg-red-50/25 shadow-xs';

            const unselectedCardClass = isVibrant
              ? 'border-2 border-slate-900/25 bg-white hover:border-slate-900 hover:bg-slate-50/60'
              : 'border border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/60';

            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setTheme(item.id)}
                className={`group flex flex-col gap-2.5 text-left rounded-xl p-3 transition-all select-none outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600/70 focus-visible:ring-offset-1 ${
                  isSelected ? selectedCardClass : unselectedCardClass
                }`}
              >
                <ThemeMiniPreview
                  definition={item}
                  isVibrantPreview={isItemVibrant}
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-slate-900 truncate">
                    {item.name}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="inline-flex items-center -space-x-1"
                      aria-hidden="true"
                      title="Cores do tema"
                    >
                      {item.preview.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-slate-900/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>

                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? isVibrant
                            ? 'border-slate-900 bg-blue-600 text-white'
                            : 'border-red-600 bg-red-600 text-white'
                          : 'border-slate-300 bg-white text-transparent group-hover:border-slate-400'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      )}
    </section>
  );
}
