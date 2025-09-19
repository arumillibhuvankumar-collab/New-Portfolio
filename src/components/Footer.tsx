import { Badge } from "@/components/ui/badge";
import { Heart, Cog } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Cog className="h-6 w-6 text-accent" />
            <h3 className="text-xl font-bold">ABK</h3>
          </div>
          
          <p className="text-lg font-medium mb-2">
            Arumilli Bhuvan Kumar
          </p>
          
          <p className="text-primary-foreground/80 mb-6">
            Mechanical Engineer | CAD & FEA Specialist | Aerospace & Defense Design
          </p>

          <div className="flex justify-center space-x-4 mb-8">
            <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
              DRDO Engineer
            </Badge>
            <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
              CAD Expert
            </Badge>
            <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
              FEA Specialist
            </Badge>
          </div>

          <div className="pt-8 border-t border-white/20">
            <div className="flex items-center justify-center space-x-2 text-primary-foreground/80">
              <span>© {currentYear} Designed & Built with</span>
              <Heart className="h-4 w-4 text-red-400" fill="currentColor" />
              <span>by Arumilli Bhuvan Kumar</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;