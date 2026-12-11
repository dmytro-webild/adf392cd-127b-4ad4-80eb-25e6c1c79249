import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Soggy Doggy Mobile Pet Wash & Training"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "What We Do",
              href: "#gallery"
            },
            {
              name: "Experience",
              href: "#metrics-tray-counters"
            },
            {
              name: "Reviews",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Book a Wash",
            href: "#statement-dark-panel-board-1"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Soggy Doggy Mobile Pet Wash"
          wordmark="Soggy Doggy"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "What We Do Gallery",
                  href: "#gallery"
                },
                {
                  text: "Customer Reviews",
                  href: "#customers"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Mobile Bath & Blow-Dry",
                  href: "#services"
                },
                {
                  text: "Full Groom & Haircut",
                  href: "#services"
                },
                {
                  text: "Nail & Ear Care",
                  href: "#services"
                },
                {
                  text: "Puppy Wash & Training",
                  href: "#services"
                }
              ]
            },
            {
              title: "Info & FAQ",
              links: [
                {
                  text: "Why Go Mobile?",
                  href: "#about"
                },
                {
                  text: "Albuquerque Coverage",
                  href: "#metrics-tray-counters"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Schedule Driveway Visit",
                  href: "#statement-dark-panel-board-1"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Call +15055966798",
                  href: "tel:+15055966798"
                },
                {
                  text: "info@soggydoggymobile.com",
                  href: "mailto:info@soggydoggymobile.com"
                },
                {
                  text: "Albuquerque, NM",
                  href: "#statement-dark-panel-board-1"
                },
                {
                  text: "Tue-Sat: 10:00 AM - 5:00 PM",
                  href: "#statement-dark-panel-board-1"
                },
                {
                  text: "Closed Sun & Mon",
                  href: "#statement-dark-panel-board-1"
                }
              ]
            }
          ]}
          copyright="© 2026 Soggy Doggy Mobile Pet Wash & Training. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
