import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-red-600/20 to-red-800/20 border border-red-500/30 rounded-3xl p-12 backdrop-blur-sm">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Descubra como automatizar seu atendimento em 
              <span className="text-red-500"> menos de 30 dias</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Agende uma conversa gratuita com nossos especialistas e veja como podemos transformar sua operação
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30 flex items-center justify-center gap-2">
                <Calendar size={20} />
                Solicitar diagnóstico gratuito
              </button>
              
              <a 
                href="#cases" 
                className="border-2 border-gray-600 hover:border-red-500 text-gray-300 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                Ver mais cases
                <ArrowRight size={20} />
              </a>
            </div>
            
            <div className="mt-8 text-sm text-gray-400">
              ✓ Diagnóstico gratuito • ✓ Sem compromisso • ✓ Resultados em 30 dias
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;