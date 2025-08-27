import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const FAQSection = () => {
  const faqs = [
    {
      question: 'How long does it take to build a website?',
      answer: 'Timeline depends on the project scope. A basic website (Starter package) takes 7-10 days, while complex projects (Enterprise) can take 21-30 days. We provide detailed timelines during the proposal phase and keep you updated throughout the development process.'
    },
    {
      question: 'Do you provide ongoing support after launch?',
      answer: 'Yes! All packages include 30-day free support after launch. We also offer ongoing maintenance plans that include security updates, performance monitoring, content updates, and technical support to keep your website running smoothly.'
    },
    {
      question: 'Can you help with domain and hosting setup?',
      answer: 'Absolutely! We can help you choose and set up the right domain name and hosting solution for your needs. We work with reliable hosting providers and can manage the entire setup process, including SSL certificates and email configuration.'
    },
    {
      question: 'Will my website be mobile-friendly and SEO optimized?',
      answer: 'Yes, all our websites are built with mobile-first design principles and are fully responsive across all devices. We also implement SEO best practices including meta tags, structured data, fast loading speeds, and clean code to help your website rank better in search engines.'
    },
    {
      question: 'Can I update the website content myself?',
      answer: 'Yes! Our Business and Enterprise packages include an easy-to-use content management system (CMS) that allows you to update text, images, and add new pages without any technical knowledge. We also provide training on how to use it effectively.'
    },
    {
      question: 'What if I need changes after the website is completed?',
      answer: 'Minor changes and bug fixes are covered during the 30-day support period. For major changes or new features, we provide detailed quotes and can implement them quickly. Our goal is to ensure your complete satisfaction with the final product.'
    },
    {
      question: 'Do you work with businesses outside Indore?',
      answer: 'Yes! While we\'re based in Indore, we work with clients across India and internationally. We conduct meetings via video calls and use collaborative tools to ensure smooth communication and project delivery regardless of location.'
    },
    {
      question: 'What makes webbolster different from other web development companies?',
      answer: 'We\'re a registered Pvt. Ltd. company with transparent pricing, proven processes, and a commitment to delivering results. Our focus is on building long-term partnerships, providing ongoing support, and ensuring your website contributes to your business growth.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16" data-animate="true">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Frequently{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Asked Questions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers. Here are the most common questions 
            our clients ask about our services.
          </p>
        </div>

        <div className="max-w-3xl mx-auto" data-animate="true">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="card-premium border-0 data-[state=open]:shadow-lg"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-brand transition-colors px-6 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed px-6 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12" data-animate="true">
          <p className="text-muted-foreground mb-6">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          
          <Button 
  variant="outline" 
  size="lg"
  asChild
>
  <a 
    href="https://wa.me/918889223659" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    Contact Us Directly
  </a>
</Button>

          </div>
        </div>
      </div>
    </section>
  );
};