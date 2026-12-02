import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaFish,
  FaFlask,
  FaFrog,
  FaGlobeAsia,
  FaHeart,
  FaHospital,
  FaInstagram,
  FaLeaf,
  FaStethoscope,
  FaUserMd,
  FaUsers,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { GiTurtle, GiParrotHead, GiRabbit } from "react-icons/gi";
import banner from "./photos/image.png";
// import founder from "./photos/founderimage.jpeg";
import founder from "./photos/founder01.jpeg";
import approch from "./photos/approch.jpeg";

// Extra photos that already exist in your photos folder
import exotic from "./photos/exotic.jpeg";
import turtle from "./photos/turtle.jpeg";
import fish from "./photos/fish.jpg";
import setup from "./photos/setup.jpeg";
import smallMammal from "./photos/instagram2.jpeg";
import lizard from "./photos/instagram4.jpeg";

// You don't have bird / amphibian photos yet. When you do:
//   1. put them in ./photos/
//   2. uncomment the two import lines
//   3. replace `null` with the imported name
// Until then these two cards show an icon instead of a photo.
// import avian from "./photos/avian.jpeg";
// import amphibian from "./photos/amphibian.jpeg";
const avianImage = null;
const amphibianImage = null;

const YOUTUBE_URL = "https://youtube.com/@aquahariofficial";
const INSTAGRAM_URL =
  "https://www.instagram.com/aquahariofficial/?utm_source=ig_web_button_share_sheet";
const WHATSAPP_URL = "https://wa.me/919044634523";

const SEO_TITLE =
  "About AquaHari | Exotic Animal Care, Knowledge & Consultation";
const SEO_DESCRIPTION =
  "Discover AquaHari, a platform dedicated to exotic animal care, knowledge and consultation, supported by highly qualified exotic animal veterinarians. Explore practical guidance and educational resources covering aquatic life, reptiles, birds, amphibians and small mammals.";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6 },
};

const categories = [
  {
    title: "Aquatic Life & Fishkeeping",
    text: "Aquatic animal husbandry, aquarium system planning, water chemistry, environmental parameters, fish behaviour, nutrition, breeding and aquatic health management.",
    icon: FaFish,
    tint: "bg-[#e3f4f1] text-[#0d6b61]",
    image: fish,
    alt: "A red flowerhorn fish in an AquaHari aquarium",
  },
  {
    title: "Reptiles & Chelonians",
    text: "Reptilian and chelonian husbandry, thermal gradients, UVB provision, enclosure design, environmental enrichment, dietary formulation and habitat management.",
    icon: GiTurtle,
    tint: "bg-[#eaf3dd] text-[#4d7a2a]",
    image: turtle,
    alt: "A red-eared slider turtle held in hand",
  },
  {
    title: "Avian Husbandry",
    text: "Avian nutrition, behavioural ecology, captive environments, enrichment and species-specific management requirements.",
    icon: GiParrotHead,
    tint: "bg-[#fdf1d9] text-[#a8741a]",
    image: avianImage,
    alt: "A pet bird",
  },
  {
    title: "Amphibians",
    text: "Amphibian biology, habitat requirements, environmental parameters, water quality and captive husbandry principles.",
    icon: FaFrog,
    tint: "bg-[#e3f4f1] text-[#0d6b61]",
    image: amphibianImage,
    alt: "An amphibian in its enclosure",
  },
  {
    title: "Small Mammals",
    text: "Species-specific nutrition, environmental enrichment, behavioural requirements, enclosure management and responsible captive care.",
    icon: GiRabbit,
    tint: "bg-[#fbe9e4] text-[#b4543a]",
    image: smallMammal,
    alt: "Two guinea pigs resting on straw",
  },
  {
    title: "Wildlife & Conservation",
    text: "Wildlife biology, conservation awareness, biodiversity, habitat protection and responsible interactions with wildlife.",
    icon: FaLeaf,
    tint: "bg-[#eaf3dd] text-[#4d7a2a]",
    image: lizard,
    imagePosition: "object-[50%_85%]",
    alt: "A garden lizard basking on a terracotta pot",
  },
];

