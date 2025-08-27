import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Clock, Shield } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';

export const HeroSection = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: 'easeOut' }
    });
  }, [controls]);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background Red & Black Layers with Parallax */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute w-[300px] h-[300px] bg-red-500 rounded-full -top-20 -left-20 mix-blend-multiply opacity-30 animate-blob"></div>
        <div className="absolute w-[400px] h-[400px] bg-black rounded-full -bottom-32 -right-32 mix-blend-multiply opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      {/* Main Container */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
        >
          {/* Badge */}
          <Badge 
            variant="secondary" 
            className="mb-6 bg-red-100 text-red-600 border-red-200 font-medium px-4 py-2 animate-bounce"
          >
            ✨ MCA Registered Company in Indore
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-gray-900">
            Building Modern Websites That{' '}
            <span className="bg-gradient-to-r from-red-600 via-red-400 to-red-500 bg-clip-text text-transparent">
              Grow Your Business
            </span>{' '}
            🚀
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            We are a Ministry of Corporate Affairs registered Pvt. Ltd. company helping startups, agencies, and enterprises 
            ship high-performing websites & apps with modern design and cutting-edge technology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
              onClick={() => {
                const section = document.getElementById("contact");
                section?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get Free Proposal
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-gray-900 text-gray-900 hover:bg-gray-100 font-semibold px-8 py-4 text-lg transition-all duration-300"
              onClick={() => {
                const section = document.getElementById("portfolio");
                section?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              See Our Work
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mt-6">
            <div className="flex items-center justify-center space-x-2 text-gray-800">
              <Shield className="h-5 w-5 text-red-600" />
              <span className="font-medium">Registered Pvt. Ltd.</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-800">
              <Clock className="h-5 w-5 text-red-600" />
              <span className="font-medium">On-time Delivery</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-800">
              <CheckCircle className="h-5 w-5 text-red-600" />
              <span className="font-medium">30-Day Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
