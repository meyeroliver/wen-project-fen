import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin } from "lucide-react";

export default function About() {
  const leadership = [
    {
      name: "Leadership Team",
      role: "WEN Executive Committee",
      region: "National",
      linkedin: "#",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-accent/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold">About WEN</h1>
              <p className="text-xl text-muted-foreground">
                Building a vibrant community of women engineers across South
                Africa
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Our Story</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The Women's Engineering Network (WEN) was founded with a
                  vision to create a supportive, empowering space for women in
                  engineering across South Africa. What began as a small group
                  of passionate professionals has grown into a thriving national
                  network with regional chapters in Johannesburg, Durban, and
                  Cape Town.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We recognized the unique challenges women face in engineering
                  fields and set out to create a community that provides
                  mentorship, professional development opportunities, and a
                  platform for collaboration and growth.
                </p>
              </div>

              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower women in engineering through community, mentorship,
                  and professional growth opportunities while promoting
                  diversity and excellence in the engineering profession.
                </p>
              </div>

              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Our Objectives</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="pt-6 space-y-3">
                      <h3 className="text-xl font-semibold">
                        Professional Development
                      </h3>
                      <p className="text-muted-foreground">
                        Provide access to training, workshops, and mentorship
                        programs that accelerate career growth
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 space-y-3">
                      <h3 className="text-xl font-semibold">
                        Community Building
                      </h3>
                      <p className="text-muted-foreground">
                        Foster meaningful connections between women engineers
                        across industries and experience levels
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 space-y-3">
                      <h3 className="text-xl font-semibold">
                        Industry Engagement
                      </h3>
                      <p className="text-muted-foreground">
                        Partner with companies and organizations to create
                        opportunities and drive change
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6 space-y-3">
                      <h3 className="text-xl font-semibold">Social Impact</h3>
                      <p className="text-muted-foreground">
                        Support education initiatives and community programs
                        that inspire the next generation
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Our Leadership</h2>
                <p className="text-lg text-muted-foreground">
                  Meet the dedicated professionals leading WEN's mission across
                  South Africa
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {leadership.map((leader, index) => (
                  <Card key={index} className="text-center">
                    <CardContent className="pt-8 space-y-4">
                      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] rounded-full"></div>
                      <div>
                        <h3 className="text-xl font-semibold">{leader.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {leader.role}
                        </p>
                        <p className="text-sm text-primary font-medium">
                          {leader.region}
                        </p>
                      </div>
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                      >
                        <Linkedin className="h-5 w-5" />
                        <span className="text-sm">Connect</span>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Regional Chapters */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Regional Chapters</h2>
                <p className="text-lg text-muted-foreground">
                  WEN operates across three major cities in South Africa
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-3 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    JHB
                  </div>
                  <h3 className="text-xl font-semibold">Johannesburg</h3>
                  <p className="text-muted-foreground">
                    Economic hub and largest chapter
                  </p>
                </div>
                <div className="space-y-3 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    DBN
                  </div>
                  <h3 className="text-xl font-semibold">Durban</h3>
                  <p className="text-muted-foreground">
                    Coastal connections and industry
                  </p>
                </div>
                <div className="space-y-3 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    CPT
                  </div>
                  <h3 className="text-xl font-semibold">Cape Town</h3>
                  <p className="text-muted-foreground">
                    Innovation and technology focus
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
