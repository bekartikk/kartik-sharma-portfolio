import { CONTACT_DATA } from "@/data/contact";

export const PortfolioActions = {
  scrollToSection: (sectionId: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  },
  enableRecruiterMode: () => {
    if (typeof window === "undefined") return;
    // Custom event picked up by RecruiterProvider if needed, or we just rely on the toggle
    window.dispatchEvent(new CustomEvent("TOGGLE_RECRUITER_MODE", { detail: true }));
  },
  downloadResume: () => {
    if (typeof document === "undefined") return;
    const link = document.createElement("a");
    link.href = CONTACT_DATA.resumeDownload;
    link.download = "Kartik_Sharma_Resume.pdf";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },
  openGitHub: () => {
    window.open(CONTACT_DATA.github, "_blank", "noopener,noreferrer");
  },
  openLinkedIn: () => {
    window.open(CONTACT_DATA.linkedin, "_blank", "noopener,noreferrer");
  }
};
