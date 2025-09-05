
import React from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts } from "@/data/blogPosts";

const Blog = () => {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="py-16">
      <div className="section-container opacity-0 animate-on-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-red-900/20 text-red-400 border border-red-900/30">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white mr-2">
                05
              </span>
              <span>Blog</span>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">
            Insights e <span className="text-red-500">Conhecimento</span>
          </h2>
          
          <p className="text-gray-300 text-lg mb-12 max-w-2xl">
            Acompanhe as últimas tendências em automação, IA e tecnologia através dos nossos artigos especializados.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <article 
                key={post.id} 
                className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden hover:border-red-500/50 transition-all duration-300 group"
              >
                <div className="aspect-video bg-gradient-to-br from-red-900/20 to-gray-900 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 text-white group-hover:text-red-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.readTime} min de leitura</span>
                    
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm transition-colors group"
                    >
                      Ler mais
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/blog" className="button-primary">
              Ver Todos os Artigos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
