import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowDown, ShieldCheck, MapPin, PhoneCall, Stethoscope, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToServices = () => {
    const element = document.querySelector('#servicos');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-muted/30">
      {/* Subtle organic background accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Coluna de Texto e Ações (7 cols) */}
          <div className="lg:col-span-7 space-y-7 z-10">
            
            {/* Tag Institucional & Plantão */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary border border-primary/15 rounded-full text-xs font-semibold tracking-wide">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Dr. Leonardo Fiorio • CRMV-SP</span>
              </div>

              <a
                href="tel:+5519983989800"
                className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 border border-red-200/80 rounded-full text-xs font-semibold hover:bg-red-100/80 transition-colors shadow-xs"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span>Plantão 24h: <strong>(19) 98398-9800</strong></span>
              </a>
            </div>

            {/* Headline Principal Humanizada */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-[1.12] tracking-tight">
                Cuidado veterinário especializado e plantão 24h para o seu melhor amigo.
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-normal max-w-xl">
                Consultas, cirurgias, diagnóstico por imagem e especialidades médicas com atendimento humanizado e carinho que seu pet merece em Rio Claro.
              </p>
            </div>

            {/* Botões de Conversão */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Button 
                variant="whatsapp" 
                size="xl" 
                asChild
                className="h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-600/20 hover:shadow-green-600/30 rounded-xl px-7 text-base font-semibold transition-all duration-200"
              >
                <a
                  href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  Agendar pelo WhatsApp
                </a>
              </Button>

              <Button 
                variant="outline" 
                size="xl" 
                onClick={scrollToServices}
                className="h-14 rounded-xl px-6 text-base font-medium border-border/80 hover:bg-slate-100 hover:text-foreground bg-white text-foreground/80 shadow-xs transition-colors"
              >
                Conhecer Especialidades
                <ArrowDown className="w-4 h-4 ml-2 text-muted-foreground" />
              </Button>
            </div>

            {/* Prova Social & Diferenciais Reais */}
            <div className="pt-3 border-t border-border/60 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>Estrutura cirúrgica completa</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <span>Plantão 24h aos fins de semana</span>
              </div>

              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Av. 14-A, 254 • Rio Claro</span>
              </div>
            </div>

          </div>

          {/* Coluna Visual: Foto do Dr. Léo com Acabamento Editorial (5 cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Card Principal da Foto */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Moldura moderna com sombra fotográfica */}
              <div className="relative rounded-[2rem] p-2.5 bg-white shadow-xl shadow-slate-200/70 border border-slate-100">
                <div className="relative aspect-[4/5] rounded-[1.6rem] overflow-hidden bg-slate-100">
                  <img 
                    src="/images/foto-dr-leo.jpeg" 
                    alt="Dr. Leonardo Fiorio em atendimento veterinário" 
                    className="w-full h-full object-cover object-top"
                  />
                  
                  {/* Gradiente suave na base */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent pointer-events-none" />

                  {/* Legenda embutida na foto */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-semibold tracking-wider uppercase text-emerald-300 flex items-center gap-1.5 mb-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Médico Veterinário Responsável
                    </p>
                    <h2 className="text-lg font-bold text-white leading-snug">
                      Dr. Leonardo Fiorio
                    </h2>
                    <p className="text-xs text-slate-200">
                      Clínica Veterinária Dr. Léo • Rio Claro - SP
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge: Pets Atendidos com Amor */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg shadow-slate-300/50 border border-slate-100 flex items-center gap-3 z-20">
                <div className="flex -space-x-2">
                  <img 
                    src="/images/foto-doguinho.png" 
                    alt="Pet Atendido" 
                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-xs" 
                  />
                  <img 
                    src="/images/foto-gatinho.jpeg" 
                    alt="Pet Atendido" 
                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-xs" 
                  />
                </div>
                <div className="pr-1">
                  <p className="text-xs font-bold text-foreground leading-tight">Cuidado com amor</p>
                  <p className="text-[11px] text-muted-foreground">Cães, gatos e atendimento domiciliar</p>
                </div>
              </div>

              {/* Floating Badge: Plantão 24h no canto superior direito */}
              <div className="absolute -top-3 -right-3 bg-red-600 text-white rounded-xl px-3 py-1.5 shadow-md flex items-center gap-1.5 text-xs font-bold z-20">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Plantão 24 Horas
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
