import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Authenticated, Unauthenticated } from "convex/react";
import { SignOutButton } from "@/components/SignOutButton";
import { SignInForm } from "@/components/SignInForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
export function AppLayout() {
  const { pathname } = useLocation();
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Cars", path: "/cars" },
    { label: "Apartments", path: "/apartments" },
  ];
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">V</span>
                </div>
                <span className="text-2xl font-display font-bold tracking-tight text-primary">VOYA</span>
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-amber-600",
                      pathname === link.path ? "text-amber-600" : "text-slate-600"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Authenticated>
                <div className="flex items-center gap-4">
                  <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary">Dashboard</Link>
                  <SignOutButton />
                </div>
              </Authenticated>
              <Unauthenticated>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-primary text-white hover:bg-primary/90 px-6 rounded-full">
                      Sign In
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[400px] p-8">
                    <div className="mb-6 text-center">
                      <h2 className="text-2xl font-bold text-primary">Welcome to Voya</h2>
                      <p className="text-slate-500 mt-2">Start your premium journey today.</p>
                    </div>
                    <SignInForm />
                  </DialogContent>
                </Dialog>
              </Unauthenticated>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-white border-t py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">V</span>
                </div>
                <span className="text-xl font-bold tracking-tight">VOYA</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Experience the pinnacle of travel luxury. Seamlessly book premium vehicles and exquisite furnished apartments globally.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/cars" className="hover:text-amber-600 transition-colors">Premium Cars</Link></li>
                <li><Link to="/apartments" className="hover:text-amber-600 transition-colors">Luxury Stays</Link></li>
                <li><Link to="/" className="hover:text-amber-600 transition-colors">Special Offers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Help Center</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-slate-500 text-sm mb-4">Join our community for exclusive luxury travel updates.</p>
              <div className="flex gap-2">
                <input className="bg-slate-100 border-none rounded-lg px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-amber-500" placeholder="Email address" />
                <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">Join</Button>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t text-center text-slate-400 text-sm">
            © {new Date().getFullYear()} Voya Rentals. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}