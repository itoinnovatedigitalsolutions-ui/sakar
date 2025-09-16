import { images } from "@/data/placeholder-images";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function CareerSection() {
  return (
    <section className="relative mt-16">
      <div className="relative h-[360px] w-full overflow-hidden md:h-[460px]">
        <img
          src={images.career}
          alt="Career at SAKAR"
          className="h-full w-full animate-zoom-in object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container text-center text-white">
            <h2 className="text-2xl font-extrabold md:text-3xl">
              Join Our Team at SAKAR Infrastructure NIRMAN Pvt. Ltd.
            </h2>
            <p className="mt-3 text-white/90">
              Build Your Career, Build the Future.
            </p>
            <div className="mt-6">
              <Link to="/career">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                  View Openings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
