import type { Metadata } from "next";
import ResumePage from "@/components/ResumePage";
import { byCategory, getProfileData } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/resume" },
  title: "Resume",
  description:
    "Weldon Makori's resume — founder of EVERJUST and Custom Agents, co-founder & COO of Custom AI Studio, with sales leadership at Tesla, Sleep Number and Marsh McLennan Agency.",
};

export default async function Resume() {
  const { entries, skills, projects } = await getProfileData();
  return (
    <ResumePage
      data={{
        work: byCategory(entries, "work"),
        ventures: byCategory(entries, "venture"),
        education: byCategory(entries, "education"),
        credentials: byCategory(entries, "certification", "license"),
        leadership: byCategory(entries, "club", "association", "accelerator"),
        events: byCategory(entries, "event", "award"),
        skills,
        projects,
      }}
    />
  );
}
