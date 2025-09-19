import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cog, Target, Lightbulb } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: <Cog className="h-6 w-6" />,
      title: "Technical Expertise",
      description:
        "Specialized in CAD modeling, FEA analysis, and aerospace component design",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Defense Experience",
      description:
        "1.8 years at DRDO working on critical aerospace and defense projects",
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Innovation Focus",
      description:
        "Passionate about cutting-edge engineering solutions and continuous learning",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 text-primary border-primary/20"
          >
            About Me
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Engineering Excellence Through Innovation
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Bio Content */}
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              A dedicated Mechanical Engineer with 1.8 years of experience in
              aerospace and defense component design, skilled in CAD modeling,
              FEA analysis, and product development. Passionate about mechanical
              design and analysis, seeking to advance expertise through a
              Master's degree to contribute to cutting-edge engineering
              solutions.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I am currently pursuing a Master’s in Computational Science &
              Engineering at the University of Rostock, with a strong foundation
              in numerical methods, high-performance computing, and data-driven
              modeling. My academic focus includes simulation, machine learning,
              and computational mathematics, aiming to solve real-world problems
              in engineering and science.<br></br><br></br> I enjoy collaborating on
              interdisciplinary projects that bridge theory and
              application—especially those involving big data workflows,
              algorithm optimization, or scientific computing infrastructure.
            </p>

            <div className="flex flex-wrap gap-3">
              <Badge
                variant="secondary"
                className="bg-steel text-steel-foreground"
              >
                Aerospace Design
              </Badge>
              <Badge
                variant="secondary"
                className="bg-steel text-steel-foreground"
              >
                Defense Systems
              </Badge>
              <Badge
                variant="secondary"
                className="bg-steel text-steel-foreground"
              >
                CAD Modeling
              </Badge>
              <Badge
                variant="secondary"
                className="bg-steel text-steel-foreground"
              >
                FEA Analysis
              </Badge>
            </div>
          </div>

          {/* Highlights Cards */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="border-border shadow-card hover:shadow-engineering transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-primary text-primary-foreground p-3 rounded-lg">
                      {highlight.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {highlight.description}
                      </p>
                    </div>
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

export default AboutSection;
