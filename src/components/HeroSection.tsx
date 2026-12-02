import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { StudioGame } from '../data/games';

interface HeroSectionProps {
  featuredGame: StudioGame;
  totalGames: number;
  upcomingCount: number;
  onPlayDemo: () => void;
}

export function HeroSection({
  featuredGame,
  totalGames,
  upcomingCount,
  onPlayDemo,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/8 pt-12 pb-16 lg:pt-20 lg:pb-20"
    >
      {/* Subtle atmospheric lighting matching the sapphire-blue cover palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[560px] rounded-full bg-[#1D4ED8]/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Studio Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#60A5FA]">
              Estúdio Independente de Jogos · Brasil
            </p>

            <h1
              className="mt-4 max-w-2xl font-display font-bold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.07 }}
            >
              Jogos de ação criados com ritmo, precisão e identidade.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              A VitorGames desenvolve experiências autorais de ação e aventura focadas em
              movimento fluido, exploração vertical e batalhas memoráveis. Jogue agora o
              título completo de <span className="text-white">{featuredGame.title}</span>{' '}
              diretamente no seu navegador.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {featuredGame.hasPlayableDemo && (
                <button
                  type="button"
                  onClick={onPlayDemo}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3B82F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  Jogar Spider Hero Agora
                </button>
              )}

              <a
                href="#jogos"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#101521] px-5 py-3 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Explorar Catálogo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Featured Game Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#101521]">
              <button
                type="button"
                onClick={onPlayDemo}
                aria-label={`Jogar ${featuredGame.title}`}
                className="group relative block w-full overflow-hidden bg-[#0B101D] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                {!imageError ? (
                  <img
                    src={featuredGame.coverUrl}
                    alt={featuredGame.coverAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="block w-full h-auto max-h-[480px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E3A8A]/40 to-[#080B12] p-8 text-center">
                    <span className="font-display text-2xl font-bold text-white">
                      {featuredGame.title}
                    </span>
                    <span className="mt-2 text-sm text-[#94A3B8]">{featuredGame.genre}</span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/35 to-transparent" />
              </button>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-semibold text-white">
                    {featuredGame.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#94A3B8]">
                    {featuredGame.genre} · 130 Fases · 5 Chefes
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onPlayDemo}
                  className="shrink-0 rounded-md bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
                >
                  Jogar
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Factual Studio Strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-semibold tabular-nums text-white">
              {String(totalGames).padStart(2, '0')}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">
              {totalGames === 1 ? 'Jogo Lançado' : 'Jogos Lançados'}
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold tabular-nums text-white">130</p>
            <p className="mt-1 text-xs text-[#94A3B8]">Fases em Spider Hero</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold tabular-nums text-white">
              {String(upcomingCount).padStart(2, '0')}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">Jogos Novos em Breve</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-white">PC e Mobile</p>
            <p className="mt-1 text-xs text-[#94A3B8]">Controles Teclado e Touch</p>
          </div>
        </div>
      </div>
    </section>
  );
}
