import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, ArrowRight } from 'lucide-react';

export const PortfolioSection = () => {
  const projects = [
    {
      title: 'Homentor – Personalized Learning Platform',
      description: 'A modern mentorship and tutoring platform designed to connect students with trusted subject experts. Features include personalized learning plans, seamless booking system, and an intuitive user experience for both students and mentors.',
      image: '/lovable-uploads/homentor.png',
      tags: ['EdTech', 'React', 'TailwindCSS', 'Booking System'],
      result: 'Helped 1000+ students connect with mentors, leading to measurable academic improvements.',
      category: 'Educational',
      url: 'https://www.homentor.in/'
    },
    {
      title: 'Shodhavali – Multidisciplinary Research Journal',
      description: 'A modern academic journal platform built to publish and manage high-quality research papers across diverse fields. Includes features like manuscript submission, peer-review management, editorial workflows, and global researcher access.',
      image: '/lovable-uploads/shodhavali.png',
      tags: ['Academic', 'Web Platform', 'Publishing System'],
      result: 'Enabled 500+ researchers to publish and access peer-reviewed articles seamlessly.',
      category: 'Educational',
      url: 'https://shodhavali.com/'
    },
    {
      title: 'Sarte Infosoft & Solutions – Investment Growth Platform',
      description: 'A modern corporate website designed for Sarte Infosoft & Solutions to showcase investment opportunities, financial advisory services, and client success stories. Features include responsive design, interactive animations, and a seamless user experience.',
      image: '/lovable-uploads/sarte.png',
      tags: ['Corporate Website', 'Finance', 'Responsive Design'],
      result: 'Helped establish strong digital presence, leading to a 3x increase in client inquiries.',
      category: 'Website',
      url: 'https://sarteinfomining.com/'
    },
    {
      title: 'Coding Shaala – Online Learning Platform',
      description: 'An engaging EdTech platform built for Coding Shaala to help students learn cutting-edge programming skills. Features include interactive course modules, internship programs, responsive design, and seamless user experience.',
      image: '/lovable-uploads/codingshalla.png',
      tags: ['EdTech', 'E-Learning', 'Responsive Design'],
      result: 'Onboarded 5,000+ students and doubled internship program enrollment within 6 months.',
      category: 'Web Application',
      url: 'https://codingshaala.com/'
    },
    {
      title: 'Fortune Solution – Stock Trading Platform',
      description: 'A next-gen stock trading platform built for Fortune Solution to revolutionize the trading experience in India. Features include real-time stock tracking, secure transactions, user-friendly dashboards, and AI-powered trading insights.',
      image: '/lovable-uploads/fortunesolution.png',
      tags: ['FinTech', 'Stock Trading', 'AI Insights'],
      result: 'Enabled 10,000+ traders to improve decision-making and achieve higher returns within the first year.',
      category: 'Web Application',
      url: 'https://www.fortunesolutionsnc.com/'
    }
  ];
  

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing successful projects that transformed businesses and delivered 
            measurable results for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`card-premium group overflow-hidden animate-fade-in-up animate-delay-${(index + 1) * 100}`}
              data-animate="true"
            >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
  <Button
    asChild
    variant="secondary"
    size="sm"
    className="bg-white/20 backdrop-blur-sm"
  >
    <a href={project.url} target="_blank" rel="noopener noreferrer">
      <ExternalLink className="h-4 w-4 mr-2" />
      View Project
    </a>
  </Button>
</div>

              </div>

              <div className="space-y-4">
                <div>
                  <Badge variant="secondary" className="bg-brand/10 text-brand border-brand/20 mb-2">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center text-sm font-medium text-brand">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    {project.result}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
 

      </div>
    </section>
  );
};