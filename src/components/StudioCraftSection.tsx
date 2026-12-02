import { STUDIO_PILLARS } from '../data/games';

export function StudioCraftSection() {
  return (
    <section id="estudio" className="border-b border-white/8 py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#60A5FA]">O Estúdio</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Como desenvolvemos nossos jogos
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            Na VitorGames, cada projeto combina prototipagem rápida de jogabilidade com atenção
            rigorosa à sensação de controle e leitura visual de cenário.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STUDIO_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className={`rounded-xl border border-white/10 bg-[#101521] p-6 sm:p-8 ${
                pillar.spanWide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <p className="font-mono text-sm font-medium text-[#60A5FA]">{pillar.number}</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
