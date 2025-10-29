import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, GraduationCap, Heart, Users } from "lucide-react";

export default function Donate() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-accent/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Heart className="h-16 w-16 text-primary mx-auto" />
              <h1 className="text-5xl md:text-6xl font-bold">Support WEN</h1>
              <p className="text-xl text-muted-foreground">
                Help us empower women in engineering across South Africa
              </p>
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Your Impact</h2>
                <p className="text-lg text-muted-foreground">
                  Every contribution helps us create opportunities and support
                  women in engineering
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardContent className="pt-8 text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                      <GraduationCap className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Education</h3>
                    <p className="text-muted-foreground">
                      Fund scholarships and educational programs for aspiring
                      women engineers
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-8 text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Community</h3>
                    <p className="text-muted-foreground">
                      Support networking events, workshops, and mentorship
                      programs
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-8 text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Growth</h3>
                    <p className="text-muted-foreground">
                      Enable us to expand to more cities and reach more women
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Donation Details */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">How to Donate</h2>
                <p className="text-lg text-muted-foreground">
                  Make a direct contribution via EFT to support WEN's mission
                </p>
              </div>

              <Card className="border-2 border-primary">
                <CardContent className="pt-8 space-y-6">
                  <h3 className="text-2xl font-semibold text-center">
                    Banking Details
                  </h3>

                  <div className="space-y-4 bg-accent/30 p-6 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Bank Name
                        </p>
                        <p className="font-semibold">To be provided</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Account Name
                        </p>
                        <p className="font-semibold">
                          Women's Engineering Network
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Account Number
                        </p>
                        <p className="font-semibold">To be provided</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Branch Code
                        </p>
                        <p className="font-semibold">To be provided</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-sm text-muted-foreground">
                          Reference
                        </p>
                        <p className="font-semibold">
                          Your Name / Company Name
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-primary/5 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Please use your name or company name as the payment
                      reference so we can acknowledge your contribution and
                      provide a receipt if needed.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center space-y-4">
                <p className="text-muted-foreground">
                  For sponsorship packages and corporate partnerships, please
                  visit our sponsors page or contact us directly.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/sponsors"
                    className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    View Sponsorship Options
                  </a>
                  <a
                    href="mailto:donations@wen-global.org"
                    className="inline-flex items-center justify-center px-6 py-3 border border-input rounded-lg hover:bg-accent transition-colors"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tax Benefits */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl font-bold text-center">
                Recognition & Receipts
              </h2>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground">
                    All donations are gratefully acknowledged. We provide
                    donation receipts for your records upon request. Corporate
                    donors and sponsors receive additional recognition benefits
                    including:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>
                        Logo placement on our website and event materials
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Recognition on social media platforms</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Acknowledgment at WEN events</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>
                        Annual impact reports showing how your contribution made
                        a difference
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Thank You */}
        <section className="py-20 bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Heart className="h-16 w-16 mx-auto" />
              <h2 className="text-4xl font-bold">Thank You</h2>
              <p className="text-xl opacity-95">
                Your support enables us to continue empowering women in
                engineering, creating opportunities, and building a more
                inclusive future for the profession.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
