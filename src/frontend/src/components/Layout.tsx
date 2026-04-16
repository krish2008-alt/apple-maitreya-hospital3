import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Calendar,
  ExternalLink,
  Instagram,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Doctors", to: "/doctors" },
  { label: "Reviews", to: "/reviews" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus } = useInternetIdentity();
  const location = useLocation();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change - use a ref to track prev path
  const prevPathRef = useRef(location.pathname);
  if (prevPathRef.current !== location.pathname) {
    prevPathRef.current = location.pathname;
    setMobileOpen(false);
  }

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const logoUrl =
    "/assets/generated/apple-maitreya-logo-transparent.dim_200x200.png";
  const hospitalLogoUrl = "/assets/hospital-logo.jpg";

  return (
    <div
      className="grain-overlay min-h-screen flex flex-col"
      style={{ backgroundColor: "#0D0F0E" }}
    >
      {/* Navbar */}
      <header
        data-ocid="nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-nav shadow-elevated" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden ring-1 ring-teal-DEFAULT/40 transition-all duration-300 group-hover:ring-teal-DEFAULT/70 group-hover:shadow-glow">
                <img
                  src={logoUrl}
                  alt="Apple Maitreya Hospital"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML =
                        '<div class="w-full h-full flex items-center justify-center bg-teal-DEFAULT/20 text-teal-DEFAULT font-display font-bold text-lg">A</div>';
                    }
                  }}
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-base md:text-lg text-foreground tracking-tight">
                  Apple Maitreya
                </span>
                <span className="font-body text-xs text-muted-foreground tracking-widest uppercase">
                  Hospital
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-300 ${
                    isActive(link.to)
                      ? "text-teal-DEFAULT"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive(link.to) && (
                    <span className="absolute inset-0 rounded-lg bg-teal-DEFAULT/10 border border-teal-DEFAULT/20" />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="hidden md:flex items-center gap-3">
              {loginStatus === "success" ? (
                <>
                  <Link to="/dashboard">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="font-body text-muted-foreground hover:text-foreground"
                    >
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clear}
                    className="font-body text-muted-foreground hover:text-destructive"
                    data-ocid="logout-btn"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={login}
                  disabled={loginStatus === "logging-in"}
                  className="font-body text-muted-foreground hover:text-foreground"
                  data-ocid="login-btn"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  {loginStatus === "logging-in" ? "Connecting..." : "Login"}
                </Button>
              )}
              <Link to="/book">
                <Button
                  className="btn-glow font-body font-semibold rounded-full px-5 transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                    color: "#0D0F0E",
                  }}
                  data-ocid="book-now-btn"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Now
                </Button>
              </Link>
            </div>

            {/* Mobile menu trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground"
                  data-ocid="mobile-menu-btn"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-80 border-l border-white/10"
                style={{ backgroundColor: "#0D0F0E" }}
              >
                <div className="flex flex-col h-full py-6">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-display font-bold text-xl text-foreground">
                      Apple Maitreya
                    </span>
                  </div>
                  <nav className="flex flex-col gap-2 flex-1">
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={`px-4 py-3 rounded-xl font-body text-base font-medium transition-all duration-300 ${
                          isActive(link.to)
                            ? "bg-teal-DEFAULT/15 text-teal-DEFAULT border border-teal-DEFAULT/20"
                            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                        }`}
                        data-ocid={`mobile-nav-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                    {loginStatus === "success" && (
                      <Link
                        to="/dashboard"
                        className="px-4 py-3 rounded-xl font-body text-base font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-300"
                      >
                        Dashboard
                      </Link>
                    )}
                  </nav>
                  <div className="flex flex-col gap-3 mt-auto pt-6">
                    <Link to="/book" className="w-full">
                      <Button
                        className="w-full btn-glow font-body font-semibold rounded-full"
                        style={{
                          background:
                            "linear-gradient(135deg, #2DD4BF, #0D9488)",
                          color: "#0D0F0E",
                        }}
                        data-ocid="mobile-book-btn"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Book Appointment
                      </Button>
                    </Link>
                    {loginStatus === "success" ? (
                      <Button
                        variant="outline"
                        className="w-full rounded-full border-white/20 font-body"
                        onClick={clear}
                        data-ocid="mobile-logout-btn"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        className="w-full rounded-full border-white/20 font-body"
                        onClick={login}
                        disabled={loginStatus === "logging-in"}
                        data-ocid="mobile-login-btn"
                      >
                        <LogIn className="w-4 h-4 mr-2" />
                        {loginStatus === "logging-in"
                          ? "Connecting..."
                          : "Login with Internet Identity"}
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16 md:pt-20">{children}</main>

      {/* Footer */}
      <footer
        className="border-t border-white/10"
        style={{ backgroundColor: "rgba(13,15,14,0.95)" }}
      >
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-1 ring-teal-DEFAULT/40">
                  <img
                    src={hospitalLogoUrl}
                    alt="Apple Maitreya Hospital Logo"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.src = logoUrl;
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    Apple Maitreya Hospital
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    Healing Through Compassion
                  </p>
                </div>
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 max-w-sm">
                A premier 24-hour private hospital in Surat dedicated to
                delivering world-class healthcare with empathy, precision, and
                trust. Rated 4.3★ by 863+ patients.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/applehospital5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300 text-sm font-body"
                  data-ocid="footer-instagram-1"
                >
                  <Instagram className="w-4 h-4" />
                  @applehospital5
                </a>
                <a
                  href="https://www.instagram.com/applemaitreyahospital"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300 text-sm font-body"
                  data-ocid="footer-instagram-2"
                >
                  <Instagram className="w-4 h-4" />
                  @applemaitreyahospital
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  { label: "About Us", to: "/about" },
                  { label: "Our Services", to: "/services" },
                  { label: "Meet Doctors", to: "/doctors" },
                  { label: "Book Appointment", to: "/book" },
                  { label: "Online Consultation", to: "/consultation" },
                  { label: "Reviews", to: "/reviews" },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="font-body text-sm text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">
                Contact Us
              </h4>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 text-teal-DEFAULT mt-0.5 shrink-0" />
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    5RMJ+6PQ, Udhna Darwaja, Ring Rd, beside Passport Office,
                    Aman Nagar, Surat, Gujarat 395002
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <a
                    href="tel:+912616696000"
                    className="flex items-center gap-3 text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300 font-body text-sm"
                    data-ocid="footer-phone-1"
                  >
                    <Phone className="w-4 h-4 text-teal-DEFAULT shrink-0" />
                    +91-261-6696000 (Main)
                  </a>
                  <a
                    href="tel:+912616696096"
                    className="flex items-center gap-3 text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300 font-body text-sm"
                    data-ocid="footer-phone-2"
                  >
                    <Phone className="w-4 h-4 text-teal-DEFAULT shrink-0" />
                    +91-261-6696096
                  </a>
                  <a
                    href="tel:+912616696097"
                    className="flex items-center gap-3 text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300 font-body text-sm"
                    data-ocid="footer-phone-3"
                  >
                    <Phone className="w-4 h-4 text-teal-DEFAULT shrink-0" />
                    +91-261-6696097
                  </a>
                  <a
                    href="tel:+919727700600"
                    className="flex items-center gap-3 text-muted-foreground hover:text-teal-DEFAULT transition-colors duration-300 font-body text-sm"
                    data-ocid="footer-phone-4"
                  >
                    <Phone className="w-4 h-4 text-teal-DEFAULT shrink-0" />
                    +91 9727 700 600 (Emergency)
                  </a>
                </div>
                <a
                  href="https://maps.google.com/?q=Apple+Maitreya+Hospital+Surat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-teal-DEFAULT hover:text-teal-light transition-colors duration-300 font-body text-sm"
                  data-ocid="footer-map-link"
                >
                  <ExternalLink className="w-3 h-3" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-white/10" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-muted-foreground">
              © {new Date().getFullYear()} Apple Maitreya Hospital. All rights
              reserved.
            </p>
            <p className="font-body text-sm text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-DEFAULT hover:text-teal-light transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
