import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Facebook, Instagram, Linkedin, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const cityLeads = [
    {
      city: "Johannesburg",
      lead: "City Lead Name",
      email: "jhb@wen-global.org",
      description: "Gauteng regional chapter",
    },
    {
      city: "Durban",
      lead: "City Lead Name",
      email: "dbn@wen-global.org",
      description: "KwaZulu-Natal regional chapter",
    },
    {
      city: "Cape Town",
      lead: "City Lead Name",
      email: "cpt@wen-global.org",
      description: "Western Cape regional chapter",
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
              <h1 className="text-5xl md:text-6xl font-bold">Get in Touch</h1>
              <p className="text-xl text-muted-foreground">
                We'd love to hear from you. Reach out to learn more or get
                involved with WEN.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="pt-8 space-y-4">
                    <Mail className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">
                      General Inquiries
                    </h3>
                    <p className="text-muted-foreground">
                      For general questions about WEN, membership, or events
                    </p>
                    <a
                      href="mailto:info@wen-global.org"
                      className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      info@wen-global.org
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-8 space-y-4">
                    <Mail className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">Partnerships</h3>
                    <p className="text-muted-foreground">
                      Interested in sponsoring or partnering with WEN
                    </p>
                    <a
                      href="mailto:partnerships@wen-global.org"
                      className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      partnerships@wen-global.org
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Regional Contacts */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold">Regional Chapters</h2>
                <p className="text-lg text-muted-foreground">
                  Connect with your local WEN chapter
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {cityLeads.map((chapter) => (
                  <Card key={chapter.city}>
                    <CardContent className="pt-8 space-y-4">
                      <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center">
                        <MapPin className="h-8 w-8 text-primary-foreground" />
                      </div>
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-semibold">
                          {chapter.city}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {chapter.description}
                        </p>
                        <p className="font-medium">{chapter.lead}</p>
                        <a
                          href={`mailto:${chapter.email}`}
                          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors text-sm"
                        >
                          {chapter.email}
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold">Connect on Social Media</h2>
              <p className="text-lg text-muted-foreground">
                Follow us for updates, events, and community highlights
              </p>

              <div className="flex justify-center gap-8">
                <a
                  href="https://www.linkedin.com/company/wen-global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Linkedin className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium">LinkedIn</span>
                </a>

                <a
                  href="https://www.instagram.com/wen_global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Instagram className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium">Instagram</span>
                </a>

                <a
                  href="https://www.facebook.com/WENGlobal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Facebook className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium">Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* LinkedIn Embed Section */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Latest from LinkedIn</h2>
                <p className="text-muted-foreground">
                  Stay updated with our latest posts and announcements
                </p>
              </div>

              <Card className="p-8">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/20 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <Linkedin className="h-16 w-16 text-primary mx-auto" />
                    <p className="text-muted-foreground">
                      LinkedIn feed integration placeholder
                    </p>
                    <a
                      href="https://www.linkedin.com/company/wen-global"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      Visit our LinkedIn page
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Join CTA */}
        <section className="py-20 bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold">Join the WEN Community</h2>
              <p className="text-xl opacity-95">
                Whether you're an engineering student, professional, or industry
                partner, there's a place for you in our network
              </p>
              <div className="space-y-4">
                <p className="text-lg">
                  Email us at{" "}
                  <a
                    href="mailto:join@wen-global.org"
                    className="font-semibold underline hover:text-accent transition-colors"
                  >
                    join@wen-global.org
                  </a>{" "}
                  to learn more about membership
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
