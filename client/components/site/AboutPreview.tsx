import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { images } from "@/data/placeholder-images";
import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
    <section className="container py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="overflow-hidden rounded-xl shadow-lg"
        >
          <img src={images.road} alt="Construction site" className="h-80 w-full object-cover md:h-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold tracking-wide text-accent">About Us</p>
          <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-3xl">
            SAKAR Infrastructure NIRMAN Pvt. Ltd.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac neque sed nisl aliquet faucibus. Sed id lectus vitae augue ultricies vulputate. Aenean condimentum, nisl a varius rhoncus, nulla nulla aliquet lacus, sed posuere ex elit vitae nisl.
          </p>
          <div className="mt-6">
            <Link to="/about">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Learn More</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
