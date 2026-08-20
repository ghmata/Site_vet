import { 
  Eye, 
  Stethoscope, 
  Pill, 
  Scissors, 
  Syringe, 
  Camera, 
  Home, 
  FlaskConical,
  Activity,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Eye,
    title: 'Oftalmologista Veterinário',
    description: 'Cuidado completo da saúde ocular do seu pet',
  },
  {
    icon: Activity,
    title: 'Dentista Veterinário',
    description: 'Tratamentos odontológicos especializados',
  },
  {
    icon: Stethoscope,
    title: 'Oncologista',
    description: 'Diagnóstico e tratamento de tumores',
  },
  {
    icon: Pill,
    title: 'Nefrologista',
    description: 'Saúde renal e tratamentos especializados',
  },
  {
    icon: Scissors,
    title: 'Cirurgia Geral e Especializada',
    description: 'Procedimentos gerais e especializados',
  },
  {
    icon: Syringe,
    title: 'Anestesiologista Veterinário',
    description: 'Anestesia segura e monitorada',
  },
  {
    icon: Camera,
    title: 'Ultrassonografia Abdominal',
    description: 'Exames de imagem abdominal',
  },
  {
    icon: Home,
    title: 'Atendimento Domiciliar',
    description: 'Consultas no conforto da sua casa',
  },
  {
    icon: FlaskConical,
    title: 'Exames Laboratoriais',
    description: 'Análises laboratoriais completas',
  },
];

const Services = () => {
  return (
    <section id="servicos" className="section-padding bg-muted/40 relative overflow-hidden">
      {/* Decorative background for section */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-50 pointer-events-none"></div>
      
      <div className="container-narrow w-full mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-sm font-bold text-primary tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">
            Especialidades
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Oferecemos atendimento completo com profissionais especializados em diversas áreas da medicina veterinária, tudo em um só lugar.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-background rounded-2xl p-6 sm:p-8 border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden text-center sm:text-left flex flex-col items-center sm:items-start"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
               {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 relative z-10 w-full">
                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shadow-sm mx-auto sm:mx-0">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors text-sm sm:text-base">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Banner CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary via-primary/95 to-primary/80 rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl shadow-primary/20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl z-10 text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">
              Atendimento Humanizado
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              Seu pet merece o melhor cuidado e carinho
            </h3>
            <p className="text-white/90 text-base md:text-lg leading-relaxed">
              Agende uma consulta ou tire suas dúvidas diretamente pelo nosso WhatsApp de atendimento.
            </p>
            <div className="pt-2">
              <Button
                variant="whatsapp"
                size="xl"
                className="bg-white text-foreground hover:bg-white/90 shadow-lg rounded-full font-bold px-8 h-14"
                asChild
              >
                <a
                  href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 text-green-600" />
                  Agendar pelo WhatsApp
                </a>
              </Button>
            </div>
          </div>
          
          <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-white/10 p-2.5 flex-shrink-0 backdrop-blur-sm border border-white/20 shadow-2xl relative z-10 overflow-hidden">
            <img
              src="/images/foto-gatinho.jpeg"
              alt="Cuidado e Carinho Veterinário"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
