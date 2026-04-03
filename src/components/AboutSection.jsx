import { BookOpen, Briefcase, Users } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h3 className="text-2xl font-semibold">
              Education Researcher Building Meaningful Learning Experiences
            </h3>

            <p className="text-muted-foreground">
              I&apos;m pursuing a Master of Science in Education at Johns
              Hopkins University, with a focus on International Teaching and
              Global Leadership plus Digital Age Teaching and Learning
              Technology.
            </p>

            <p className="text-muted-foreground">
              My background combines education research, teaching assistance,
              student support, financial analysis, and academic writing. Across
              those settings, I care most about helping ideas become clear,
              useful, and accessible for learners.
            </p>

            <p className="text-muted-foreground">
              I especially enjoy work at the intersection of global education,
              program design, and technology-enhanced learning, where research
              can directly improve how students explore futures and engage with
              new opportunities.
            </p>

            <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row lg:justify-start">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>
              <a
                href="/resume.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Research & Analysis
                  </h4>
                  <p className="text-muted-foreground">
                    Education research, literature review, data analysis, and
                    publication support across higher education and learner
                    development topics.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Teaching & Student Support
                  </h4>
                  <p className="text-muted-foreground">
                    Teaching assistant experience shaped by classroom
                    coordination, learner communication, and creating more
                    engaging educational environments.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Program & Content Design
                  </h4>
                  <p className="text-muted-foreground">
                    Academic projects spanning gamified mental health support,
                    global education podcasting, and long-term career
                    exploration programming for students.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
