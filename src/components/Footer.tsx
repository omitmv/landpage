import { Code2, Mail, MessageCircle } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">Dev Fullstack</span>
            </div>
            <p className="text-background/80">
              Mais de 18 anos transformando ideias em soluções tecnológicas de alta qualidade.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Tecnologias</h3>
            <ul className="space-y-2 text-background/80">
              <li>Java Spring Boot</li>
              <li>React & Angular</li>
              <li>Node.js & PHP</li>
              <li>Delphi</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contato</h3>
            <div className="space-y-3">
              <a 
                href="https://wa.me/5524992815828" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-background/80 hover:text-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                (24) 9 9281-5828
              </a>
              <button 
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 text-background/80 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
                Enviar Proposta
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} Desenvolvedor Fullstack. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
