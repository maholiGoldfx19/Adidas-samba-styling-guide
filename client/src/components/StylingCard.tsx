import { ChevronRight } from "lucide-react";
import { useState } from "react";

interface StylingCardProps {
  title: string;
  subtitle: string;
  image: string;
  description: string;
  items: string[];
  index: number;
}

export default function StylingCard({
  title,
  subtitle,
  image,
  description,
  items,
  index,
}: StylingCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Alternate layout: odd indices on left, even on right
  const isLeftLayout = index % 2 === 0;

  return (
    <div
      className={`flex flex-col ${
        isLeftLayout ? "lg:flex-row" : "lg:flex-row-reverse"
      } gap-8 lg:gap-12 items-center py-12 lg:py-20`}
    >
      {/* Image Section */}
      <div className="w-full lg:w-1/2 flex-shrink-0">
        <div className="relative overflow-hidden rounded-lg card-luxury">
          <img
            src={image}
            alt={title}
            className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Content Section */}
      <div className={`w-full lg:w-1/2 flex flex-col ${isLeftLayout ? "lg:pr-8" : "lg:pl-8"}`}>
        <div className="mb-6">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-2">
            Look {index + 1}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground font-medium">{subtitle}</p>
        </div>

        <div className="divider-thin my-6" />

        <p className="text-base text-foreground leading-relaxed mb-8">
          {description}
        </p>

        {/* Styling Items */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-4">
            Key Pieces
          </h3>
          <ul className="space-y-3">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-accent mt-1.5 flex-shrink-0">•</span>
                <span className="text-sm text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable Details */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all duration-300 group"
        >
          <span className="text-sm uppercase tracking-widest">
            {isExpanded ? "Show Less" : "Learn More"}
          </span>
          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        {isExpanded && (
          <div className="mt-6 p-6 bg-secondary rounded-lg border border-border animate-in fade-in slide-in-from-top-2 duration-300">
            <h4 className="font-semibold text-foreground mb-3">Styling Tips</h4>
            <p className="text-sm text-foreground leading-relaxed">
              The Adidas Samba's versatility shines in this look. Its clean lines and classic silhouette complement
              both professional and casual settings. Pair with quality basics and let the sneaker anchor your outfit.
              The black and white colorway ensures it works with virtually any color palette.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
