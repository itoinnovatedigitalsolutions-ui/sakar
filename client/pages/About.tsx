export default function About() {
  return (
    <main className="container mt-20 space-y-16 py-8">
      <section>
        <h1 className="text-3xl font-extrabold text-primary">About Us</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sit amet diam at ipsum tincidunt posuere. Nulla facilisi. Integer non dui at orci tempor pretium.
        </p>
      </section>

      <section id="directors">
        <h2 className="text-2xl font-bold text-primary">Director’s Message</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.</p>
      </section>

      <section id="personnel">
        <h2 className="text-2xl font-bold text-primary">Key Personnel</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam erat volutpat. Donec nec imperdiet enim.</p>
      </section>

      <section id="mission">
        <h2 className="text-2xl font-bold text-primary">Mission & Vision</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
      </section>

      <section id="journey">
        <h2 className="text-2xl font-bold text-primary">Journey So Far</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse rutrum, orci ut congue sagittis, erat arcu consequat ex, sed varius erat nisl vitae quam.</p>
      </section>
    </main>
  );
}
