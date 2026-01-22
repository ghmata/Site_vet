import { Link } from 'react-router-dom';
import { Facebook, Instagram, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1f2c] text-white pt-20 pb-10">
      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-white font-bold text-xl">CV</span>
              </div>
              <div>
                <span className="font-bold text-lg block leading-none mb-1">Clínica Veterinária</span>
                <span className="text-xs bg-white/10 text-white/80 px-2 py-0.5 rounded-full">Dr. Léo</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 mb-4">
               <div className="flex items-center gap-2 text-foreground/80 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 w-fit">
                <Clock className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">Seg-Sex: 08h às 18h</span>
              </div>
              <div className="flex items-center gap-2 text-red-400 bg-red-400/5 px-3 py-1.5 rounded-lg border border-red-400/10 w-fit">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span className="font-bold text-xs">Plantão 24h (Fins de semana e após 18h)</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              O melhor cuidado para o seu melhor amigo, com tecnologia de ponta e muito carinho, disponível a qualquer hora do dia ou da noite.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white inline-block border-b-2 border-primary/50 pb-1">Navegação</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="#servicos" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Serviços
                </a>
              </li>
              <li>
                <a href="#equipe" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Corpo Clínico
                </a>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Blog e Dicas
                </Link>
              </li>
              <li>
                <a href="#contato" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Fale Conosco
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white inline-block border-b-2 border-primary/50 pb-1">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="tel:+5519999999999" className="hover:text-white transition-colors block group">
                  <span className="block text-xs text-gray-500 mb-0.5">Telefone / WhatsApp</span>
                  <span className="text-base font-medium group-hover:underline decoration-primary/50 underline-offset-4">(19) 99999-9999</span>
                </a>
              </li>
              <li>
                <a href="mailto:contato@clinicavet.com.br" className="hover:text-white transition-colors block group">
                  <span className="block text-xs text-gray-500 mb-0.5">Email</span>
                  <span className="text-base font-medium group-hover:underline decoration-primary/50 underline-offset-4">contato@clinicavet.com.br</span>
                </a>
              </li>
              <li>
                 <span className="block text-xs text-gray-500 mb-0.5">Endereço</span>
                <span className="text-white/90">Rua Exemplo, 123<br />Centro, Campinas - SP</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white inline-block border-b-2 border-primary/50 pb-1">Redes Sociais</h4>
            <p className="text-sm text-gray-400 mb-4">Acompanhe nosso trabalho:</p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-1 transition-all duration-300 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-1 transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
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
