import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send,
  Clock,
  Building
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    try {
      await emailjs.send(
        'service_wqf5jos',          // Your Service ID
        'template_cjzy7xm',         // Your Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
          time: new Date().toLocaleString()
        },
        'boW9P4pRGGQB2AP44'      // Your EmailJS public key
      );
  
      toast({
        title: "Message Sent Successfully! 🎉",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error Sending Message ❌",
        description: "Something went wrong, please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 88892 23659',
      action: 'tel:+918889223659'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'webbolster@gmail.com',
      action: 'mailto:webbolster@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Office',
      value: '209-210 Sapphire Heights, Opposite C-21 Mall, Sch No 54, Indore, Madhya Pradesh 452010',
      action: '#'
    },
    {
      icon: Clock,
      title: 'Working Hours',
      value: 'Mon-Sat: 9:00 AM - 9:00 PM',
      action: '#'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let's Build Your Website{' '}
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              Together ❤️
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to take your business online? Get in touch with us for a free consultation 
            and let's discuss how we can help you succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <div className="card-premium">
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 98765 43210"
                      className="mt-2"
                    />
                  </div>
                </div>

          

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Project Details *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your project requirements, timeline, and goals..."
                    rows={5}
                    required
                    className="mt-2"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand hover:bg-brand-dark text-primary-foreground font-semibold"
                  size="lg"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={info.title} className="flex items-start space-x-4">
                  <div className="p-3 bg-brand/10 rounded-lg">
                    <info.icon className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{info.title}</h4>
                    {info.action.startsWith('#') ? (
                      <p className="text-muted-foreground">{info.value}</p>
                    ) : (
                      <a 
                        href={info.action}
                        className="text-muted-foreground hover:text-brand transition-colors"
                      >
                        {info.value}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="card-premium bg-brand/5 border-brand/20">
              <div className="flex items-center mb-4">
                <MessageCircle className="h-6 w-6 text-brand mr-3" />
                <h4 className="font-semibold">Quick Chat on WhatsApp</h4>
              </div>
              <p className="text-muted-foreground mb-4">
                Need immediate assistance? Chat with us on WhatsApp for quick responses 
                and instant support.
              </p>
              <Button 
                className="w-full bg-[#25D366] hover:bg-[#20B358] text-white font-semibold"
                size="lg"
                asChild
              >
                <a 
                  href="https://wa.me/918889223659?text=Hi%20Webbolster%20Team%2C%20I%20want%20to%20discuss%20a%20project!" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            {/* Business Info */}
            <div className="card-premium">
              <div className="flex items-center mb-4">
                <Building className="h-6 w-6 text-brand mr-3" />
                <h4 className="font-semibold">Business Information</h4>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><strong>Company:</strong> webbolster Pvt. Ltd.</p>
                <p><strong>Registration:</strong> MCA Private Limited </p>
                <p><strong>Location:</strong> 209-210 Sapphire Heights, Opposite C-21 Mall, Sch No 54, Indore, Madhya Pradesh 452010</p>
                <p><strong>GST:</strong> Available on request</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
