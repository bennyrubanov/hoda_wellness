import type { Metadata } from "next";
import ServicePage, { type ServiceContent } from "../components/ServicePage";

export const metadata: Metadata = {
  title: "GLP-1 Nutrition & Muscle Support in Plano, TX",
  description:
    "Support for people on GLP-1 medications in Plano, TX: nutrition from a Registered Dietitian, strength training to protect muscle, and metabolic health coaching, whether you stay on medication or transition off.",
  alternates: { canonical: "/glp1-support" },
};

const content: ServiceContent = {
  path: "/glp1-support",
  eyebrow: "Plano · Frisco · North Dallas",
  heading: "GLP-1 Support: Nutrition, Strength & Muscle Preservation",
  serviceName: "GLP-1 medication nutrition and muscle preservation support",
  image: "/images/MountainHoda.jpg",
  imageAlt: "Person standing on a mountain ridge at sunrise",
  intro: [
    "GLP-1 medications can be a powerful tool, but what you eat and how you train while taking them matters a lot. Losing weight quickly can also mean losing muscle, and eating much less can make it harder to get enough protein and nutrients.",
    "For clients on GLP-1 medications, our HODA 6 Weeks Intensive includes dedicated support, designed to optimize results, protect muscle and metabolic health, and build the nutrition and movement foundation for lasting success, whether you remain on medication or eventually transition off.",
  ],
  whoFor: [
    "People currently taking a GLP-1 medication",
    "Anyone worried about losing muscle along with weight",
    "People planning to taper off and wanting to keep their results",
    "Anyone who wants a team approach rather than medication alone",
  ],
  included: [
    { title: "Nutrition for smaller appetites", text: "Your Registered Dietitian helps you get enough protein and nutrients when you are eating less." },
    { title: "Strength training", text: "Twice-weekly training sessions focused on building and preserving lean muscle." },
    { title: "Metabolic tracking", text: "Lab interpretation and CGM insights help you see how your metabolism is changing." },
    { title: "Physical assessment", text: "A PT assessment of strength, mobility and balance sets your starting point." },
    { title: "Nervous system coaching", text: "Weekly support for stress, sleep and recovery, which affect appetite and results." },
    { title: "A plan for the long term", text: "Your HODA Longevity Blueprint maps how to keep progress going, on or off medication." },
  ],
  team: ["Nurse Practitioner (DNP, CDCES)", "Registered Dietitian", "NASM-certified personal trainer", "Health Optimization Coach"],
  faqs: [
    { q: "Do you prescribe GLP-1 medications?", a: "Our program supports people who are already taking a GLP-1 medication through their own healthcare provider. We focus on nutrition, strength and metabolic health around it." },
    { q: "Why does muscle matter on a GLP-1?", a: "Muscle supports metabolism, strength, balance and healthy aging. Pairing medication with enough protein and strength training helps protect it while you lose weight." },
    { q: "What if I want to stop the medication later?", a: "Building nutrition and movement habits now gives you a foundation to keep your results if you and your provider decide to taper off." },
    { q: "Where are you located?", a: "We are based in Plano, TX and work with clients across Plano, Frisco, Allen, Richardson, McKinney, Rockwall, Carrollton and North Dallas." },
  ],
  related: [
    { label: "Metabolic Health & CGM", href: "/metabolic-health" },
    { label: "HODA Foundation Health Assessment", href: "/health-assessment" },
    { label: "HODA 6 Weeks Intensive", href: "/programs#6-week-optimization" },
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
