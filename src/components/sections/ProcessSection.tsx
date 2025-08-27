import { 
  Search, 
  FileText, 
  Palette, 
  Code, 
  Rocket 
} from 'lucide-react';

export const ProcessSection = () => {
  const processSteps = [
    {
      icon: Search,
      title: 'Discover',
      description: 'We analyze your business, target audience, and goals to create a tailored strategy.',
      details: ['Requirements analysis', 'Market research', 'Competitor study', 'Goal setting']
    },
    {
      icon: FileText,
      title: 'Propose',
      description: 'Detailed project proposal with timeline, costs, and deliverables for transparency.',
      details: ['Project scope', 'Timeline planning', 'Cost breakdown', 'Technical specs']
    },
    {
      icon: Palette,
      title: 'Design',
      description: 'Creating beautiful, user-friendly designs that align with your brand identity.',
      details: ['Wireframing', 'UI/UX design', 'Brand integration', 'Client feedback']
    },
    {
      icon: Code,
      title: 'Build',
      description: 'Development with modern technologies, regular updates, and quality assurance.',
      details: ['Clean coding', 'Regular updates', 'Quality testing', 'Performance optimization']
    },
    {
      icon: Rocket,
      title: 'Launch & Support',
      description: 'Deployment, training, and ongoing support to ensure your success.',
      details: ['Site deployment', 'Team training', '30-day support', 'Maintenance plans']
    }
  ];

  return (
    <section id="process" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven methodology that ensures successful project delivery, 
            from initial consultation to ongoing support.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-brand to-brand-glow" />

          <div className="space-y-12 lg:space-y-16">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className={`flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                data-animate="true"
              >
                {/* Content */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                  <div className="card-premium">
                    <div className="flex items-center mb-4">
                      <div className="p-3 bg-brand/10 rounded-lg mr-4">
                        <step.icon className="h-6 w-6 text-brand" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-brand mb-1">
                          Step {index + 1}
                        </div>
                        <h3 className="text-2xl font-semibold">{step.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center text-sm">
                          <div className="w-2 h-2 bg-brand rounded-full mr-3" />
                          <span className="text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden lg:flex w-2/12 justify-center">
                  <div className="w-4 h-4 bg-brand rounded-full border-4 border-background shadow-lg" />
                </div>

                {/* Spacer */}
                <div className="w-full lg:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};