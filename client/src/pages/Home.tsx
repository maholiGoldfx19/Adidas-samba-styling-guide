import StylingCard from "@/components/StylingCard";
import { ArrowRight } from "lucide-react";

/**
 * Design Philosophy: Minimalist Luxury
 * - Clean, spacious layouts with generous whitespace
 * - Refined typography with clear visual hierarchy
 * - Asymmetric card placement for visual interest
 * - Subtle interactions and hover effects
 * - Black and off-white color palette
 */

const stylingLooks = [
  {
    title: "Commute",
    subtitle: "Business Casual",
    image: "/images/commute-look.jpg",
    description:
      "Transform your Sambas into a professional statement piece. Pair them with tailored trousers and a structured blazer for a look that bridges the gap between boardroom and street style. This approach proves that sneakers belong everywhere.",
    items: [
      "Tailored high-waisted wool trousers in charcoal gray",
      "Crisp white fitted knit top",
      "Oversized navy blazer",
      "Structured cognac leather crossbody bag",
      "Simple gold jewelry for polish",
    ],
  },
  {
    title: "Workout",
    subtitle: "Athleisure",
    image: "/images/workout-look.jpg",
    description:
      "The Samba meets performance. Designed for the gym but styled for the street, this look combines comfort with contemporary edge. The sneaker's heritage shines through in athletic settings, proving form and function can coexist.",
    items: [
      "Black high-waisted leggings with subtle texture",
      "Fitted black sports bra or tank top",
      "Oversized charcoal Adidas hoodie",
      "Black gym duffel bag",
      "Minimal accessories for clean lines",
    ],
  },
  {
    title: "Chill",
    subtitle: "Weekend Vibes",
    image: "/images/chill-look.jpg",
    description:
      "Relaxed but intentional. This is the Samba at its most accessible—paired with vintage denim and a graphic tee, it becomes the anchor of an effortlessly cool weekend outfit. Comfort meets style without compromise.",
    items: [
      "Relaxed-fit light blue denim jeans",
      "Vintage-style cream graphic t-shirt",
      "Cream wool beanie",
      "Natural canvas tote bag",
      "Simple chain necklace for subtle elegance",
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-sm" />
            <span className="font-semibold text-lg">Adidas Samba</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#looks" className="text-sm font-medium hover:text-accent transition-colors">
              Styling Guide
            </a>
            <a
              href="https://www.adidas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium px-4 py-2 bg-accent text-accent-foreground rounded-sm hover:opacity-90 transition-opacity"
            >
              Shop Now
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-4">
              Styling Guide
            </p>
            <h1 className="text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Three Ways to Style Your Sambas
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              Discover how the iconic Adidas Samba adapts to every moment of your life—from the office to the gym to
              your favorite weekend hangout.
            </p>

            {/* CTA Button */}
            <button className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-sm hover:opacity-90 transition-all duration-300 group">
              <span>Explore Looks</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      {/* Styling Looks Section */}
      <section id="looks" className="py-12 lg:py-20">
        <div className="container">
          {stylingLooks.map((look, index) => (
            <div key={index}>
              <StylingCard
                title={look.title}
                subtitle={look.subtitle}
                image={look.image}
                description={look.description}
                items={look.items}
                index={index}
              />
              {index < stylingLooks.length - 1 && (
                <div className="divider-thin my-12 lg:my-20" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="py-20 lg:py-32 border-t border-border">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Style Your Sambas?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              The Adidas Samba is more than a sneaker—it's a canvas for your personal style. Find your pair today and
              make it your own.
            </p>
            <a
              href="https://www.adidas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-medium rounded-sm hover:opacity-90 transition-all duration-300 group"
            >
              <span>Shop Adidas Samba</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground">
              © 2025 Adidas Samba Styling Guide. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
