
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Zap } from "lucide-react";

interface AutomationCardProps {
  title: string;
  description: string;
  technologies: string[];
  index: number;
}

const AutomationCard = ({ title, description, technologies, index }: AutomationCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);
  
  return (
    <div 
      ref={cardRef}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 opacity-0 hover:bg-white/10 transition-all duration-300"
      style={{ animationDelay: `${0.2 * index}s` }}
    >
      <div className="flex items-center mb-3">
        <div className="w-8 h-8 flex items-center justify-center text-gray-400 mr-3">
          <Zap className="w-4 h-4" />
        </div>
        <h3 className="text-lg font-medium text-white hover:text-gray-200 transition-colors">{title}</h3>
      </div>
      
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{description}</p>
      
      <div className="mb-4">
        <h4 className="text-xs font-medium text-gray-300 mb-2">Tecnologias:</h4>
        <div className="flex flex-wrap gap-1">
          {technologies.map((tech, idx) => (
            <span 
              key={idx}
              className="px-2 py-1 bg-white/5 border border-white/10 text-gray-400 rounded-md text-xs font-medium hover:bg-white/10 hover:text-gray-300 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      <button className="flex items-center text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200">
        Ver detalhes
        <ArrowRight className="w-3 h-3 ml-1" />
      </button>
    </div>
  );
};

const AutomationShowcase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".fade-in-element");
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate-fade-in");
              }, index * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const automations = [
    {
      title: "Fluxo de Pré-venda com IA",
      description: "Gatilho via formulário → Envio no WhatsApp → Classificação com ChatGPT → Agendamento automático",
      technologies: ["n8n", "WhatsApp Cloud API", "Google Calendar", "OpenAI", "ClickUp"]
    },
    {
      title: "Distribuição de Leads por Região",
      description: "Gatilho por Ads → Leitura de localização → Mapeamento com Google Sheets → Disparo via WhatsApp e CRM",
      technologies: ["n8n", "Meta Lead Ads", "Google Sheets", "WhatsApp API", "CRM"]
    }
  ];
  
  return (
    <section className="py-16 md:py-20" id="automations" ref={sectionRef}>
      {/* Removido: bg-gradient-to-br from-gray-900 to-black */}
      <div className="section-container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-red-900/20 text-red-400 border border-red-900/30 mx-auto mb-4 opacity-0 fade-in-element">
            <span>Automações em Destaque</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 opacity-0 fade-in-element text-white">
            Veja nossos <span className="text-red-500">fluxos em ação</span>
          </h2>
          <p className="text-xl text-gray-300 mx-auto max-w-3xl opacity-0 fade-in-element">
            Exemplos reais de automações que criamos para nossos clientes, usando n8n e inteligência artificial.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {automations.map((automation, index) => (
            <AutomationCard
              key={index}
              title={automation.title}
              description={automation.description}
              technologies={automation.technologies}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AutomationShowcase;
