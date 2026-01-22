import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, FileText } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Cuidados essenciais com a saúde ocular do seu pet',
    excerpt: 'Saiba como identificar problemas oculares e manter a visão do seu animal saudável.',
    date: '10 Jan 2025',
    category: 'Oftalmologia',
  },
  {
    id: 2,
    title: 'Quando levar seu pet ao dentista veterinário',
    excerpt: 'Conheça os sinais que indicam problemas dentários e a importância da saúde bucal.',
    date: '05 Jan 2025',
    category: 'Odontologia',
  },
  {
    id: 3,
    title: 'Emergências veterinárias: quando procurar ajuda',
    excerpt: 'Aprenda a reconhecer situações de emergência e como agir rapidamente.',
    date: '28 Dez 2024',
    category: 'Emergência',
  },
];

const BlogPreview = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-narrow mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <span className="text-sm font-bold text-primary tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">
                Blog
            </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Artigos e Informativos
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Mantenha-se informado com dicas de saúde, curiosidades e novidades para cuidar melhor do seu pet.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10 mb-16">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-background rounded-3xl border border-border/50 overflow-hidden group hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Placeholder */}
              <div className="aspect-[16/10] bg-muted/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/5 transition-colors duration-500"></div>
                <div className="flex items-center justify-center h-full text-muted-foreground/50 group-hover:scale-105 transition-transform duration-700">
                    <FileText className="w-12 h-12" />
                </div>
                {/* Category Badge overlay */}
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-primary text-xs font-bold rounded-lg shadow-sm">
                        {post.category}
                    </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4 text-xs font-medium text-muted-foreground">
                  <span className="flex items-center gap-1.5 bg-muted/50 px-2 py-1 rounded-md">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>

                <h3 className="font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                  <Link to="/blog">{post.title}</Link>
                </h3>

                <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed flex-grow">
                  {post.excerpt}
                </p>

                <div className="pt-4 mt-auto border-t border-border/50">
                    <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all"
                    >
                    Ler artigo completo
                    <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="rounded-full h-14 px-8 border-border hover:bg-white hover:border-primary/30 hover:text-primary shadow-sm hover:translate-y-[-2px] transition-all" asChild>
            <Link to="/blog">
              Ver biblioteca de artigos
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
