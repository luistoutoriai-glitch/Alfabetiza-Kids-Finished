import React, { useState, useEffect, useCallback } from 'react';
import PurchaseNotification from '../components/PurchaseNotification';
import productMockup from '@assets/image_1783323107462.png';
import fichasInterativas from '@assets/fichas_interativas_1783324224158.png';
import kitGrafismo from '@assets/kit_grafismo_1783324355066.png';
import montagemPalavras from '@assets/image_1783324566568.png';
import atividadesFoneticas from '@assets/image_1783324764973.png';
import seloGarantia from '@assets/garantia-removebg-preview_1783325555598.png';
import fotoMae from '@assets/image_1783325438688.png';
import fotoProfessora from '@assets/image_1783325582842.png';
import fotoPsicopedagoga from '@assets/image_1783325684622.png';
import fotoProfessoraHero from '@assets/image_1783326285174.png';
import fotoMaeCrianca from '@assets/image_1783360676245.png';
import fichasSilabicas from '@assets/image_1783361140901.png';
import kitReforco from '@assets/image_1783361336205.png';
import atividadesLudicas from '@assets/image_1783361509682.png';
import certificadoPequenoLeitor from '@assets/image_1783362425575.png';
import guiaRotina from '@assets/image_1783362878780.png';
import { motion } from 'framer-motion';
import {
  Star,
  BookOpen,
  Pencil,
  Puzzle,
  Printer,
  Heart,
  Gift,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Type
} from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// Reusable scroll function
const scrollToOferta = (e?: React.MouseEvent) => {
  if (e) e.preventDefault();
  const el = document.getElementById('oferta');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const CtaButton = ({ className = "", onClick }: { className?: string, onClick?: (e: React.MouseEvent) => void }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick || scrollToOferta}
    className={`bg-[#0077E6] text-white font-display font-bold text-xl px-8 py-4 rounded-full shadow-[0_6px_0_#005bb5] hover:shadow-[0_4px_0_#005bb5] hover:translate-y-[2px] transition-all active:shadow-none active:translate-y-[6px] ${className}`}
  >
    ADQUIRIR AGORA
  </motion.button>
);

// Countdown Hook
function useCountdown(initialMinutes: number) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  return { minutes, seconds };
}

const bonuses = [
  {
    num: "BÔNUS 1",
    title: "Fichas Silábicas Extras",
    desc: "Fichas prontas para trabalhar sílabas simples e ajudar a criança a formar palavrinhas com mais facilidade.",
    image: fichasSilabicas,
    value: "R$29,90"
  },
  {
    num: "BÔNUS 2",
    title: "Kit de Reforço da Alfabetização",
    desc: "Atividades extras para reforçar leitura, escrita, sons, coordenação motora e reconhecimento de palavras.",
    image: kitReforco,
    value: "R$39,90"
  },
  {
    num: "BÔNUS 3",
    title: "Atividades Lúdicas de Fixação",
    desc: "Exercícios divertidos para manter a criança interessada e reforçar o aprendizado de forma leve e prática.",
    image: atividadesLudicas,
    value: "R$39,90"
  },
  {
    num: "BÔNUS 4",
    title: "Certificado Pequeno Leitor",
    desc: "Um certificado pronto para imprimir e entregar quando a criança finalizar as atividades, criando uma sensação de conquista, orgulho e motivação pelo aprendizado.",
    image: certificadoPequenoLeitor,
    value: "R$14,90"
  },
  {
    num: "BÔNUS 5",
    title: "Guia de Rotina Alfabetiza Kids",
    desc: "Um passo a passo simples para aplicar o material em poucos minutos por dia, ajudando a organizar as atividades e tornar o aprendizado mais constante, leve e produtivo.",
    image: guiaRotina,
    value: "R$19,90"
  }
];

