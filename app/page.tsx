import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Github, Linkedin, Mail, Youtube, Code2, Sparkles, Zap } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24 relative overflow-hidden">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Sparkles className="h-4 w-4" />
              Disponível para novos projetos
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Desenvolvedor Full Stack & Criador de Conteúdo
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Transformo ideias em experiências digitais excepcionais. Especializado em React, Next.js e tecnologias
              modernas da web.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/projetos">
                  Conheça os Projetos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent" asChild>
                <Link href="#contato">
                  Entre em Contato
                  <Mail className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-square lg:aspect-auto lg:h-[500px] flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated blob shapes */}
              <div className="absolute w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-blob" />
              <div className="absolute w-72 h-72 bg-chart-2/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
              <div className="absolute w-72 h-72 bg-chart-3/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
            </div>
            <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm">
              <div className="flex items-center gap-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border p-4 shadow-lg animate-float w-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <Code2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold">React + Next.js</div>
                  <div className="text-xs text-muted-foreground">Framework moderno</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border p-4 shadow-lg animate-float animation-delay-1000 w-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10">
                  <Zap className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold">TypeScript</div>
                  <div className="text-xs text-muted-foreground">Type-safe code</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border p-4 shadow-lg animate-float animation-delay-2000 w-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/10">
                  <Sparkles className="h-5 w-5 text-chart-3" />
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold">UI/UX Design</div>
                  <div className="text-xs text-muted-foreground">Experiências únicas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Publications Section */}
      <section className="bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-4">
              <Sparkles className="h-4 w-4" />
              Blog
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Publicações Recentes</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
              Compartilhando conhecimento sobre desenvolvimento web
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Como Dominar React Server Components",
                description: "Aprenda os fundamentos e melhores práticas dos Server Components no React 19.",
                date: "15 Jan 2025",
                image: "/react-code-editor.jpg",
                readTime: "8 min",
              },
              {
                title: "Next.js 16: Novidades e Recursos",
                description: "Explore as novas funcionalidades do Next.js 16 e como elas melhoram sua aplicação.",
                date: "10 Jan 2025",
                image: "/nextjs-framework-development.jpg",
                readTime: "6 min",
              },
              {
                title: "TypeScript Avançado para Desenvolvedores",
                description: "Técnicas avançadas de TypeScript que todo desenvolvedor deveria conhecer.",
                date: "5 Jan 2025",
                image: "/typescript-code.png",
                readTime: "10 min",
              },
            ].map((post, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 rounded-full bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-medium">
                    {post.readTime}
                  </div>
                </div>
                <CardHeader>
                  <CardDescription>{post.date}</CardDescription>
                  <CardTitle className="text-xl text-balance group-hover:text-accent transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-pretty">{post.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 lg:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-4">
              <Code2 className="h-4 w-4" />
              Portfólio
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Projetos em Destaque</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
              Alguns dos meus trabalhos mais recentes
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {[
              {
                title: "Plataforma de E-commerce",
                description:
                  "Sistema completo de e-commerce com carrinho, pagamentos e painel administrativo. Desenvolvido com Next.js, TypeScript e Stripe.",
                image: "/ecommerce-dashboard.png",
                tags: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
                color: "accent",
              },
              {
                title: "App de Gestão de Projetos",
                description:
                  "Aplicação SaaS para gerenciamento de projetos e tarefas com colaboração em tempo real. Integração com Supabase e autenticação.",
                image: "/project-management-app.png",
                tags: ["React", "Supabase", "Real-time", "Auth"],
                color: "chart-2",
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 hover:border-accent/50"
              >
                <div className="relative overflow-hidden h-72">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-medium border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-balance group-hover:text-accent transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-pretty">{project.description}</p>
                  <Button variant="outline" className="gap-2 group/btn bg-transparent">
                    Ver Projeto
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-4">
              <Sparkles className="h-4 w-4" />
              Depoimentos
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              O que dizem sobre meu trabalho
            </h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
              Feedback de clientes e parceiros satisfeitos
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Ana Silva",
                role: "CEO, TechStart",
                content:
                  "Trabalho excepcional! O projeto foi entregue antes do prazo e superou todas as expectativas. Altamente recomendado.",
                avatar: "/professional-woman-portrait.png",
                rating: 5,
              },
              {
                name: "Carlos Mendes",
                role: "CTO, InnovaSoft",
                content:
                  "Profissional extremamente competente e dedicado. A qualidade do código e atenção aos detalhes são impressionantes.",
                avatar: "/professional-man-portrait.png",
                rating: 5,
              },
              {
                name: "Mariana Costa",
                role: "Product Manager, DigitalHub",
                content:
                  "Comunicação clara, entregas pontuais e resultado final impecável. Foi um prazer trabalhar juntos neste projeto.",
                avatar: "/professional-woman-smiling.png",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-16 translate-x-16 group-hover:bg-accent/10 transition-colors" />
                <CardHeader className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={testimonial.avatar || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/20"
                        />
                        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-accent flex items-center justify-center">
                          <Sparkles className="h-3 w-3 text-accent-foreground" />
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-base">{testimonial.name}</CardTitle>
                        <CardDescription className="text-sm">{testimonial.role}</CardDescription>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <svg key={i} className="h-4 w-4 fill-accent" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <div className="text-4xl text-accent/20 font-serif leading-none mb-2">"</div>
                  <p className="text-muted-foreground leading-relaxed text-pretty italic">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="border-t border-border bg-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {/* Logo */}
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <span className="font-mono text-base font-bold text-primary-foreground">DL</span>
                </div>
                <span className="font-mono text-xl font-semibold">DevLTS</span>
              </Link>
              <p className="text-sm text-muted-foreground">Desenvolvendo o futuro da web, um projeto de cada vez.</p>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="font-semibold">Conecte-se</h3>
              <div className="flex flex-col gap-3">
                <Link
                  href="https://youtube.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Youtube className="h-5 w-5" />
                  <span>YouTube</span>
                </Link>
                <Link
                  href="https://linkedin.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span>LinkedIn</span>
                </Link>
                <Link
                  href="https://github.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="h-5 w-5" />
                  <span>GitHub</span>
                </Link>
                <Link
                  href="mailto:contato@devlts.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span>contato@devlts.com</span>
                </Link>
              </div>
            </div>

            {/* Contact Form */}
            <div className="space-y-4">
              <h3 className="font-semibold">Entre em Contato</h3>
              <form className="space-y-3">
                <Input type="email" placeholder="Seu e-mail" className="bg-background" />
                <Textarea placeholder="Sua mensagem" rows={3} className="bg-background resize-none" />
                <Button type="submit" className="w-full">
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 DevLTS. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
