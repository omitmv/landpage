import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Smartphone, Cloud, Wrench } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Desenvolvimento Web",
    description: "Sites e aplicações web responsivas, modernas e escaláveis usando React, Angular e tecnologias de ponta."
  },
  {
    icon: Smartphone,
    title: "Aplicações Mobile",
    description: "Apps mobile híbridos e nativos com performance otimizada para iOS e Android."
  },
  {
    icon: Cloud,
    title: "APIs e Microserviços",
    description: "Arquitetura de APIs RESTful robustas e microserviços escaláveis com Spring Boot e Node.js."
  },
  {
    icon: Wrench,
    title: "Manutenção e Suporte",
    description: "Suporte contínuo, correções de bugs, atualizações e melhorias em sistemas existentes."
  }
];

export const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Serviços Oferecidos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para todas as necessidades do seu negócio digital
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="border-2 border-border hover:border-primary hover:shadow-xl transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
