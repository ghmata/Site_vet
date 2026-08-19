import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToServices = () => {
    const element = document.querySelector('#servicos');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-b from-background to-muted/20">
      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up relative z-10">
            {/* Badge */}
            <div className="mt-8 inline-flex items-center gap-2 pl-2 pr-4 py-1.5 bg-white/60 backdrop-blur-md border border-red-200/50 rounded-full shadow-sm hover:shadow-md transition-all duration-300 w-fit">
              <span className="relative flex h-2.5 w-2.5 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span className="text-sm font-medium text-foreground/80">
                Plantão pelo telefone <a href="tel:+5519983989800" className="font-bold text-red-600 hover:text-red-700 transition-colors ml-1">19 983989800</a>
              </span>
            </div>

            {/* Title */}
            <div className="space-y-5">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
                <span className="whitespace-nowrap">Clínica Veterinária</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/80">
                   Dr. Léo
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg font-medium">
                Medicina veterinária de excelência com estrutura completa e atendimento humanizado, disponível 24 horas por dia.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                variant="whatsapp" 
                size="xl" 
                asChild
                className="h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-500/20 hover:shadow-green-500/40 rounded-full px-8 text-base font-semibold hover:-translate-y-1 transition-all duration-300"
              >
                <a
                  href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                  aria-label="Entrar em contato via WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                  Agendar via WhatsApp
                </a>
              </Button>
              <Button 
                 variant="outline" 
                 size="xl" 
                 onClick={scrollToServices}
                 className="h-14 rounded-full px-8 text-base font-medium border-border hover:bg-muted/50 hover:text-foreground hover:border-primary/20 bg-background/50 backdrop-blur-sm -translate-y-0 hover:-translate-y-1 transition-all duration-300"
              >
                Conhecer Serviços
                <ArrowDown className="w-5 h-5 ml-2 opacity-50" />
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6 text-sm font-medium text-muted-foreground/80">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-background/50 border border-border/50">
                <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                Atendimento imediato
              </div>
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-background/50 border border-border/50">
                <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
                Atendimento especializado
              </div>
            </div>
          </div>

          {/* Hero Image Section */}
          <div className="relative animate-slide-in-right lg:pl-6" style={{ animationDelay: '0.2s' }}>
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/40 shadow-2xl shadow-primary/10 bg-white/40 backdrop-blur-sm p-3">
              <div className="relative aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] rounded-[2rem] overflow-hidden group">
                <img 
                  src="/images/foto-dr-leo.jpeg" 
                  alt="Dr. Leonardo Fiorio - Médico Veterinário" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay gradient at the bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/50 shadow-xl flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img 
                      src="/images/foto-doguinho.png" 
                      alt="Cuidado Pet" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm leading-tight">Dr. Leonardo Fiorio</h3>
                    <p className="text-xs text-muted-foreground font-medium">Médico Veterinário • Clínica Dr. Léo</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/15 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-secondary/30 rounded-full blur-2xl -z-10 animate-pulse" style={{ animationDuration: '5s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
