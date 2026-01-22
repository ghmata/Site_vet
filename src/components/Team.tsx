import { User } from 'lucide-react';

const teamMembers = [
  {
    name: 'Dr. Nome do Profissional',
    specialty: 'Oftalmologista e Cirurgião Veterinário',
    crmv: 'CRMV-SP 00000',
  },
  // Card removido conforme solicitação
  {
    name: 'Dr. Nome do Profissional',
    specialty: 'Oncologista Veterinário',
    crmv: 'CRMV-SP 00000',
  },
  {
    name: 'Dra. Nome do Profissional',
    specialty: 'Anestesiologista Veterinária',
    crmv: 'CRMV-SP 00000',
  },
];

const Team = () => {
  return (
    <section id="equipe" className="section-padding bg-background relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/3 -z-10"></div>

      <div className="container-narrow mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-sm font-bold text-primary tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">
             Corpo Clínico
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Nossa Equipe
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Profissionais altamente qualificados e dedicados, prontos para oferecer o melhor tratamento para o seu melhor amigo.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 justify-center">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card Content */}
              <div className="bg-background rounded-3xl p-8 border border-border/50 shadow-sm group-hover:shadow-xl group-hover:shadow-primary/5 group-hover:-translate-y-2 transition-all duration-300 text-center">
                
                {/* Photo Placeholder */}
                <div className="relative w-40 h-40 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="w-full h-full bg-muted rounded-full border-4 border-white shadow-lg flex flex-col items-center justify-center text-muted-foreground overflow-hidden relative z-10 group-hover:scale-105 transition-transform duration-500">
                        <User className="w-12 h-12 mb-2 text-muted-foreground/50 group-hover:text-primary/50 transition-colors" />
                        <span className="text-xs font-medium bg-white/80 px-2 py-0.5 rounded-full">Aguardando foto</span>
                    </div>
                </div>

                {/* Info */}
                <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-3">
                  {member.specialty}
                </p>
                <div className="inline-block bg-muted/50 px-3 py-1 rounded-lg border border-border/50">
                    <p className="text-xs font-mono text-muted-foreground">
                    {member.crmv}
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

export default Team;
