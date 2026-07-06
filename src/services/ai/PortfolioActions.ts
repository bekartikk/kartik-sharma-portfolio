import { CONTACT_DATA } from "@/data/contact";

export const PortfolioActions = {
  scrollToSection: (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  },
  enableRecruiterMode: () => {
    // Custom event picked up by RecruiterProvider if needed, or we just rely on the toggle
    window.dispatchEvent(new CustomEvent("TOGGLE_RECRUITER_MODE", { detail: true }));
  },
  downloadResume: () => {
    alert("Downloading Resume (Mock)...");
  },
  openGitHub: () => {
    window.open(CONTACT_DATA.github, "_blank", "noopener,noreferrer");
  },
  openLinkedIn: () => {
    window.open(CONTACT_DATA.linkedin, "_blank", "noopener,noreferrer");
  }
};
