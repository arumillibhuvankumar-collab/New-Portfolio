import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Wrench, Monitor, Cog, FileText } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "CAD Tools",
      icon: <Wrench className="h-6 w-6" />,
      skills: [
        { name: "CATIA", level: 90 },
        { name: "SolidWorks", level: 85 },
        { name: "NX", level: 80 },
        { name: "AutoCAD 2D/3D", level: 88 }
      ]
    },
    {
      title: "Simulation & Analysis",
      icon: <Monitor className="h-6 w-6" />,
      skills: [
        { name: "ANSYS", level: 85 },
        { name: "MATLAB", level: 75 },
        { name: "FEA Analysis", level: 82 },
        { name: "CFD", level: 70 }
      ]
    },
    {
      title: "Engineering Skills",
      icon: <Cog className="h-6 w-6" />,
      skills: [
        { name: "Product Design", level: 88 },
        { name: "Material Selection", level: 85 },
        { name: "Manufacturing Processes", level: 80 },
        { name: "Quality Control", level: 78 }
      ]
    },
    {
      title: "Office & Documentation",
      icon: <FileText className="h-6 w-6" />,
      skills: [
        { name: "Microsoft Office", level: 90 },
        { name: "Technical Writing", level: 85 },
        { name: "Project Management", level: 75 },
        { name: "Documentation", level: 88 }
      ]
    }
  ];

  const certifications = [
    {
      title: "Master Certificate Course in CAD/CAM",
      institution: "CITD",
      period: "05/07/2023 – 04/01/2024",
      status: "Completed"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary/20">
            Skills & Certifications
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Technical Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-engineering transition-shadow duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-primary text-primary-foreground p-2 rounded-lg">
                    {category.icon}
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {category.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <Progress 
                      value={skill.level} 
                      className="h-2 bg-muted"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Certifications
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="border-border shadow-card hover:shadow-engineering transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-primary font-medium mb-2">
                        {cert.institution}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {cert.period}
                      </p>
                    </div>
                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                      {cert.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;