import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="GLOBALTAX"
          navItems={[
            {
              name: "Servicii",
              href: "#platform"
            },
            {
              name: "Cum funcționează",
              href: "#process"
            },
            {
              name: "Despre noi",
              href: "#work"
            },
            {
              name: "Întrebări frecvente",
              href: "#faq-lime-accordion-1"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Verifică taxele",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Cum funcționează",
            href: "#process"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="GLOBALTAX"
          note="Servicii profesionale de consultanță fiscală și recuperare impozit din Germania pentru cetățenii români. Taxele tale. Banii tăi. Înapoi la tine."
          columns={[
            {
              title: "Navigare",
              links: [
                {
                  text: "Acasă",
                  href: "#home"
                },
                {
                  text: "Servicii",
                  href: "#platform"
                },
                {
                  text: "Cum funcționează",
                  href: "#process"
                }
              ]
            },
            {
              title: "Companie",
              links: [
                {
                  text: "Întrebări frecvente",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            }
          ]}
          copyright="© 2026 GLOBALTAX. Toate drepturile rezervate."
          legal="Politică de confidențialitate, Termeni și condiții, GDPR"
        />
      </footer>
    </div>
  );
}
