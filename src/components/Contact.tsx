import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle 
} from 'lucide-react';

const Contact = () => {
  return (
    <section id="contato" className="section-padding bg-background relative">
      <div className="container-narrow mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
           <span className="text-sm font-bold text-primary tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">
                Fale Conosco
            </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Contato e Localização
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Estamos sempre prontos para atender você e seu pet. Venha nos conhecer!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-8 bg-muted/30 p-8 md:p-10 rounded-[2rem] border border-border/50">
            {/* Address */}
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">Endereço</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Rua Exemplo, 123 - Centro<br />
                  Campinas - SP, 13000-000
                </p>
              </div>
            </div>

            {/* Phone & Email Container */}
            <div className="grid sm:grid-cols-2 gap-8">
                {/* Phone */}
                <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                    <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                    <h3 className="font-bold text-base text-foreground mb-1">Telefone</h3>
                    <a 
                    href="tel:+5519983989800" 
                    className="text-muted-foreground hover:text-primary font-medium transition-colors"
                    >
                    (19) 98398-9800
                    </a>
                </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                    <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                    <h3 className="font-bold text-base text-foreground mb-1">E-mail</h3>
                    <a 
                    href="mailto:contato@clinicavet.com.br" 
                    className="text-muted-foreground hover:text-primary font-medium transition-colors text-sm"
                    >
                    contato@clinicavet.com.br
                    </a>
                </div>
                </div>
            </div>

            {/* Hours Branding Block */}
            <div className="flex items-start gap-6 bg-red-500/5 p-6 rounded-2xl border border-red-500/10 hover:bg-red-500/10 transition-colors duration-300">
              <div className="w-14 h-14 bg-red-500 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20 animate-pulse-slow">
                <Clock className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-2">Horário de Atendimento</h3>
                
                 {/* Commercial Hours */}
                <div className="mb-3 border-b border-red-200/30 pb-3">
                  <p className="font-medium text-foreground/80 text-sm">Comercial (Seg - Sex):</p>
                  <p className="text-foreground font-bold text-lg">08:00 às 18:00</p>
                </div>

                {/* Emergency Hours */}
                <div>
                  <p className="text-red-600 font-bold text-lg leading-tight mb-1">
                      Plantão pelo telefone 19 983989800
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                    Após às 18h, Domingos e Feriados
                  </p>
                  <p className="text-sm text-foreground/70">
                      Telefone: <a href="tel:+5519983989800" className="underline font-bold hover:text-red-700 transition-colors">(19) 98398-9800</a>
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-2">
              <Button variant="whatsapp" size="xl" className="w-full rounded-2xl h-16 text-lg shadow-lg shadow-green-500/20 hover:shadow-green-500/30 hover:-translate-y-1 transition-all" asChild>
                <a
                  href="https://wa.me/5519983989800?text=Olá! Vim pelo site e gostaria de informações."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-6 h-6 mr-2" />
                  Chamar no WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-muted/50 rounded-[2.5rem] border border-border/50 aspect-square lg:aspect-auto h-full min-h-[500px] flex items-center justify-center text-muted-foreground relative overflow-hidden group shadow-inner">
             <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Campinas,SP&zoom=14&size=600x600&sensor=false')] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-500 grayscale group-hover:grayscale-0"></div>
            <div className="text-center p-8 relative z-10 bg-background/80 backdrop-blur-md rounded-3xl border border-border shadow-xl px-10 py-12">
              <MapPin className="w-16 h-16 mx-auto mb-6 text-primary animate-bounce opacity-80" />
              <p className="font-bold text-xl text-foreground mb-2">Mapa da Localização</p>
              <p className="text-sm text-muted-foreground">Integração com Google Maps</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
