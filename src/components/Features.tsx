
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Bot, Settings, Zap, BarChart3, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  technologies: string[];
  cta: string;
  ctaAction: string;
  index: number;
}

const FeatureCard = ({ icon, title, description, benefits, technologies, cta, ctaAction, index }: FeatureCardProps) => {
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
      className={cn(
        "bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 opacity-0 hover:border-gray-600/70 transition-all duration-300 group"
      )}
      style={{ animationDelay: `${0.1 * index}s` }}
    >
      <div className="w-12 h-12 flex items-center justify-center text-gray-400 mb-4 group-hover:text-white transition-colors">
        {icon}
      </div>
      
      <h3 className="text-lg font-medium mb-3 text-white group-hover:text-gray-100 transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-4">{description}</p>
      
      {/* Benefits */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-300 mb-2 text-sm">Principais Benefícios:</h4>
        <ul className="space-y-2">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
              <Check size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Technologies */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-300 mb-2 text-sm">Tecnologias:</h4>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span 
              key={tech}
              className="bg-gray-800/50 border border-gray-600/30 text-gray-400 px-2 py-1 rounded text-xs hover:text-gray-300 hover:border-gray-500/50 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      {/* CTA */}
      <Link 
        to={ctaAction}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors group/cta"
      >
        {cta}
        <ArrowRight size={14} className="group-hover/cta:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

const Features = () => {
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

  const features = [
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Automação com n8n",
      description: "Criamos fluxos personalizados que transformam operações manuais em máquinas de produtividade — do WhatsApp ao CRM, do lead ao lucro.",
      benefits: [
        "Redução de 70% no tempo de tarefas repetitivas",
        "Integração com +200 ferramentas populares",
        "Fluxos personalizados para seu negócio",
        "ROI médio de 400% no primeiro ano"
      ],
      technologies: ["n8n", "Webhooks", "APIs", "Zapier Alternative"],
      cta: "Ver Automações",
      ctaAction: "#contact"
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "Bots com IA",
      description: "Construímos agentes de atendimento, follow-up e suporte usando IA generativa e NLP, conectados ao seu CRM e canais digitais.",
      benefits: [
        "Atendimento 24/7 sem custo adicional",
        "Redução de 60% no tempo de resposta",
        "Integração com WhatsApp e redes sociais", 
        "Aprendizado contínuo com suas conversas"
      ],
      technologies: ["ChatGPT", "Claude", "NLP", "WhatsApp API"],
      cta: "Criar Meu Bot",
      ctaAction: "#contact"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Integrações Inteligentes",
      description: "Unimos ferramentas como Google Sheets, ClickUp, Notion, RD Station, Meta Ads, Mailchimp e muito mais em fluxos de automação centrados em resultado.",
      benefits: [
        "Dados sincronizados em tempo real",
        "Eliminação de trabalho manual",
        "Visão unificada de todos os sistemas",
        "Escalabilidade sem limites"
      ],
      technologies: ["REST APIs", "GraphQL", "Databases", "Cloud Services"],
      cta: "Ver Integrações",
      ctaAction: "#contact"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Dashboards & CRM",
      description: "Painéis gerenciais conectados ao seu funil, dados em tempo real e tarefas automatizadas. É o cockpit que seu time precisava.",
      benefits: [
        "Métricas atualizadas automaticamente",
        "Alertas inteligentes de performance",
        "Relatórios personalizados",
        "Decisões baseadas em dados"
      ],
      technologies: ["Power BI", "Google Data Studio", "Custom Dashboards", "Real-time APIs"],
      cta: "Ver Dashboards",
      ctaAction: "#contact"
    }
  ];
  
  return (
    <section className="py-16 md:py-20" id="features" ref={sectionRef}>
      {/* Removido: bg-gradient-to-br from-gray-900 to-black */}
      <div className="section-container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-red-900/20 text-red-400 border border-red-900/30 mx-auto mb-4 opacity-0 fade-in-element">
            <span>Nossas Soluções</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 opacity-0 fade-in-element text-white">
            Especialistas em <br className="hidden sm:block" />
            <span className="text-red-500">Automações Inteligentes</span>
          </h2>
          <p className="text-xl text-gray-300 mx-auto max-w-3xl opacity-0 fade-in-element leading-relaxed">
            Somos uma equipe obcecada por eficiência. Ajudamos empresas B2B a crescerem automatizando o que pode (e deve) ser automático.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              benefits={feature.benefits}
              technologies={feature.technologies}
              cta={feature.cta}
              ctaAction={feature.ctaAction}
              index={index}
            />
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold mb-8 text-white">Como Trabalhamos</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Diagnóstico", desc: "Analisamos seus processos atuais" },
              { step: "02", title: "Estratégia", desc: "Desenhamos a solução ideal" },
              { step: "03", title: "Desenvolvimento", desc: "Construímos as automações" },
              { step: "04", title: "Suporte", desc: "Acompanhamos os resultados" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-red-600 hover:bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 transition-colors shadow-lg shadow-red-500/30">
                  {item.step}
                </div>
                <h4 className="font-semibold text-lg mb-2 text-white">{item.title}</h4>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
