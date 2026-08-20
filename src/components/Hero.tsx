import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowDown, ShieldCheck, MapPin, PhoneCall, Stethoscope, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToServices = () => {
    const element = document.querySelector('#servicos');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-24 pb-12 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-muted/30">
      {/* Subtle organic background accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Coluna de Texto e Ações (7 cols) - 100% Centralizada no Mobile */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 z-10 flex flex-col items-center lg:items-start text-center lg:text-left w-full max-w-xl mx-auto lg:mx-0">
            
            {/* Logo em evidência no topo do Hero no Mobile - Tamanho aumentado com moldura premium */}
            <div className="flex lg:hidden flex-col items-center justify-center pt-2 pb-1">
              <div className="w-24 h-24 sm:w-28 sm:h-28 p-2.5 bg-white rounded-3xl shadow-lg shadow-primary/10 border border-slate-200/80 flex items-center justify-center hover:scale-105 transition-transform duration-300">
                <img 
                  src="/images/logo.jpeg" 
                  alt="Logo Clínica Veterinária Dr. Léo" 
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
            </div>

            {/* Tag Institucional & Plantão - Centralizadas */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-2.5 w-full">
              <div className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-primary/10 text-primary border border-primary/15 rounded-full text-xs font-semibold tracking-wide shadow-2xs">
                <Stethoscope className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Dr. Leonardo Fiorio • CRMV-SP</span>
              </div>

              <a
                href="tel:+5519999047005"
                className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 bg-red-50 text-red-600 border border-red-200/80 rounded-full text-xs font-semibold hover:bg-red-100/80 transition-colors shadow-2xs"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span>Plantão 24h: <strong>(19) 99904-7005</strong></span>
              </a>
            </div>

            {/* Headline Principal Humanizada - Centralizada no mobile */}
            <div className="space-y-3 sm:space-y-4 w-full">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-[1.18] tracking-tight text-center lg:text-left">
                Cuidado veterinário especializado e plantão 24h para o seu melhor amigo.
              </h1>
              <p className="text-sm sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-normal text-center lg:text-left">
                Consultas, cirurgias, diagnóstico por imagem e especialidades médicas com atendimento humanizado e carinho que seu pet merece em <strong className="text-foreground font-bold tracking-wider">RIO CLARO</strong>.
              </p>
            </div>

            {/* Botões de Conversão - Perfeitamente centralizados no mobile */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1 w-full max-w-sm sm:max-w-none">
              <Button 
                variant="whatsapp" 
                size="xl" 
                asChild
                className="w-full sm:w-auto h-13 sm:h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-600/20 hover:shadow-green-600/30 rounded-xl px-7 text-base font-semibold transition-all duration-200"
              >
                <a
                  href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  Agendar pelo WhatsApp
                </a>
              </Button>

              <Button 
                variant="outline" 
                size="xl" 
                onClick={scrollToServices}
                className="w-full sm:w-auto h-13 sm:h-14 rounded-xl px-6 text-base font-medium border-border/80 hover:bg-slate-100 hover:text-foreground bg-white text-foreground/80 shadow-2xs transition-colors inline-flex items-center justify-center"
              >
                Conhecer Especialidades
                <ArrowDown className="w-4 h-4 ml-2 text-muted-foreground" />
              </Button>
            </div>

            {/* Prova Social & Diferenciais Reais - Cards/Pills perfeitamente centrados no mobile */}
            <div className="w-full pt-4 border-t border-border/60 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4 text-xs font-medium text-muted-foreground">
              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 py-2 px-3 sm:p-0 bg-slate-50/80 sm:bg-transparent rounded-xl border border-slate-200/50 sm:border-0">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-center sm:text-left">Estrutura cirúrgica completa</span>
              </div>

              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 py-2 px-3 sm:p-0 bg-slate-50/80 sm:bg-transparent rounded-xl border border-slate-200/50 sm:border-0">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <span className="text-center sm:text-left">Plantão 24h aos fins de semana</span>
              </div>

              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 py-2 px-3 sm:p-0 bg-slate-50/80 sm:bg-transparent rounded-xl border border-slate-200/50 sm:border-0">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-center sm:text-left">Av. 14-A, 254 • <strong className="text-foreground font-semibold">RIO CLARO</strong></span>
              </div>
            </div>

          </div>

          {/* Coluna Visual: Foto do Dr. Léo Reduzida e 100% Centralizada no Mobile */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center items-center w-full">
            
            {/* Card Principal da Foto com tamanho contido no Mobile */}
            <div className="relative w-full max-w-[220px] sm:max-w-[260px] md:max-w-xs lg:max-w-none mx-auto">
              
              {/* Moldura moderna com sombra fotográfica */}
              <div className="relative rounded-[1.75rem] lg:rounded-[2rem] p-2 sm:p-2.5 bg-white shadow-xl shadow-slate-200/70 border border-slate-100">
                <div className="relative aspect-[4/5] rounded-[1.35rem] lg:rounded-[1.6rem] overflow-hidden bg-slate-100">
                  <img 
                    src="/images/foto-dr-leo.jpeg" 
                    alt="Dr. Leonardo Fiorio em atendimento veterinário em RIO CLARO" 
                    className="w-full h-full object-cover object-top"
                  />
                  
                  {/* Gradiente suave na base */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent pointer-events-none" />

                  {/* Legenda embutida na foto */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 text-white text-left">
                    <p className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-emerald-300 flex items-center gap-1 mb-0.5">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Médico Veterinário
                    </p>
                    <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                      Dr. Leonardo Fiorio
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-200">
                      Clínica Dr. Léo • <strong className="text-white font-medium">RIO CLARO - SP</strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge: Pets Atendidos com Amor - Posição adaptada */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 sm:-left-5 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-lg shadow-slate-300/50 border border-slate-100 flex items-center gap-2 sm:gap-3 z-20 text-left scale-90 sm:scale-100 origin-center sm:origin-bottom-left whitespace-nowrap">
                <div className="flex -space-x-2">
                  <img 
                    src="/images/foto-doguinho.png" 
                    alt="Pet Atendido" 
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-white shadow-2xs" 
                  />
                  <img 
                    src="/images/foto-gatinho.jpeg" 
                    alt="Pet Atendido" 
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-white shadow-2xs" 
                  />
                </div>
                <div className="pr-1">
                  <p className="text-[11px] sm:text-xs font-bold text-foreground leading-tight">Cuidado com amor</p>
                  <p className="text-[10px] sm:text-[11px] text-muted-foreground">Cães, gatos e domiciliar</p>
                </div>
              </div>

              {/* Floating Badge: Plantão 24h no canto superior direito bem posicionado */}
              <div className="absolute top-2 right-2 sm:-top-3 sm:-right-3 bg-red-600 text-white rounded-lg sm:rounded-xl px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-md flex items-center gap-1.5 text-[10px] sm:text-xs font-bold z-20">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white animate-pulse" />
                Plantão 24h
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
