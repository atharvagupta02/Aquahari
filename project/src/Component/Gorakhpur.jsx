
import React from "react";
import { Link } from "react-router-dom";
import img from "./photos/IMG_4885.png";
import {
  ArrowRight,
  CheckCircle2,
  Fish,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Turtle,
  Video,
  PawPrint,
  Bug,
  Rabbit,
} from "lucide-react";

const services = [
  {
    icon: Fish,
    title: "Fish Health Consultation",
    description:
      "Get guidance for fish health concerns, unusual swimming, appetite changes, aquarium conditions, and everyday fish care.",
  },
  {
    icon: Turtle,
    title: "Reptile & Turtle Care",
    description:
      "Discuss reptile and turtle behaviour, feeding, habitat requirements, temperature, and potential health concerns.",
  },
  {
    icon: Bug,
    title: "Amphibian Care",
    description:
      "Get guidance on amphibian habitats, humidity, environmental conditions, feeding, and signs that may need professional attention.",
  },
  {
    icon: Rabbit,
    title: "Rodent & Small Pet Care",
    description:
      "Explore care guidance for hamsters, guinea pigs, and other small exotic pets, including nutrition, behaviour, and habitat.",
  },
  {
    icon: PawPrint,
    title: "Lizard & Exotic Animal Care",
    description:
      "Discuss lizard care, including bearded dragons, iguanas, and other exotic animals, with guidance tailored to their needs.",
  },
  {
    icon: HeartPulse,
    title: "General Exotic Pet Wellness",
    description:
      "Learn about preventive care, nutrition, habitat management, behavioural changes, and appropriate next steps for your exotic pet.",
  },
];

const faqs = [
  {
    question: "Can I consult an exotic pet expert online in Gorakhpur?",
    answer:
      "AquaHari offers an online consultation option for exotic pet owners in Gorakhpur, subject to appointment availability and the type of animal and concern.",
  },
  {
    question: "Which exotic pets can I consult about?",
    answer:
      "AquaHari focuses on exotic pet care, including fish, reptiles, amphibians, rodents, lizards, turtles, and other exotic animals. Availability depends on the pet species and the consultation service offered.",
  },
  {
    question: "Can I get help if my exotic pet is unwell?",
    answer:
      "You can discuss your pet's symptoms and provide photos or videos if supported. Some conditions require diagnostic tests or an in-person examination by an appropriately qualified veterinarian.",
  },
  {
    question: "Can I get advice about my pet's diet and habitat?",
    answer:
      "You can discuss feeding routines, habitat conditions, temperature, humidity, water quality where relevant, and other aspects of everyday exotic pet care.",
  },
  {
    question: "What should I prepare before my consultation?",
    answer:
      "Prepare your pet's species, age if known, symptoms, diet, habitat details, temperature and humidity readings where relevant, and clear photos or videos if supported.",
  },
  {
    question: "Can an online consultation replace an in-person vet visit?",
    answer:
      "Not always. Online consultations can provide initial guidance, but emergencies, severe symptoms, injuries, and conditions requiring physical examination need appropriate in-person veterinary care.",
  },
];

const steps = [
  {
    number: "01",
    title: "Book Online",
    text: "Visit AquaHari's consultation page and check availability for your pet's species.",
  },
  {
    number: "02",
    title: "Share Pet Details",
    text: "Explain your concern and share your pet's species, symptoms, diet, and habitat information.",
  },
  {
    number: "03",
    title: "Get Guidance",
    text: "Discuss suitable care recommendations and whether an in-person veterinary examination is needed.",
  },
];

const benefits = [
  {
    icon: Video,
    title: "Convenient Online Access",
    text: "Discuss your exotic pet's care needs remotely, subject to appointment availability.",
  },
  {
    icon: Stethoscope,
    title: "Species-Specific Guidance",
    text: "Explain your pet's needs and explore appropriate next steps for its species and condition.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Pet Care",
    text: "Understand when remote guidance is insufficient and in-person veterinary care is necessary.",
  },
];