export default function LandingPage() {
  const { minutes, seconds } = useCountdown(15);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [bonusEmblaRef, bonusEmblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [bonusIndex, setBonusIndex] = useState(0);

  // Auto-play for bonus carousel
  useEffect(() => {
    if (!bonusEmblaApi) return;
    const onSelect = () => setBonusIndex(bonusEmblaApi.selectedScrollSnap());
    bonusEmblaApi.on('select', onSelect);
    let interval = setInterval(() => bonusEmblaApi.scrollNext(), 6000);
    const pause = () => { clearInterval(interval); interval = setTimeout(() => { clearInterval(interval); interval = setInterval(() => bonusEmblaApi.scrollNext(), 6000); }, 5000) as unknown as ReturnType<typeof setInterval>; };
    bonusEmblaApi.on('pointerDown', pause);
    return () => { clearInterval(interval); bonusEmblaApi.off('select', onSelect); bonusEmblaApi.off('pointerDown', pause); };
  }, [bonusEmblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="min-h-screen bg-[#FFF9EF] font-sans text-[#002B7F] overflow-x-hidden">
      <PurchaseNotification />
      {/* Section 1 — Hero */}
      <section className="pt-8 pb-16 md:pt-16 md:pb-24 px-4 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#FFC400] rounded-full blur-3xl"></div>
          <div className="absolute top-40 -right-20 w-[30rem] h-[30rem] bg-[#00B8B0] rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 left-1/2 w-[40rem] h-[40rem] bg-[#FF6B8A] rounded-full blur-3xl -translate-x-1/2"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">

            {/* Text side */}
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-[#002B7F] leading-[1.1] mb-6"
              >
                Ajude seu filho a praticar letras, traçados e coordenação motora com{' '}
                <span className="text-[#0077E6] inline-block -rotate-1 bg-[#FFC400]/20 px-2 rounded-lg">atividades prontas para imprimir</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-lg md:text-xl text-[#002B7F]/80 mb-8 leading-relaxed font-medium"
              >
                Com o Alfabetiza Kids, a criança desenvolve grafismo, escrita, coordenação motora, sons e primeiras palavrinhas com um material educativo, visual e divertido para usar em casa ou na escola.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center md:justify-start gap-3 mb-8"
              >
                {['📄 PDF pronto para imprimir', '⚡ Receba na hora', '🏫 Use em casa ou na escola'].map((badge) => (
                  <span key={badge} className="bg-white border border-[#00B8B0]/30 text-[#002B7F] font-semibold text-sm px-4 py-2 rounded-full shadow-sm">
                    {badge}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <CtaButton className="text-xl px-10 py-5 w-full md:w-auto" />
                <p className="mt-4 text-sm font-medium text-[#002B7F]/60 flex items-center justify-center md:justify-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#00B8B0]" />
                  Compra 100% segura e acesso imediato
                </p>
              </motion.div>
            </div>

            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="flex-1 w-full"
            >
              <img
                src={fotoProfessoraHero}
                alt="Professora segurando o Kit Grafismo Fonético Alfabetiza Kids"
                className="w-full h-auto rounded-3xl shadow-2xl border border-white/60 object-cover"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 2 — What you receive */}
      <section className="py-20 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-4">
              O que você vai receber
            </h2>
            <p className="text-center text-base md:text-lg text-[#002B7F]/70 font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
              Você recebe um material digital completo, com capa profissional, páginas organizadas e atividades prontas para imprimir e aplicar com a criança.
            </p>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                emoji: "📘",
                title: "Caderno de Grafismo com Capa Profissional",
                desc: "Material em PDF com capa personalizada, páginas organizadas e atividades prontas para imprimir.",
                color: "text-[#FF7A00]",
                bg: "bg-[#FF7A00]/10",
                border: "border-[#FF7A00]/20"
              },
              {
                emoji: "✏️",
                title: "Atividades de Grafismo",
                desc: "Exercícios para trabalhar traçado, coordenação motora fina e controle da escrita.",
                color: "text-[#0077E6]",
                bg: "bg-[#0077E6]/10",
                border: "border-[#0077E6]/20"
              },
              {
                emoji: "🔤",
                title: "Atividades Fonéticas",
                desc: "Atividades para ajudar a criança a reconhecer sons, sílabas e primeiras palavrinhas.",
                color: "text-[#00B8B0]",
                bg: "bg-[#00B8B0]/10",
                border: "border-[#00B8B0]/20"
              },
              {
                emoji: "🧩",
                title: "Fichas Interativas",
                desc: "Recursos visuais e lúdicos para deixar o aprendizado mais leve e divertido.",
                color: "text-[#FFC400]",
                bg: "bg-[#FFC400]/10",
                border: "border-[#FFC400]/30"
              },
              {
                emoji: "📝",
                title: "Montagem de Palavras",
                desc: "Exercícios práticos para formar palavras e reforçar o processo de alfabetização.",
                color: "text-[#FF6B8A]",
                bg: "bg-[#FF6B8A]/10",
                border: "border-[#FF6B8A]/20"
              }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className={`bg-[#FFF9EF] p-7 rounded-3xl border ${item.border} shadow-md h-full hover:-translate-y-1 transition-transform duration-300`}>
                  <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-5 text-2xl`}>
                    {item.emoji}
                  </div>
                  <h3 className="text-lg md:text-xl font-display font-bold mb-3 text-[#002B7F] leading-snug">{item.title}</h3>
                  <p className="text-[#002B7F]/75 font-medium leading-relaxed text-sm md:text-base">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Why choose us */}
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="flex justify-center mb-8">
                <img
                  src={fotoMaeCrianca}
                  alt="Mãe e criança estudando juntos com o material Alfabetiza Kids"
                  className="w-full max-w-sm md:max-w-md h-auto rounded-3xl shadow-xl border border-white/60 object-cover"
                />
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                Por que escolher nosso material?
              </h2>
              <p className="text-lg md:text-xl text-[#002B7F]/80 max-w-2xl mx-auto font-medium">
                Desenvolvido com carinho para tornar a alfabetização um momento de descoberta, não de frustração.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { icon: '🌟', title: 'Aprendizado mais leve', desc: 'Atividades visuais para a criança aprender sem pressão.', bg: 'bg-[#FFC400]/15', border: 'border-[#FFC400]/40' },
              { icon: '✏️', title: 'Desenvolve coordenação motora', desc: 'Ajuda no traçado, escrita e controle dos movimentos.', bg: 'bg-[#0077E6]/10', border: 'border-[#0077E6]/30' },
              { icon: '🔤', title: 'Trabalha sons e sílabas', desc: 'Exercícios para reconhecer letras, sons e primeiras palavrinhas.', bg: 'bg-[#00B8B0]/10', border: 'border-[#00B8B0]/30' },
              { icon: '🏫', title: 'Use em casa ou na escola', desc: 'Material pronto para imprimir e aplicar no dia a dia.', bg: 'bg-[#FF6B8A]/10', border: 'border-[#FF6B8A]/30' },
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className={`flex items-start gap-4 p-5 rounded-2xl border ${card.bg} ${card.border}`}>
                  <span className="text-3xl flex-shrink-0 leading-none mt-0.5">{card.icon}</span>
                  <div>
                    <h3 className="font-display font-bold text-[#002B7F] text-lg mb-1">{card.title}</h3>
                    <p className="text-[#002B7F]/75 text-base leading-snug">{card.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.35}>
            <p className="text-center text-sm md:text-base text-[#002B7F]/60 font-medium mt-8">
              Também ajuda com coordenação, leitura inicial, escrita, rotina de estudo e reforço escolar.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Section 4 — Special Bonuses */}
      <section className="py-20 px-4 bg-[#002B7F] text-white relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <FadeIn>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-[#FFC400] text-[#002B7F] px-4 py-1.5 rounded-full font-bold text-sm mb-6 shadow-lg">
                <Star className="w-4 h-4 fill-current" />
                Bônus exclusivos liberados no Kit Completo
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white max-w-3xl mx-auto leading-tight">
                🎁 Você também recebe bônus especiais para potencializar o aprendizado
              </h2>
            </div>
          </FadeIn>

          {/* Desktop: columns */}
          <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {bonuses.map((bonus, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-6 text-[#002B7F] h-full relative mt-6 border-b-8 border-[#FFC400] flex flex-col">
                  <div className="absolute -top-6 left-6 bg-[#FF7A00] text-white font-display font-bold px-3 py-1.5 text-sm rounded-xl shadow-lg rotate-[-3deg]">
                    {bonus.num}
                  </div>
                  <div className="mb-4 mt-4 flex justify-center">
                    <img src={bonus.image} alt={bonus.title} className="w-28 h-auto rounded-2xl shadow-md object-contain" />
                  </div>
                  <h3 className="text-lg font-display font-bold mb-2">{bonus.title}</h3>
                  <p className="text-[#002B7F]/75 text-sm leading-relaxed flex-1">{bonus.desc}</p>
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <p className="text-gray-400 text-xs line-through">Valor: {bonus.value}</p>
                    <p className="text-[#00A651] font-display font-bold text-sm mt-0.5">✅ GRÁTIS no Kit Completo</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Mobile: carousel */}
          <div className="lg:hidden mt-8">
            <div className="overflow-hidden" ref={bonusEmblaRef}>
              <div className="flex">
                {bonuses.map((bonus, i) => (
                  <div key={i} className="flex-[0_0_88%] min-w-0 mx-[6%] first:ml-[6%] last:mr-[6%]">
                    <div className="bg-white rounded-3xl p-8 text-[#002B7F] relative mt-6 border-b-8 border-[#FFC400]">
                      <div className="absolute -top-6 left-8 bg-[#FF7A00] text-white font-display font-bold px-4 py-2 rounded-xl shadow-lg rotate-[-3deg]">
                        {bonus.num}
                      </div>
                      <div className="mb-6 mt-4 flex justify-center">
                        <img src={bonus.image} alt={bonus.title} className="w-36 h-auto rounded-2xl shadow-md object-contain" />
                      </div>
                      <h3 className="text-xl font-display font-bold mb-3">{bonus.title}</h3>
                      <p className="text-[#002B7F]/80 font-medium leading-relaxed text-sm">{bonus.desc}</p>
                      <div className="mt-5 pt-4 border-t border-gray-100">
                        <p className="text-gray-400 text-xs line-through">Valor: {bonus.value}</p>
                        <p className="text-[#00A651] font-display font-bold text-sm mt-1">✅ GRÁTIS no Kit Completo</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {bonuses.map((_, i) => (
                <button
                  key={i}
                  onClick={() => bonusEmblaApi?.scrollTo(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === bonusIndex ? 'bg-[#FFC400] w-6' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Pricing & Countdown */}
      <section id="oferta" className="py-24 px-4 bg-[#FFF9EF] relative">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="bg-[#FF6B8A]/10 border border-[#FF6B8A]/30 rounded-2xl p-6 max-w-2xl mx-auto mb-10">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-[#FF6B8A] rounded-full animate-pulse"></div>
                  <p className="text-[#FF6B8A] font-bold uppercase tracking-wider text-sm">
                    Oferta especial disponível por tempo limitado
                  </p>
                </div>
                <div className="flex justify-center items-center gap-4 text-4xl md:text-5xl font-display font-bold text-[#002B7F]">
                  <div className="bg-white w-20 py-4 rounded-xl shadow-sm border border-[#FF6B8A]/20">{minutes}</div>
                  <span className="text-[#FF6B8A]">:</span>
                  <div className="bg-white w-20 py-4 rounded-xl shadow-sm border border-[#FF6B8A]/20">{seconds}</div>
                </div>
                <p className="text-sm font-medium text-[#002B7F]/60 mt-4">
                  Após o fim do tempo, o valor promocional pode sair do ar.
                </p>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold">
                Escolha a melhor opção para você
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Card Kit Essencial */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm relative h-full flex flex-col">
                <h3 className="text-2xl font-display font-bold text-[#002B7F] mb-2">Kit Essencial</h3>
                <p className="text-sm text-[#002B7F]/70 font-medium h-16 mb-6">
                  Ideal para quem deseja começar com o caderno principal de grafismo, trabalhando coordenação motora, traçado e escrita com a criança.
                </p>
                <div className="mb-8">
                  <p className="text-sm text-gray-400 font-medium mb-1">
                    De: <span className="line-through">R$29,90</span>
                  </p>
                  <p className="text-base font-semibold text-[#002B7F]/60 mb-0.5">Por:</p>
                  <span className="text-5xl font-display font-extrabold text-[#00A651]">R$14,90</span>
                  <p className="text-xs text-gray-400 mt-2 font-medium">Preço promocional por tempo limitado</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Caderno de Grafismo em PDF",
                    "Atividades para traçado",
                    "Exercícios de coordenação motora fina",
                    "Material pronto para imprimir",
                    "Acesso digital"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00B8B0] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#002B7F]/80">{item}</span>
                    </li>
                  ))}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <span className="text-red-400">🔒</span> Não incluso no Kit Essencial:
                    </p>
                    <ul className="space-y-2">
                      {[
                        "Fichas Silábicas Extras",
                        "Kit de Reforço da Alfabetização",
                        "Atividades Lúdicas de Fixação",
                        "Certificado Pequeno Leitor",
                        "Guia de Rotina Alfabetiza Kids"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 opacity-50">
                          <span className="text-red-400 text-xs shrink-0">❌</span>
                          <span className="text-xs text-gray-400 line-through">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-[#0077E6] font-semibold mt-3 text-center">
                      Desbloqueie todos os bônus escolhendo o Kit Completo.
                    </p>
                  </div>
                </ul>
                <button className="w-full bg-[#002B7F]/10 text-[#002B7F] hover:bg-[#002B7F]/20 font-display font-bold text-lg px-8 py-4 rounded-xl transition-colors">
                  ADQUIRIR AGORA
                </button>
              </div>
            </FadeIn>

            {/* Card Kit Completo */}
            <FadeIn delay={0.2}>
              <div className="bg-gradient-to-b from-[#EEF6FF] to-white rounded-3xl p-8 md:p-10 border-4 border-[#0077E6] shadow-2xl relative h-full flex flex-col transform md:-translate-y-4">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#FFC400] text-[#002B7F] px-6 py-1.5 rounded-full font-display font-extrabold text-sm tracking-wider shadow-md whitespace-nowrap">
                  ⭐ MELHOR ESCOLHA
                </div>

                <h3 className="text-3xl font-display font-bold text-[#0077E6] mb-1 mt-2">Kit Completo</h3>
                <p className="text-xs font-bold text-[#00A651] mb-2">Mais vantajoso para alfabetização completa</p>
                <p className="text-sm text-[#002B7F]/70 font-medium h-16 mb-4">
                  A opção mais completa para quem deseja trabalhar grafismo, fonética, sílabas, fichas interativas, montagem de palavras e ainda receber todos os bônus especiais.
                </p>
                <div className="bg-[#FFC400]/15 border border-[#FFC400]/40 rounded-xl px-4 py-2.5 mb-2 text-sm font-bold text-[#002B7F] text-center">
                  🎯 Por apenas R$13 a mais, você leva o material completo + todos os bônus especiais.
                </div>
                <div className="mb-8 bg-[#0077E6]/5 -mx-8 px-8 py-6 border-y border-[#0077E6]/10">
                  <p className="text-sm text-gray-400 font-medium mb-1">
                    De: <span className="line-through">R$57,90</span>
                  </p>
                  <p className="text-base font-semibold text-[#002B7F]/60 mb-0.5">Por:</p>
                  <span className="text-6xl font-display font-extrabold text-[#00A651]">R$27,90</span>
                  <p className="text-xs text-gray-400 mt-2 font-medium">Preço promocional por tempo limitado</p>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Caderno de Grafismo em PDF",
                    "Atividades Fonéticas",
                    "Fichas Interativas",
                    "Montagem de Palavras",
                    "Material pronto para imprimir",
                    "Acesso digital"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0077E6] shrink-0" />
                      <span className="font-bold text-[#002B7F]">{item}</span>
                    </li>
                  ))}
                  
                  <div className="pt-4 mt-4 border-t border-gray-100 space-y-4">
                    <p className="font-bold text-[#FF7A00] flex items-center gap-2">
                      <Gift className="w-5 h-5" /> Bônus Inclusos:
                    </p>
                    {[
                      "Fichas Silábicas Extras",
                      "Kit de Reforço da Alfabetização",
                      "Atividades Lúdicas de Fixação",
                      "Certificado Pequeno Leitor",
                      "Guia de Rotina Alfabetiza Kids"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#00A651] shrink-0 mt-0.5" />
                        <span className="font-bold text-[#002B7F]/90">✅ {item}</span>
                      </li>
                    ))}
                  </div>
                </ul>
                <CtaButton className="w-full text-xl py-5 !bg-[#00A651] !shadow-[0_6px_0_#007a3d] hover:!shadow-[0_4px_0_#007a3d]" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 6 — Product Preview Carousel */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                Veja exemplos do material que você vai receber
              </h2>
              <p className="text-xl text-[#002B7F]/80 max-w-3xl mx-auto font-medium">
                Confira abaixo uma prévia do conteúdo do Kit Grafismo Fonético Alfabetiza Kids. Você verá exemplos do material antes de comprar.
              </p>
            </div>
          </FadeIn>

          <div className="relative">
            <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
              <div className="flex gap-6 py-8">
                {[
                  { title: "Kit Grafismo Fonético", color: "bg-[#002B7F]", icon: BookOpen, image: kitGrafismo },
                  { title: "Atividade fonética com sons e sílabas", color: "bg-[#0077E6]", icon: Type, image: atividadesFoneticas },
                  { title: "Fichas interativas para alfabetização", color: "bg-[#FFC400]", icon: Star, image: fichasInterativas },
                  { title: "Exercício de montagem de palavras", color: "bg-[#00B8B0]", icon: Puzzle, image: montagemPalavras }
                ].map((slide, i) => (
                  <div key={i} className="flex-[0_0_80%] md:flex-[0_0_50%] lg:flex-[0_0_40%] min-w-0 px-3">
                    <div className="bg-[#FFF9EF] rounded-3xl p-6 border-2 border-[#00B8B0]/20 shadow-lg h-[400px] flex flex-col">
                      <div className={`w-full flex-grow rounded-2xl ${slide.image ? 'bg-gray-50' : slide.color} flex items-center justify-center relative overflow-hidden mb-6`}>
                        {slide.image ? (
                          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover rounded-2xl" />
                        ) : (
                          <>
                            <div className="absolute inset-0 bg-white/10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
                            <slide.icon className="w-24 h-24 text-white opacity-80" />
                          </>
                        )}
                      </div>
                      <h3 className="text-xl font-display font-bold text-center text-[#002B7F]">
                        {slide.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              onClick={scrollPrev} 
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-8 bg-white w-12 h-12 rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-[#002B7F] hover:bg-[#0077E6] hover:text-white transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={scrollNext} 
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-8 bg-white w-12 h-12 rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-[#002B7F] hover:bg-[#0077E6] hover:text-white transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 7 — Testimonials */}
      <section className="py-24 px-4 bg-[#FFF9EF]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">
              O que as clientes estão dizendo
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Meu filho tinha muita dificuldade para se concentrar nas atividades, mas com o material ficou tudo mais visual e divertido. Ele começou a fazer os exercícios com muito mais interesse e já está reconhecendo as primeiras sílabas!",
                name: "Mariana S.",
                role: "Mãe",
                color: "bg-[#FF7A00]",
                photo: fotoMae
              },
              {
                text: "Uso o material com meus alunos na sala de reforço e a diferença é enorme. As fichas são bem elaboradas e as crianças adoram as atividades de montagem de palavras. Super recomendo para outras professoras!",
                name: "Professora Camila R.",
                role: "Professora do 1º ano",
                color: "bg-[#0077E6]",
                photo: fotoProfessora
              },
              {
                text: "Trabalho como psicopedagoga e indico esse kit para as famílias dos meus pacientes. O material é lúdico, progressivo e ajuda muito no processo de alfabetização. Excelente custo-benefício.",
                name: "Dra. Fernanda L.",
                role: "Psicopedagoga",
                color: "bg-[#00B8B0]",
                photo: fotoPsicopedagoga
              }
            ].map((test, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col">
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-[#FFC400] text-[#FFC400]" />)}
                  </div>
                  <p className="text-[#002B7F]/80 font-medium italic mb-8 flex-grow leading-relaxed">
                    "{test.text}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    {test.photo ? (
                      <img src={test.photo} alt={test.name} className="w-12 h-12 rounded-full object-cover object-top shrink-0" />
                    ) : (
                      <div className={`w-12 h-12 rounded-full ${test.color} flex items-center justify-center text-white font-display font-bold text-xl shrink-0`}>
                        {test.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-[#002B7F]">{test.name}</h4>
                      <p className="text-sm text-[#002B7F]/60 font-medium">{test.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <CtaButton />
          </div>
        </div>
      </section>

      {/* Section 8 — Guarantee */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="bg-[#00B8B0]/5 border-2 border-[#00B8B0]/20 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-shrink-0">
                <img src={seloGarantia} alt="Garantia 7 dias incondicional" className="w-52 h-52 object-contain drop-shadow-xl" />
              </div>
              
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-[#002B7F]">
                  Sua compra 100% segura
                </h2>
                <p className="text-lg text-[#002B7F]/80 font-medium leading-relaxed">
                  Se por qualquer motivo você não ficar satisfeito com o material, basta nos enviar uma mensagem dentro de 7 dias e faremos o reembolso integral, sem perguntas. Você não corre nenhum risco.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section 9 — FAQ */}
      <section className="py-24 px-4 bg-[#FFF9EF]">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                Perguntas Frequentes
              </h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "O material é físico ou digital?", a: "O material é 100% digital, no formato PDF. Após a compra, você receberá o link para download imediatamente." },
                { q: "Como vou receber o produto?", a: "Logo após a confirmação do pagamento, você receberá um e-mail com o link para acessar e baixar o material." },
                { q: "Preciso pagar frete?", a: "Não! Por ser um material digital, não há cobrança de frete. Você recebe tudo online, de forma imediata." },
                { q: "Posso imprimir mais de uma vez?", a: "Sim! O arquivo PDF pode ser impresso quantas vezes você precisar, sem nenhuma limitação." },
                { q: "Qual a diferença entre o Kit Essencial e o Kit Completo?", a: "O Kit Essencial inclui o Caderno de Grafismo em PDF com atividades de traçado e coordenação motora. O Kit Completo inclui todo o conteúdo do Essencial mais as Atividades Fonéticas, Fichas Interativas, Montagem de Palavras e os 5 Bônus exclusivos." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-gray-100 rounded-2xl px-6 py-2 shadow-sm">
                  <AccordionTrigger className="text-left font-display font-bold text-lg text-[#002B7F] hover:no-underline hover:text-[#0077E6]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#002B7F]/80 font-medium text-base leading-relaxed pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <div className="mt-16 text-center">
              <CtaButton />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mobile Fixed CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-4 pb-4 pt-2 bg-gradient-to-t from-white/95 to-transparent pointer-events-none">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={scrollToOferta}
          className="pointer-events-auto w-full bg-[#0077E6] text-white font-display font-bold text-lg py-4 rounded-2xl shadow-[0_4px_20px_rgba(0,119,230,0.4)] flex items-center justify-center gap-2"
        >
          ADQUIRIR AGORA
        </motion.button>
      </div>

      {/* Section 10 — Footer */}
      <footer className="bg-[#002B7F] py-12 px-4 text-white pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-2 font-display font-bold text-2xl mb-8">
            <BookOpen className="w-8 h-8 text-[#00B8B0]" />
            Alfabetiza Kids
          </div>
          
          <p className="text-white/50 text-sm">
            © 2026 Alfabetiza Kids. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