const storySteps = [
  {
    title: "A passion for aquatic life",
    text: "AquaHari began with a longstanding interest in aquatic life and fishkeeping. What started as a personal passion gradually developed into years of hands-on experience involving aquarium management, fish behaviour, aquatic environments, breeding and the practical challenges of maintaining aquatic systems.",
  },
  {
    title: "12+ years of hands-on learning",
    text: "With more than 12 years of hands-on experience in aquatic life and fishkeeping, the journey has involved continuous observation, experimentation, research and learning.",
  },
  {
    title: "Beyond aquariums",
    text: "Over time, this interest expanded into the wider field of exotic animal husbandry. Reptiles, turtles, birds, amphibians and small mammals introduced new areas of biological understanding, species-specific management and responsible captive care.",
  },
  {
    title: "From an interest to a platform",
    text: "AquaHari evolved from an individual interest into a platform for sharing knowledge, developing practical resources and helping animal keepers understand the requirements of the species they maintain.",
  },
  {
    title: "Today",
    text: "The platform brings together practical experience, specialised veterinary expertise and professional knowledge exchange across the broader exotic animal field. The journey continues through learning, research and interaction with professionals working across animal health, husbandry, zoological practice and conservation.",
  },
];

const missionPoints = [
  "Promoting species-specific husbandry practices and responsible animal keeping.",
  "Improving awareness of animal biology, behaviour, nutrition and environmental requirements.",
  "Sharing educational resources grounded in practical experience, research and continuous learning.",
  "Making specialised veterinary perspectives more accessible through our professional network.",
  "Helping keepers understand aquatic systems, captive habitats and environmental management.",
  "Encouraging informed decisions regarding animal welfare and captive animal management.",
  "Supporting knowledge exchange between animal keepers, veterinarians, husbandry professionals and conservation specialists.",
];

const approach = [
  {
    n: "01",
    title: "Practical Experience",
    text: "Hands-on involvement in aquatic systems and animal keeping provides an understanding of the practical challenges associated with captive animal management. Observation, documentation and experience help connect theoretical knowledge with real-world husbandry practices.",
  },
  {
    n: "02",
    title: "Scientific & Veterinary Knowledge",
    text: "We value continuous learning through relevant scientific literature, veterinary and zoological references, established principles of animal biology and professional veterinary perspectives. Our association with highly qualified exotic animal veterinarians strengthens the knowledge base supporting our work. Our aim is to make specialised knowledge understandable and useful for animal keepers.",
  },
  {
    n: "03",
    title: "Responsible Animal Management",
    text: "Every species has distinct biological and environmental requirements. We encourage species-appropriate housing, nutritional management, environmental enrichment and responsible husbandry practices that place animal welfare at the centre of captive care.",
  },
];

const network = [
  { icon: FaUserMd, text: "Highly qualified exotic animal veterinarians" },
  {
    icon: FaFish,
    text: "Certified aquatic veterinarians and aquatic animal health specialists",
  },
  {
    icon: FaStethoscope,
    text: "Veterinary professionals experienced in reptilian, avian, amphibian and small mammal medicine",
  },
  {
    icon: FaHospital,
    text: "Zoo veterinarians and zoological medicine professionals",
  },
  { icon: FaHeart, text: "Animal welfare specialists and organisations" },
  { icon: FaLeaf, text: "Wildlife conservation specialists" },
  { icon: FaGlobeAsia, text: "Zoos and zoological institutions" },
  {
    icon: FaUsers,
    text: "Experienced animal keepers and husbandry practitioners",
  },
  {
    icon: FaFlask,
    text: "Professionals involved in animal health, nutrition, behaviour and captive management",
  },
];

