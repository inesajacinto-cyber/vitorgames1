export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B12] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <a href="#inicio" className="font-display text-lg font-bold tracking-tight text-white">
            VitorGames
          </a>
          <p className="mt-1 text-xs text-[#64748B]">
            © 2026 VitorGames. Todos os direitos reservados.
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-sm text-[#94A3B8]">
          <a href="#inicio" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
            Início
          </a>
          <a href="#jogos" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
            Jogos
          </a>
          <a href="#em-breve" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
            Em Breve
          </a>
          <a href="#estudio" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
            Estúdio
          </a>
          <a href="#contato" className="transition-colors hover:text-white whitespace-nowrap shrink-0">
            Contato
          </a>
        </nav>
      </div>
    </footer>
  );
}
