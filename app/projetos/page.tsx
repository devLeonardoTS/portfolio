import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Mail, Youtube, ExternalLink } from "lucide-react"
import Link from "next/link"

const categories = ["Landing Pages", "Frontend", "APIs", "Full Stack", "Outros"]

const projects = [
  {
    title: "E-commerce Moderno",
    description: "Plataforma completa de vendas online com carrinho, checkout e painel administrativo.",
    image: "/ecommerce-dashboard.png",
    tags: ["Next.js", "Stripe", "TypeScript"],
    category: "Full Stack",
  },
  {
    title: "Dashboard Analytics",
    description: "Interface de análise de dados com gráficos interativos e relatórios em tempo real.",
    image: "/project-management-app.png",
    tags: ["React", "Chart.js", "Tailwind"],
    category: "Frontend",
  },
  {
    title: "Landing Page SaaS",
    description: "Página de conversão otimizada para produto SaaS com animações suaves.",
    image: "/modern-saas-landing-page.jpg",
    tags: ["Next.js", "Framer Motion", "SEO"],
    category: "Landing Pages",
  },
  {
    title: "API RESTful",
    description: "API escalável com autenticação JWT, rate limiting e documentação completa.",
    image: "/api-documentation-interface.png",
    tags: ["Node.js", "Express", "PostgreSQL"],
    category: "APIs",
  },
  {
    title: "Portfolio Criativo",
    description: "Site portfolio com design único e interações criativas para artista digital.",
    image: "/creative-portfolio-website.png",
    tags: ["Next.js", "GSAP", "Three.js"],
    category: "Landing Pages",
  },
  {
    title: "App de Tarefas",
    description: "Aplicação de gerenciamento de tarefas com drag-and-drop e colaboração.",
    image: "/task-management-app.png",
    tags: ["React", "DnD Kit", "Supabase"],
    category: "Full Stack",
  },
  {
    title: "Blog Pessoal",
    description: "Blog com CMS headless, markdown e sistema de comentários integrado.",
    image: "/modern-blog-interface.jpg",
    tags: ["Next.js", "MDX", "Contentful"],
    category: "Full Stack",
  },
]

export default function ProjetosPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">Projetos</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore meu portfólio de projetos desenvolvidos com as tecnologias mais modernas
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="border-y border-border bg-muted/30 sticky top-16 z-40 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant="ghost"
                className="whitespace-nowrap rounded-full hover:bg-accent/10 hover:text-accent data-[active=true]:bg-accent data-[active=true]:text-accent-foreground"
                data-active={category === "Landing Pages"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 hover:border-accent/50 flex flex-col"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="icon" variant="secondary" className="rounded-full h-10 w-10 shadow-lg">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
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
                <CardHeader className="flex-1">
                  <CardTitle className="text-xl text-balance group-hover:text-accent transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{project.description}</p>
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
