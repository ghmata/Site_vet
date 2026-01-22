import { 
  Eye, 
  Stethoscope, 
  Pill, 
  Scissors, 
  Syringe, 
  Camera, 
  Home, 
  FlaskConical,
  Activity
} from 'lucide-react';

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
    <section id="servicos" className="section-padding bg-muted/40 relative">
      {/* Decorative background for section */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-50 pointer-events-none"></div>
      
      <div className="container-narrow mx-auto relative z-10">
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
              className="group bg-background rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
               {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              <div className="flex items-start gap-5 relative z-10">
                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shadow-sm">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
