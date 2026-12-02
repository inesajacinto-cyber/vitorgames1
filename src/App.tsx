import { useEffect, useState } from 'react';
import { AddGameModal } from './components/AddGameModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GameCatalogSection } from './components/GameCatalogSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlayableDemoModal } from './components/PlayableDemoModal';
import { StudioCraftSection } from './components/StudioCraftSection';
import { UpcomingGamesSection } from './components/UpcomingGamesSection';
import { INITIAL_GAMES, UPCOMING_GAMES, type StudioGame } from './data/games';

const CUSTOM_GAMES_STORAGE_KEY = 'vitorgames_custom_games_v1';

export default function App() {
  const [customGames, setCustomGames] = useState<StudioGame[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_GAMES_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [demoOpen, setDemoOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_GAMES_STORAGE_KEY, JSON.stringify(customGames));
    } catch {
      // ignore storage errors
    }
  }, [customGames]);

  const allGames = [...INITIAL_GAMES, ...customGames];
  const featuredGame = INITIAL_GAMES[0];

  const handleAddGame = (newGame: StudioGame) => {
    setCustomGames((prev) => [...prev, newGame]);
  };

  const handleRemoveGame = (id: string) => {
    setCustomGames((prev) => prev.filter((game) => game.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F1F5F9]">
      <Header onPlayNow={() => setDemoOpen(true)} />

      <main>
        <HeroSection
          featuredGame={featuredGame}
          totalGames={allGames.length}
          upcomingCount={UPCOMING_GAMES.length}
          onPlayDemo={() => setDemoOpen(true)}
        />

        <GameCatalogSection
          games={allGames}
          onPlayDemo={() => setDemoOpen(true)}
          onOpenAddModal={() => setAddModalOpen(true)}
          onRemoveGame={handleRemoveGame}
        />

        <UpcomingGamesSection />

        <StudioCraftSection />

        <ContactSection />
      </main>

      <Footer />

      <PlayableDemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        gameTitle={featuredGame.title}
        gameHtmlUrl={
          featuredGame.playableHtmlUrl ||
          '/assets/aistudio/spider_hero_new_york_adventure_polished_3cdb8901.html'
        }
      />

      <AddGameModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddGame={handleAddGame}
      />
    </div>
  );
}
