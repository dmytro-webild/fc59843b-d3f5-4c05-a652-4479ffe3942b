import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import ProcessParticleGate from "@/components/sections/features/ProcessParticleGate";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="finance"
      />

      <LoaderNotchSplit
        brand="GLOBALTAX"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Consultanță fiscală"
          title="Ai muncit în Germania?"
          description="Globaltax te ajută să verifici dacă ai dreptul la rambursarea impozitului din Germania. Simplu, transparent și profesionist."
          primaryButton={{
            text: "Verifică acum",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Cum funcționează",
            href: "#process"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Serviciile noastre"
          title="Soluții dedicate pentru românii din Germania"
          description="Gestionăm procesul fiscal cu rigoare și profesionalism."
          items={[
            {
              label: "Rambursare",
              title: "Recuperare impozit Germania",
              description: "Expertiză completă în calcularea și rambursarea taxelor pe venit achitate în Germania.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-view-pen-notebook-calculator-potted-plant-wooden-background_23-2147879891.jpg",
              imageAlt: "High angle view of pen; notebook; calculator and potted plant on wooden background",
              cta: {
                text: "Solicită consultanță",
                href: "#contact"
              }
            },
            {
              label: "Verificare",
              title: "Analiză documente fiscale",
              description: "Verificarea riguroasă a fișelor de venit și a altor acte necesare pentru dosar.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-succulent-plant-with-desk-accessories_23-2148223262.jpg",
              imageAlt: "Front view succulent plant with desk accessories",
              cta: {
                text: "Verifică acte",
                href: "#contact"
              }
            },
            {
              label: "Asistență",
              title: "Asistență proces rambursare",
              description: "Suport dedicat pe durata întregului proces de recuperare a impozitului.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-elements-composition-with-smartphone_23-2147985115.jpg",
              imageAlt: "Business elements composition with smartphone",
              cta: {
                text: "Cere asistență",
                href: "#contact"
              }
            },
            {
              label: "Consultanță",
              title: "Consultanță fiscală români",
              description: "Ghidaj clar în limba română pentru clarificarea drepturilor fiscale din Germania.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-modern-office-buildings_1359-652.jpg",
              imageAlt: "Close-Up Of Modern Office Buildings",
              cta: {
                text: "Vorbește cu noi",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessParticleGate" data-webild-section-id="ProcessParticleGate-1" data-section="process" data-scene>
        <ProcessParticleGate
          label="Cum funcționează"
          title="Recuperăm împreună ceea ce ți se cuvine"
          items={[
            {
              title: "1. Completezi formularul",
              description: "Ne oferi datele despre perioada lucrată în Germania și documentele fiscale pe care le deții."
            },
            {
              title: "2. Analizăm documentele",
              description: "Verificăm gratuit actele și îți comunicăm pașii necesari pentru dosarul tău de rambursare."
            },
            {
              title: "3. Asistență în recuperare",
              description: "Depunem cererea la organul fiscal german și urmărim evoluția dosarului până la finalizare."
            }
          ]}
          scanLabel="Dosar fiscal verificat"
          scanMeta="Status: În procesare"
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Experiența clienților"
          quote="Am primit consultanță clară în limba română și am recuperat taxele din Germania fără bătăi de cap."
          name="Irina Popescu"
          role="Client din Germania"
          company="Stuttgart"
          avatarSrc="https://img.b2bpic.net/free-photo/woman-talking-video-call-decorated-kitchen-home_482257-16862.jpg"
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="De ce Globaltax?"
          title="Alegerea sigură pentru taxele tale"
          description="Oferim consultanță fiscală transparentă și asistență completă în limba română pentru recuperarea impozitului din Germania."
          items={[
            {
              value: 100,
              suffix: "%",
              label: "Asistență în limba română"
            },
            {
              value: 3,
              suffix: " pași",
              label: "Proces simplu și clar"
            },
            {
              value: 0,
              suffix: " euro",
              label: "Comisioane ascunse"
            },
            {
              value: 100,
              suffix: "%",
              label: "Comunicare transparentă"
            }
          ]}
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Întrebări frecvente"
          title="Tot ce trebuie să știi"
          description="Răspunsuri transparente la cele mai frecvente întrebări legate de impozitul din Germania."
          contactLabel="Ai alte întrebări?"
          contactTitle="Discută direct cu un consultant fiscal senior Globaltax."
          contactButton={{
            text: "Contactează-ne",
            href: "#contact"
          }}
          items={[
            {
              title: "Cine are dreptul la rambursarea impozitului din Germania?",
              description: "Orice persoană care a lucrat legal în Germania și căreia i s-a reținut impozit pe venit poate depune o declarație pentru evaluarea dreptului de rambursare."
            },
            {
              title: "Ce documente sunt necesare pentru începerea dosarului?",
              description: "Documentul principal este fișa fiscală anuală Lohnsteuerbescheinigung sau ultimul fluturaș de salariu din fiecare an lucrat, alături de o copie a actului de identitate."
            },
            {
              title: "Cât durează procesarea dosarului la autoritățile germane?",
              description: "Timpul de procesare depinde exclusiv de oficiul fiscal german Finanzamt competent și variază de obicei între 2 și 6 luni de la depunerea documentației."
            },
            {
              title: "Care sunt onorariile pentru serviciile Globaltax?",
              description: "Costurile sunt stabilite transparent de la început în funcție de complexitatea dosarului tău, fără comisioane ascunse pe parcursul procedurii."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Contact"
          title="Intră în legătură cu consultanții GLOBALTAX"
          description="Completează formularul sau scrie-ne pentru o analiză a dosarului tău fiscal."
          itemsTitle="Pașii următori"
          items={[
            "Preluăm solicitarea în maxim 24 de ore",
            "Purtăm o discuție despre dosarul tău",
            "Stabilim pașii pentru recuperarea taxelor"
          ]}
          note="Consultație 100% în limba română"
          topics={[
            "Recuperare impozit",
            "Verificare documente",
            "Asistență dosar",
            "Alte întrebări"
          ]}
          submitText="Trimite solicitarea"
          labels={{
            name: "Nume și prenume",
            role: "Anii lucrați în Germania",
            phone: "Număr de telefon",
            email: "Adresă de email",
            company: "Orașul de reședință",
            topic: "Subiectul consultanței"
          }}
          placeholders={{
            name: "Ex: Alexandru Ionescu",
            role: "Ex: 2023 - 2026",
            phone: "Ex: ",
            email: "contact@globaltax.ro",
            company: "Ex: București",
            topic: "Selectează motivul contactului"
          }}
          successText="Îți mulțumim! Un consultant GLOBALTAX te va contacta în cel mai scurt timp."
          recipientEmail="behmu2003@gmail.com"
        />
      </div>
    </>
  );
}
