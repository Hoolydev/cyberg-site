
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Star, Building2, TrendingUp, Clock, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TestimonialCardProps {
  company: string;
  logo?: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  percentage: string;
  metric: string;
  timeline: string;
  teamSize: string;
  testimonial?: string;
  clientName?: string;
  clientRole?: string;
  index: number;
}

const TestimonialCard = ({ 
  company, 
  industry, 
  challenge, 
  solution, 
  result, 
  percentage, 
  metric, 
  timeline, 
  teamSize, 
  testimonial, 
  clientName, 
  clientRole, 
  index 
}: TestimonialCardProps) => {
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
        "bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 opacity-0 hover:border-gray-600/70 transition-all duration-300 group",
        `delay-${index * 100}`
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="w-12 h-12 flex items-center justify-center text-gray-400 mr-3 group-hover:text-white transition-colors">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors">{company}</h3>
            <p className="text-sm text-gray-400">{industry}</p>
          </div>
        </div>
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-gray-800/30 border border-gray-600/30 rounded">
        <div className="text-center">
          <div className="text-lg font-medium text-gray-300">{percentage}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">{metric}</div>
        </div>
        <div className="text-center border-l border-r border-gray-600/50">
          <div className="text-sm font-medium text-gray-300 flex items-center justify-center gap-1">
            <Clock size={12} />
            {timeline}
          </div>
          <div className="text-xs text-gray-500">Implementação</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-gray-300 flex items-center justify-center gap-1">
            <Users size={12} />
            {teamSize}
          </div>
          <div className="text-xs text-gray-500">Equipe</div>
        </div>
      </div>

      {/* Case Details */}
      <div className="space-y-3 mb-4">
        <div>
          <h4 className="font-medium text-gray-300 mb-1 text-sm">Desafio:</h4>
          <p className="text-gray-400 text-xs leading-relaxed">{challenge}</p>
        </div>
        <div>
          <h4 className="font-medium text-gray-300 mb-1 text-sm">Solução:</h4>
          <p className="text-gray-400 text-xs leading-relaxed">{solution}</p>
        </div>
        <div>
          <h4 className="font-medium text-gray-300 mb-1 text-sm">Resultado:</h4>
          <p className="text-gray-400 text-xs leading-relaxed">{result}</p>
        </div>
      </div>

      {/* Testimonial */}
      {testimonial && (
        <div className="border-t border-gray-600/30 pt-4">
          <blockquote className="text-gray-400 italic mb-3 text-sm leading-relaxed">
            "{testimonial}"
          </blockquote>
          {clientName && clientRole && (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-600/50 rounded-full flex items-center justify-center mr-2">
                <span className="text-gray-300 font-medium text-xs">
                  {clientName.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-gray-300 font-medium text-xs">{clientName}</p>
                <p className="text-gray-500 text-xs">{clientRole}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const Testimonials = () => {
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

  const testimonials = [
    {
      company: "+VGV Gestão Imobiliária",
      industry: "Mercado Imobiliário",
      challenge: "Dificuldade em gerenciar leads de múltiplas fontes e fazer follow-up eficiente. Muitas oportunidades eram perdidas por falta de organização e acompanhamento adequado.",
      solution: "Implementamos sistema integrado de CRM com automação de follow-up, chatbot inteligente para qualificação inicial e dashboards em tempo real para acompanhamento de performance.",
      result: "Aumento de 65% na conversão de leads em vendas efetivas. Redução de 50% no tempo de resposta aos clientes e melhoria significativa na organização do funil de vendas.",
      percentage: "65%",
      metric: "Aumento na conversão",
      timeline: "3 semanas",
      teamSize: "15 pessoas",
      testimonial: "A Cyberg transformou completamente nossa operação. Agora temos controle total sobre nossos leads e nossa conversão nunca foi tão alta. O ROI foi imediato.",
      clientName: "Carlos Mendes",
      clientRole: "Diretor Comercial"
    },
    {
      company: "Valecard",
      industry: "Serviços Financeiros",
      challenge: "Processos manuais de geração de relatórios consumiam horas da equipe diariamente. Falta de integração entre sistemas causava retrabalho e erros frequentes.",
      solution: "Desenvolvemos automação completa de relatórios com integração entre todos os sistemas. Implementamos dashboards em tempo real e alertas automáticos para anomalias.",
      result: "Redução de 80% no tempo gasto com relatórios manuais. Eliminação de 95% dos erros operacionais e melhoria significativa na qualidade do suporte ao cliente.",
      percentage: "80%",
      metric: "Redução em tempo de relatórios",
      timeline: "2 semanas",
      teamSize: "25 pessoas",
      testimonial: "Incrível como a automação liberou nossa equipe para focar no que realmente importa: atender melhor nossos clientes. Os resultados superaram todas as expectativas.",
      clientName: "Ana Silva",
      clientRole: "Gerente de Operações"
    },
    {
      company: "Opus Incorporações",
      industry: "Construção Civil",
      challenge: "Alto volume de leads de campanhas digitais sem sistema adequado de triagem e follow-up. Equipe sobrecarregada e muitas oportunidades perdidas.",
      solution: "Criamos sistema inteligente de triagem com IA, chatbot para atendimento inicial 24/7 e fluxos automatizados de nutrição de leads baseados no perfil do cliente.",
      result: "Redução de 40% no tempo de resposta ao cliente. Aumento de 35% na qualificação de leads e melhoria de 60% na satisfação do cliente com o atendimento.",
      percentage: "40%",
      metric: "Redução no tempo de resposta",
      timeline: "4 semanas",
      teamSize: "20 pessoas",
      testimonial: "A solução da Cyberg nos permitiu escalar nosso atendimento sem aumentar a equipe. Agora conseguimos atender muito mais leads com a mesma qualidade.",
      clientName: "Roberto Santos",
      clientRole: "Diretor de Marketing"
    }
  ];

  return (
    <section id="cases" className="py-16 md:py-20 relative z-10" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-red-900/20 text-red-400 border border-red-900/30 mx-auto mb-4 opacity-0 fade-in-element">
            <span>Cases de Sucesso</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 opacity-0 fade-in-element">
            Resultados que <span className="text-red-500">falam por si</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto opacity-0 fade-in-element">
            Veja como nossos clientes transformaram suas operações e alcançaram resultados extraordinários
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              company={testimonial.company}
              industry={testimonial.industry}
              challenge={testimonial.challenge}
              solution={testimonial.solution}
              result={testimonial.result}
              percentage={testimonial.percentage}
              metric={testimonial.metric}
              timeline={testimonial.timeline}
              teamSize={testimonial.teamSize}
              testimonial={testimonial.testimonial}
              clientName={testimonial.clientName}
              clientRole={testimonial.clientRole}
              index={index}
            />
          ))}
        </div>

        {/* Results Summary */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-center mb-8 text-white">Resultados Médios dos Nossos Clientes</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "65%", label: "Redução em Tarefas Manuais" },
              { value: "40%", label: "Melhoria na Conversão" },
              { value: "3x", label: "Aumento em Produtividade" },
              { value: "400%", label: "ROI Médio no 1º Ano" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-red-400 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="glass" 
            size="xl"
            asChild
            className="px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg"
          >
            <a href="#contact" className="flex items-center gap-2">
              Veja como podemos gerar resultados semelhantes para sua empresa
              <ArrowRight size={20} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
