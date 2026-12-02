import { Check, Copy, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Parceria ou Publicação');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const studioEmail = 'contato@vitorgames.com.br';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Informe seu nome antes de enviar a mensagem.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }

    if (message.trim().length < 10) {
      setError('Escreva uma mensagem com pelo menos 10 caracteres.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('Parceria ou Publicação');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <section id="contato" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#60A5FA]">Contato</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Fale com a VitorGames
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Tem interesse em parcerias, publicação de jogos, testes da comunidade ou imprensa?
              Envie uma mensagem diretamente para o estúdio.
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium text-[#94A3B8]">E-mail direto do estúdio</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-white">{studioEmail}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#101521] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#101521] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#60A5FA]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Mensagem registrada
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    Obrigado, {name}. Sua mensagem sobre{' '}
                    <span className="text-white">{subject}</span> foi preparada para a equipe da
                    VitorGames. Caso prefira contato imediato, utilize também o e-mail{' '}
                    <span className="font-mono text-white">{studioEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-white">
                        Nome
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-white">
                        E-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@exemplo.com"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-white">
                      Assunto
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                    >
                      <option value="Parceria ou Publicação">Parceria ou Publicação</option>
                      <option value="Feedback sobre Spider Hero">
                        Feedback sobre Spider Hero: New York Adventure
                      </option>
                      <option value="Imprensa e Criadores">Imprensa e Criadores de Conteúdo</option>
                      <option value="Outro Assunto">Outro Assunto</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-white">
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte como podemos conversar..."
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#080B12] px-4 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Enviar Mensagem
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
