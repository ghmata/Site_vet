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
    <section id="contato" className="section-padding bg-background relative overflow-hidden w-full max-w-full">
      <div className="container-narrow w-full mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20 px-2">
           <span className="text-sm font-bold text-primary tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">
                Fale Conosco
            </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 tracking-tight">
            Contato e Localização
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed">
            Estamos sempre prontos para atender você e seu pet. Venha nos conhecer!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start w-full">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8 bg-muted/30 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2rem] border border-border/50 w-full">
            {/* Address */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-6 group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div className="w-full">
                <h3 className="font-bold text-base sm:text-lg text-foreground mb-1">Endereço</h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Av. 14-A, 254 - Vila Indaiá<br />
                  <strong className="text-foreground font-semibold">RIO CLARO - SP</strong>, CEP 13506-770
                </p>
                <a 
                  href="https://maps.google.com/?q=Av.+14-A,+254+-+Vila+Indaiá,+Rio+Claro+-+SP,+13506-770" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-primary font-semibold hover:underline mt-1.5 inline-block"
                >
                  Abrir no Google Maps →
                </a>
              </div>
            </div>

            {/* Phone & Email Container */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
                {/* Phone */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-5 group bg-white/60 sm:bg-transparent p-3 sm:p-0 rounded-xl sm:rounded-none">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <div>
                      <h3 className="font-bold text-sm sm:text-base text-foreground mb-0.5">Agendamento</h3>
                      <a 
                        href="tel:+5519999047005" 
                        className="text-muted-foreground hover:text-primary font-medium transition-colors text-sm"
                      >
                        (19) 99904-7005
                      </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-5 group bg-white/60 sm:bg-transparent p-3 sm:p-0 rounded-xl sm:rounded-none">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <div>
                      <h3 className="font-bold text-sm sm:text-base text-foreground mb-0.5">E-mail</h3>
                      <a 
                        href="mailto:contato@vet24horas.com.br" 
                        className="text-muted-foreground hover:text-primary font-medium transition-colors text-xs sm:text-sm break-all"
                      >
                        contato@vet24horas.com.br
                      </a>
                  </div>
                </div>
            </div>

            {/* Hours Branding Block */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5 sm:gap-6 bg-red-500/5 p-4 sm:p-6 rounded-2xl border border-red-500/10 hover:bg-red-500/10 transition-colors duration-300 w-full">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-500 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20 animate-pulse-slow">
                <Clock className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div className="space-y-2.5 sm:space-y-3 w-full">
                <h3 className="font-bold text-foreground text-sm sm:text-base">Horário de Atendimento</h3>
                
                 {/* Commercial Hours */}
                <div className="border-b border-red-200/30 pb-2.5 sm:pb-3 space-y-1">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-muted-foreground">Segunda a Sexta:</span>
                    <span className="font-bold text-foreground">08:00 às 18:00</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-muted-foreground">Sábados:</span>
                    <span className="font-bold text-foreground">08:00 às 12:00</span>
                  </div>
                </div>

                {/* Emergency Hours */}
                <div>
                  <p className="text-red-600 font-bold text-sm sm:text-base leading-tight mb-1">
                      Plantão 24h pelo telefone (19) 99904-7005
                  </p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                    Após às 18h, Domingos e Feriados
                  </p>
                  <p className="text-xs sm:text-sm text-foreground/80">
                      Telefone: <a href="tel:+5519999047005" className="underline font-bold text-red-600 hover:text-red-700 transition-colors">(19) 99904-7005</a>
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-1 w-full">
              <Button variant="whatsapp" size="xl" className="w-full rounded-2xl h-14 sm:h-16 text-base sm:text-lg shadow-lg shadow-green-500/20 hover:shadow-green-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all" asChild>
                <a
                  href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                  Agendar pelo WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map Location */}
          <div className="bg-muted/50 rounded-2xl sm:rounded-[2.5rem] border border-border/50 w-full h-[300px] sm:h-[400px] lg:h-full lg:min-h-[500px] flex flex-col justify-between overflow-hidden shadow-sm relative group">
            <iframe
              title="Localização Clínica Dr. Léo"
              src="https://maps.google.com/maps?q=Av.+14-A,+254+-+Vila+Indaiá,+Rio+Claro+-+SP,+13506-770&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 rounded-2xl sm:rounded-[2.5rem]"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
