import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";

export default function Gallery() {
  // Placeholder gallery items - these will be replaced with real images
  const galleryItems = [
    { id: 1, title: "Engineering Soccer Day 2024", category: "Events" },
    { id: 2, title: "WEN Networking Evening", category: "Networking" },
    { id: 3, title: "Mentorship Program Launch", category: "Programs" },
    { id: 4, title: "Industry Panel Discussion", category: "Events" },
    { id: 5, title: "Community Outreach", category: "Community" },
    { id: 6, title: "Annual Gala Dinner", category: "Events" },
    { id: 7, title: "Workshop Series", category: "Programs" },
    { id: 8, title: "Team Building Activities", category: "Community" },
    { id: 9, title: "Leadership Summit", category: "Events" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-accent/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold">Gallery</h1>
              <p className="text-xl text-muted-foreground">
                Moments from our community events, workshops, and celebrations
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6">
              {galleryItems.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="relative aspect-square bg-gradient-to-br from-primary/20 to-accent/40 flex items-center justify-center">
                    <div className="text-center space-y-2 p-6">
                      <p className="text-sm font-semibold text-primary">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                    </div>
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors"></div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-20 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">
                Event Categories
              </h2>
              <div className="grid md:grid-cols-4 gap-6">
                {["Events", "Networking", "Programs", "Community"].map(
                  (category) => (
                    <Card
                      key={category}
                      className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
                    >
                      <h3 className="font-semibold text-lg">{category}</h3>
                    </Card>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Upload CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center space-y-6 p-12 border-2 border-dashed border-border rounded-2xl">
              <h2 className="text-3xl font-bold">Share Your Moments</h2>
              <p className="text-lg text-muted-foreground">
                Have photos from WEN events? We'd love to feature them in our
                gallery!
              </p>
              <p className="text-sm text-muted-foreground">
                Contact us to contribute to the WEN community gallery
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
