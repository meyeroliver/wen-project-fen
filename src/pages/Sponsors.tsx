import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Building2, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Sponsors = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-accent/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold">
                Our Sponsors & Partners
              </h1>
              <p className="text-xl text-muted-foreground">
                Thank you to the organizations supporting women in engineering
              </p>
            </div>
          </div>
        </section>

        {/* Current Sponsors */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-16">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Platinum Partners</h2>
                <p className="text-muted-foreground">
                  Our highest tier of support
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="p-8">
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/20 rounded-lg flex items-center justify-center">
                      <Building2 className="h-16 w-16 text-muted-foreground" />
                    </div>
                  </Card>
                ))}
              </div>

              <div className="text-center space-y-4 pt-8">
                <h2 className="text-3xl font-bold">Gold Partners</h2>
                <p className="text-muted-foreground">Supporting our mission</p>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/20 rounded-lg flex items-center justify-center">
                      <Building2 className="h-12 w-12 text-muted-foreground" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Partnership Benefits */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Partnership Benefits</h2>
                <p className="text-lg text-muted-foreground">
                  Why partner with WEN?
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <Award className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">Brand Visibility</h3>
                    <p className="text-muted-foreground">
                      Showcase your commitment to diversity and inclusion to a
                      targeted audience of engineering professionals across
                      South Africa
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <Users className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">Talent Access</h3>
                    <p className="text-muted-foreground">
                      Connect with talented women engineers for recruitment and
                      engagement opportunities
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <TrendingUp className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">
                      Industry Leadership
                    </h3>
                    <p className="text-muted-foreground">
                      Position your organization as a leader in supporting women
                      in STEM fields
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <Building2 className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">Networking</h3>
                    <p className="text-muted-foreground">
                      Exclusive access to WEN events, workshops, and networking
                      sessions
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Sponsorship Tiers */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Sponsorship Packages</h2>
                <p className="text-lg text-muted-foreground">
                  Choose the partnership level that's right for your
                  organization
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="border-2 border-primary">
                  <CardContent className="pt-8 space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-primary">
                        Platinum
                      </h3>
                      <p className="text-muted-foreground mt-2">
                        Premium partnership
                      </p>
                    </div>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Logo on all event materials</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Speaking opportunities</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Exclusive networking access</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Social media features</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Website homepage placement</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardContent className="pt-8 space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold">Gold</h3>
                      <p className="text-muted-foreground mt-2">
                        Standard partnership
                      </p>
                    </div>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Logo on event materials</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Event booth space</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Social media mentions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Website listing</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardContent className="pt-8 space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold">Silver</h3>
                      <p className="text-muted-foreground mt-2">
                        Entry partnership
                      </p>
                    </div>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Logo recognition</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Event attendance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Website listing</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold">Become a Partner</h2>
              <p className="text-xl opacity-95">
                Join leading organizations in supporting women in engineering
                across South Africa
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/contact">Get in Touch</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
                >
                  <a href="mailto:partnerships@wen-global.org">Email Us</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Sponsors;
