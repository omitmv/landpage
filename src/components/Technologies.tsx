import { Code2, Database, Layout, Server } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const technologies = [
  {
    icon: Server,
    title: "Back-End",
    skills: ["Java Spring Boot", "Node.js", "PHP"],
    color: "text-primary"
  },
  {
    icon: Layout,
    title: "Front-End",
    skills: ["React", "Angular", "TypeScript"],
    color: "text-accent"
  },
  {
    icon: Database,
    title: "Banco de Dados",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
    color: "text-primary"
  },
  {
    icon: Code2,
    title: "Outras Tecnologias",
    skills: ["Delphi", "REST APIs", "Microserviços"],
    color: "text-accent"
  }
];

export const Technologies = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Stack Tecnológico
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experiência comprovada nas principais tecnologias do mercado
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <Card 
              key={index}
              className="border-2 border-border hover:border-primary hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <tech.icon className={`w-8 h-8 ${tech.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground">{tech.title}</h3>
                <ul className="space-y-2">
                  {tech.skills.map((skill, idx) => (
                    <li key={idx} className="text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
