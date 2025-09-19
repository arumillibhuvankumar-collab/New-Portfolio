import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Mail } from "lucide-react";
import mechanicalBg from "@/assets/mechanical-bg.jpg";
import engineerPortrait from "@/assets/bhuvan-portrait.jpg";

const HeroSection = () => {
  const scrollToAbout = () => {
    const element = document.querySelector("#about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    const resumeLink = 'https://drive.google.com/file/d/17mgZFpKaI4g3QaKdNTivF-82JwfPkHL6/view?usp=drive_link '
    window.open(resumeLink, '_blank');
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(33, 66, 122, 0.9), rgba(33, 66, 122, 0.7)), url(${mechanicalBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="block">Arumilli</span>
              <span className="block text-accent">Bhuvan Kumar</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 leading-relaxed">
              Mechanical Engineer | CAD & FEA Specialist | Aerospace & Defense Design
            </p>
            
            <p className="text-lg text-blue-200 mb-10 max-w-2xl">
              Passionate about creating innovative engineering solutions with 1.8 years of experience 
              in aerospace and defense component design at DRDO.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow font-semibold px-8 py-3"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              
              <Button
                onClick={downloadResume}
                variant="outline"
                size="lg"
                // className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-3"
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow font-semibold px-8 py-3" 
              >
                <Download className="mr-2 h-5 w-5" />
                Check Resume
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-engineering border-4 border-white/20 backdrop-blur-sm">
                <img
                  src={engineerPortrait}
                  alt="Arumilli Bhuvan Kumar - Mechanical Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-primary rounded-full opacity-60 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full opacity-40 blur-2xl"></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={scrollToAbout}
            className="text-white/70 hover:text-white transition-colors animate-bounce"
          >
            <ArrowDown className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;