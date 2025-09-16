import { Link } from "react-router-dom";
import { Facebook, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-primary/5">
      <div className="container grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded bg-accent" aria-hidden />
            <div className="text-lg font-extrabold text-primary">SAKAR Infrastructure</div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec dui sit amet mauris efficitur sagittis.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-primary">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-accent" to="/">Home</Link></li>
            <li><Link className="hover:text-accent" to="/about">About Us</Link></li>
            <li><Link className="hover:text-accent" to="/projects">Projects</Link></li>
            <li><Link className="hover:text-accent" to="/sakar">Sakar Group</Link></li>
            <li><Link className="hover:text-accent" to="/career">Career</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-primary">Contact</h4>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            <li>Phone: +91-00000 00000</li>
            <li>Email: info@sakarinfrastructure.com</li>
            <li>Address: 123 Corporate Park, City, State</li>
          </ul>
          <div className="mt-4 flex items-center gap-3 text-primary">
            <a href="#" aria-label="Facebook" className="hover:text-accent"><Facebook size={18} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-accent"><Twitter size={18} /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-accent"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SAKAR Infrastructure NIRMAN Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
