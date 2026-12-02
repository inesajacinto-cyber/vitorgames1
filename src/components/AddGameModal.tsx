import { Upload, X } from 'lucide-react';
import { type ChangeEvent, type FormEvent, useState } from 'react';
import type { StudioGame } from '../data/games';

interface AddGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGame: (game: StudioGame) => void;
}

export function AddGameModal({ isOpen, onClose, onAddGame }: AddGameModalProps) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Ação e Aventura');
  const [releaseYear, setReleaseYear] = useState('2026');
  const [platforms, setPlatforms] = useState('PC e Mobile');
  const [summary, setSummary] = useState('');
  const [coverDataUrl, setCoverDataUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Selecione um arquivo de imagem válido (PNG, JPG ou WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverDataUrl(reader.result);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Informe o nome do jogo.');
      return;
    }

    if (summary.trim().length < 15) {
      setError('Escreva uma breve descrição do jogo (mínimo de 15 caracteres).');
      return;
    }

    const newGame: StudioGame = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      genre: genre.trim() || 'Ação',
      releaseYear: releaseYear.trim() || '2026',
      platforms: platforms.trim() || 'PC e Mobile',
      players: 'Um Jogador',
      coverUrl: coverDataUrl,
      coverAlt: `Capa do jogo ${title.trim()} desenvolvido pela VitorGames`,
      summary: summary.trim(),
      fullDescription: summary.trim(),
      mechanics: [
        {
          number: '01.',
          title: 'Jogabilidade Autoral VitorGames',
          description: 'Projeto adicionado ao catálogo oficial do estúdio.',
        },
      ],
      specs: [
        { label: 'Desenvolvedora', value: 'VitorGames' },
        { label: 'Gênero', value: genre.trim() || 'Ação' },
        { label: 'Ano de Lançamento', value: releaseYear.trim() || '2026' },
        { label: 'Plataformas', value: platforms.trim() || 'PC e Mobile' },
      ],
      hasPlayableDemo: false,
      isFlagship: false,
    };

    onAddGame(newGame);
    setTitle('');
    setSummary('');
    setCoverDataUrl('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-game-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-white/15 bg-[#101521]">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 id="add-game-modal-title" className="font-display text-lg font-bold text-white">
            Adicionar Jogo ao Catálogo
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#CBD5E1] transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label htmlFor="game-title" className="block text-sm font-medium text-white">
              Nome do Jogo
            </label>
            <input
              id="game-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Cyber Runner DX"
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="game-genre" className="block text-sm font-medium text-white">
                Gênero
              </label>
              <input
                id="game-genre"
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#080B12] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="game-year" className="block text-sm font-medium text-white">
                Ano
              </label>
              <input
                id="game-year"
                type="text"
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#080B12] px-3 py-2 text-sm font-mono tabular-nums text-white focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="game-platforms" className="block text-sm font-medium text-white">
                Plataformas
              </label>
              <input
                id="game-platforms"
                type="text"
                value={platforms}
                onChange={(e) => setPlatforms(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#080B12] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="game-summary" className="block text-sm font-medium text-white">
              Descrição
            </label>
            <textarea
              id="game-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Descreva a proposta e os controles principais do jogo..."
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white">
              Imagem da Capa (opcional)
            </label>
            <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 bg-[#080B12] px-4 py-3 text-sm text-[#94A3B8] transition-colors hover:border-[#3B82F6]/60 hover:text-white">
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{coverDataUrl ? 'Capa selecionada com sucesso' : 'Enviar imagem do computador'}</span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
            </label>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-400">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/5"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3B82F6]"
            >
              Salvar no Catálogo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
