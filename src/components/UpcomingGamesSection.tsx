import { Bell, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UPCOMING_GAMES, type UpcomingGame } from '../data/games';

const NOTIFY_STORAGE_KEY = 'vitorgames_upcoming_notify_v1';

function UpcomingArtwork({ motif, accent }: { motif: UpcomingGame['motif']; accent: string }) {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#0A0E19]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accent}44, transparent 70%)`,
        }}
      />

      {motif === 'cyber' && (
        <svg
          viewBox="0 0 240 120"
          className="relative h-28 w-56"
          aria-hidden="true"
          fill="none"
        >
          <rect x="20" y="78" width="200" height="22" rx="4" stroke={accent} strokeWidth="1.5" opacity="0.5" />
          <path d="M36 78V54H98L116 42H204V78" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />
          <line x1="20" y1="32" x2="176" y2="32" stroke={accent} strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="62" cy="66" r="5" fill={accent} />
          <circle cx="152" cy="60" r="5" fill={accent} opacity="0.7" />
          <path d="M126 52L144 68M144 52L126 68" stroke="#F8FAFC" strokeWidth="1.5" />
        </svg>
      )}

      {motif === 'skyline' && (
        <svg
          viewBox="0 0 240 120"
          className="relative h-28 w-56"
          aria-hidden="true"
          fill="none"
        >
          <path d="M24 92L72 28H168L216 92" stroke="#334155" strokeWidth="1.5" />
          <path d="M120 28V92" stroke={accent} strokeWidth="1.5" strokeDasharray="5 5" />
          <rect x="92" y="54" width="56" height="22" rx="4" stroke={accent} strokeWidth="1.5" />
          <circle cx="105" cy="76" r="6" fill="#0A0E19" stroke="#F8FAFC" strokeWidth="1.5" />
          <circle cx="135" cy="76" r="6" fill="#0A0E19" stroke="#F8FAFC" strokeWidth="1.5" />
          <line x1="56" y1="62" x2="80" y2="62" stroke={accent} strokeWidth="1.5" />
          <line x1="44" y1="70" x2="76" y2="70" stroke={accent} strokeWidth="1.5" opacity="0.6" />
        </svg>
      )}

      {motif === 'dungeon' && (
        <svg
          viewBox="0 0 240 120"
          className="relative h-28 w-56"
          aria-hidden="true"
          fill="none"
        >
          <circle cx="120" cy="60" r="34" stroke={accent} strokeWidth="1.5" opacity="0.65" />
          <circle cx="120" cy="60" r="20" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="108" y="48" width="24" height="24" stroke={accent} strokeWidth="1.5" />
          <line x1="72" y1="60" x2="86" y2="60" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="154" y1="60" x2="168" y2="60" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="120" y1="16" x2="120" y2="26" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="120" y1="94" x2="120" y2="104" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}

export function UpcomingGamesSection() {
  const [notifiedIds, setNotifiedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(NOTIFY_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTIFY_STORAGE_KEY, JSON.stringify(notifiedIds));
    } catch {
      // ignore storage errors
    }
  }, [notifiedIds]);

  const toggleNotify = (id: string) => {
    setNotifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="em-breve" className="border-b border-white/8 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#60A5FA]">Em Desenvolvimento</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Novos jogos em breve
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              Novos projetos que estão sendo criados na VitorGames. Marque os títulos que
              você quer acompanhar para receber novidades quando forem lançados.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {UPCOMING_GAMES.map((game) => {
            const isNotified = notifiedIds.includes(game.id);
            return (
              <article
                key={game.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#101521] transition-colors duration-150 hover:border-white/20"
              >
                <div>
                  <UpcomingArtwork motif={game.motif} accent={game.accentColor} />

                  <div className="p-6">
                    <p className="text-xs font-medium text-[#94A3B8]">
                      {game.genre} <span aria-hidden="true">·</span> {game.window}{' '}
                      <span aria-hidden="true">·</span> {game.status}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      <span className="mr-2 font-mono text-sm text-[#60A5FA]">
                        {game.number}
                      </span>
                      {game.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {game.summary}
                    </p>

                    <p className="mt-4 border-t border-white/8 pt-3 text-xs text-[#CBD5E1]">
                      <span className="text-[#94A3B8]">Foco do projeto: </span>
                      {game.focus}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/8 px-6 py-4">
                  <span className="text-xs font-mono text-[#94A3B8]">{game.platforms}</span>

                  <button
                    type="button"
                    onClick={() => toggleNotify(game.id)}
                    aria-pressed={isNotified}
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isNotified
                        ? 'border border-[#3B82F6]/50 bg-[#2563EB]/20 text-[#93C5FD]'
                        : 'border border-white/15 bg-[#080B12] text-[#E2E8F0] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {isNotified ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Interesse Registrado
                      </>
                    ) : (
                      <>
                        <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                        Avise-me no Lançamento
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