const whyChoose = [
  {
    title: "Specialised Veterinary Network",
    text: "Access to a network of highly qualified exotic animal veterinarians, alongside professionals working in aquatic animal health, zoological medicine and animal welfare.",
    featured: true,
  },
  {
    title: "Experience in Aquatic Life",
    text: "More than 12 years of hands-on involvement in fishkeeping, aquarium management and aquatic environments.",
  },
  {
    title: "Species-Specific Understanding",
    text: "An approach that recognises the distinct biological, nutritional, behavioural and environmental requirements of different animal species.",
  },
  {
    title: "Practical & Research-Oriented Learning",
    text: "A combination of hands-on experience, continuous learning, relevant scientific literature and practical observation.",
  },
  {
    title: "Professional Knowledge Exchange",
    text: "Engagement with professionals across exotic animal veterinary medicine, aquatic health, animal welfare, zoological practice and wildlife conservation.",
  },
  {
    title: "Personalised Consultation Support",
    text: "Guidance focused on individual requirements, including aquatic system planning, captive habitat design and species-specific husbandry considerations.",
  },
  {
    title: "A Commitment to Responsible Husbandry",
    text: "An emphasis on informed animal keeping, environmental suitability and improved welfare standards.",
  },
];

export default function AboutPage() {
  // Page title + meta description for SEO
  useEffect(() => {
    const previousTitle = document.title;
    document.title = SEO_TITLE;

    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    if (created) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    const previousDescription = meta.getAttribute("content");
    meta.setAttribute("content", SEO_DESCRIPTION);

    return () => {
      document.title = previousTitle;
      if (created) meta.remove();
      else if (previousDescription !== null)
        meta.setAttribute("content", previousDescription);
    };
  }, []);

  return (
    <div className="overflow-hidden bg-white text-[#1F212E]">
      {/* 1. HERO */}
      <section className="relative px-4 py-12 md:px-6 md:py-20">
        <div className="absolute -top-32 left-1/2 h-[320px] w-[320px] max-w-full -translate-x-1/2 rounded-full bg-[#9EC07F]/20 blur-[120px] md:h-[420px] md:w-[420px]" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-12">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Building Better Care for Aquatic &amp; Exotic Pets
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-[#063d3a] md:text-5xl">
              More Than a Passion. A Commitment to{" "}
              <span className="text-[#0d6b61]">Better Animal Care.</span>
            </h1>

            <div className="mt-6 space-y-4 text-base leading-8 text-gray-600 md:text-lg">
              <p>
                AquaHari is a platform dedicated to exotic animal care,
                knowledge and consultation, bringing together practical
                experience, specialised veterinary expertise, species-specific
                husbandry knowledge and continuous learning.
              </p>
              <p>
                From aquatic life and chelonians to reptiles, birds, amphibians
                and small mammals, our focus is on understanding the biological,
                behavioural, nutritional and environmental requirements of
                different animal species.
              </p>
              <p>
                With a network of highly qualified exotic animal veterinarians
                and professionals from relevant fields, AquaHari brings together
                practical knowledge and specialised perspectives to encourage
                informed decisions and more responsible standards of exotic
                animal husbandry.
              </p>
              <p>
                Through educational resources, consultation services, practical
                guidance and professional knowledge exchange, we aim to make
                better animal care more accessible.
              </p>
            </div>

            <p className="mt-6 text-xl font-semibold text-[#063d3a]">
              Explore. Understand. Care Better.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/consultation"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0d6b61] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#084f49]"
              >
                Explore Consultation
                <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
              </Link>
              <a
                href="#veterinary-network"
                className="inline-flex items-center rounded-full border border-[#0d6b61]/30 px-6 py-3 text-sm font-semibold text-[#063d3a] transition hover:bg-[#f1f7ee]"
              >
                Our Veterinary Network
              </a>
            </div>
          </motion.div>

          {/* Hero image: animals-only crop of exotic.jpeg, edge faded into the page */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 22%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 22%)",
              }}
            >
              <img
                src={exotic}
                alt="An iguana, bearded dragon, turtle, hamster and flowerhorn fish, showing the range of animals AquaHari covers"
                className="absolute max-w-none"
                style={{ width: "166.7%", left: "-66.7%", top: "-16%" }}
              />
            </div>

            <div className="absolute -bottom-3 left-2 flex items-center gap-2 rounded-full bg-[#063d3a] px-4 py-2.5 text-xs font-medium text-white shadow-lg md:text-sm">
              <FaUserMd className="text-[#9EC07F]" />
              Supported by exotic animal veterinarians
            </div>
          </motion.div>
        </div>

        {/* Visual link to the sections below */}
        <div className="relative z-10 mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <a
              key={c.title}
              href="#what-we-do"
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#063d3a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <c.icon className="text-[#0d6b61]" />
              {c.title.replace(" & Fishkeeping", "").replace(" Husbandry", "")}
            </a>
          ))}
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section
        id="what-we-do"
        className="scroll-mt-28 bg-[#FAFAF8] px-4 py-12 md:px-6 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              What We Do
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              Understanding Animals Beyond the Basics
            </h2>
            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
              AquaHari works at the intersection of exotic animal husbandry,
              aquatic animal management, specialised veterinary knowledge and
              practical animal care education.
            </p>
            <p className="mt-4 text-base leading-8 text-gray-600 md:text-lg">
              Our work focuses on helping animal keepers better understand
              species-specific requirements, environmental conditions,
              nutritional management, behavioural patterns and appropriate
              captive-care practices.
            </p>
          </motion.div>

          <h3 className="mt-12 text-xl font-semibold text-[#063d3a] md:text-2xl">
            Our areas of interest and educational coverage include:
          </h3>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <motion.article
                key={c.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {c.image ? (
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="lazy"
                    className={`h-48 w-full object-cover ${c.imagePosition || "object-center"}`}
                  />
                ) : (
                  <div
                    className={`flex h-48 w-full items-center justify-center text-7xl ${c.tint}`}
                  >
                    <c.icon />
                  </div>
                )}
                <div className="p-6">
                  <h4 className="flex items-center gap-2 text-lg font-semibold text-[#063d3a]">
                    <c.icon className="shrink-0 text-[#0d6b61]" />
                    {c.title}
                  </h4>
                  <p className="mt-2 text-base leading-7 text-gray-600">
                    {c.text}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="mt-10 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            Beyond educational content, AquaHari provides consultation and
            practical guidance, supported by access to specialised veterinary
            expertise, to help keepers approach animal management with greater
            understanding.
          </p>
        </div>
      </section>

      {/* 3. OUR STORY */}
      <section className="px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              Where a Passion for Aquatic Life Became a Broader Journey
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <ol className="relative space-y-8 border-l-2 border-[#9EC07F]/50 pl-7">
              {storySteps.map((s, i) => (
                <motion.li key={s.title} {...fadeUp} className="relative">
                  <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full bg-[#9EC07F] ring-4 ring-white" />
                  <p className="text-xs font-bold tracking-widest text-[#0d6b61]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#063d3a]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-base leading-8 text-gray-600 md:text-lg">
                    {s.text}
                  </p>
                </motion.li>
              ))}
            </ol>

            <motion.div {...fadeUp} className="self-start lg:sticky lg:top-32">
              <img
                src={approch}
                alt="The AquaHari fish room with a row of lit aquariums"
                loading="lazy"
                className="w-full rounded-3xl object-cover shadow-[0_25px_60px_rgba(0,0,0,0.12)]"
              />
              <div className="mt-3 grid grid-cols-2 gap-3">
                <img
                  src={setup}
                  alt="An outdoor aquatic setup surrounded by plants"
                  loading="lazy"
                  className="h-44 w-full rounded-2xl object-cover shadow-md"
                />
                <div className="flex h-44 flex-col items-center justify-center rounded-2xl bg-[#063d3a] p-4 text-center text-white">
                  <p className="text-4xl font-bold text-[#9EC07F]">12+</p>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    years of hands-on experience in aquatic life
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. VISION & MISSION */}
      <section className="bg-[#FAFAF8] px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Our Vision
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              Raising the Standard of Exotic Animal Husbandry
            </h2>

            <div className="mt-6 space-y-4 border-l-4 border-[#9EC07F] pl-5 text-base leading-8 text-gray-600 md:text-lg">
              <p>
                Our vision is to contribute towards a more informed and
                responsible approach to exotic animal keeping in India.
              </p>
              <p>
                We aim to develop AquaHari into a trusted platform where
                practical experience, scientific understanding and specialised
                veterinary knowledge come together to improve awareness of
                species-specific husbandry requirements.
              </p>
              <p>
                We believe responsible animal management begins with
                understanding an animal’s biology, behavioural ecology,
                nutritional requirements and environmental needs.
              </p>
              <p>
                Through accessible education, professional collaboration and
                continuous knowledge development, we aspire to contribute
                towards better animal welfare and improved standards of captive
                animal management.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Our Mission
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              Knowledge That Leads to Better Care
            </h2>
            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
              Our mission is to make reliable and practical knowledge about
              exotic animal husbandry more accessible to animal keepers. We work
              towards this through:
            </p>

            <ul className="mt-5 space-y-3">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <FaCheckCircle className="mt-1.5 shrink-0 text-[#9EC07F]" />
                  <span className="text-base leading-7 text-gray-700">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-base font-medium leading-8 text-[#063d3a] md:text-lg">
              Our objective is to make animal care more informed, responsible
              and focused on the actual requirements of each species.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. OUR APPROACH */}
      <section className="px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Our Approach
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              Experience. Knowledge. Responsible Care.
            </h2>
            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
              At AquaHari, we believe effective animal husbandry requires more
              than generalised care instructions. It requires an understanding
              of species-specific biology, environmental conditions, behavioural
              requirements, nutritional management and animal health. Our
              approach is built around three interconnected principles.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-gray-200">
            {approach.map((a, i) => (
              <motion.div
                key={a.n}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <p className="text-5xl font-bold text-[#9EC07F]/60">{a.n}</p>
                <h3 className="mt-3 text-xl font-semibold text-[#063d3a]">
                  {a.title}
                </h3>
                <p className="mt-3 text-base leading-8 text-gray-600">
                  {a.text}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-base italic text-gray-500">
            We continue to develop our understanding through practical work,
            research and professional knowledge exchange.
          </p>
        </div>
      </section>

      {/* 6. VETERINARY EXPERTISE & PROFESSIONAL NETWORK */}
      <section
        id="veterinary-network"
        className="scroll-mt-28 bg-[#063d3a] px-4 py-14 text-white md:px-6 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <motion.div {...fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#9EC07F] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#063d3a]">
                <FaStethoscope />
                Veterinary Expertise
              </span>

              <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
                Specialised Veterinary Expertise. A Wider Professional Network.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-8 text-white/80 md:text-lg">
                <p>
                  Exotic animal health and husbandry require specialised
                  knowledge. Different species present distinct anatomical,
                  physiological, nutritional, behavioural and clinical
                  considerations, making access to relevant expertise
                  particularly important.
                </p>
                <p>
                  AquaHari works with a network of highly qualified exotic
                  animal veterinarians who bring specialised veterinary
                  knowledge and professional experience across exotic animal
                  medicine.
                </p>
                <p>
                  This multidisciplinary approach supports a more informed
                  understanding of animal health, clinical considerations,
                  species-specific management, nutritional requirements and
                  welfare practices.
                </p>
                <p>
                  From aquatic animal health and reptilian medicine to avian
                  health, amphibian husbandry and small mammal management, we
                  value the contribution of qualified professionals and the
                  importance of specialised knowledge.
                </p>
              </div>

              <p className="mt-6 text-lg font-semibold leading-8 text-[#9EC07F]">
                Our strength lies in bringing together practical experience,
                highly qualified exotic animal veterinarians and a wider
                professional understanding of animal care.
              </p>

              <Link
                to="/consultation"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#063d3a] transition hover:bg-[#9EC07F]"
              >
                Consult with our team
                <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
            >
              <div className="mb-6 grid grid-cols-4 gap-2 md:gap-3">
                {[
                  { src: fish, alt: "A flowerhorn fish in an aquarium" },
                  { src: turtle, alt: "A turtle held in hand" },
                  { src: smallMammal, alt: "Guinea pigs resting on straw" },
                  {
                    src: lizard,
                    alt: "A garden lizard on a pot",
                    pos: "object-[50%_85%]",
                  },
                ].map((p) => (
                  <img
                    key={p.alt}
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className={`h-20 w-full rounded-xl object-cover md:h-28 ${p.pos || ""}`}
                  />
                ))}
              </div>

              <h3 className="text-lg font-semibold">
                Our veterinary network and wider professional associations
                extend across:
              </h3>

              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {network.map((n) => (
                  <li
                    key={n.text}
                    className="flex items-start gap-3 rounded-xl bg-white/5 p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9EC07F]/20 text-[#9EC07F]">
                      <n.icon />
                    </span>
                    <span className="text-sm leading-6 text-white/90 md:text-base">
                      {n.text}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-base leading-7 text-white/70">
                Through these professional relationships, AquaHari brings
                together practical husbandry knowledge and specialised
                veterinary perspectives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. COMMUNITY */}
      <section className="px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Our Community
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              A Growing Community of Animal Enthusiasts
            </h2>
            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
              AquaHari is also an educational community built around curiosity,
              practical learning and responsible animal keeping.
            </p>
            <p className="mt-4 text-base leading-8 text-gray-600 md:text-lg">
              Through digital platforms, we share information about aquatic
              life, exotic animal husbandry, animal behaviour, environmental
              management and species-specific care requirements. Our community
              includes aquarium hobbyists, exotic animal keepers, enthusiasts
              and people interested in learning more about the biological and
              husbandry requirements of different species.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <FaYoutube className="text-3xl text-red-500" />
                <p className="mt-3 text-4xl font-bold text-[#063d3a]">
                  18,000+
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  YouTube subscribers
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0d6b61]">
                  Visit on YouTube
                  <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                </span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <FaInstagram className="text-3xl text-pink-500" />
                <p className="mt-3 text-4xl font-bold text-[#063d3a]">2,000+</p>
                <p className="mt-1 text-sm text-gray-500">
                  Instagram followers
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0d6b61]">
                  Follow on Instagram
                  <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                </span>
              </a>
            </div>

            <p className="mt-6 text-base leading-8 text-gray-600">
              We appreciate everyone who follows the journey, shares experiences
              and contributes to a more informed animal-keeping community.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto w-full max-w-xs"
          >
            <img
              src={banner}
              alt="AquaHari community artwork: Healthy aquatic life starts here"
              loading="lazy"
              className="w-full rounded-3xl object-cover shadow-[0_25px_60px_rgba(0,0,0,0.12)]"
            />
          </motion.div>
        </div>
      </section>

      {/* 8. WHY CHOOSE AQUAHARI */}
      <section className="bg-[#FAFAF8] px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              Why Choose AquaHari?
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              A Broader Perspective on Exotic Animal Care
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {whyChoose.map((w, i) => (
              <motion.div
                key={w.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                className={
                  w.featured
                    ? "flex gap-4 rounded-2xl border border-[#9EC07F] bg-[#f1f7ee] p-6 md:col-span-2"
                    : "flex gap-4"
                }
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    w.featured
                      ? "bg-[#063d3a] text-white"
                      : "bg-[#9EC07F]/30 text-[#063d3a]"
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#063d3a] md:text-xl">
                    {w.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-7 text-gray-600">
                    {w.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ABOUT THE FOUNDER */}
      <section className="px-4 py-12 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <motion.div {...fadeUp} className="relative mx-auto w-full max-w-sm">
            <img
              src={founder}
              alt="Shri Hari Tripathi, founder of AquaHari"
              className="max-h-[600px] w-full rounded-3xl object-cover object-top shadow-[0_25px_60px_rgba(0,0,0,0.12)]"
            />
            <div className="absolute -bottom-4 right-4 rounded-full bg-[#1F212E] px-5 py-2.5 text-sm font-medium text-white shadow-lg">
              12+ Years in Aquatics
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0d6b61]">
              About the Founder
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#063d3a] md:text-4xl">
              Shri Hari Tripathi
            </h2>
            <p className="mt-1 text-base font-medium text-[#0d6b61]">
              Founder, AquaHari
            </p>

            <div className="mt-6 space-y-4 text-base leading-8 text-gray-600 md:text-lg">
              <p>
                AquaHari was founded by Shri Hari Tripathi, whose journey began
                with a longstanding interest in aquatic life and fishkeeping.
              </p>
              <p>
                With more than 12 years of hands-on experience in the aquatic
                field, his work and learning have involved aquarium management,
                fish behaviour, breeding, aquatic environments and the practical
                aspects of maintaining aquatic systems. Over time, this interest
                developed into a broader engagement with exotic animal
                husbandry, including reptiles, chelonians, birds, amphibians and
                small mammals.
              </p>
              <p>
                His approach combines practical observation, continuous
                learning, relevant scientific literature and interaction with
                highly qualified exotic animal veterinarians and professionals
                working in aquatic animal health, animal welfare, zoological
                practice and wildlife conservation.
              </p>
              <p>
                Through AquaHari, he focuses on developing educational
                resources, sharing practical knowledge and helping animal
                keepers better understand species-specific husbandry
                requirements. His interests extend to aquatic system planning,
                captive habitat design, environmental management, nutritional
                considerations and the broader principles of responsible animal
                keeping.
              </p>
              <p>
                For him, AquaHari is not simply a business or a content channel.
                It is an ongoing journey of learning, sharing knowledge and
                contributing towards more informed and responsible exotic animal
                husbandry.
              </p>
            </div>

            <p className="mt-6 border-l-4 border-[#9EC07F] pl-4 text-lg font-medium text-[#063d3a]">
              What began with a passion for fishkeeping has become a much
              broader commitment to the world of exotic animals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 10. FINAL CALL TO ACTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7FFFC] via-[#ECFDF5] to-[#DFF7EE] px-4 pb-28 pt-14 text-center md:px-6 md:py-24">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[420px] max-w-full -translate-x-1/2 rounded-full bg-[#9EC07F]/25 blur-[140px]" />

        <motion.div {...fadeUp} className="relative z-10 mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight text-[#063d3a] md:text-5xl">
            Let’s Make Animal Care Better, Together.
          </h2>

          <p className="mt-5 text-base leading-8 text-[#3f625a] md:text-lg">
            Whether you are exploring aquatic life, maintaining an exotic
            animal, planning a captive habitat or simply looking to expand your
            knowledge, AquaHari is here to help you learn and make more informed
            decisions. Explore our educational resources, discover our products
            or connect with us for personalised consultation support.
          </p>

          <p className="mt-5 text-lg font-semibold text-[#0d6b61]">
            Explore. Understand. Care Better.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Link
              to="/consultation"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0d6b61] px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-[#084f49]"
            >
              Explore Consultation
              <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/all_products"
              className="inline-flex items-center rounded-full border border-[#0d6b61]/30 bg-white px-7 py-3.5 font-semibold text-[#063d3a] shadow-md transition hover:bg-[#f1f7ee]"
            >
              Visit Our Shop
            </Link>
            <Link
              to="/all_blogs"
              className="inline-flex items-center rounded-full border border-[#0d6b61]/30 bg-white px-7 py-3.5 font-semibold text-[#063d3a] shadow-md transition hover:bg-[#f1f7ee]"
            >
              Explore Educational Content
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-[#0d6b61]">
            <Link to="/contact" className="transition hover:text-[#084f49]">
              Contact us
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#084f49]"
            >
              <FaWhatsapp />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
