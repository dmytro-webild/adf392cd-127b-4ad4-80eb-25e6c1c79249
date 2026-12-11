import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Soggy Doggy"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Albuquerque Mobile Pet Wash"
          title="Professional grooming brought right to your driveway"
          description="We park outside your home with a fully equipped mobile unit, giving your dog a calm, safe wash."
          primaryButton={{
            text: "Call +15055966798",
            href: "tel:+15055966798"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/smiley-dog-staying-peaceful-car-trunk_23-2148699891.jpg"
          imageAlt="dog sitting in car trunk"
          introDelay={1.2}
          kpis={[
            {
              label: "Dogs washed",
              value: "500+",
              delta: "Local",
              trend: [
                50,
                100,
                200,
                350,
                500
              ]
            },
            {
              label: "Self-contained van",
              value: "100%",
              delta: "Ready"
            },
            {
              label: "Local experience",
              value: "10+ yrs",
              trend: [
                2,
                4,
                6,
                8,
                10
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="We bring custom, one-on-one pet care right to your driveway in Albuquerque, eliminating loud waiting rooms, stressful car rides, and crate time."
          items={[
            {
              icon: "Truck",
              title: "Right to your door",
              description: "We perform complete bath and grooming services steps from your front door."
            },
            {
              icon: "Heart",
              title: "Zero crate anxiety",
              description: "Your pet receives personal 1-on-1 attention without stressful cages or noisy salons."
            },
            {
              icon: "Sparkles",
              title: "Sanitized mobile unit",
              description: "Our clean van features warm hydro-baths, soft drying, and professional tools."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Driveway Care"
          title="Full-service baths and gentle care"
          description="Personalized mobile pet grooming delivered directly to your driveway with zero stress for your pet."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/cute-dog-with-red-bandana_23-2148728190.jpg"
          items={[
            {
              tag: "Bath & Wash",
              title: "Full bath and wash",
              description: "Warm water wash, specialty shampoo, conditioning treatment, and gentle blowout.",
              tags: [
                "Warm Bath",
                "Conditioner",
                "Blowout",
                "Fluff Dry"
              ]
            },
            {
              title: "Self-contained van",
              description: "Our mobile unit brings clean water and power straight to your driveway.",
              value: "100%",
              valueLabel: "driveway ready"
            },
            {
              title: "De-shedding coat treatment",
              description: "Undercoat blowout and deep brush-out to dramatically cut down home hair.",
              imageSrc: "https://img.b2bpic.net/free-photo/adorable-dog-sitting-car-window_23-2148938687.jpg",
              imageAlt: "dog looking out car window"
            },
            {
              title: "Standard care checklist",
              description: "Essential hygienic maintenance done with patience during every session.",
              rows: [
                {
                  label: "Nail clip and file",
                  value: "Included"
                },
                {
                  label: "Ear flush and clean",
                  value: "Included"
                },
                {
                  label: "Teeth brushing",
                  value: "Included"
                }
              ]
            },
            {
              title: "Positive puppy introductions",
              description: "Low-speed drying and quiet bath steps to help young dogs feel comfortable.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-influencer-home-having-fun-with-dog_23-2148738168.jpg",
              imageAlt: "Female influencer at home having fun with dog"
            },
            {
              title: "Local dog care",
              description: "Trusted mobile grooming experience serving dogs across Albuquerque.",
              value: "500+",
              valueLabel: "dogs washed"
            }
          ]}
        />
      </div>

      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Proven care",
            icon: "ShieldCheck"
          }}
          title="Trusted across Albuquerque neighborhoods"
          description="We bring warm water, professional tools, and calm handling straight to your front door."
          items={[
            {
              value: "500+",
              label: "Happy dogs groomed in Albuquerque"
            },
            {
              value: "100%",
              label: "Self-contained driveway wash van"
            },
            {
              value: "10+",
              label: "Years of gentle handling experience"
            },
            {
              value: "5-Star",
              label: "Rating from local pet owners"
            }
          ]}
          ariaLabel="Performance metrics for Soggy Doggy Mobile Pet Wash"
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Local reviews"
          title="What your neighbors say"
          items={[
            {
              company: "Northeast Heights",
              quote: "The best experience ever! My dog was so calm after getting washed right outside our front door.",
              name: "Andre Walsh",
              role: "Dog owner in Albuquerque",
              imageSrc: "https://img.b2bpic.net/free-photo/young-handsome-bearded-brutal-tattooed-happy-man-holds-pomeranian-spitz-playing-with-lovely-pet_343596-1534.jpg",
              stats: [
                {
                  label: "Driveway visits",
                  value: "Monthly"
                },
                {
                  label: "Stress level",
                  value: "Zero anxiety"
                }
              ]
            },
            {
              company: "Nob Hill Resident",
              quote: "Convenience is key and Soggy Doggy delivers perfectly every single time. Clean van and gentle groomers.",
              name: "Chloe Shaw",
              role: "Pet parent in Albuquerque",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-brown-sweater-lady-with-labrador_1157-42387.jpg",
              stats: [
                {
                  label: "Service style",
                  value: "100% Mobile"
                },
                {
                  label: "Rating",
                  value: "5 Stars"
                }
              ]
            },
            {
              company: "Westside Albuquerque",
              quote: "So professional and gentle with my nervous rescue dog. No car anxiety or crate waiting at all.",
              name: "Jordan Coleman",
              role: "Rescue dog owner",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-young-man-his-dog-park_23-2147902256.jpg",
              stats: [
                {
                  label: "Crate time",
                  value: "0 Minutes"
                },
                {
                  label: "Dog comfort",
                  value: "100%"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Service Details"
          title="Before your first"
          highlight="driveway wash"
          items={[
            {
              title: "What are your operating hours?",
              description: "We are open Tuesday through Saturday from 10:00 AM to 5:00 PM. We are closed on Sunday and Monday."
            },
            {
              title: "Where do you travel in Albuquerque?",
              description: "We serve the greater Albuquerque area directly at your residential driveway or curbside with our fully equipped van."
            },
            {
              title: "How long does a mobile grooming session take?",
              description: "Grooming sessions typically take 1 to 2 hours depending on breed size, coat condition, and specific services requested."
            },
            {
              title: "Do I need to supply water or electricity?",
              description: "No. Our mobile grooming unit is 100% self-contained with onboard warm water tanks and specialized power generators."
            },
            {
              title: "Do I need to be home during the wash?",
              description: "We prefer you to be home for the initial appointment, but after that, safe home access arrangements can be easily made."
            },
            {
              title: "What vaccinations do you require before grooming?",
              description: "For the safety of all pets, we require up-to-date rabies vaccination records prior to your dog's scheduled appointment."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Still have questions?",
            description: "Call Andre Walsh at +15055966798 for immediate answers or special pet care requests.",
            cta: {
              text: "Call +15055966798",
              href: "tel:+15055966798"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/attractive-young-woman-outdoor-portrait_624325-3245.jpg",
            imageAlt: "attractive young woman outdoor portrait"
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Ready to book your driveway wash?"
          primaryCta={{
            text: "Call +15055966798",
            href: "tel:+15055966798"
          }}
          secondaryCta={{
            text: "Email us",
            href: "mailto:info@soggydoggymobile.com"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/haircuting-process-small-dog-sits-table-dog-with-professional_1157-48812.jpg"
          imageAlt="Haircuting process. Small dog sits on the table. Dog with a professional."
        />
      </div>
    </>
  );
}
