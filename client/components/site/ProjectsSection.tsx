import { motion } from "framer-motion";
import { images } from "@/data/placeholder-images";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const cards = [
  {
    key: "road",
    title: "Road Projects",
    desc:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus.",
    img: images.road,
    href: "/projects#road",
  },
  {
    key: "mining",
    title: "Mining Projects",
    desc:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Duis et aliquam justo.",
    img: images.mining,
    href: "/projects#mining",
  },
  {
    key: "transport",
    title: "Transport Projects",
    desc:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur luctus, leo quis vehicula tincidunt.",
    img: images.transport,
    href: "/projects#transport",
  },
];

export default function ProjectsSection() {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold tracking-wide text-accent">Our Expertise</p>
          <h2 className="mt-2 text-2xl font-extrabold text-primary md:text-3xl">Projects</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group overflow-hidden rounded-xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-44 w-full overflow-hidden">
                <img src={card.img} alt={card.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-primary">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{card.desc}</p>
                <div className="mt-4">
                  <Link to={card.href}>
                    <Button variant="ghost" className="text-accent hover:bg-accent/10 hover:text-accent">
                      Read More
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
