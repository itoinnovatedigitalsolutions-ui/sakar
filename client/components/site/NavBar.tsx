import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isAboutActive = location.pathname.startsWith("/about");
  const isProjectsActive = location.pathname.startsWith("/projects");
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/30 bg-primary/95 text-primary-foreground backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded bg-accent" aria-hidden />
          <span className="text-lg font-extrabold tracking-wide">
            SAKAR Infrastructure NIRMAN Pvt. Ltd.
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={({ isActive }) => `text-sm font-medium hover:text-accent ${isActive ? "text-accent" : "text-primary-foreground"}`}>
            Home
          </NavLink>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className={`text-sm font-medium hover:text-accent ${isAboutActive ? "text-accent" : "text-primary-foreground"} bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 py-1`}>About Us</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col w-[320px] gap-2 p-4">
                    <li>
                      <NavLink to="/about#directors" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Director’s Message
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/about#personnel" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Key Personnel
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/about#mission" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Mission & Vision
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/about#journey" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Journey So Far
                      </NavLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className={`text-sm font-medium hover:text-accent ${isProjectsActive ? "text-accent" : "text-primary-foreground"} bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 py-1`}>Projects</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col w-[320px] gap-2 p-4">
                    <li>
                      <NavLink to="/projects/road" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Road
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/projects/mining" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Mining
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/projects/transport" className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground">
                        Transport
                      </NavLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <NavLink to="/sakar" className={({ isActive }) => `text-sm font-medium hover:text-accent ${isActive ? "text-accent" : "text-primary-foreground"}`}>
            Sakar Group
          </NavLink>
          <NavLink to="/career" className={({ isActive }) => `text-sm font-medium hover:text-accent ${isActive ? "text-accent" : "text-primary-foreground"}`}>
            Career
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `text-sm font-medium hover:text-accent ${isActive ? "text-accent" : "text-primary-foreground"}`}>
            Contact Us
          </NavLink>
        </nav>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="mt-8 flex flex-col gap-4">
                <NavLink onClick={() => setOpen(false)} to="/" className="text-base font-semibold">
                  Home
                </NavLink>
                <div>
                  <div className="text-sm uppercase text-muted-foreground">About Us</div>
                  <div className="mt-2 flex flex-col gap-2">
                    <NavLink onClick={() => setOpen(false)} to="/about#directors" className="hover:text-accent">Director’s Message</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/about#personnel" className="hover:text-accent">Key Personnel</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/about#mission" className="hover:text-accent">Mission & Vision</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/about#journey" className="hover:text-accent">Journey So Far</NavLink>
                  </div>
                </div>
                <div>
                  <div className="text-sm uppercase text-muted-foreground">Projects</div>
                  <div className="mt-2 flex flex-col gap-2">
                    <NavLink onClick={() => setOpen(false)} to="/projects/road" className="hover:text-accent">Road</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/projects/mining" className="hover:text-accent">Mining</NavLink>
                    <NavLink onClick={() => setOpen(false)} to="/projects/transport" className="hover:text-accent">Transport</NavLink>
                  </div>
                </div>
                <NavLink onClick={() => setOpen(false)} to="/sakar" className="text-base font-semibold">
                  Sakar Group
                </NavLink>
                <NavLink onClick={() => setOpen(false)} to="/career" className="text-base font-semibold">
                  Career
                </NavLink>
                <NavLink onClick={() => setOpen(false)} to="/contact" className="text-base font-semibold">
                  Contact
                </NavLink>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
