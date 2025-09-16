import { images } from "@/data/placeholder-images";
import { motion } from "framer-motion";

export default function SakarGroup() {
  return (
    <section className="relative">
      <div className="relative h-72 w-full overflow-hidden rounded-none bg-black md:h-96">
        <img src={images.corporate} alt="Corporate banner" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="container -mt-24 max-w-4xl rounded-xl bg-white/90 p-8 shadow-lg backdrop-blur md:-mt-32"
      >
        <p className="text-sm font-semibold tracking-wide text-accent">Sakar Group</p>
        <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-3xl">
          Sakar Group – Expanding Horizons Beyond Construction
        </h2>
        <p className="mt-3 text-muted-foreground">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas faucibus, ex a fringilla viverra, ipsum nunc viverra dolor, quis tempor sem lacus ac enim. Donec interdum sapien in dignissim cursus.
        </p>
      </motion.div>
    </section>
  );
}
