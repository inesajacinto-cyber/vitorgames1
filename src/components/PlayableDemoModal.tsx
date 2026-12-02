import { Maximize2, Minimize2, RotateCcw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface PlayableDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameTitle: string;
  gameHtmlUrl: string;
}

export function PlayableDemoModal({
  isOpen,
  onClose,
  gameTitle,
  gameHtmlUrl,
}: PlayableDemoModalProps) {
  const theaterRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      try {
        iframeRef.current?.focus();
      } catch {
        // ignore focus error
      }
    }, 150);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [isOpen]);

  const handleRestart = () => {
    setIframeKey((prev) => prev + 1);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && theaterRef.current) {
        await theaterRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore fullscreen restrictions in embedded iframes
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        ref={theaterRef}
        className="flex w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0A0F1A] shadow-2xl"
      >
        {/* Top Theater Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#101521] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h3
              id="demo-modal-title"
              className="truncate font-display text-base font-bold text-white sm:text-lg"
            >
              {gameTitle} — Prévia Jogável Oficial
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Escolha PC ou MOBILE na tela inicial do jogo e clique dentro da janela para ativar o
              teclado e o áudio.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-[#080B12] px-3 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reiniciar
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-[#080B12] px-3 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Sair da Tela Cheia
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Tela Cheia
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar jogo"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#080B12] text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Real HTML5 Game Embed (16:9 responsive stage) */}
        <div className="relative w-full bg-[#040710]">
          <div className="aspect-video w-full max-h-[75vh]">
            <iframe
              key={iframeKey}
              ref={iframeRef}
              src={gameHtmlUrl}
              title={gameTitle}
              allow="autoplay; fullscreen"
              className="block h-full w-full border-0 bg-[#040710]"
            />
          </div>
        </div>

        {/* Concise Controls Reference Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#080B12] px-4 py-2.5 text-[11px] text-[#94A3B8] sm:px-5 sm:text-xs">
          <p className="leading-relaxed">
            <span className="font-semibold text-[#E2E8F0]">Teclado (PC):</span>{' '}
            <span className="font-mono text-[#60A5FA]">A/D</span> Mover{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#60A5FA]">Espaço</span> Pular / Teia Aérea{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#60A5FA]">J</span> Teia{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#60A5FA]">K</span> Impacto{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#60A5FA]">W</span> Escalar / Elétrica{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#60A5FA]">S</span> Cano{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#60A5FA]">ESC</span> Pausar
          </p>
          <p className="text-[#64748B]">VitorGames Interactive Player</p>
        </div>
      </div>
    </div>
  );
}
