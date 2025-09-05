import React from 'react';
import { Building2, Heart, Scale, Briefcase, ArrowRight } from 'lucide-react';

// Importar o Button
import { Button } from '@/components/ui/button'

const SolutionsBySegment = () => {
  const segments = [
    {
      icon: <Building2 className="w-12 h-12 text-red-500" />,
      title: "Imobiliárias e Incorporadoras",
      description: "Captação de leads, CRM integrado e funil automatizado para maximizar vendas",
      features: ["Captação automática de leads", "CRM personalizado", "Funil de vendas otimizado", "Relatórios em tempo real"],
      cta: "Soluções para Imobiliárias"
    },
    {
      icon: <Heart className="w-12 h-12 text-red-500" />,
      title: "Clínicas e Consultórios",
      description: "Agendamento inteligente, lembretes automáticos e WhatsApp com IA",
      features: ["Agendamento online", "Lembretes automáticos", "WhatsApp IA", "Gestão de pacientes"],
      cta: "Soluções para Saúde"
    },
    {
      icon: <Scale className="w-12 h-12 text-red-500" />,
      title: "Escritórios de Advocacia",
      description: "Triagem de clientes, organização de casos e follow-ups automatizados",
      features: ["Triagem inteligente", "Gestão de casos", "Follow-ups automáticos", "Documentação digital"],
      cta: "Soluções Jurídicas"
    },
    {
      icon: <Briefcase className="w-12 h-12 text-red-500" />,
      title: "Empresas de Serviços B2B/B2C",
      description: "Centralização de canais, automação de marketing e CRM unificado",
      features: ["Canais centralizados", "Marketing automation", "CRM unificado", "Análises avançadas"],
      cta: "Soluções Empresariais"
    }
  ];

  return (
    <section className="py-16 md:py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-red-900/20 text-red-400 border border-red-900/30 mx-auto mb-4">
            <span>Soluções Especializadas</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Automação sob medida para <br className="hidden sm:block" />
            <span className="text-red-500">seu segmento</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cada negócio tem suas particularidades. Desenvolvemos soluções específicas que atendem as necessidades do seu mercado.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {segments.map((segment, index) => (
            <div 
              key={index}
              className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/70 transition-all duration-300 group"
            >
              <div className="flex items-center mb-4">
                <div className="mr-3 w-12 h-12 flex items-center justify-center text-gray-400 group-hover:text-white transition-colors">
                  {segment.icon}
                </div>
                <h3 className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors">
                  {segment.title}
                </h3>
              </div>
              
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {segment.description}
              </p>
              
              <div className="mb-4">
                <h4 className="font-medium text-gray-300 mb-2 text-sm">Principais Features:</h4>
                <ul className="space-y-2">
                  {segment.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-2 mt-2 flex-shrink-0"></div>
                      <span className="text-gray-400 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors group/cta">
                {segment.cta}
                <ArrowRight size={14} className="group-hover/cta:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="glass" 
            size="xl"
            asChild
            className="px-8 py-4 border-2 border-white/30 rounded-lg font-semibold transition-all duration-300"
          >
            <a href="#contact" className="flex items-center gap-2">
              Saiba mais sobre soluções
              <ArrowRight size={20} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SolutionsBySegment;