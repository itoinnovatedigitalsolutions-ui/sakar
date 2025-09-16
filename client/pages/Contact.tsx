import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!name.trim() || !email.trim()) {
      alert("Please provide your name and email.");
      return;
    }

    // Simulate submit (would send to API in real app)
    setSubmitted(true);

    // Clear fields
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");

    // Hide message after some time
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <main className="container mt-24 mb-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold text-primary">Contact Us</h1>
        <p className="mt-2 text-muted-foreground">Have a project or question? Send us your details and we will contact you.</p>

        {submitted && (
          <div className="mt-6 rounded-lg border border-accent/20 bg-accent/5 p-4 text-accent">
            <div className="flex items-start gap-3">
              <Check className="h-6 w-6 flex-shrink-0" />
              <div>
                <p className="font-semibold">Details submitted</p>
                <p className="text-sm text-muted-foreground">Thank you — we will contact you shortly.</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div className="grid gap-2 md:grid-cols-2">
            <label className="flex flex-col">
              <span className="text-sm font-medium text-primary">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
                placeholder="Your full name"
                required
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium text-primary">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
                placeholder="your@email.com"
                required
              />
            </label>
          </div>

          <label className="flex flex-col">
            <span className="text-sm font-medium text-primary">Phone</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60"
              placeholder="+91-"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium text-primary">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 min-h-[140px] rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent/60 resize-vertical"
              placeholder="Describe your project or inquiry"
            />
          </label>

          <div className="mt-2">
            <Button type="submit" className="bg-accent text-accent-foreground">Contact</Button>
          </div>
        </form>
      </div>
    </main>
  );
}
