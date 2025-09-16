import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { heroSlides } from "@/data/placeholder-images";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => {
      if (!isHovered) emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(id);
  }, [emblaApi, isHovered]);

  return (
    <section
      className="relative mt-16 bg-black"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {heroSlides.map((slide, i) => (
            <div className="relative min-w-0 shrink-0 grow-0 basis-full" key={slide.key}>
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-[68vh] w-full object-cover md:h-[80vh]"
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="pointer-events-auto container text-center text-white">
          <h1 className="mx-auto max-w-4xl text-3xl font-extrabold tracking-tight drop-shadow md:text-5xl">
            Building Roads, Powering Mines, and Moving Nations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/90 md:text-base">
            SAKAR Infrastructure NIRMAN Pvt. Ltd. delivers excellence across Road, Mining, and Transport projects with a commitment to quality and safety.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/projects">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Explore Our Projects</Button>
            </Link>
            <Link to="/about">
              <Button className="bg-transparent text-white border border-white/70 hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white transition-colors">About SAKAR</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${selectedIndex === i ? "bg-accent" : "bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
