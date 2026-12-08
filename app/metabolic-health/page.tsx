import type { Metadata } from "next";
import ServicePage, { type ServiceContent } from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Metabolic Health Coaching & CGM in Plano, TX",
  description:
    "Metabolic health coaching in Plano, TX with lab interpretation by a Nurse Practitioner, continuous glucose monitoring (CGM) and personalized nutrition from a Registered Dietitian. Serving Plano, Frisco and North Dallas.",
  alternates: { canonical: "/metabolic-health" },
};

const content: ServiceContent = {
  path: "/metabolic-health",
  eyebrow: "Plano · Frisco · North Dallas",
  heading: "Metabolic Health Coaching & Continuous Glucose Monitoring",
  serviceName: "Metabolic health coaching and continuous glucose monitoring (CGM)",
  image: "/images/TouchGrassHoda.jpg",
  imageAlt: "Bare feet walking on green grass",
  intro: [
    "Your metabolism shapes your energy, weight, mood and how well you age. At HODA Wellness Group in Plano, TX, we look at it as a whole: your labs, what your glucose actually does after meals, how you eat, move, sleep and handle stress.",
    "Our Nurse Practitioner interprets your lab work, a continuous glucose monitor (CGM) shows how your body responds to real food and real days, and our Registered Dietitian turns those findings into a plan you can live with. Strength training and nervous system support round it out, because muscle and stress both play a big role in metabolic health.",
  ],
  whoFor: [
    "Adults 40+ who want to stay ahead of metabolic changes",
    "People with rising glucose or A1C who want to understand why",
    "Anyone gaining weight or losing energy despite \"doing everything right\"",
    "People curious what a CGM can reveal about their own body",
  ],
  included: [
    { title: "Lab interpretation", text: "A Nurse Practitioner reviews your bloodwork and explains what it means for your metabolism, not just whether it is in range." },
    { title: "CGM introduction", text: "We help you start a continuous glucose monitor and read its data, so you can see how meals, sleep, exercise and stress affect your glucose." },
    { title: "3-day food log", text: "A simple food log shows your current patterns, so recommendations start from how you actually eat." },
    { title: "Personalized nutrition", text: "Your Registered Dietitian builds practical recommendations around your results, preferences and lifestyle." },
    { title: "Strength & movement", text: "Building and keeping muscle supports healthy glucose. Training is matched to your abilities and goals." },
    { title: "Stress & recovery", text: "Sleep, stress and nervous system regulation affect metabolism too, so they are part of the plan." },
  ],
  team: ["Nurse Practitioner (DNP, CDCES)", "Registered Dietitian", "NASM-certified personal trainer", "Health Optimization Coach"],
  faqs: [
    { q: "What is a continuous glucose monitor (CGM)?", a: "A CGM is a small sensor worn on the arm that measures glucose around the clock. It shows how your body responds to specific meals, exercise, sleep and stress, which a single blood test cannot." },
    { q: "Is a CGM only for people with diabetes?", a: "No. Many of our clients use a CGM to understand their metabolism and catch issues early, before they become a diagnosis." },
    { q: "How do I start?", a: "Most clients begin with the HODA Foundation, a two-week assessment that includes lab interpretation and CGM introduction. It is also the first two weeks of our HODA 6 Weeks Intensive." },
    { q: "Where are you located?", a: "We are based in Plano, TX and work with clients across Plano, Frisco, Allen, Richardson, McKinney, Rockwall, Carrollton and North Dallas." },
  ],
  related: [
    { label: "HODA Foundation Health Assessment", href: "/health-assessment" },
    { label: "GLP-1 Support", href: "/glp1-support" },
    { label: "All programs", href: "/programs" },
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
