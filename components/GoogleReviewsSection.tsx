'use client';

import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, ChevronDown, ChevronUp } from 'lucide-react';
import { ScaLogo } from './ScaLogo';

interface Review {
  id: string;
  author: string;
  avatarBg: string;
  initials: string;
  timeAgo: string;
  rating: number;
  statsText: string;
  comment: string;
  isNew?: boolean;
  isLocalGuide?: boolean;
  ownerReply?: {
    author: string;
    timeAgo: string;
    text: string;
  };
}

const GOOGLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: "Dieisson Vieira",
    avatarBg: 'bg-blue-600',
    initials: "DV",
    timeAgo: "dez. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Empresa seria, moto nova em excelente estado de conservação! Indico",
    isNew: true
  },
  {
    id: 'rev-2',
    author: "Pedrinho Sperafico",
    avatarBg: 'bg-amber-600',
    initials: "PS",
    timeAgo: "nov. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótima experiência. Super indico"
  },
  {
    id: 'rev-3',
    author: "Leonilson Dos Santos",
    avatarBg: 'bg-rose-600',
    initials: "LD",
    timeAgo: "out. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimo atendimento"
  },
  {
    id: 'rev-4',
    author: "João vitor Rodrigues",
    avatarBg: 'bg-indigo-600',
    initials: "JV",
    timeAgo: "out. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Motos boas e revisadas, atendimento excelente nota mil, super recomendo"
  },
  {
    id: 'rev-5',
    author: "fabio ferreira",
    avatarBg: 'bg-teal-600',
    initials: "FF",
    timeAgo: "out. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Transporte de excelente qualidade e bem cuidados. O Dono é uma excelente pessoa, trata sempre com respeito e cordialidade aos seus locatários..."
  },
  {
    id: 'rev-6',
    author: "elisandro benvinda",
    avatarBg: 'bg-orange-600',
    initials: "EB",
    timeAgo: "set. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótima locadora moto muito boa preço justo, bom atendimento e pontualidade na entrega pro cliente gostei e recomendo."
  },
  {
    id: 'rev-7',
    author: "Tael Almeida",
    avatarBg: 'bg-cyan-700',
    initials: "TA",
    timeAgo: "set. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Atendimento muito bom e recomendo 💥💥💥"
  },
  {
    id: 'rev-8',
    author: "Guilherme Ribas",
    avatarBg: 'bg-violet-600',
    initials: "GR",
    timeAgo: "set. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Motos de qualidade e total segurança na hora de locar, recomendo 👏🏻👏🏻"
  },
  {
    id: 'rev-9',
    author: "Douglas auto center Mecânica e serviço em gerais",
    avatarBg: 'bg-lime-700',
    initials: "DA",
    timeAgo: "ago. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimo atendimento"
  },
  {
    id: 'rev-10',
    author: "bruna bru",
    avatarBg: 'bg-emerald-700',
    initials: "BB",
    timeAgo: "jun. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimo atendimento e comprometimento!"
  },
  {
    id: 'rev-11',
    author: "Henrique Santos",
    avatarBg: 'bg-blue-600',
    initials: "HS",
    timeAgo: "jun. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Recomendo"
  },
  {
    id: 'rev-12',
    author: "Eduardo Rodrigues",
    avatarBg: 'bg-amber-600',
    initials: "ER",
    timeAgo: "jun. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Recomendo, fui muito bem atendido"
  },
  {
    id: 'rev-13',
    author: "Vair Papas",
    avatarBg: 'bg-rose-600',
    initials: "VP",
    timeAgo: "mai. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Excelente atendimento! Trabalho como motoboy e precisei deixar minha moto na oficina por 3 dias. Para não ficar sem trabalhar, aluguei uma moto e foi tudo muito rápido, sem burocracia. A moto estava em ótimo estado, limpa e revisada. Preço justo e atendimento nota 10. Recomendo demais!"
  },
  {
    id: 'rev-14',
    author: "Allisson Cargnelutti",
    avatarBg: 'bg-indigo-600',
    initials: "AC",
    timeAgo: "mai. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimo atendimento Motos muito boas Me ajudou quando mais precisava✔️"
  },
  {
    id: 'rev-15',
    author: "Henrique Ziegler",
    avatarBg: 'bg-teal-600',
    initials: "HZ",
    timeAgo: "mai. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Bom atendimento, agilidade comprometimento tudo ok."
  },
  {
    id: 'rev-16',
    author: "Adriana F Hartmann",
    avatarBg: 'bg-orange-600',
    initials: "AF",
    timeAgo: "jan. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Muito boa!! O Luis foi muito gentil!! Só elogios à moto e ao atendimento!!! Se um dia voltar a alugar, com certeza será com eles!!!",
    ownerReply: {
      author: 'SCA Locadora de Motos',
      timeAgo: "jan. de 2026",
      text: "SCA Locadora de motos, agradece a preferência, Sempre dispostos a bem atender as necessidades de todos."
    }
  },
  {
    id: 'rev-17',
    author: "Paulo Santos",
    avatarBg: 'bg-cyan-700',
    initials: "PS",
    timeAgo: "jan. de 2026",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Super recomendo, otimo atendimento do começo ao fim da locação. Moto econômica e com já vem com suporte para celular com carregador o que ajuda muito no dia a dia, principalmente para quem pretende utilizar para ganhar uma grana extra trabalhando com aplicativos.",
    ownerReply: {
      author: 'SCA Locadora de Motos',
      timeAgo: "jan. de 2026",
      text: "Obrigado Paulo, Por sua avaliação, Estamos sempre disponíveis para bem atender a todos."
    }
  },
  {
    id: 'rev-18',
    author: "Matheus Marques",
    avatarBg: 'bg-violet-600',
    initials: "MM",
    timeAgo: "3 de dez. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Atendimento nota dez, motos revisadas e novas parabéns"
  },
  {
    id: 'rev-19',
    author: "Felipe Zoehler",
    avatarBg: 'bg-lime-700',
    initials: "FZ",
    timeAgo: "31 de out. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimo atendimento, fácil contratação e preços justos. Recomendo. Obg Luis."
  },
  {
    id: 'rev-20',
    author: "Alexandre Da Silva",
    avatarBg: 'bg-emerald-700',
    initials: "AD",
    timeAgo: "29 de out. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimo serviço prestado do começo ao fim, profissionalismo 100%"
  },
  {
    id: 'rev-21',
    author: "Vitoria emanuele Da silva amorim",
    avatarBg: 'bg-blue-600',
    initials: "VE",
    timeAgo: "13 de ago. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Minha experiência com a empresa foi ótima tive total apoio"
  },
  {
    id: 'rev-22',
    author: "Luís Eduardo Vieira",
    avatarBg: 'bg-amber-600',
    initials: "LE",
    timeAgo: "17 de mai. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Ótimas motos, atendimento e comprometimento da locadora, recomendo."
  },
  {
    id: 'rev-23',
    author: "jose soares",
    avatarBg: 'bg-rose-600',
    initials: "JS",
    timeAgo: "31 de mar. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Excelente atendimento e atenção e a motocicleta praticamente nova ,sem contar na praticidade em fazer a locação"
  },
  {
    id: 'rev-24',
    author: "Mateus Diasmoreira",
    avatarBg: 'bg-indigo-600',
    initials: "MD",
    timeAgo: "28 de mar. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "ótimas motocicletas e atendimento de qualidade e confiança!"
  },
  {
    id: 'rev-25',
    author: "Eder Rosa de Abreu",
    avatarBg: 'bg-teal-600',
    initials: "ER",
    timeAgo: "11 de mar. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Recomendo Movi+ locadora de motos",
    ownerReply: {
      author: 'SCA Locadora de Motos',
      timeAgo: "12 de mar. de 2025",
      text: "Obrigado Éder."
    }
  },
  {
    id: 'rev-26',
    author: "Pedro Elvy",
    avatarBg: 'bg-orange-600',
    initials: "PE",
    timeAgo: "3 de mar. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Muito bom",
    ownerReply: {
      author: 'SCA Locadora de Motos',
      timeAgo: "3 de mar. de 2025",
      text: "Obrigado Pedro, sempre empenhados para melhor atende-los."
    }
  },
  {
    id: 'rev-27',
    author: "Luiz",
    avatarBg: 'bg-cyan-700',
    initials: "L",
    timeAgo: "26 de fev. de 2025",
    rating: 5,
    statsText: 'Avaliação no Google',
    comment: "Atendimento de ótima qualidade Motos novas e revisadas Recomendo de mais 🦾🦾",
    ownerReply: {
      author: 'SCA Locadora de Motos',
      timeAgo: "1 de mar. de 2025",
      text: "Obrigado Luiz, empenhados em servir cada vez melhor nossos clientes."
    }
  }
];

