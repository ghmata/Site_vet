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
                  href="https://wa.me/5519983989800?text=Olá! Vim pelo site e gostaria de informações."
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

          {/* Image Placeholder */}
          <div className="relative animate-slide-in-right lg:pl-10" style={{ animationDelay: '0.2s' }}>
            <div className="relative z-10 aspect-[4/3] bg-gradient-to-br from-muted/50 to-muted/30 rounded-[2rem] border border-white/20 shadow-2xl shadow-primary/5 flex flex-col items-center justify-center text-muted-foreground overflow-hidden backdrop-blur-sm group">
              
              {/* Abstract decorative circles inside the placeholder */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-primary/10 transition-colors duration-700"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl group-hover:bg-blue-400/10 transition-colors duration-700"></div>

              <div className="relative w-24 h-24 bg-white shadow-xl shadow-black/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg className="w-10 h-10 text-primary/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <p className="font-bold text-lg text-foreground/80 text-center px-8 z-10">Clínica Dr. Léo</p>
              <p className="text-sm mt-2 text-muted-foreground/80 z-10 bg-white/50 px-3 py-1 rounded-full border border-white/40">Aguardando imagem</p>
            </div>
            
            {/* Decorative background elements - enhanced */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -z-10 animate-pulse" style={{ animationDuration: '5s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
