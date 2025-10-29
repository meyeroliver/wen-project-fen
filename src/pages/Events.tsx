import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Heart, MapPin, Trophy, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Events() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-primary via-[hsl(var(--slate-grey))] to-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-block px-4 py-2 bg-accent text-primary rounded-full text-sm font-semibold">
                Annual Flagship Event
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                Engineering Soccer Day 2025
              </h1>
              <p className="text-xl opacity-95">
                Where engineering excellence meets teamwork and community spirit
              </p>
            </div>
          </div>
        </section>

        {/* Event Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-6">
                <h2 className="text-4xl font-bold">
                  About Engineering Soccer Day
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Engineering Soccer Day (ESD) is WEN's signature annual event
                  that brings together engineering professionals from companies
                  across South Africa for a day of friendly competition,
                  networking, and community building. More than just a
                  tournament, ESD is a celebration of diversity, teamwork, and
                  the engineering profession.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <Calendar className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">When</h3>
                    <p className="text-muted-foreground">
                      Date to be announced
                      <br />
                      2025
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <MapPin className="h-12 w-12 text-primary" />
                    <h3 className="text-2xl font-semibold">Where</h3>
                    <p className="text-muted-foreground">
                      Venue to be announced
                      <br />
                      Johannesburg, South Africa
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Event Highlights */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <h2 className="text-4xl font-bold text-center">
                Event Highlights
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="text-center">
                  <CardContent className="pt-8 space-y-4">
                    <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Trophy className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">
                      Multi-Company Tournament
                    </h3>
                    <p className="text-muted-foreground">
                      Teams from leading engineering firms compete in a friendly
                      soccer tournament
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardContent className="pt-8 space-y-4">
                    <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Users className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">Networking</h3>
                    <p className="text-muted-foreground">
                      Connect with professionals across industries and build
                      lasting relationships
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardContent className="pt-8 space-y-4">
                    <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Heart className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">Social Impact</h3>
                    <p className="text-muted-foreground">
                      Proceeds support education initiatives and community
                      development programs
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Participation */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-6">
                <h2 className="text-4xl font-bold">How to Participate</h2>
                <p className="text-lg text-muted-foreground">
                  There are several ways to be part of Engineering Soccer Day
                  2025
                </p>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-2xl font-semibold mb-4">
                      Team Registration
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Register your company team to compete in the tournament.
                      Teams consist of mixed-gender players from your
                      organization.
                    </p>
                    <Button>Register Your Team</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-2xl font-semibold mb-4">
                      Individual Participation
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Don't have a full team? Join as an individual and we'll
                      match you with other participants.
                    </p>
                    <Button variant="outline">Sign Up as Individual</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-2xl font-semibold mb-4">Volunteer</h3>
                    <p className="text-muted-foreground mb-4">
                      Help make the event a success by volunteering on the day.
                      Great networking opportunity!
                    </p>
                    <Button variant="outline">Volunteer</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Sponsorship */}
        <section className="py-20 bg-gradient-to-br from-primary to-[hsl(var(--slate-grey))] text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold">Become a Sponsor</h2>
              <p className="text-xl opacity-95">
                Partner with WEN to support women in engineering and gain
                visibility among leading professionals and companies in South
                Africa
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/sponsors">View Sponsorship Packages</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
                >
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Past Events */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold">Past Events</h2>
              <p className="text-lg text-muted-foreground">
                View highlights from previous Engineering Soccer Days
              </p>
              <Button asChild size="lg" variant="outline">
                <Link to="/gallery">Visit Gallery</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
