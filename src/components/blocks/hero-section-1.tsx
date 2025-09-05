import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Star, GitBranch, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { TextEffect } from '@/components/ui/text-effect'
import { HeroHeader } from '@/components/ui/hero-header'
import { RotatingText } from '@/components/ui/rotating-text'
import { cn } from '@/lib/utils'

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring',
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

export function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="overflow-hidden">
                <div
                    aria-hidden
                    className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block">
                    <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                    <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                    <div className="h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
                </div>
                <section>
                    <div className="relative pt-24 md:pt-36">

                        <div aria-hidden className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--background)_75%)]" />
                        <div className="mx-auto max-w-7xl px-6">
                            <div className="text-center max-w-4xl mx-auto">
                                <AnimatedGroup variants={transitionVariants}>
                                    {/* Apresentação do Capitão */}
                                    <TextEffect
                                        preset="slide"
                                        per="word"
                                        className="text-lg text-muted-foreground mb-4"
                                    >
                                        Apresentando o capitão, nosso agente de IA
                                    </TextEffect>
                        
                                    {/* Título principal com efeito de lettering */}
                                    <div className="mt-8">
                                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                                            A Ferramenta moderna de{" "}
                                            <RotatingText 
                                                words={["Atendimento", "Suporte", "Qualificação", "FAQ"]}
                                                className="bg-gradient-to-r from-pink-400 via-purple-400 to-yellow-400 bg-clip-text text-transparent"
                                                interval={2500}
                                            />
                                        </h1>
                                        
                                        <TextEffect
                                            preset="blur"
                                            per="word"
                                            as="h1"
                                            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mt-4"
                                            delay={0.3}
                                        >
                                            Para
                                        </TextEffect>
                                        <TextEffect
                                            preset="blur"
                                            per="word"
                                            as="h1"
                                            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                                            delay={0.5}
                                        >
                                            O Seu Negócio.
                                        </TextEffect>
                                        
                                        {/* Subtítulo */}
                                        <TextEffect
                                            preset="fade"
                                            per="word"
                                            as="p"
                                            className="text-lg md:text-xl text-muted-foreground mt-6 max-w-3xl mx-auto leading-relaxed"
                                            delay={0.7}
                                        >
                                            Assistente de IA inteligente, suporte 24/7 e base de conhecimento completa. 
                                            Tudo que você precisa para transformar seu atendimento ao cliente em uma experiência excepcional.
                                        </TextEffect>
                                    </div>
                                </AnimatedGroup>

                                {/* Botões de ação */}
                                <AnimatedGroup
                                    variants={{
                                        container: {
                                            visible: {
                                                transition: {
                                                    staggerChildren: 0.1,
                                                    delayChildren: 0.8,
                                                },
                                            },
                                        },
                                        ...transitionVariants,
                                    }}
                                    className="mt-12 flex flex-col sm:flex-row gap-4 items-center justify-center">
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <div className="bg-foreground/10 rounded-[14px] border p-0.5">
                                            <Button
                                                size="lg"
                                                className="rounded-xl px-6 py-3 text-base bg-primary hover:bg-primary/90"
                                                asChild>
                                                <Link to="/contact">
                                                    <span className="text-nowrap">Solicitar um Diagnóstico</span>
                                                    <ArrowRight className="ml-2 h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </div>
                                        <div className="bg-foreground/10 rounded-[14px] border p-0.5">
                                            <Button
                                                size="lg"
                                                variant="outline"
                                                className="rounded-xl px-6 py-3 text-base bg-background hover:bg-accent hover:text-accent-foreground border-border text-foreground"
                                                asChild>
                                                <Link to="/pricing">
                                                    <span className="text-nowrap text-foreground">Quero Contratar</span>
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                    
                                    {/* Badges G2 e GitHub */}
                                    <div className="flex flex-row gap-4 items-center">
                                        {/* Badge G2 */}
                                        <div className="flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2">
                                            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                                                <span className="text-xs font-bold text-gray-800">G</span>
                                            </div>
                                            <span className="text-sm font-medium text-white">Classificação 4.5+</span>
                                        </div>
                                        
                                        {/* Badge GitHub */}
                                        <div className="flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2">
                                            <Github className="h-4 w-4 text-white" />
                                            <span className="text-sm font-medium text-white">25 mil estrelas</span>
                                        </div>
                                    </div>
                                </AnimatedGroup>
                            </div>
                        </div>


                    </div>
                </section>
            </main>
        </>
    )
}