export const GoogleReviewsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="avaliacoes" className="py-16 lg:py-24 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>Avaliações Reais no Google</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            O que Nossos Clientes Dizem
          </h2>

          <p className="text-slate-400 text-base">
            Depoimentos e avaliações de quem aluga motos na <strong className="text-white">SCA Locadora de Motos em Passo Fundo RS</strong>.
          </p>

          {/* Google Score Badge */}
          <div className="pt-2 flex items-center justify-center gap-3">
            <a href="https://share.google/r78Kv9jTztskG19ze" target="_blank" rel="noopener noreferrer" title="Ver avaliações da SCA no Google" className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 shadow-md hover:border-amber-400/60 transition-colors">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span className="font-bold text-white text-sm">5,0</span>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-slate-400 font-medium">34 avaliações no Google — ver todas</span>
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {GOOGLE_REVIEWS.map((review, index) => {
            const isHidden = !showAll && index >= 10;
            return (
              <div
                key={review.id}
                className={`${
                  isHidden ? 'hidden' : 'flex'
                } bg-slate-950 rounded-2xl border border-slate-800 p-6 flex-col justify-between space-y-4 hover:border-slate-700 transition-colors shadow-lg`}
              >
                <div className="space-y-3">
                  {/* User Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-inner`}>
                        {review.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="font-bold text-white text-sm leading-snug">
                            {review.author}
                          </h4>
                          {review.isLocalGuide && (
                            <span className="text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded">
                              Local Guide
                            </span>
                          )}
                          {review.isNew && (
                            <span className="text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded">
                              Novo
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400">{review.statsText}</p>
                      </div>
                    </div>

                    <span className="text-[11px] text-slate-500 shrink-0 font-medium">{review.timeAgo}</span>
                  </div>

                  {/* Star Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    &quot;{review.comment}&quot;
                  </p>
                </div>

                {/* Owner Reply if available */}
                {review.ownerReply && (
                  <div className="pt-3 border-t border-slate-900 bg-slate-900/60 p-3.5 rounded-xl space-y-1.5 mt-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <div className="p-1 bg-[#1A204C] rounded border border-amber-400/40">
                          <ScaLogo className="h-4" />
                        </div>
                        <span className="font-bold text-amber-400">{review.ownerReply.author}</span>
                        <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-semibold">Proprietário</span>
                      </div>
                      <span className="text-slate-500">{review.ownerReply.timeAgo}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 italic pl-1">
                      {review.ownerReply.text}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View More Toggle (first 10 by default) */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-sm font-bold text-amber-400 flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg"
          >
            <span>
              {showAll
                ? 'Mostrar menos avaliações'
                : `Ver todos os depoimentos (+${GOOGLE_REVIEWS.length - 10})`}
            </span>
            {showAll ? (
              <ChevronUp className="w-4 h-4 text-amber-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-amber-400" />
            )}
          </button>
        </div>

        {/* Footer Note */}
        <div className="text-center pt-4">
          <div className="inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
            <ThumbsUp className="w-4 h-4 text-emerald-400" />
            <span>Avaliações públicas da SCA no Google, atualizadas em dezembro de 2026 — 27 depoimentos com comentário de 34 avaliações, todas 5 estrelas</span>
          </div>
        </div>

      </div>
    </section>
  );
};
