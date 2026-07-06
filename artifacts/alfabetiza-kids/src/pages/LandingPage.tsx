import React, { useState, useEffect, useCallback } from 'react';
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

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { minutes, seconds } = useCountdown(15);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Handle sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9EF] font-sans text-[#002B7F] overflow-x-hidden">
      {/* Sticky Header */}
      <div 
        className={`fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md z-50 transition-transform duration-300 shadow-md ${
          isScrolled ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#002B7F] font-display font-bold text-xl">
            <BookOpen className="w-6 h-6 text-[#00B8B0]" />
            Alfabetiza Kids
          </div>
          <button 
            onClick={scrollToOferta}
            className="bg-[#0077E6] text-white font-display font-bold px-4 py-2 rounded-full text-sm hover:bg-[#0060ba] transition-colors"
          >
            ADQUIRIR AGORA
          </button>
        </div>
      </div>

      {/* Section 1 — Hero */}
      <section className="pt-8 pb-16 md:pt-16 md:pb-24 px-4 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#FFC400] rounded-full blur-3xl"></div>
          <div className="absolute top-40 -right-20 w-[30rem] h-[30rem] bg-[#00B8B0] rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 left-1/2 w-[40rem] h-[40rem] bg-[#FF6B8A] rounded-full blur-3xl -translate-x-1/2"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-[#00B8B0]/20 mb-8"
          >
            <BookOpen className="w-8 h-8 text-[#00B8B0]" />
            <span className="font-display font-bold text-2xl tracking-tight text-[#002B7F]">
              Alfabetiza Kids
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-extrabold text-[#002B7F] leading-[1.1] mb-6"
          >
            Ajude seu filho a aprender letras, sons e palavrinhas de forma <span className="text-[#0077E6] inline-block -rotate-2 bg-[#FFC400]/20 px-2 rounded-lg">leve e divertida</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-[#002B7F]/80 max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
          >
            Com o Kit Grafismo Fonético Alfabetiza Kids, a criança pratica coordenação motora, leitura, escrita, sílabas e formação de palavras com atividades simples para imprimir e usar em casa ou na escola.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative w-full max-w-4xl mx-auto aspect-[16/10] md:aspect-[21/9] bg-gradient-to-br from-[#00B8B0]/20 via-[#0077E6]/10 to-[#FFC400]/20 rounded-3xl border-4 border-white shadow-2xl overflow-hidden flex flex-col items-center justify-center p-8 text-center mb-10 group"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 transform group-hover:scale-105 transition-transform duration-500">
              <div className="flex justify-center mb-4">
                <Pencil className="w-16 h-16 text-[#FF7A00] -rotate-12" />
                <BookOpen className="w-20 h-20 text-[#0077E6] z-10" />
                <Star className="w-12 h-12 text-[#FFC400] rotate-12" />
              </div>
              <p className="font-display font-bold text-xl md:text-2xl text-[#002B7F] max-w-md mx-auto bg-white/80 backdrop-blur px-6 py-4 rounded-2xl shadow-sm">
                📦 MOCKUP DO PRODUTO AQUI
                <span className="block text-sm font-sans font-normal text-[#002B7F]/70 mt-2">
                  Inserir imagem do caderno em PDF, páginas impressas, fichas, lápis e elementos da marca Alfabetiza Kids.
                </span>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <CtaButton className="text-2xl px-12 py-6 w-full md:w-auto" />
            <p className="mt-4 text-sm font-medium text-[#002B7F]/60 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00B8B0]" />
              Compra 100% segura e acesso imediato
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2 — What you receive */}
      <section className="py-20 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">
              O que você vai receber
            </h2>
          </FadeIn>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Pencil,
                title: "Caderno de Grafismo",
                desc: "Atividades para melhorar o traçado, a coordenação motora fina e o controle da escrita.",
                color: "text-[#FF7A00]",
                bg: "bg-[#FF7A00]/10"
              },
              {
                icon: Type,
                title: "Atividades Fonéticas",
                desc: "Exercícios para ajudar a criança a conectar sons, sílabas e palavrinhas.",
                color: "text-[#0077E6]",
                bg: "bg-[#0077E6]/10"
              },
              {
                icon: Star,
                title: "Fichas Interativas",
                desc: "Atividades lúdicas e visuais para prender a atenção da criança durante o aprendizado.",
                color: "text-[#FFC400]",
                bg: "bg-[#FFC400]/10"
              },
              {
                icon: Puzzle,
                title: "Montagem de Palavras",
                desc: "Exercícios para formar palavras, reconhecer sílabas e desenvolver a leitura de forma prática.",
                color: "text-[#00B8B0]",
                bg: "bg-[#00B8B0]/10"
              },
              {
                icon: Printer,
                title: "Material em PDF",
                desc: "O cliente recebe tudo em formato digital, pronto para imprimir e usar.",
                color: "text-[#FF6B8A]",
                bg: "bg-[#FF6B8A]/10"
              }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-[#FFF9EF] p-8 rounded-3xl border-2 border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full hover:-translate-y-1 transition-transform duration-300">
                  <div className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                    <item.icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
                  <p className="text-[#002B7F]/80 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Why choose us */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                Por que escolher nosso material?
              </h2>
              <p className="text-xl text-[#002B7F]/80 max-w-2xl mx-auto font-medium">
                Desenvolvido com carinho para tornar a alfabetização um momento de descoberta, não de frustração.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              "Ajuda no processo de alfabetização infantil",
              "Estimula a leitura e a escrita de forma divertida",
              "Trabalha coordenação motora, sons, sílabas e palavras",
              "Pode ser usado em casa, escolas, reforço escolar e atendimentos pedagógicos",
              "É simples de aplicar, mesmo para quem não tem experiência",
              "Ajuda a criança a aprender sem pressão e sem tornar o estudo cansativo",
              "É um material visual, prático e pronto para imprimir",
              "Ajuda pais, mães e professores a criarem uma rotina de aprendizado mais leve"
            ].map((text, i) => (
              <FadeIn key={i} delay={i * 0.05} className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-[#00B8B0]/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#00B8B0]" />
                </div>
                <p className="text-lg font-medium text-[#002B7F]/90 leading-relaxed">{text}</p>
              </FadeIn>
            ))}
          </div>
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
                Bônus exclusivos liberados na Oferta Premium
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white max-w-3xl mx-auto leading-tight">
                🎁 Você também recebe bônus especiais para potencializar o aprendizado
              </h2>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                num: "BÔNUS 1",
                title: "Fichas Silábicas Extras",
                desc: "Fichas prontas para trabalhar sílabas simples e ajudar a criança a formar palavrinhas com mais facilidade."
              },
              {
                num: "BÔNUS 2",
                title: "Kit de Reforço da Alfabetização",
                desc: "Atividades extras para reforçar leitura, escrita, sons, coordenação motora e reconhecimento de palavras."
              },
              {
                num: "BÔNUS 3",
                title: "Atividades Lúdicas de Fixação",
                desc: "Exercícios divertidos para manter a criança interessada e reforçar o aprendizado de forma leve e prática."
              }
            ].map((bonus, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-8 text-[#002B7F] h-full relative mt-6 border-b-8 border-[#FFC400]">
                  <div className="absolute -top-6 left-8 bg-[#FF7A00] text-white font-display font-bold px-4 py-2 rounded-xl shadow-lg rotate-[-3deg]">
                    {bonus.num}
                  </div>
                  <div className="w-16 h-16 bg-[#FFF9EF] rounded-full flex items-center justify-center mb-6 mt-4">
                    <Gift className="w-8 h-8 text-[#FF7A00]" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">{bonus.title}</h3>
                  <p className="text-[#002B7F]/80 font-medium leading-relaxed">{bonus.desc}</p>
                </div>
              </FadeIn>
            ))}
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
            {/* Card Oferta Básica */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm relative h-full flex flex-col">
                <h3 className="text-2xl font-display font-bold text-[#002B7F] mb-2">Oferta Básica</h3>
                <p className="text-sm text-[#002B7F]/70 font-medium h-16 mb-6">
                  Ideal para quem deseja começar com o material principal de grafismo e trabalhar coordenação motora, traçado e escrita.
                </p>
                <div className="mb-8">
                  <span className="text-5xl font-display font-extrabold text-[#002B7F]">R$14,90</span>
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
                  <li className="flex items-start gap-3 opacity-50 mt-4 pt-4 border-t border-gray-100">
                    <span className="font-medium text-[#002B7F]">Não inclui os bônus especiais.</span>
                  </li>
                </ul>
                <button className="w-full bg-[#002B7F]/10 text-[#002B7F] hover:bg-[#002B7F]/20 font-display font-bold text-lg px-8 py-4 rounded-xl transition-colors">
                  ADQUIRIR AGORA
                </button>
              </div>
            </FadeIn>

            {/* Card Oferta Premium */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-3xl p-8 md:p-10 border-4 border-[#0077E6] shadow-2xl relative h-full flex flex-col transform md:-translate-y-4">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#FFC400] text-[#002B7F] px-6 py-1.5 rounded-full font-display font-extrabold text-sm tracking-wider shadow-md whitespace-nowrap">
                  ⭐ MELHOR ESCOLHA
                </div>
                
                <h3 className="text-3xl font-display font-bold text-[#0077E6] mb-2 mt-2">Oferta Premium</h3>
                <p className="text-sm text-[#002B7F]/70 font-medium h-16 mb-6">
                  A opção mais completa para trabalhar grafismo, fonética, sílabas e ainda receber todos os bônus especiais.
                </p>
                <div className="mb-8 bg-[#0077E6]/5 -mx-8 px-8 py-6 border-y border-[#0077E6]/10">
                  <span className="text-6xl font-display font-extrabold text-[#002B7F]">R$27,90</span>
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
                      "Bônus 1: Fichas Silábicas Extras",
                      "Bônus 2: Kit de Reforço da Alfabetização",
                      "Bônus 3: Atividades Lúdicas de Fixação"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#FF7A00] shrink-0 mt-0.5" />
                        <span className="font-bold text-[#002B7F]/90">{item}</span>
                      </li>
                    ))}
                  </div>
                </ul>
                <CtaButton className="w-full text-xl py-5 shadow-[0_6px_0_#005bb5]" />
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
                  { title: "Mockup da capa do Kit Grafismo Fonético", color: "bg-[#002B7F]", icon: BookOpen },
                  { title: "Página de atividade de grafismo", color: "bg-[#FF7A00]", icon: Pencil },
                  { title: "Atividade fonética com sons e sílabas", color: "bg-[#0077E6]", icon: Type },
                  { title: "Fichas interativas para alfabetização", color: "bg-[#FFC400]", icon: Star },
                  { title: "Exercício de montagem de palavras", color: "bg-[#00B8B0]", icon: Puzzle }
                ].map((slide, i) => (
                  <div key={i} className="flex-[0_0_80%] md:flex-[0_0_50%] lg:flex-[0_0_40%] min-w-0 px-3">
                    <div className="bg-[#FFF9EF] rounded-3xl p-6 border-2 border-[#00B8B0]/20 shadow-lg h-[400px] flex flex-col">
                      <div className={`w-full flex-grow rounded-2xl ${slide.color} flex items-center justify-center relative overflow-hidden mb-6`}>
                         <div className="absolute inset-0 bg-white/10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
                         <slide.icon className="w-24 h-24 text-white opacity-80" />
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
                color: "bg-[#FF7A00]"
              },
              {
                text: "Uso o material com meus alunos na sala de reforço e a diferença é enorme. As fichas são bem elaboradas e as crianças adoram as atividades de montagem de palavras. Super recomendo para outras professoras!",
                name: "Professora Camila R.",
                role: "Professora do 1º ano",
                color: "bg-[#0077E6]"
              },
              {
                text: "Trabalho como psicopedagoga e indico esse kit para as famílias dos meus pacientes. O material é lúdico, progressivo e ajuda muito no processo de alfabetização. Excelente custo-benefício.",
                name: "Dra. Fernanda L.",
                role: "Psicopedagoga",
                color: "bg-[#00B8B0]"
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
                    <div className={`w-12 h-12 rounded-full ${test.color} flex items-center justify-center text-white font-display font-bold text-xl`}>
                      {test.name.charAt(0)}
                    </div>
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
              <div className="flex-shrink-0 relative">
                <div className="absolute inset-0 bg-[#00B8B0] rounded-full blur-xl opacity-20"></div>
                <div className="w-48 h-48 bg-gradient-to-br from-[#002B7F] to-[#0077E6] rounded-full flex flex-col items-center justify-center text-white shadow-2xl relative border-8 border-white">
                  <ShieldCheck className="w-16 h-16 text-[#FFC400] mb-2" />
                  <span className="font-display font-black text-4xl">7 DIAS</span>
                  <span className="text-xs font-bold tracking-widest uppercase">Garantia</span>
                </div>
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
                { q: "Qual a diferença entre a Oferta Básica e a Oferta Premium?", a: "A Oferta Básica inclui o Caderno de Grafismo em PDF com atividades de traçado e coordenação motora. A Oferta Premium inclui todo o conteúdo da Básica mais as Atividades Fonéticas, Fichas Interativas, Montagem de Palavras e os 3 Bônus exclusivos." }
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

      {/* Section 10 — Footer */}
      <footer className="bg-[#002B7F] py-12 px-4 text-white">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-2 font-display font-bold text-2xl mb-8">
            <BookOpen className="w-8 h-8 text-[#00B8B0]" />
            Alfabetiza Kids
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-white/70 mb-8">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <span className="text-white/30">•</span>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <span className="text-white/30">•</span>
            <a href="#" className="hover:text-white transition-colors">Suporte</a>
          </div>
          
          <p className="text-white/50 text-sm">
            © 2026 Alfabetiza Kids. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
