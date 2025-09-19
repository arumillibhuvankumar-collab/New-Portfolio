import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Zap, Car, ChevronRight } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Evaluation of Suitable Wire EDM Process Parameters Using AHP & TQLFA",
      category: "Manufacturing Optimization",
      description: "Advanced research project focusing on hybrid optimization of wire EDM machining parameters to achieve superior surface finish, dimensional accuracy, and operational efficiency through innovative analytical approaches.",
      technologies: ["AHP Analysis", "TQLFA", "Wire EDM", "Process Optimization", "Statistical Analysis"],
      outcomes: [
        "Optimized machining parameters for improved surface finish",
        "Enhanced dimensional accuracy by 15%",
        "Reduced manufacturing time and costs",
        "Developed hybrid optimization methodology"
      ],
      icon: <Zap className="h-6 w-6" />,
      status: "Completed",
      redirectLink: 'https://www.ijaresm.com/evaluation-of-suitable-wire-edm-process-parameters-using-ahp-tqlfa'
    },
    {
      title: "Design & Analysis of Automobile Chassis",
      category: "Structural Engineering",
      description: "Comprehensive CAD-based design and finite element analysis of automotive chassis structure, ensuring optimal structural integrity, safety compliance, and weight optimization for modern vehicle requirements.",
      technologies: ["CAD Design", "FEA Analysis", "Structural Optimization", "Material Selection", "Safety Analysis"],
      outcomes: [
        "Achieved 20% weight reduction while maintaining strength",
        "Improved safety factor compliance",
        "Optimized material distribution",
        "Enhanced crash performance characteristics"
      ],
      icon: <Car className="h-6 w-6" />,
      status: "Completed",
      redirectLink: 'https://drive.google.com/file/d/1anVMgZUhAbzTAz4b2dAuACrc23JvhQ-V/view?usp=sharing'
    }
  ];

  const openLink = (link) => {
    window.open(link,'_blank');
  }

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary/20">
            Projects
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Engineering Solutions
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-engineering transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-gradient-primary text-primary-foreground p-3 rounded-lg">
                    {project.icon}
                  </div>
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    {project.status}
                  </Badge>
                </div>
                <div>
                  <Badge variant="outline" className="mb-3 text-primary border-primary/20">
                    {project.category}
                  </Badge>
                  <CardTitle className="text-xl text-foreground leading-tight mb-4">
                    {project.title}
                  </CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Technologies & Methods:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="bg-steel/10 text-steel">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Outcomes:</h4>
                  <ul className="space-y-2">
                    {project.outcomes.map((outcome, outcomeIndex) => (
                      <li key={outcomeIndex} className="flex items-start space-x-3">
                        <ChevronRight className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Button variant="outline" className="w-full group" onClick={() => openLink(project.redirectLink)}>
                    View Details
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Interested in collaborating on engineering projects or discussing innovative solutions?
          </p>
          <Button 
            onClick={() => {
              const element = document.querySelector("#contact");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
          >
            Let's Work Together
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;