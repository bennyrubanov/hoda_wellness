import type { Metadata } from "next";
import ServicePage, { type ServiceContent } from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Comprehensive Health Assessment in Plano, TX",
  description:
    "The HODA Foundation: a two-week preventive health and lifestyle assessment in Plano, TX with lab interpretation, a physical assessment, food log and CGM, plus personalized recommendations from your care team.",
  alternates: { canonical: "/health-assessment" },
};

const content: ServiceContent = {
  path: "/health-assessment",
  eyebrow: "The HODA Foundation · Plano, TX",
  heading: "Comprehensive Health & Longevity Assessment",
  serviceName: "Comprehensive preventive health assessment (HODA Foundation)",
  image: "/images/WaterHoda.jpg",
  imageAlt: "Hand touching clear flowing water",
  intro: [
    "The HODA Foundation is a focused, two-week nutrition and lifestyle assessment conducted by your HODA care team in Plano, TX. It gives you a clear, evidence-based picture of where you are today, and high-level direction for where to go next.",
    "Instead of looking at one number or one area, we review your labs, physical function, eating patterns and glucose together. At the end you receive a personalized Findings & Recommendations document: a concise summary of your current patterns and what to focus on going forward.",
  ],
  whoFor: [
    "Adults 40+ who want a full picture of their health, not just an annual checkup",
    "People whose bloodwork is \"normal\" but who still feel tired or stuck",
    "Anyone wanting a clear starting point before changing diet or training",
    "People considering the HODA 6 Weeks Intensive",
  ],
  included: [
    { title: "Comprehensive intake", text: "We start with your history, goals, habits and what matters most to you." },
    { title: "PT physical assessment", text: "Strength, mobility and balance are assessed so training recommendations fit your body." },
    { title: "Lab interpretation", text: "Our Nurse Practitioner reviews your labs and explains what they mean for long-term health." },
    { title: "3-day food log", text: "A snapshot of how you eat today, reviewed by our Registered Dietitian." },
    { title: "CGM introduction", text: "A continuous glucose monitor shows how your body responds to everyday meals and activity." },
    { title: "Findings & Recommendations", text: "Wrap-up sessions with your Dietitian and Health Optimization Coach, plus a written summary to keep." },
  ],
  team: ["Nurse Practitioner (DNP, CDCES)", "Registered Dietitian", "NASM-certified personal trainer", "Health Optimization Coach"],
  faqs: [
    { q: "How long does the HODA Foundation take?", a: "Two weeks from intake to your Findings & Recommendations review." },
    { q: "What happens after the assessment?", a: "Many clients continue into weeks 3–6 of the HODA 6 Weeks Intensive, with a personalized plan and coaching built around their results. Others take their recommendations and continue on their own." },
    { q: "Is this a replacement for my doctor?", a: "No. The HODA Foundation complements your medical care by looking at nutrition, movement, metabolic health and stress together, and you are welcome to share your results with your physician." },
    { q: "Where are you located?", a: "We are based in Plano, TX and work with clients across Plano, Frisco, Allen, Richardson, McKinney, Rockwall, Carrollton and North Dallas." },
  ],
  related: [
    { label: "Metabolic Health & CGM", href: "/metabolic-health" },
    { label: "GLP-1 Support", href: "/glp1-support" },
    { label: "HODA 6 Weeks Intensive", href: "/programs#6-week-optimization" },
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
