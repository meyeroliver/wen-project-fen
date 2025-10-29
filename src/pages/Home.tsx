import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Heart, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary via-[hsl(var(--slate-grey))] to-primary/80 text-primary-foreground pt-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Empowering Women in Engineering
            </h1>
            <p className="text-xl md:text-2xl opacity-95 max-w-2xl mx-auto">
              Join a thriving community of women engineers across South Africa
              building the future together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="text-lg px-8"
              >
                <Link to="/events">Engineering Soccer Day 2025</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-primary"
              >
                <Link to="/contact">Join WEN</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              WEN is dedicated to creating a supportive network for women in
              engineering, fostering professional growth, mentorship, and
              collaboration across South Africa. We believe in the power of
              community to transform careers and inspire the next generation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Community</h3>
                <p className="text-muted-foreground">
                  Connect with like-minded professionals and build lasting
                  relationships
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Growth</h3>
                <p className="text-muted-foreground">
                  Access mentorship, training, and opportunities for
                  professional development
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Impact</h3>
                <p className="text-muted-foreground">
                  Make a difference through community initiatives and social
                  responsibility
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ESD Highlight */}
      <section className="py-20 bg-accent/20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                  <Calendar className="inline h-4 w-4 mr-2" />
                  Featured Event
                </div>
                <h2 className="text-4xl md:text-5xl font-bold">
                  Engineering Soccer Day 2025
                </h2>
                <p className="text-lg text-muted-foreground">
                  Join us for our flagship annual event bringing together
                  engineering professionals, students, and industry leaders for
                  a day of networking, competition, and community building.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Multi-company tournament</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Networking opportunities</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Supporting education initiatives</span>
                  </div>
                </div>
                <Button asChild size="lg">
                  <Link to="/events">Learn More</Link>
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] rounded-2xl shadow-2xl flex items-center justify-center">
                  <Calendar className="h-32 w-32 text-white opacity-20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-95">
            Whether you're a student, professional, or industry partner, there's
            a place for you in WEN
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8"
            >
              <Link to="/contact">Get in Touch</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-primary"
            >
              <Link to="/donate">Support WEN</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
