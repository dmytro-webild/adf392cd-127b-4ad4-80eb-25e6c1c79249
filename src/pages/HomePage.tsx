import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import GalleryGridCards from "@/components/sections/gallery/GalleryGridCards";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

const WHAT_WE_DO_PHOTOS = [
  {
    title: "Warm Hydro-Bath & Wash",
    description: "Soothing bath with warm water and premium pet shampoo inside our mobile van.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TDhNxLNpOui8TSTMyGvQBWrpsVDWx2T6atSSswB8FDZ5gPrNaZH8pvX7IZaP4neNDA55yTXtAu41PfALgVqoatJXHVgyfvg-Tt3tqRfxu11tZSIPFF_ggEKwgGr9Ghfh12co0W8Q=w203-h270-k-no?_wi=1",
    imageAlt: "Dog receiving warm hydro-bath inside mobile pet wash van"
  },
  {
    title: "Self-Contained Mobile Unit",
    description: "Fully equipped driveway unit with onboard warm water supply and power.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TfUNZV9MXtocSSYiPsAs1OkKD0mGBduuMdMdPHdDJoLYiMa8J4sB5iJzTUpZKP1Ei8sr3RFrsJFCpiDdFng38ifB8NmtI_XTim65xW2mrpF7HPdyPXHZnas6ill3kHH_uQAeJv=w203-h152-k-no?_wi=1",
    imageAlt: "Soggy Doggy mobile pet wash van parked in driveway"
  },
  {
    title: "Full Haircut & Styling",
    description: "Professional coat trimming and breed-specific styling tailored for your dog.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QpBjaiOcE9SLTHivdxtdRKmp1Gw5958gj3Bo9c8WfbzSRCjKCiBWki-i8jA4JzIGOt9oYaVwzn4ZRerV6w-wvjqfAeH_kLZUtivajOVn74IiceW5YgO3fbzD3Snwidgi4k9Na7Yw=w203-h152-k-no",
    imageAlt: "Groomer performing precision haircut on dog"
  },
  {
    title: "Fluff Drying & Blowout",
    description: "Gentle low-speed dryers designed to prevent pet anxiety while fluff drying.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TMCXHQqhcI5-tnqbvQy_ou7_UOYyj22oHSN4_WPrh8iW7h4hSPDAiFjFv64m6Tv7qkq2apt_5d0OD_zybFkV5s8K9yacaZ2HCm4jfOCjSehxQUYUegzrKFD36eONe86k52l2PsIG_wa-oV=w203-h270-k-no?_wi=1",
    imageAlt: "Grooming specialist blow drying dog coat"
  },
  {
    title: "Calm 1-on-1 Grooming",
    description: "Dedicated attention with zero cages, crate waiting, or kennel stress.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T6raBwUDM5j6ahKqQ004fvCSkEHzVE0A6JHL3QC3kR-aeEtd8drYgyE3oiVFHyuIrjC3mroJd_9APMR6RqYkf2gTfuvj6g6fZF7QmB3t6bTHpaxKqvTUys_bE7t-waBy4ojfFZdF92GnRc=w203-h270-k-no?_wi=1",
    imageAlt: "One-on-one gentle grooming session"
  },
  {
    title: "De-Shedding & Undercoat Brush",
    description: "Thorough coat brush-out to control shedding and keep fur healthy.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TCeSMXGwnaAgwBDV3S7xFrsCuNRo3Gu4_KZIfud8iuOYhkQGQdYNdOB5uB4EJzbaVOxf8s8jCUfWU7uLSpAfhtagnrojAiLpM67IvSXo_VyFvzovFm5ipIA8Vum9Ox-N3Gtplg_8gmCn66=w203-h270-k-no?_wi=1",
    imageAlt: "Dog coat de-shedding treatment in progress"
  },
  {
    title: "Nail Trimming & Ear Cleaning",
    description: "Hygienic maintenance including nail clip, file, and ear flushing.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SKB-vcpMvOZBxuz5NaO46q3mN6y0xVe1-UCnGECdKS3VlLDnQM9DsdSJbZM93mY0hf3cp5Y6uC1wUKmRRS_JuSzvZy32v4jYpN6WnoaNY_0my6cZ1LRNpnOU77E1CCNSrLm2QKKuYQCn0=w203-h270-k-no?_wi=1",
    imageAlt: "Nail trimming and gentle ear care"
  },
  {
    title: "Puppy Wash & Positive Training",
    description: "Patient introduction to baths and grooming tools for young puppies.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SmX5LiKHpBhhXr7yIKOzw8pNAHM5lTlB4w7ern5qyRH1nIFyec_xPQg7o-AeOdxRm_ojuCqgIfjnscpOo15UBboTYFrn1Wva18DkgDKh-1MuGaTMgY_xhUixxH9OQeLL2TfGksb7DNTMKL=w203-h270-k-no?_wi=1",
    imageAlt: "Puppy wash and positive introduction"
  },
  {
    title: "Fresh & Happy Driveway Finish",
    description: "Clean, fresh-smelling dog returned right to your doorstep.",
    imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QJoC9XVABJoN1v5Ob-YB7Ao85yjksZoxh7QZ-IG2mBWpsgNF7AkeLullykNXKDJ2mTrfkODGDP6z4-JCdQHZGqKmnjvrlcnb0uGmzD4j527K7Kd_O0ahRE057sBcvj2JIW90QF-A=w203-h134-k-no?_wi=1",
    imageAlt: "Happy groomed dog at home"
  }
];

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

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
          imageSrc="https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TfUNZV9MXtocSSYiPsAs1OkKD0mGBduuMdMdPHdDJoLYiMa8J4sB5iJzTUpZKP1Ei8sr3RFrsJFCpiDdFng38ifB8NmtI_XTim65xW2mrpF7HPdyPXHZnas6ill3kHH_uQAeJv=w203-h152-k-no?_wi=2"
          imageAlt="Soggy Doggy mobile pet wash van in driveway"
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
          backgroundImageSrc="https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QpBjaiOcE9SLTHivdxtdRKmp1Gw5958gj3Bo9c8WfbzSRCjKCiBWki-i8jA4JzIGOt9oYaVwzn4ZRerV6w-wvjqfAeH_kLZUtivajOVn74IiceW5YgO3fbzD3Snwidgi4k9Na7Yw=w203-h152-k-no"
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
              imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TDhNxLNpOui8TSTMyGvQBWrpsVDWx2T6atSSswB8FDZ5gPrNaZH8pvX7IZaP4neNDA55yTXtAu41PfALgVqoatJXHVgyfvg-Tt3tqRfxu11tZSIPFF_ggEKwgGr9Ghfh12co0W8Q=w203-h270-k-no?_wi=2",
              imageAlt: "Warm hydro-bath session"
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
              imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TMCXHQqhcI5-tnqbvQy_ou7_UOYyj22oHSN4_WPrh8iW7h4hSPDAiFjFv64m6Tv7qkq2apt_5d0OD_zybFkV5s8K9yacaZ2HCm4jfOCjSehxQUYUegzrKFD36eONe86k52l2PsIG_wa-oV=w203-h270-k-no?_wi=2",
              imageAlt: "Blowout and drying session"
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

      <div id="gallery" data-webild-section="GalleryGridCards" data-webild-section-id="GalleryGridCards-1" data-section="gallery">
        <GalleryGridCards photos={WHAT_WE_DO_PHOTOS} />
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
              imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T6raBwUDM5j6ahKqQ004fvCSkEHzVE0A6JHL3QC3kR-aeEtd8drYgyE3oiVFHyuIrjC3mroJd_9APMR6RqYkf2gTfuvj6g6fZF7QmB3t6bTHpaxKqvTUys_bE7t-waBy4ojfFZdF92GnRc=w203-h270-k-no?_wi=2",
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
              imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TCeSMXGwnaAgwBDV3S7xFrsCuNRo3Gu4_KZIfud8iuOYhkQGQdYNdOB5uB4EJzbaVOxf8s8jCUfWU7uLSpAfhtagnrojAiLpM67IvSXo_VyFvzovFm5ipIA8Vum9Ox-N3Gtplg_8gmCn66=w203-h270-k-no?_wi=2",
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
              imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SKB-vcpMvOZBxuz5NaO46q3mN6y0xVe1-UCnGECdKS3VlLDnQM9DsdSJbZM93mY0hf3cp5Y6uC1wUKmRRS_JuSzvZy32v4jYpN6WnoaNY_0my6cZ1LRNpnOU77E1CCNSrLm2QKKuYQCn0=w203-h270-k-no?_wi=2",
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
            imageSrc: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SmX5LiKHpBhhXr7yIKOzw8pNAHM5lTlB4w7ern5qyRH1nIFyec_xPQg7o-AeOdxRm_ojuCqgIfjnscpOo15UBboTYFrn1Wva18DkgDKh-1MuGaTMgY_xhUixxH9OQeLL2TfGksb7DNTMKL=w203-h270-k-no?_wi=2",
            imageAlt: "Soggy Doggy grooming team member"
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
          imageSrc="https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QJoC9XVABJoN1v5Ob-YB7Ao85yjksZoxh7QZ-IG2mBWpsgNF7AkeLullykNXKDJ2mTrfkODGDP6z4-JCdQHZGqKmnjvrlcnb0uGmzD4j527K7Kd_O0ahRE057sBcvj2JIW90QF-A=w203-h134-k-no?_wi=2"
          imageAlt="Mobile pet wash driveway session"
        />
      </div>
    </>
  );
}

