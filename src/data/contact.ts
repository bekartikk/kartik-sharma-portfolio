export interface ContactInfo {
  email: string;
  phone?: string;
  github: string;
  linkedin: string;
  portfolio?: string;
  location?: string;
  availability: string;
  resumeDownload: string;
  calendarLink?: string;
}

export const CONTACT_DATA: ContactInfo = {
  email: "bekartikk2580@gmail.com",
  github: "https://github.com/bekartikk",
  linkedin: "https://www.linkedin.com/in/kartik-sharma-04071a301",
  availability: "Available for full-time opportunities",
  resumeDownload: "/resume.pdf",
};
