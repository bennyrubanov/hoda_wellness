import type { Metadata } from "next";
import ServicePage, { type ServiceContent } from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Menopause Wellness: Nutrition, Strength & Bone Health in Plano, TX",
  description:
    "Menopause and perimenopause support in Plano, TX: personalized nutrition, strength training for muscle and bone protection, metabolic health and stress support from a Nurse Practitioner, Registered Dietitian and certified trainer.",
  alternates: { canonical: "/menopause-wellness" },
};

const content: ServiceContent = {
  path: "/menopause-wellness",
  eyebrow: "Plano · Frisco · North Dallas",
  heading: "Menopause Wellness: Nutrition, Strength & Bone Protection",
  serviceName: "Menopause and perimenopause wellness support",
  image: "/images/GroupNatureHoda.jpg",
  imageAlt: "Group of women walking together through a mountain landscape at golden hour",
  intro: [
    "Menopause changes much more than hormones. Many women notice weight gain around the middle, lost muscle and strength, poorer sleep, more stress and changes in how their body handles food, often all at once. Bone density also starts to drop faster in the years around menopause.",
    "At HODA Wellness Group in Plano, TX, we care for women through perimenopause, menopause and beyond with one coordinated team. We look at your labs, metabolism, nutrition, strength and stress together, then build a plan that helps you protect your muscle and bones, feel more like yourself and stay active for decades to come.",
  ],
  whoFor: [
    "Women in perimenopause, menopause or post-menopause",
    "Women gaining weight, especially around the middle, without changing habits",
    "Women losing strength or muscle, or concerned about bone health",
    "Women dealing with poor sleep, stress or low energy",
  ],
  included: [
    { title: "Nutrition for menopause", text: "Your Registered Dietitian helps you get enough protein, calcium, vitamin D and other key nutrients, and adjusts your eating to support a changing metabolism." },
    { title: "Bone protection", text: "Strength and impact training matched to your level, plus nutrition that supports bone health, to help protect against bone loss." },
    { title: "Strength & muscle", text: "Progressive strength training to build and keep muscle, which supports metabolism, balance and independence as you age." },
    { title: "Stress & sleep support", text: "Nervous system coaching for stress, sleep and recovery, which often become harder during menopause." },
    { title: "Metabolic insights", text: "Lab interpretation by our Nurse Practitioner and CGM data show how your body is responding to food, sleep and stress." },
    { title: "One coordinated plan", text: "Your care team works together, so nutrition, training and stress support fit into one realistic plan." },
  ],
  team: ["Nurse Practitioner (DNP, CDCES)", "Registered Dietitian", "NASM-certified personal trainer", "Health Optimization Coach"],
  faqs: [
    { q: "Why do women gain weight during menopause?", a: "Falling estrogen, loss of muscle, poorer sleep and stress can all change how the body uses and stores energy. That is why we look at nutrition, strength, sleep and stress together rather than just cutting calories." },
    { q: "How can I protect my bones after menopause?", a: "Strength training, enough protein, calcium and vitamin D, and staying active all support bone health. We build these into your plan and adjust them to your abilities." },
    { q: "Do you provide hormone therapy?", a: "Our program focuses on nutrition, strength, metabolic health and stress support. It works alongside the care you receive from your own physician, including any decisions about hormone therapy." },
    { q: "Where are you located?", a: "We are based in Plano, TX and work with clients across Plano, Frisco, Allen, Richardson, McKinney, Rockwall, Carrollton and North Dallas." },
  ],
  related: [
    { label: "Stress & Nervous System Regulation", href: "/stress-nervous-system" },
    { label: "Metabolic Health & CGM", href: "/metabolic-health" },
    { label: "HODA Foundation Health Assessment", href: "/health-assessment" },
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
