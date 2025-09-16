import CareerSection from "@/components/site/CareerSection";

export default function Career() {
  return (
    <main className="mt-16">
      <div className="container py-10">
        <h1 className="text-3xl font-extrabold text-primary">Career</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">We’re always looking for talented people to join our team.</p>
      </div>
      <CareerSection />
    </main>
  );
}