const petCategories = [
  "Fish",
  "Turtles",
  "Lizards",
  "Bearded Dragons",
  "Iguanas",
  "Amphibians",
  "Hamsters",
  "Guinea Pigs",
  "Other Exotic Pets",
];

export default function Gorakhpur() {
  return (
    <>
      <title>
        Exotic Pet Care & Online Consultation in Gorakhpur | AquaHari
      </title>

      <meta
        name="description"
        content="Looking for exotic pet care in Gorakhpur, Uttar Pradesh? Explore AquaHari online consultation options for fish, reptiles, amphibians, rodents, lizards, turtles, and other exotic pets."
      />

      <meta name="robots" content="index, follow" />

      <link
        rel="canonical"
        href="https://aquahari.com/gorakhpur"
      />

      <main className="min-h-screen overflow-hidden bg-white text-black">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:py-32">
          <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full bg-[#A9CD87]/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#A9CD87]/15 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A9CD87]/60 bg-[#A9CD87]/15 px-4 py-2 text-sm font-medium text-[#527A35]">
                <HeartPulse size={16} />
                Exotic Pet Care · Gorakhpur
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Online Exotic Pet Care Consultation in{" "}
                <span className="text-[#729B51]">Gorakhpur</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                Looking after an exotic pet in Gorakhpur, Uttar Pradesh?
                AquaHari helps pet owners explore online care guidance for
                fish, reptiles, amphibians, rodents, lizards, turtles, and
                other exotic animals, subject to service availability.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/Consultation"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A9CD87] px-6 py-4 font-semibold text-black transition hover:bg-[#95BA73]"
                >
                  Book a Consultation
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-6 py-4 font-medium text-black transition hover:border-[#A9CD87] hover:bg-[#A9CD87]/10"
                >
                  Explore AquaHari
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#729B51]" />
                  Exotic pet wellness
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#729B51]" />
                  Species-focused care
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#729B51]" />
                  Online access
                </span>
              </div>
            </div>

            <div className="relative pb-6">
              <div className="rounded-3xl border border-gray-100 bg-white p-3 shadow-xl shadow-[#A9CD87]/15">
                <img
                  src={img}
                  alt="Exotic pet care and animal wellness with AquaHari"
                  className="h-[320px] w-full rounded-2xl object-contain sm:h-[440px]"
                  loading="eager"
                />
              </div>

              <div className="absolute -bottom-1 left-5 right-5 rounded-2xl border border-[#A9CD87]/40 bg-white p-5 shadow-lg sm:left-10 sm:right-10">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#A9CD87]/20 p-3 text-[#527A35]">
                    <HeartPulse size={25} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-black">
                      Care for More Than Just Cats and Dogs
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      Explore care options for your exotic companion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#729B51]">
              Exotic Pet Wellness
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Exotic Pet Care Made More Accessible in Gorakhpur
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Exotic animals have different nutritional, environmental, and
              healthcare requirements. Fish need suitable water conditions,
              reptiles may require carefully managed temperatures, amphibians
              often need appropriate humidity, and rodents benefit from
              species-specific nutrition and housing. AquaHari helps pet
              owners in Gorakhpur explore online guidance and understand
              appropriate next steps for their animals.
            </p>
          </div>
        </section>

        {/* Pet Categories */}
        <section className="bg-[#F7F9F4] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#729B51]">
              Different Species, Different Needs
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Exotic Pets We Focus On
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Explore care options for a variety of exotic animals. Specific
              consultation availability depends on your pet's species and
              the service offered.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {petCategories.map((pet) => (
                <span
                  key={pet}
                  className="rounded-full border border-[#A9CD87]/60 bg-white px-5 py-3 text-sm font-medium text-gray-800 transition hover:bg-[#A9CD87]/20"
                >
                  {pet}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#729B51]">
                Our Services
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Online Exotic Animal Care Services
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                From aquatic animals to reptiles and small exotic mammals,
                explore guidance for health concerns, nutrition, habitat,
                and everyday wellness.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="group rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9CD87] hover:shadow-xl hover:shadow-[#A9CD87]/15"
                  >
                    <div className="inline-flex rounded-xl bg-[#A9CD87]/20 p-4 text-[#527A35] transition-all duration-300 group-hover:bg-[#A9CD87] group-hover:text-black">
                      <Icon
                        size={28}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-6 text-xl font-semibold text-gray-900">
                      {service.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">
                      {service.description}
                    </p>

                    <Link
                      to="/Consultation"
                      className="mt-6 inline-flex items-center gap-2 font-medium text-[#527A35] transition-all duration-300 hover:gap-3 hover:text-black"
                    >
                      Explore Consultation
                      <ArrowRight size={16} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-[#F7F9F4] px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#729B51]">
                Simple Process
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                How AquaHari Online Consultation Works
              </h2>

              <p className="mt-4 text-gray-600">
                Three steps to start discussing your exotic pet's care needs.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-[#A9CD87] hover:shadow-lg hover:shadow-[#A9CD87]/10"
                >
                  <span className="text-sm font-bold tracking-widest text-[#729B51]">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why AquaHari */}
        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#729B51]">
                Why AquaHari
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Thoughtful Care for Every Exotic Companion
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Finding suitable care for exotic animals can be challenging
                because different species have different needs. AquaHari
                helps you start a conversation about animal health, diet,
                habitat, behaviour, and appropriate next steps, subject to
                consultation availability.
              </p>
            </div>

            <div className="space-y-5">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:border-[#A9CD87] hover:shadow-md"
                  >
                    <div className="mt-1 shrink-0 text-[#527A35]">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.title}</h3>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {item.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-[#F7F9F4] px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#729B51]">
              Helpful Information
            </p>

            <h2 className="mt-4 text-center text-3xl font-bold sm:text-4xl">
              Frequently Asked Questions About Exotic Pet Care
            </h2>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-gray-200 bg-white p-5 transition open:border-[#A9CD87]"
                >
                  <summary className="cursor-pointer list-none font-semibold">
                    <span className="flex items-center justify-between gap-4">
                      {faq.question}

                      <span className="text-xl text-[#527A35] transition group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>

                  <p className="mt-4 leading-7 text-gray-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#A9CD87]/50 bg-[#A9CD87]/25 px-6 py-14 text-center sm:px-12">
            <div className="mx-auto inline-flex rounded-2xl bg-[#A9CD87]/50 p-4 text-black">
              <HeartPulse size={32} />
            </div>

            <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
              Looking for Exotic Pet Care in Gorakhpur?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-700">
              Whether you care for a fish, reptile, amphibian, rodent, lizard,
              turtle, or another exotic animal, explore AquaHari's online
              consultation options for your companion.
            </p>

            <Link
              to="/Consultation"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#A9CD87] px-7 py-4 font-semibold text-black transition hover:bg-[#95BA73]"
            >
              Explore Consultation Options
              <ArrowRight size={18} />
            </Link>

            <p className="mt-5 text-xs text-gray-600">
              Online consultations cannot replace emergency or hands-on
              veterinary care when required.
            </p>
          </div>
        </section>

        {/* Local SEO Footer */}
        <footer className="border-t border-gray-200 bg-white px-5 py-8 text-center text-sm text-gray-500">
          <p>
            AquaHari · Exotic Pet Care and Online Consultation in Gorakhpur,
            Uttar Pradesh
          </p>

          <Link
            to="/"
            className="mt-3 inline-block font-medium text-[#527A35] transition hover:text-black"
          >
            Visit AquaHari
          </Link>
        </footer>
      </main>
    </>
  );
}
