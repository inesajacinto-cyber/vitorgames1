import { Gamepad2, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { StudioGame } from '../data/games';

interface GameCatalogSectionProps {
  games: StudioGame[];
  onPlayDemo: () => void;
  onOpenAddModal: () => void;
  onRemoveGame: (id: string) => void;
}

type DetailTab = 'overview' | 'mechanics' | 'bosses' | 'specs';

function GameSpotlightCard({
  game,
  onPlayDemo,
  onRemoveGame,
}: {
  game: StudioGame;
  onPlayDemo: () => void;
  onRemoveGame: (id: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [imageError, setImageError] = useState(false);
  const hasBosses = Boolean(game.bosses && game.bosses.length > 0);

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-[#101521]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Artwork Column */}
        <div className="border-b border-white/10 bg-[#0B101D] lg:col-span-5 lg:border-r lg:border-b-0">
          {!imageError ? (
            <img
              src={game.coverUrl}
              alt={game.coverAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block h-full max-h-[560px] w-full object-cover object-top"
            />
          ) : (
            <div className="flex min-h-[380px] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E3A8A]/35 to-[#080B12] p-8 text-center">
              <Gamepad2 className="h-10 w-10 text-[#60A5FA]" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-bold text-white">{game.title}</p>
              <p className="mt-1 text-sm text-[#94A3B8]">{game.genre}</p>
            </div>
          )}
        </div>

        {/* Editorial Details Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div>
            {/* Zero-pill static metadata */}
            <p className="text-xs font-medium text-[#94A3B8]">
              {game.genre} <span aria-hidden="true">·</span> {game.players}{' '}
              <span aria-hidden="true">·</span> {game.platforms}{' '}
              <span aria-hidden="true">·</span> Publicado em {game.releaseYear}
            </p>

            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {game.title}
            </h3>

            {/* Interactive Segmented Control */}
            <div
              role="tablist"
              aria-label={`Detalhes de ${game.title}`}
              className="mt-6 inline-flex flex-wrap rounded-lg border border-white/10 bg-[#080B12] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeTab === 'overview'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Visão Geral
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'mechanics'}
                onClick={() => setActiveTab('mechanics')}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeTab === 'mechanics'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Mecânicas
              </button>
              {hasBosses && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'bosses'}
                  onClick={() => setActiveTab('bosses')}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    activeTab === 'bosses'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  Chefes
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'specs'}
                onClick={() => setActiveTab('specs')}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeTab === 'specs'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Ficha Técnica
              </button>
            </div>

            {/* Tab Panel Content */}
            <div className="mt-6">
              {activeTab === 'overview' && (
                <div className="space-y-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  <p className="font-medium text-white">{game.summary}</p>
                  <p className="text-[#94A3B8]">{game.fullDescription}</p>
                </div>
              )}

              {activeTab === 'mechanics' && (
                <div className="divide-y divide-white/8">
                  {game.mechanics.map((mechanic) => (
                    <div key={mechanic.number} className="py-4 first:pt-0 last:pb-0">
                      <h4 className="font-display text-base font-semibold text-white">
                        <span className="mr-2 font-mono text-sm text-[#60A5FA]">
                          {mechanic.number}
                        </span>
                        {mechanic.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                        {mechanic.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'bosses' && game.bosses && (
                <div className="divide-y divide-white/8">
                  {game.bosses.map((boss) => (
                    <div key={boss.name} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-white">
                          <span className="mr-2 font-mono text-xs tabular-nums text-[#60A5FA]">
                            Fase {boss.stage}
                          </span>
                          {boss.name}
                        </h4>
                        <span className="text-xs text-[#94A3B8]">{boss.region}</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                        {boss.strategy}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'specs' && (
                <dl className="grid grid-cols-1 divide-y divide-white/8 sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                  {game.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/8 py-3"
                    >
                      <dt className="text-xs text-[#94A3B8]">{spec.label}</dt>
                      <dd className="text-right font-mono text-xs font-medium tabular-nums text-white">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          {/* Card Footer Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {game.hasPlayableDemo ? (
                <button
                  type="button"
                  onClick={onPlayDemo}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3B82F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  {game.playableHtmlUrl
                    ? 'Jogar Spider Hero (Prévia Real)'
                    : 'Jogar Prévia Interativa'}
                </button>
              ) : (
                <span className="text-xs text-[#94A3B8]">
                  Projeto catalogado no portfólio da VitorGames
                </span>
              )}
            </div>

            {!game.isFlagship && (
              <button
                type="button"
                onClick={() => onRemoveGame(game.id)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:bg-white/5 hover:text-red-400 whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remover do catálogo
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function GameCatalogSection({
  games,
  onPlayDemo,
  onOpenAddModal,
  onRemoveGame,
}: GameCatalogSectionProps) {
  return (
    <section id="jogos" className="border-b border-white/8 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#60A5FA]">Catálogo Oficial</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Jogos feitos pela VitorGames
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              Explore cada título lançado pelo estúdio, suas mecânicas centrais e ficha técnica
              completa.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg border border-white/15 bg-[#101521] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 sm:self-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Adicionar Novo Jogo
          </button>
        </div>

        <div className="mt-10 space-y-10">
          {games.map((game) => (
            <GameSpotlightCard
              key={game.id}
              game={game}
              onPlayDemo={onPlayDemo}
              onRemoveGame={onRemoveGame}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
