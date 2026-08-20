import { Facebook, Instagram, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1f2c] text-white pt-16 pb-10 overflow-hidden w-full max-w-full">
      <div className="container-narrow w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-16 text-center sm:text-left">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-6 flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-3">
              <img 
                src="/images/logo.jpeg" 
                alt="Clínica Veterinária Dr. Léo" 
                className="w-12 h-12 rounded-xl object-contain bg-white shadow-lg shadow-primary/20 border border-white/20"
              />
              <div className="text-left">
                <span className="font-bold text-lg block leading-none mb-1">Clínica Veterinária</span>
                <span className="text-xs bg-white/10 text-white/80 px-2 py-0.5 rounded-full">Dr. Léo</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 mb-4 w-full max-w-xs items-center sm:items-start">
              <div className="flex items-center gap-2 text-gray-200 bg-white/10 px-3 py-2 rounded-lg border border-white/10 w-fit shadow-sm">
                <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="font-medium text-xs">Seg-Sex: 08h às 18h • Sáb: 08h às 12h</span>
              </div>
              <div className="flex items-center gap-2 text-red-400 bg-red-400/10 px-3 py-2 rounded-lg border border-red-400/20 w-fit shadow-sm">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span className="font-bold text-xs">Plantão 24h: (19) 99904-7005</span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Medicina veterinária de excelência com atendimento humanizado em <strong className="text-white font-medium">RIO CLARO - SP</strong>. Cuidando do seu pet com carinho e dedicação 24 horas por dia.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-lg mb-6 text-white inline-block border-b-2 border-primary/50 pb-1">Navegação</h4>
            <ul className="space-y-3.5 text-sm text-gray-300 flex flex-col items-center sm:items-start">
              <li>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Início
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Especialidades & Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Localização & Mapa
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors flex items-center gap-2 group text-green-400/90 font-medium"
                >
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Agendar Consulta
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-lg mb-6 text-white inline-block border-b-2 border-primary/50 pb-1">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-300 flex flex-col items-center sm:items-start">
              <li>
                <a href="tel:+5519999047005" className="hover:text-white transition-colors block group text-center sm:text-left">
                  <span className="block text-xs text-gray-400 mb-0.5">Agendamento (WhatsApp)</span>
                  <span className="text-base font-medium group-hover:underline decoration-primary/50 underline-offset-4 text-white">(19) 99904-7005</span>
                </a>
              </li>
              <li>
                <a href="tel:+5519999047005" className="hover:text-red-300 transition-colors block group text-center sm:text-left">
                  <span className="block text-xs text-red-400 mb-0.5 font-medium">Plantão 24 Horas</span>
                  <span className="text-base font-bold group-hover:underline decoration-red-400 underline-offset-4 text-red-400">(19) 99904-7005</span>
                </a>
              </li>
              <li>
                <a href="mailto:contato@vet24horas.com.br" className="hover:text-white transition-colors block group text-center sm:text-left">
                  <span className="block text-xs text-gray-400 mb-0.5">E-mail</span>
                  <span className="text-sm font-medium group-hover:underline decoration-primary/50 underline-offset-4 text-gray-200">contato@vet24horas.com.br</span>
                </a>
              </li>
              <li>
                <span className="block text-xs text-gray-400 mb-0.5 text-center sm:text-left">Endereço</span>
                <span className="text-white text-sm text-center sm:text-left block">Av. 14-A, 254 - Vila Indaiá<br /><strong className="text-white font-semibold">RIO CLARO - SP</strong>, CEP 13506-770</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-lg mb-6 text-white inline-block border-b-2 border-primary/50 pb-1">Redes Sociais</h4>
            <p className="text-sm text-gray-300 mb-4">Acompanhe as novidades no Instagram:</p>
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <a
                href="https://www.instagram.com/medvetleonardofiorio/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-white/10 border border-white/10 rounded-xl flex items-center gap-3 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 group shadow-sm"
                aria-label="Instagram Dr. Leonardo Fiorio"
              >
                <Instagram className="w-5 h-5 text-pink-400 group-hover:text-white transition-colors flex-shrink-0" />
                <span className="text-xs font-semibold text-white truncate">@medvetleonardofiorio</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-sm text-gray-500">© {currentYear} Clínica Veterinária Dr. Léo. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-xs text-gray-500 font-medium">
             <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
             <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
