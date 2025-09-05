import React from 'react';
import { Target, Users, TrendingDown, ArrowUp } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <Target className="w-8 h-8 text-red-500" />,
      title: "Capture e qualifique leads automaticamente",
      description: "Sistema inteligente que identifica e organiza seus prospects em tempo real"
    },
    {
      icon: <Users className="w-8 h-8 text-red-500" />,
      title: "Organize atendimentos sem perder oportunidades",
      description: "Fluxos automatizados que garantem follow-up de 100% dos contatos"
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-red-500" />,
      title: "Reduza custos operacionais com fluxos inteligentes",
      description: "Automação que elimina tarefas manuais e otimiza recursos da equipe"
    },
    {
      icon: <ArrowUp className="w-8 h-8 text-red-500" />,
      title: "Escale suas vendas sem aumentar a equipe",
      description: "Tecnologia que multiplica a capacidade produtiva do seu time"
    }
  ];

  return (
    <section className="py-16 md:py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Por que escolher a <span className="text-red-500">Cyberg</span>?
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Transformamos processos manuais em operações inteligentes e escaláveis
          </p>
        </div>
        

        
        {/* Dashboard Image with Visual Effects */}
        <div className="mt-20 relative">
          <div className="relative max-w-6xl mx-auto">
            {/* Caption */}
            <div className="mb-8 text-center">
              <h3 className="text-xl font-semibold text-white mb-2">Dashboard Inteligente</h3>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto">
                Visualize métricas em tempo real e tome decisões baseadas em dados precisos
              </p>
            </div>
            
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-3xl transform scale-110"></div>
            
            {/* Image Container */}
            <div className="relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-2xl hover:shadow-red-500/20 transition-all duration-500 group">
              {/* Animated Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              
              {/* Dashboard Image */}
              <div className="relative overflow-hidden rounded-xl">
                <img 
                  src="https://www.chatwoot.com/images/dashboard-dark.webp" 
                  alt="Dashboard Analytics" 
                  className="w-full h-auto"
                />
                

                
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Additional Benefits Cards */}
        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/70 transition-all duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center text-gray-400 mr-3 group-hover:text-white transition-colors">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors">
                  Capture e qualifique leads automaticamente
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Sistema inteligente que identifica e organiza seus prospects em tempo real
              </p>
            </div>
            
            <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/70 transition-all duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center text-gray-400 mr-3 group-hover:text-white transition-colors">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors">
                  Organize atendimentos sem perder oportunidades
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Fluxos automatizados que garantem follow-up de 100% dos contatos
              </p>
            </div>
            
            <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/70 transition-all duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center text-gray-400 mr-3 group-hover:text-white transition-colors">
                  <TrendingDown className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors">
                  Reduza custos operacionais com fluxos inteligentes
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Automação que elimina tarefas manuais e otimiza recursos da equipe
              </p>
            </div>
            
            <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/70 transition-all duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center text-gray-400 mr-3 group-hover:text-white transition-colors">
                  <ArrowUp className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors">
                  Escale suas vendas sem aumentar a equipe
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tecnologia que multiplica a capacidade produtiva do seu time
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;