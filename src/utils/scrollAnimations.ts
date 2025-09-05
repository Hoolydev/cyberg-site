// Utilitário para gerenciar animações de scroll
export const initScrollAnimations = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Remove opacity-0 e adiciona animação de entrada
          entry.target.classList.remove('opacity-0');
          entry.target.classList.add('animate-fade-in');
          
          // Para de observar o elemento após a animação
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  // Observa todos os elementos com a classe animate-on-scroll
  const elements = document.querySelectorAll('.animate-on-scroll');
  elements.forEach((el) => observer.observe(el));

  return observer;
};