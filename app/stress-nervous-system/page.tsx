import type { Metadata } from "next";
import ServicePage, { type ServiceContent } from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Stress Management & Nervous System Regulation in Plano, TX",
  description:
    "Stress resilience and nervous system regulation coaching in Plano, TX: sleep, recovery and HRV tracking as part of an integrated health program with nutrition, strength and metabolic health.",
  alternates: { canonical: "/stress-nervous-system" },
};

const content: ServiceContent = {
  path: "/stress-nervous-system",
  eyebrow: "Plano · Frisco · North Dallas",
  heading: "Stress Resilience & Nervous System Regulation",
  serviceName: "Stress management and nervous system regulation coaching",
  image: "/images/YogaHoda.jpg",
  imageAlt: "Two people silhouetted doing yoga at sunset on an outdoor terrace",
  intro: [
    "Ongoing stress affects nearly every part of your health: sleep, appetite, blood sugar, recovery from exercise and how you feel day to day. When your nervous system is stuck in \"on\" mode, even a good nutrition and training plan is harder to stick with.",
    "At HODA Wellness Group in Plano, TX, nervous system regulation is one of our four pillars. We help you build stress resilience, improve sleep and recovery, and track progress with tools like heart rate variability (HRV), as part of one plan that also covers nutrition, strength and metabolic health.",
  ],
  whoFor: [
    "Busy professionals feeling stressed, wired or burned out",
    "People who sleep poorly or wake up tired",
    "Anyone whose stress shows up as cravings, weight gain or high glucose",
    "People who want practical tools, not just advice to \"relax\"",
  ],
  included: [
    { title: "Weekly nervous system coaching", text: "One-on-one sessions to build practical tools for stress, focus and recovery that fit your real schedule." },
    { title: "Sleep optimization", text: "We look at your sleep habits and routines and help you improve the quality of your rest." },
    { title: "HRV & wearable tracking", text: "Heart rate variability and other wearable data help show how your body is handling stress and recovery." },
    { title: "Recovery practices", text: "Breathing, movement and recovery practices to help your body shift out of constant stress." },
    { title: "Connected to nutrition & metabolism", text: "CGM and lab insights show how stress affects your glucose, so nutrition and stress support work together." },
    { title: "Training that supports recovery", text: "Your training is balanced with recovery, so exercise builds you up instead of adding more stress." },
  ],
  team: ["Health Optimization Coach", "Nurse Practitioner (DNP, CDCES)", "Registered Dietitian", "NASM-certified personal trainer"],
  faqs: [
    { q: "What is nervous system regulation?", a: "It means helping your body move more easily between stress and calm. A well-regulated nervous system recovers faster from stress, sleeps better and handles daily demands with more resilience." },
    { q: "What is HRV and why track it?", a: "Heart rate variability is the small variation in time between heartbeats. It is a useful signal of how well your body is recovering, and many wearables measure it." },
    { q: "Is this therapy?", a: "No. Our coaching focuses on practical stress, sleep and recovery tools as part of your overall health plan. It is not a substitute for mental health care." },
    { q: "Where are you located?", a: "We are based in Plano, TX and work with clients across Plano, Frisco, Allen, Richardson, McKinney, Rockwall, Carrollton and North Dallas." },
  ],
  related: [
    { label: "Menopause Wellness", href: "/menopause-wellness" },
    { label: "Metabolic Health & CGM", href: "/metabolic-health" },
    { label: "All programs", href: "/programs" },
  ],
};

export default function Page() {
  return <ServicePage content={content} />;
}
